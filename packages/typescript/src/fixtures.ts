import {fixtureData} from './fixtures-data.js';
import * as s from './generated/zod.gen.js';
export const FIXTURE_NOW = fixtureData.now;
export const FIXTURE_LABEL = 'Synthetic demonstration data — not current conditions';
export type FixtureScenario = 'normal'|'empty'|'stale'|'partial'|'unavailable';
const events = fixtureData.events.map(x=>s.zV1Event.parse(x));
const places = fixtureData.places.map(x=>s.zV1Place.parse(x));
const telemetry = Object.fromEntries(Object.entries(fixtureData.telemetry).map(([key,x])=>[key,s.zV1MeshTelemetryArchive.parse(x)]));
const links = fixtureData.links.map(x=>s.zMeshLink.parse(x));
const cameras = s.zV1CameraList.parse(fixtureData.cameras).cameras;
const scanners = s.zV1ScannerList.parse(fixtureData.scanners).scanners;
export const fixtureNodes = events.filter(x=>x.mesh).map(x=>({id:x.id,name:x.headline,publicKey:x.mesh!.publicKey}));
const STALE_LAST_SUCCESS = '2026-11-05T12:00:00Z';
// What the gateway radios heard (`getMeshDelivery`), stored as the API's default answer: hourly buckets over the
// 24 hours before FIXTURE_NOW. Other buckets, windows and places are worked out from those hours below.
const delivery = s.zV1MeshDelivery.parse(fixtureData.meshDelivery);
const packetDetails = fixtureData.meshPackets.packets.map(x=>s.zV1MeshPacketDetail.parse(x));
const HOUR_MS=3600000;
// Reads of the raw packet record other than the packet routes themselves (0.15.0).
// The summaries the API refuses under load: their 503 says `Retry-After: 5`.
const MESH_SUMMARIES=['/api/v1/mesh/heard-from','/api/v1/mesh/advert-reach','/api/v1/mesh/reach-of'];
// A time as the API reads one: RFC 3339 with seconds and an offset, upper-case T and Z. A date alone is refused.
const RFC3339=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?(Z|[+-]\d{2}:\d{2})$/;
const MESH_RECORD_READS=['/api/v1/mesh/messages','/api/v1/mesh/heard-from','/api/v1/mesh/advert-reach','/api/v1/mesh/reach-of'];
const median=(values:number[])=>{const v=[...values].sort((a,b)=>a-b),mid=v.length>>1;return v.length%2?v[mid]:(v[mid-1]+v[mid])/2;};
const stamp=(ms:number)=>new Date(ms).toISOString().replace('.000Z','Z');
const total=<T,>(rows:readonly T[],pick:(row:T)=>number)=>rows.reduce((n,row)=>n+pick(row),0);
const least=(values:number[])=>values.length?Math.min(...values):0;
type DeliveryScope={kind:'ALL'|'ATTACHED'|'RADIUS';radiusKm:number|null;has:(nodeId:string)=>boolean};
/** How `place` chooses gateway radios, as the API does: every listed radio without one, the attached nodes of an area or county, the radios within `radiusKm` of a town. */
function deliveryScope(place:typeof places[number]|undefined,radiusKm:number):DeliveryScope{
 if(!place)return {kind:'ALL',radiusKm:null,has:()=>true};
 const node=(id:string)=>events.find(x=>x.id===id);
 if(place.kind!=='TOWN')return {kind:'ATTACHED',radiusKm:null,has:id=>node(id)?.placeIds.includes(place.id)??false};
 const centre=place.geometry?.centroid,rad=Math.PI/180;
 return {kind:'RADIUS',radiusKm,has:id=>{
  const at=node(id)?.geometry?.centroid;if(!at||!centre)return false;
  const h=Math.sin((at.lat-centre.lat)*rad/2)**2+Math.cos(at.lat*rad)*Math.cos(centre.lat*rad)*Math.sin((at.lng-centre.lng)*rad/2)**2;
  return 2*6371*Math.asin(Math.sqrt(h))<=radiusKm;
 }};
}
type DeliveryBucketSize='HOUR'|'DAY'|'WINDOW';
/**
 * The delivery answer for a window already cut to whole hours. A share is never averaged: the hours' `sharedPackets`
 * and `otherPackets` are summed and divided, and it is `null` under `minComparedPackets`, as the API computes it.
 */
function deliveryAnswer(scenario:FixtureScenario,from:number,asked:number,size:DeliveryBucketSize,place:typeof places[number]|undefined,radiusKm:number){
 const stream=scenario==='empty'?{lastReceivedAt:null,rolledUpThrough:null}:scenario==='stale'?{lastReceivedAt:STALE_LAST_SUCCESS,rolledUpThrough:STALE_LAST_SUCCESS}:delivery.stream;
 const through=stream.rolledUpThrough?Date.parse(stream.rolledUpThrough):-Infinity;
 // Only whole hours the hourly figures have passed are answered; with nothing left the answer covers nothing (from == to).
 let to=Math.max(from,Math.min(asked,through)),truncated=false;
 const within=<T extends {start:string}>(rows:readonly T[])=>rows.filter(x=>Date.parse(x.start)>=from&&Date.parse(x.start)<to);
 if(scenario==='partial'){
  // A cut answer stops at a whole hour, which `to` names.
  const hours=within(delivery.activity).map(x=>Date.parse(x.start)).sort((a,b)=>a-b);
  if(hours.length>3){to=hours[2]+HOUR_MS;truncated=true;}
 }
 // Days are UTC days, none starting before `from`; the window is one bucket starting at `from`.
 const startOf=(start:string)=>size==='HOUR'?Date.parse(start):size==='WINDOW'?from:Math.max(from,Math.floor(Date.parse(start)/(24*HOUR_MS))*24*HOUR_MS);
 const grouped=<T extends {start:string}>(rows:readonly T[])=>{
  const groups=new Map<number,T[]>();
  for(const row of within(rows))groups.set(startOf(row.start),[...(groups.get(startOf(row.start))??[]),row]);
  return [...groups.entries()].sort((a,b)=>a[0]-b[0]);
 };
 type Hour=typeof delivery.receivers[number]['buckets'][number];
 const merge=(start:number,rows:Hour[])=>{
  const otherPackets=total(rows,x=>x.otherPackets),sharedPackets=total(rows,x=>x.sharedPackets);
  return {start:stamp(start),hours:total(rows,x=>x.hours),hoursCounted:total(rows,x=>x.hoursCounted),hoursCompared:total(rows,x=>x.hoursCompared),packets:total(rows,x=>x.packets),distinctPackets:total(rows,x=>x.distinctPackets),floodPackets:total(rows,x=>x.floodPackets),lost:total(rows,x=>x.lost),otherPackets,sharedPackets,
   otherReceivers:least(rows.map(x=>x.otherReceivers).filter(n=>n>0)),shareHeard:otherPackets>=delivery.minComparedPackets?sharedPackets/otherPackets:null};
 };
 const scope=deliveryScope(place,radiusKm);
 const listed=scenario==='empty'?[]:delivery.receivers;
 const receivers=listed.filter(x=>scope.has(x.id)).map(x=>({id:x.id,name:x.name,placeIds:x.placeIds,
  lastHeardHour:x.lastHeardHour===null?null:stamp(Math.min(Date.parse(x.lastHeardHour),through-HOUR_MS)),
  buckets:grouped(x.buckets).map(([start,rows])=>merge(start,rows))}));
 // A place has no single share: the best and worst of its radios, and the least each share rests on.
 const placeBuckets=(members:typeof listed)=>{
  const starts=[...new Set(members.flatMap(x=>within(x.buckets).map(b=>startOf(b.start))))].sort((a,b)=>a-b);
  return starts.map(start=>{
   const hours=members.map(x=>within(x.buckets).filter(b=>startOf(b.start)===start)).filter(rows=>rows.length);
   const shares=hours.map(rows=>merge(start,rows)).filter(b=>b.shareHeard!==null);
   return {start:stamp(start),receivers:shares.length,shareHeardBest:shares.length?Math.max(...shares.map(b=>b.shareHeard!)):null,shareHeardWorst:shares.length?Math.min(...shares.map(b=>b.shareHeard!)):null,
    hoursCounted:new Set(hours.flat().filter(b=>b.hoursCounted>0).map(b=>b.start)).size,hoursCompared:least(shares.map(b=>b.hoursCompared)),otherReceivers:least(shares.map(b=>b.otherReceivers)),packetsCompared:least(shares.map(b=>b.otherPackets)),
    // Not part of the API's bucket: the end of the newest hour a radio of the place was compared in (the summary's `asOf`).
    comparedThrough:Math.max(...hours.flat().filter(b=>b.hoursCompared>0).map(b=>Date.parse(b.start)+HOUR_MS))};
  });
 };
 const placeRows=(place?[place]:places.filter(p=>listed.some(x=>x.placeIds.includes(p.id)))).map(p=>({place:p.slug,placeId:p.id,placeName:p.name,buckets:placeBuckets(listed.filter(x=>place?scope.has(x.id):x.placeIds.includes(p.id)))}));
 const kinds=['channel','direct','other'] as const,classes=['firstHand','viaSierra','viaOther','unknown'] as const;
 const activity=scenario==='empty'?[]:grouped(delivery.activity).map(([start,rows])=>{
  // Classes lag the counts: `origin` is null when no hour of the bucket has them, and the flooded packets of an hour without them are `notClassed`.
  const classed=rows.filter(x=>x.origin);
  const origin=classed.length?{...Object.fromEntries(kinds.map(kind=>[kind,Object.fromEntries(classes.map(c=>[c,total(classed,x=>x.origin![kind][c])]))])),notClassed:total(classed,x=>x.origin!.notClassed)+total(rows.filter(x=>!x.origin),x=>x.floodPackets)}:null;
  return {start:stamp(start),hours:total(rows,x=>x.hours),receivers:Math.max(...rows.map(x=>x.receivers)),receiverHours:total(rows,x=>x.receiverHours),floodPackets:total(rows,x=>x.floodPackets),channelPackets:total(rows,x=>x.channelPackets),directPackets:total(rows,x=>x.directPackets),origin};
 });
 // Radio checks are one figure per ordered pair for the fixture's own window; a pair is kept while its newest check is in the window asked for.
 const reach=scenario==='empty'?[]:delivery.reach.filter(x=>Date.parse(x.lastSentAt)>=from&&Date.parse(x.lastSentAt)<to).map(x=>({...x,senderInScope:scope.has(x.sender),receiverInScope:scope.has(x.receiver)})).filter(x=>x.senderInScope||x.receiverInScope);
 return {from:stamp(from),to:stamp(to),bucket:size,minListeningSeconds:delivery.minListeningSeconds,minComparedPackets:delivery.minComparedPackets,minReachChecks:delivery.minReachChecks,stream,truncated,scope:{kind:scope.kind,radiusKm:scope.radiusKm},receivers,places:placeRows,activity,reach};
}
const ranks=['INFO','MINOR','MODERATE','SEVERE','EXTREME'];
// What the enum query parameters accept, read from the generated schemas so a regenerate keeps them current.
// The API takes every named value except the zero value, plus two aliases of MESH.
const named=(schema:{options:readonly [{options:readonly string[]},...unknown[]]})=>schema.options[0].options.filter(x=>!/_UNSPECIFIED$/.test(x));
const layers=named(s.zV1Layer),statuses=named(s.zV1EventStatus),revisionKinds=named(s.zV1RevisionKind);
const layerAlias:Record<string,string>={NETWORK:'MESH',MESH_NODE:'MESH'};
/** The one fixture event whose history has a READING revision (pass `kind: ['CHANGE','READING']` to see it). */
export const FIXTURE_READING_EVENT_ID='chp:fixture-road';
const READING_EVENT_ID=FIXTURE_READING_EVENT_ID;
/** Deterministic GET-only fixture transport. It never performs network requests. */
export function createFixtureFetch({scenario='normal'}: {scenario?:FixtureScenario} = {}): typeof fetch {
 return async (input,init) => {
  const req=new Request(input,init);req.signal.throwIfAborted();const url=new URL(req.url);const q=url.searchParams;
  const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','X-Sierra-Fixture':scenario}});
  const unavailable=(plain=false,retryAfter='1')=>new Response(plain?'Synthetic deployment handoff':JSON.stringify({code:14,codeName:'UNAVAILABLE',message:'Synthetic data service unavailable',details:[]}),{status:503,headers:{'Content-Type':plain?'text/plain':'application/json','Retry-After':retryAfter,'X-Sierra-Fixture':scenario}});
  const lastSuccessAt=scenario==='unavailable'?null:scenario==='stale'?STALE_LAST_SUCCESS:FIXTURE_NOW;
  const error=(message:string,status=400)=>reply({code:status===404?5:3,codeName:status===404?'NOT_FOUND':'INVALID_ARGUMENT',message,details:[]},status);
  if(req.method!=='GET')return error('Fixtures support public GET only',405);
  const path=decodeURIComponent(url.pathname);const place=q.get('place');
  if(scenario==='unavailable'&&(path==='/api/v1/events'||path.startsWith('/api/v1/events/')||path==='/api/v1/history'||path==='/api/v1/mesh/telemetry'||path==='/api/v1/mesh/links'||path==='/api/v1/mesh/delivery'||path==='/api/v1/mesh/packets'||path.startsWith('/api/v1/mesh/packets/')||MESH_RECORD_READS.includes(path)))return unavailable(path==='/api/v1/mesh/links',MESH_SUMMARIES.includes(path)?'5':'1');
  const allowed = new Set(['place','layer','status','severityMin','since','pageSize','pageToken','geometryFormat','from','to','node','window','kind','q','qTyping','counts','collapse','limit','bucket','radiusKm','before','at','channel','hasMessage']);
  for(const key of q.keys())if(!allowed.has(key))return error(`Unsupported fixture parameter: ${key}`);
  if(q.has('geometryFormat')&&q.get('geometryFormat')!=='OBJECT')return error('Fixtures support OBJECT geometry only');
  const foundPlace=(key:string)=>places.find(x=>x.slug===key||x.id===key);
  // Enum parameters as the API reads them: repeated or comma-separated, any case, and an unknown value is a 400 (never an empty result).
  const listed=(key:string)=>q.getAll(key).flatMap(x=>x.split(',')).map(x=>x.trim()).filter(Boolean);
  const unknown=(key:string,known:readonly string[],hint='')=>{const bad=listed(key).find(x=>!known.includes(x.toUpperCase()));return bad===undefined?null:error(`unknown ${key}: ${JSON.stringify(bad)}${hint}`);};
  // reach-of asks every listed radio: it reads no `place`, so an unknown one is ignored there, as the API does.
  if(place&&!foundPlace(place)&&path!=='/api/v1/mesh/reach-of')return error('Unknown fixture place',404);
  const filters=(items:typeof events)=>{
   let result=scenario==='empty'?[]:items;
   for(const key of ['layer','status'] as const){const values=listed(key).map(x=>x.toUpperCase()).map(x=>key==='layer'?layerAlias[x]??x:x);if(values.length)result=result.filter(x=>values.includes(x[key]));}
   if(place)result=result.filter(x=>x.placeIds.includes(foundPlace(place)!.id));
   if(q.has('severityMin'))result=result.filter(x=>ranks.indexOf(x.severity)>=ranks.indexOf(q.get('severityMin')!.toUpperCase()));
   if(q.has('since'))result=result.filter(x=>Date.parse(x.observedAt??'')>=Date.parse(q.get('since')!));
   return result.sort((a,b)=>ranks.indexOf(b.severity)-ranks.indexOf(a.severity)||Date.parse(b.observedAt??'')-Date.parse(a.observedAt??'')||a.id.localeCompare(b.id));
  };
  const page=<T,>(items:T[],field:string,extra:(shown:T[])=>object=()=>({}))=>{
   const size=Math.min(200,Number(q.get('pageSize')||50))||50;
   const offset=Number(q.get('pageToken')||0);
   if(size<0||!Number.isInteger(size)||!Number.isInteger(offset)||offset<0)return error('Invalid fixture pagination');
   const count=scenario==='partial'?Math.min(size,2):size;
   const shown=items.slice(offset,offset+count);
   return reply({[field]:shown,nextPageToken:offset+count<items.length?String(offset+count):'',...extra(shown)});
  };
  // Text search, approximated: every word of q must appear in the event's
  // text (case-insensitive substring of a word start; the last word is a
  // prefix only with qTyping, otherwise a whole word). The real service stems
  // words and reads roads in any spelling; fixtures do neither.
  const text=(q.get('q')??'').trim();
  const words=text.toLowerCase().split(/\s+/).filter(Boolean);
  const typing=q.get('qTyping')==='true'&&!/\s$/.test(q.get('q')??'');
  if(q.has('q')&&text&&!words.some(w=>/[a-z0-9]/.test(w)))return error('q has nothing to search for');
  const tokens=(value:string)=>value.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const eventText=(event:typeof events[number])=>[event.headline,event.areaLabel,event.summary,event.description,event.category,event.mesh?.name,event.mesh?.publicKey,event.provenance.sourceName].filter(Boolean).join(' ');
  const matches=(value:string)=>{const have=tokens(value);return words.every((w,i)=>tokens(w).every(part=>have.some(t=>typing&&i===words.length-1?t.startsWith(part):t===part)));};
  const snippet=(event:typeof events[number])=>{
   const title=[event.headline,event.areaLabel].filter(Boolean).join(' · ');
   const parts=title.split(/([A-Za-z0-9]+)/).filter(Boolean).map(run=>({text:run,hit:words.some((w,i)=>tokens(w).some(part=>typing&&i===words.length-1?run.toLowerCase().startsWith(part):run.toLowerCase()===part))}));
   return parts.some(x=>x.hit)?{field:'title',parts}:{field:'',parts:[]};
  };
  const searchInfo=()=>({query:words.join(' '),since:'2026-11-01T00:00:00Z',note:FIXTURE_LABEL});
  const newest=<T extends {observedAt?:string|null,id:string}>(a:T,b:T)=>Date.parse(b.observedAt??'')-Date.parse(a.observedAt??'')||a.id.localeCompare(b.id);
  if(path==='/api/v1/events'||path==='/api/v1/history'){const bad=unknown('layer',[...layers,...Object.keys(layerAlias)])??unknown('status',statuses);if(bad)return bad;}
  if(path==='/api/v1/events'){
   const searching=words.length>0,counting=searching||q.get('counts')==='true';
   let selected=filters(events);
   if(searching)selected=selected.filter(x=>matches(eventText(x))).sort(newest);
   const tally=new Map<string,{layer:string,category:string,events:number}>();
   for(const x of selected){const key=x.layer+'\u0000'+x.category;const row=tally.get(key)??{layer:x.layer,category:x.category,events:0};row.events++;tally.set(key,row);}
   return page(selected,'events',shown=>({
    totalMatches:counting?selected.length:null,
    counts:counting?[...tally.values()].sort((a,b)=>a.layer.localeCompare(b.layer)||a.category.localeCompare(b.category)):[],
    matches:searching?Object.fromEntries(shown.map(x=>[x.id,snippet(x)])):{},
    search:searching?searchInfo():null,
   }));
  }
  if(path==='/api/v1/search'){
   if(!words.length)return error('q is required');
   const limit=Math.min(20,Number(q.get('limit')||5))||5;
   const kinds=['PLACE','ROAD','EVENT','MESH_NODE','CAMERA','SCANNER'];
   const asked=q.getAll('kind').flatMap(x=>x.split(',')).map(x=>x.trim().toUpperCase()).filter(Boolean);
   if(asked.some(x=>!kinds.includes(x)))return error('unknown kind');
   const want=(kind:string)=>!asked.length||asked.includes(kind);
   const none={event:null,match:null,url:''};
   const found:Record<string,object[]>={};
   const live=scenario==='empty'?[]:events;
   if(want('PLACE'))found.PLACE=places.filter(x=>matches(x.name+' '+x.slug)).map(x=>({...none,kind:'PLACE',id:x.slug,title:x.name,detail:x.kind.charAt(0)+x.kind.slice(1).toLowerCase(),apiPath:`/api/v1/places/${x.slug}/summary`}));
   if(want('ROAD'))found.ROAD=[];
   for(const kind of ['EVENT','MESH_NODE'])if(want(kind))found[kind]=live.filter(x=>(x.layer==='MESH')===(kind==='MESH_NODE')&&matches(eventText(x))).sort(newest).map(x=>{const m=snippet(x);return {kind,id:x.id,title:x.headline,detail:x.areaLabel,match:m.parts.length?m:null,apiPath:`/api/v1/events/${x.id}`,url:x.canonicalUrl,event:{layer:x.layer,category:x.category,status:x.status,severity:x.severity,observedAt:x.observedAt}};});
   if(want('CAMERA'))found.CAMERA=cameras.filter(x=>matches([x.name,x.route,x.nearbyPlace,x.county].join(' '))).map(x=>({...none,kind:'CAMERA',id:x.id,title:x.name,detail:[x.route,x.nearbyPlace].filter(Boolean).join(', '),apiPath:'/api/v1/cameras',url:x.imageUrl}));
   if(want('SCANNER'))found.SCANNER=scanners.filter(x=>matches(x.channelLabel+' '+x.agency)).map(x=>({...none,kind:'SCANNER',id:x.feedId,title:x.channelLabel,detail:x.agency,apiPath:'/api/v1/scanners',url:x.broadcastifyUrl}));
   const searched=kinds.filter(kind=>want(kind)&&!(kind==='CAMERA'&&scenario==='unavailable'));
   return reply({
    hits:searched.flatMap(kind=>found[kind].slice(0,limit)),
    totals:searched.map(kind=>({kind,matches:found[kind].length})),
    unavailable:want('CAMERA')&&scenario==='unavailable'?['CAMERA']:[],
    search:searchInfo(),
   });
  }
  if(path==='/api/v1/history'||path.endsWith('/history')){
   const from=q.get('from'),to=q.get('to');
   if(path==='/api/v1/history'&&(!from||!to||!(Date.parse(from)<Date.parse(to))))return error('Fixture history requires explicit from < to');
   const id=path==='/api/v1/history'?null:path.slice('/api/v1/events/'.length,-'/history'.length);
   const selected=id?events.filter(x=>x.id===id):filters(events);
   if(id&&!selected.length)return error('Unknown event',404);
   const archive=path==='/api/v1/history',searching=archive&&words.length>0,collapse=(q.get('collapse')??'').toLowerCase();
   if(collapse&&collapse!=='event')return error('unknown collapse');
   if(collapse&&!searching)return error('collapse=event needs q');
   // Revision kinds as the API reads them: changes only unless READING is asked for; q searches changes only.
   const badKind=unknown('kind',revisionKinds,' (CHANGE or READING)');if(badKind)return badKind;
   const kinds=listed('kind').map(x=>x.toUpperCase());if(!kinds.length)kinds.push('CHANGE');
   if(searching&&kinds.includes('READING'))return error("q searches changes only: a reading's content is not in the search text, so q cannot be combined with kind=READING");
   // Two changes per event (SCHEDULED, then ACTIVE). The road incident also has one synthetic READING: a later report that confirmed the unchanged state.
   const history=(event:typeof events[number])=>[
    {revision:1,kind:'CHANGE',at:'2026-11-07T08:00:00Z',status:'SCHEDULED'},
    {revision:2,kind:'CHANGE',at:'2026-11-07T10:00:00Z',status:'ACTIVE'},
    ...(event.id===READING_EVENT_ID?[{revision:3,kind:'READING',at:'2026-11-07T11:00:00Z',status:'ACTIVE'}]:[]),
   ].filter(x=>kinds.includes(x.kind));
   const revisions=selected.flatMap(event=>history(event).map(({revision,kind,at,status})=>({revision,kind,observedAt:at,ingestedAt:at,event:{...event,revision,observedAt:at,status},match:searching?snippet(event):null,hit:!searching||matches(eventText(event))}))).filter(x=>x.hit&&(!from||Date.parse(x.observedAt)>=Date.parse(from))&&(!to||Date.parse(x.observedAt)<Date.parse(to))).map(({hit:_hit,...x})=>x).sort((a,b)=>b.observedAt.localeCompare(a.observedAt)||a.event.id.localeCompare(b.event.id));
   if(collapse){
    const groups=new Map<string,typeof revisions>();
    for(const x of revisions)groups.set(x.event.id,[...(groups.get(x.event.id)??[]),x]);
    const rows=[...groups.entries()].map(([eventId,list])=>{const byRev=[...list].sort((a,b)=>a.revision-b.revision);const last=byRev[byRev.length-1];return {eventId,first:byRev[0],lastRevision:last.revision,lastObservedAt:last.observedAt,matchingRevisions:list.length};}).sort((a,b)=>b.lastObservedAt.localeCompare(a.lastObservedAt)||a.eventId.localeCompare(b.eventId));
    return page(rows,'collapsed',()=>({revisions:[],totalMatches:rows.length,search:searchInfo()}));
   }
   return page(revisions,'revisions',()=>({collapsed:[],totalMatches:searching?revisions.length:null,search:searching?searchInfo():null}));
  }
  if(path.startsWith('/api/v1/events/')&&path.endsWith('/samples')){
   // Only ROAD_SEGMENT events keep a series, and no fixture event is one: answer as the API does for the other layers rather than invent a road dataset.
   const id=path.slice('/api/v1/events/'.length,-'/samples'.length);const event=events.find(x=>x.id===id);
   return error(event?`events on the ${event.layer} layer keep no samples (ROAD_SEGMENT and WEATHER events do)`:`unknown event: ${JSON.stringify(id)}`,404);
  }
  if(path.startsWith('/api/v1/events/')){const event=events.find(x=>x.id===path.slice('/api/v1/events/'.length));return event?reply(event):error('Unknown event',404);}
  if(path==='/api/v1/places')return reply({places:places.filter(x=>(!q.get('kind')||x.kind===q.get('kind'))&&(!q.get('q')||x.name.toLowerCase().includes(q.get('q')!.toLowerCase())))});
  if(path==='/api/v1/sources')return reply({sources:fixtureData.sources.map(x=>({...x,lastSuccessAt,lastAttemptAt:FIXTURE_NOW,lastError:scenario==='stale'?'Synthetic upstream timeout':scenario==='unavailable'?'Synthetic upstream unavailable':'',status:scenario==='stale'?'STALE':scenario==='unavailable'?'UNAVAILABLE':'OK'}))});
  if(path==='/api/v1/mesh/links'){
   const window=q.get('window')??'72h';const match=/^(\d+(?:\.\d+)?)(h|m|s)$/.exec(window);if(!match||Number(match[1])<=0)return error('Fixture supports positive h/m/s windows');
   const age=Number(match[1])*({h:3600000,m:60000,s:1000}[match[2] as 'h']);
   return reply({window,generatedAt:FIXTURE_NOW,links:scenario==='empty'?[]:links.filter(x=>Date.parse(x.lastSeen)>=Date.parse(FIXTURE_NOW)-age)});
  }
  if(path==='/api/v1/mesh/delivery'||path.startsWith('/api/v1/mesh/packets')||MESH_RECORD_READS.includes(path)){
   // A proto enum parameter: its upper-case name or its number; anything else (lower case too) is refused.
   const named=(key:string,names:readonly string[])=>{const raw=q.get(key)??'';const name=/^\d+$/.test(raw)?names[Number(raw)]:raw;return raw===''?names[0]:names.includes(name)?name:null;};
   const now=Date.parse(FIXTURE_NOW);
   for(const key of ['from','to','at'])if(q.has(key)&&!(RFC3339.test(q.get(key)!)&&Number.isFinite(Date.parse(q.get(key)!))))return error(`parsing field ${JSON.stringify(key)}: ${JSON.stringify(q.get(key))} is not an RFC 3339 date-time`);
   // The window as the API works it out: the default start is 24 hours before the end ASKED for, and only then is the end
   // brought back to now. So an end in the future shortens the window, and one more than 24 hours ahead leaves nothing: from == to.
   const toGiven=q.has('to')?Date.parse(q.get('to')!):now,fromAsked=q.has('from')?Date.parse(q.get('from')!):toGiven-24*HOUR_MS;
   if(!(fromAsked<toGiven))return error('from must be before to');
   const toAsked=Math.max(fromAsked,Math.min(toGiven,now));
   const radiusKm=path==='/api/v1/mesh/reach-of'?0:Number(q.get('radiusKm')||0);if(!(radiusKm>=0&&radiusKm<=50))return error('radiusKm must be between 0 and 50');
   const selected=place?foundPlace(place):undefined;
   const whole=(ms:number)=>Math.floor(ms/HOUR_MS)*HOUR_MS;
   if(path==='/api/v1/mesh/delivery'){
    const size=named('bucket',['MESH_DELIVERY_BUCKET_SIZE_UNSPECIFIED','HOUR','DAY','WINDOW']);
    if(size===null)return error(`unknown bucket: ${JSON.stringify(q.get('bucket'))} (HOUR, DAY or WINDOW)`);
    if(toGiven-fromAsked>31*24*HOUR_MS)return error('the window is at most 31 days');
    if(size==='HOUR'&&toGiven-fromAsked>7*24*HOUR_MS)return error('bucket HOUR answers at most 7 days: ask for DAY or a shorter window');
    const {places:rows,...answer}=deliveryAnswer(scenario,whole(fromAsked),whole(toAsked),size==='HOUR'||size==='DAY'||size==='WINDOW'?size:toGiven-fromAsked<=72*HOUR_MS?'HOUR':'DAY',selected,radiusKm||10);
    return reply({...answer,places:rows.map(x=>({...x,buckets:x.buckets.map(({comparedThrough:_,...bucket})=>bucket)}))});
   }
   const scope=deliveryScope(selected,radiusKm||10);
   const scopeUsed={kind:scope.kind,radiusKm:scope.radiusKm};
   // The raw record is kept about a week: `from` moves up to where it starts.
   const keptSince=scenario==='empty'?null:fixtureData.meshPackets.keptSince;
   const record=scenario==='empty'?[]:packetDetails;
   // The public channels whose messages are published; a Grid that publishes none lists none.
   const channels=scenario==='empty'?[]:fixtureData.meshPackets.channels;
   if(path==='/api/v1/mesh/packets'||path==='/api/v1/mesh/messages'){
    const messages=path==='/api/v1/mesh/messages';
    const kind=messages?'':named('kind',['MESH_PACKET_KIND_UNSPECIFIED','ADVERT','CHANNEL_TEXT','CHANNEL_DATA','RADIO_CHECK']);
    if(kind===null)return error(`unknown kind: ${JSON.stringify(q.get('kind'))}`);
    const limit=Number(q.get('limit')||0),offset=Number(q.get('before')||0);
    if(!Number.isInteger(limit)||limit<0)return error('limit must not be negative');
    if(!Number.isInteger(offset)||offset<0)return error('Invalid fixture before');
    // An empty `channel` is no filter, and does not imply `hasMessage`.
    const channel=q.get('channel')||null;
    if(channel!==null&&!channels.includes(channel))return error(`channel ${JSON.stringify(channel)} is not a public channel this server publishes`);
    // `channel` implies `hasMessage`: only packets that carry a published message.
    const withMessage=messages||channel!==null||q.get('hasMessage')==='true';
    const from=keptSince?Math.max(fromAsked,Date.parse(keptSince)):fromAsked;
    const list=record.filter(x=>Date.parse(x.packet.firstHeardAt)>=from&&Date.parse(x.packet.firstHeardAt)<toAsked&&(kind===''||/_UNSPECIFIED$/.test(kind)||x.packet.kind===kind)&&(!withMessage||x.packet.message!==null)&&(channel===null||x.packet.message?.channel===channel)&&(!selected||x.copies.some(c=>scope.has(c.radio.id))))
     .sort((a,b)=>Date.parse(b.packet.firstHeardAt)-Date.parse(a.packet.firstHeardAt)||a.packet.hash.localeCompare(b.packet.hash));
    // Partial: a page cut by the scan limit, short yet not the end. Follow nextBefore.
    const most=Math.min(limit||100,500),count=scenario==='partial'?Math.min(most,2):most,more=offset+count<list.length;
    const shown=list.slice(offset,offset+count);
    const page={from:stamp(from),to:stamp(toAsked),keptSince,truncated:more,nextBefore:more?String(offset+count):'',scanLimited:more&&count<most,scope:scopeUsed};
    if(!messages)return reply({...page,packets:shown.map(x=>x.packet)});
    // A message is its packet's header and text, with each listed radio's first copy. `receivers` are copies of the packet, not confirmations of the wording: that is `corroboratedBy`.
    return reply({...page,channels,messages:shown.map(({packet,copies})=>({hash:packet.hash,firstHeardAt:packet.firstHeardAt,...packet.message!,firstHops:packet.firstHops,maxHops:packet.maxHops,copiesCapped:packet.copiesCapped,receivers:copies.map(c=>({radio:c.radio,heardAt:c.heardAt,hops:c.hops,late:c.late}))}))});
   }
   if(MESH_RECORD_READS.includes(path)){
    // Summaries of the raw record over whole hours: the bounds move down to the hour and the answer says what it covered.
    const to=whole(toAsked);let from=whole(keptSince?Math.max(fromAsked,Date.parse(keptSince)):fromAsked),windowShortened=false;
    // Partial: the radios recorded more than one request reads, so whole hours are dropped from the old end. One node's adverts are never shortened.
    if(scenario==='partial'&&path!=='/api/v1/mesh/reach-of'&&to-from>12*HOUR_MS){from=to-12*HOUR_MS;windowShortened=true;}
    const window={from:stamp(from),to:stamp(to),keptSince,windowShortened};
    const listed=(scenario==='empty'?[]:delivery.receivers).filter(x=>scope.has(x.id));
    const heard=(only:(x:typeof packetDetails[number])=>boolean,every=false)=>record.filter(only).flatMap(detail=>detail.copies.filter(copy=>(every||scope.has(copy.radio.id))&&Date.parse(copy.heardAt)>=from&&Date.parse(copy.heardAt)<to).map(copy=>({detail,copy})));
    const latest=(times:string[])=>times.reduce((a,b)=>Date.parse(b)>Date.parse(a)?b:a);
    if(path==='/api/v1/mesh/heard-from'){
     // A row is the key prefix of the LAST repeater on a copy's path, or the packets' own senders taken together. A prefix, not a node.
     type Hop=typeof packetDetails[number]['copies'][number]['path'][number];
     type Row={prefix:string;fromSender:boolean;node:Hop['node'];candidates:number;packets:number;copies:number;at:string[];snr:number[];rssi:number[]};
     const radios=new Map<string,{radio:Hop['node']&{},rows:Map<string,Row>}>();
     for(const {detail,copy} of heard(()=>true)){
      const entry=radios.get(copy.radio.id)??{radio:copy.radio,rows:new Map<string,Row>()};radios.set(copy.radio.id,entry);
      const add=(hop:Hop|undefined,packets:number,copies:number)=>{
       const key=hop?.prefix??'';const row=entry.rows.get(key)??{prefix:key,fromSender:!hop,node:hop?.node??null,candidates:hop?.candidates??0,packets:0,copies:0,at:[],snr:[],rssi:[]};entry.rows.set(key,row);
       row.packets+=packets;row.copies+=copies;row.at.push(copy.heardAt);for(let i=0;i<copies;i++){row.snr.push(copy.snr);row.rssi.push(copy.rssi);}
      };
      // The packet counts once, on the row its first copy came by; a repeat through another repeater is a copy on that repeater's row.
      const last=copy.path.at(-1);add(last,1,1);
      for(const link of detail.links.filter(x=>x.toReceiver&&x.to.node?.id===copy.radio.id)){const repeats=link.copies-(link.from.prefix===(last?.prefix??'')?1:0);if(repeats>0)add(link.from,0,repeats);}
     }
     return reply({...window,scope:scopeUsed,radios:[...radios.values()].map(({radio,rows})=>{
      const all=[...rows.values()].sort((a,b)=>b.packets-a.packets||b.copies-a.copies||a.prefix.localeCompare(b.prefix));
      return {radio,packets:total(all,x=>x.packets),copies:total(all,x=>x.copies),rows:all.length,truncated:all.length>50,heardFrom:all.slice(0,50).map(({at,snr,rssi,...row})=>({...row,lastHeardAt:latest(at),snrMedian:median(snr),rssiMedian:median(rssi)}))};
     }).sort((a,b)=>b.packets-a.packets||a.radio.id.localeCompare(b.radio.id))});
    }
    // An advert carries its node's key and signature: unlike a path prefix it names the node that sent it.
    const leastHops=(hops:(number|null)[])=>{const known=hops.filter(x=>x!==null);return known.length?Math.min(...known):null;};
    if(path==='/api/v1/mesh/advert-reach'){
     const limit=Number(q.get('limit')||0);if(!Number.isInteger(limit)||limit<0)return error('limit must not be negative');
     const nodes=new Map<string,ReturnType<typeof heard>>();
     for(const x of heard(d=>d.packet.kind==='ADVERT'&&d.packet.sender!==null))nodes.set(x.detail.packet.sender!.id,[...(nodes.get(x.detail.packet.sender!.id)??[]),x]);
     const rows=[...nodes.values()].map(copies=>({node:copies[0].detail.packet.sender!,radios:new Set(copies.map(x=>x.copy.radio.id)).size,adverts:new Set(copies.map(x=>x.detail.packet.hash)).size,hopsMin:leastHops(copies.map(x=>x.copy.hops)),lastHeardAt:latest(copies.map(x=>x.copy.heardAt))}))
      .sort((a,b)=>b.radios-a.radios||b.adverts-a.adverts||a.node.id.localeCompare(b.node.id));
     const most=Math.min(limit||100,500);
     return reply({...window,scope:scopeUsed,radiosAsked:listed.length,totalNodes:rows.length,truncated:rows.length>most,nodes:rows.slice(0,most)});
    }
    // reach-of: one node's adverts, radio by radio. Every listed radio is asked; there is no `place`.
    // The key's hex may be in either case; the `meshcore:` prefix is lower case only.
    const asked=q.get('node')??'',key=(asked.startsWith('meshcore:')?asked.slice('meshcore:'.length):asked).toLowerCase();
    if(!/^[a-f0-9]{64}$/.test(key))return error('node: want a node id (meshcore:{public key}) or a 64-character public key');
    const node=events.find(x=>x.mesh?.publicKey===key);if(!node)return error('no mesh node with that key',404);
    const copies=heard(d=>d.packet.kind==='ADVERT'&&d.packet.sender?.id===node.id,true);
    const byRadio=new Map<string,typeof copies>();for(const x of copies)byRadio.set(x.copy.radio.id,[...(byRadio.get(x.copy.radio.id)??[]),x]);
    return reply({...window,windowShortened:false,node:{id:node.id,name:node.headline,placeIds:node.placeIds},radiosAsked:scenario==='empty'?0:delivery.receivers.length,adverts:new Set(copies.map(x=>x.detail.packet.hash)).size,advertsCapped:scenario==='partial',
     radios:[...byRadio.values()].map(own=>{
      // Each advert once, by its copy at this radio; all three are null when no copy said how far it came.
      const hops=own.map(x=>x.copy.hops).filter(x=>x!==null),times=own.map(x=>x.copy.heardAt);
      return {radio:own[0].copy.radio,adverts:own.length,copies:total(own,x=>x.copy.timesHeard),firstHeardAt:times.reduce((a,b)=>Date.parse(b)<Date.parse(a)?b:a),lastHeardAt:latest(times),hopsMin:hops.length?Math.min(...hops):null,hopsMedian:hops.length?median(hops):null,hopsMax:hops.length?Math.max(...hops):null};
     }).sort((a,b)=>b.adverts-a.adverts||a.radio.id.localeCompare(b.radio.id))});
   }
   // One packet. A hash nobody recorded and one that belongs to a packet addressed to one node answer alike.
   const hash=path.slice('/api/v1/mesh/packets/'.length).toLowerCase(),at=q.has('at')?Date.parse(q.get('at')!):null;
   if(Number.isNaN(at))return error(`at: not an RFC 3339 time: ${JSON.stringify(q.get('at'))}`);
   const found=scenario==='empty'?undefined:packetDetails.find(x=>x.packet.hash===hash&&(at===null||(at>=Date.parse(x.packet.firstHeardAt)&&at<Date.parse(x.packet.firstHeardAt)+600000)));
   return found?reply(found):error('no broadcast packet with that hash is on record',404);
  }
  if(path==='/api/v1/mesh/telemetry'){
   const key=(q.get('node')??'').toLowerCase().replace(/^meshcore:/,'');if(!/^([a-f0-9]{2}){4,32}$/.test(key))return error('Invalid mesh key');
   if(scenario==='partial'&&key===fixtureNodes[2].publicKey)return unavailable();
   const to=q.get('to')??FIXTURE_NOW;const from=q.get('from')??new Date(Date.parse(to)-86400000).toISOString();if(!(Date.parse(from)<Date.parse(to)))return error('Invalid telemetry window');
   const archive=telemetry[key];if(!archive||scenario==='empty')return reply({node:key,from,to,coverage:{from:null,to:null,samples:0},cadenceSeconds:null,reboots:[],samples:[],truncated:false,pushed:[],pushedTruncated:false});
   const samples=archive.samples.filter(x=>Date.parse(x.reading.reportedAt!)>=Date.parse(from)&&Date.parse(x.reading.reportedAt!)<Date.parse(to));
   // What the node sent by itself is beside the reads, never among them: coverage, cadence and reboots do not count it.
   return reply({...archive,from,to,samples,reboots:archive.reboots.filter(x=>Date.parse(x)>=Date.parse(from)&&Date.parse(x)<Date.parse(to)),truncated:archive.truncated||scenario==='partial',pushed:archive.pushed.filter(x=>Date.parse(x.at)>=Date.parse(from)&&Date.parse(x.at)<Date.parse(to))});
  }
  if(path==='/api/v1/conditions')return reply(fixtureData.conditions);
  if(path==='/api/v1/cameras')return reply(fixtureData.cameras);
  if(path==='/api/v1/scanners')return reply(fixtureData.scanners);
  const match=/^\/api\/v1\/places\/([^/]+)(?:\/(.*))?$/.exec(path);
  if(match){const selected=foundPlace(match[1]);if(!selected)return error('Unknown place',404);
   if(!match[2])return reply(selected);
   if(match[2]==='summary'){
    const status=scenario==='unavailable'?'UNAVAILABLE':scenario==='stale'?'STALE':'OK';
    // comms.meshHeard: the range of the shares of the place's gateway radios over the last 24 whole hours; null when none has a share (unknown, not zero).
    const now=Date.parse(FIXTURE_NOW);
    const heard=scenario==='unavailable'?undefined:deliveryAnswer(scenario,now-24*HOUR_MS,now,'WINDOW',selected,10).places[0].buckets.find(x=>x.receivers>0);
    const meshHeard=heard?{best:heard.shareHeardBest,worst:heard.shareHeardWorst,receivers:heard.receivers,hoursCounted:heard.hoursCounted,hoursCompared:heard.hoursCompared,comparedWith:heard.otherReceivers,packetsCompared:heard.packetsCompared,asOf:stamp(heard.comparedThrough)}:null;
    return reply({...fixtureData.summary,place:selected.slug,placeId:selected.id,placeName:selected.name,mode:scenario==='empty'?'QUIET':'WATCH',generatedAt:FIXTURE_NOW,
      summary:{...fixtureData.summary.summary,activeEvacuations:scenario==='unavailable'?null:0,evacuationStatus:status,evacuationSourceUrl:'https://protect.genasys.com/',totalActive:scenario==='empty'?0:1,highestSeverity:scenario==='empty'?'INFO':'MODERATE',highestSeverityRank:scenario==='empty'?0:2},
      domains:['fire','evacuation','weather','roads','seismic','power','burn','comms'].map(domain=>({domain,status,activeCount:scenario==='empty'?0:domain==='comms'?5:domain==='roads'?1:0,highestSeverity:domain==='roads'&&scenario!=='empty'?'MODERATE':'INFO',headlines:[],meshHeard:domain==='comms'?meshHeard:null})),
      sources:[{id:'meshcore',status,lastSuccessAt}]});
   }
   if(match[2].startsWith('map/')){
    const layer=match[2].slice(4).replace(/\.geojson$/,'');
    if(!['mesh_node','mesh_link','road_incident'].includes(layer))return error(`Unsupported fixture map layer: ${layer}`,404);
    const nodeFeature=(event:typeof events[number])=>({type:'Feature',geometry:event.geometry?.object??null,properties:{id:event.id,layer:event.layer==='MESH'?'MESH_NODE':event.layer,kind:event.mesh?'Mesh node':'Road incident',severity:event.severity,severityRank:ranks.indexOf(event.severity),headline:event.headline,source:{id:event.provenance.sourceId,name:event.provenance.sourceName,attribution:event.provenance.attribution},...(event.mesh?{mesh:{publicKey:event.mesh.publicKey,name:event.headline,nodeType:event.mesh.nodeType,inRegion:event.placeIds.includes(selected.id)}}:{})}});
    let features:unknown[]=layer==='mesh_link'?[...events.filter(x=>x.mesh).map(nodeFeature),...links.map(link=>({type:'Feature',geometry:{type:'LineString',coordinates:[events.find(x=>x.mesh?.publicKey===link.a)!.geometry!.object!.coordinates,events.find(x=>x.mesh?.publicKey===link.b)!.geometry!.object!.coordinates]},properties:{id:`mesh_link:${link.a}:${link.b}`,layer:'MESH_LINK',kind:'Relay link',severity:'INFO',severityRank:0,headline:'Observed demo link',source:{id:'meshcore',name:'Synthetic MeshCore fixture',attribution:FIXTURE_LABEL},meshLink:link}}))]:events.filter(x=>x.placeIds.includes(selected.id)&&(layer==='mesh_node'?x.layer==='MESH':x.layer.toLowerCase()===layer)).map(nodeFeature);
    if(scenario==='empty'||scenario==='unavailable')features=[];
    return reply({type:'FeatureCollection',features,metadata:{layer,area:selected.slug,generatedAt:FIXTURE_NOW,...(lastSuccessAt?{lastSourceUpdate:lastSuccessAt}:{}),sourceStatus:scenario==='stale'?'STALE':scenario==='unavailable'?'UNAVAILABLE':'OK',attribution:FIXTURE_LABEL,schemaVersion:1}});
   }
  }
  return error('Endpoint not implemented by synthetic fixtures',404);
 };
}
