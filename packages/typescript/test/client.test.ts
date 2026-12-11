import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSierraClient,paginate,SierraApiError} from '../dist/index.js';
import {createFixtureFetch,FIXTURE_NOW,FIXTURE_READING_EVENT_ID,fixtureNodes} from '../dist/fixtures.js';
import * as schemas from '../dist/generated/zod.gen.js';
import {fixtureData} from '../dist/fixtures-data.js';

test('all synthetic payloads validate against generated schemas',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 for(const request of await Promise.all([api.listEvents(),api.listPlaces(),api.listSources(),api.getConditions(),api.listCameras(),api.listScanners(),api.listMeshLinks(),api.getPlaceSummary('ebbetts-pass'),api.getMapLayer('ebbetts-pass','mesh_node'),api.getMapLayer('ebbetts-pass','mesh_link'),api.listHistory({from:'2026-11-07T00:00:00Z',to:FIXTURE_NOW}),api.getMeshDelivery(),api.getMeshDelivery({bucket:'DAY',place:'arnold'}),api.listMeshPackets(),api.listMeshMessages(),api.getMeshHeardFrom(),api.getMeshAdvertReach()])) assert.equal(request.status,200);
 for(const packet of fixtureData.meshPackets.packets)assert.equal((await api.getMeshPacket(packet.packet.hash)).status,200);
 // The stored fixtures are themselves whole answers of the API.
 schemas.zV1MeshDelivery.parse(fixtureData.meshDelivery);for(const packet of fixtureData.meshPackets.packets)schemas.zV1MeshPacketDetail.parse(packet);
 for(const node of fixtureNodes){assert.equal((await api.getMeshTelemetry({node:node.publicKey})).status,200);await api.getEvent(node.id);await api.getEventHistory(node.id);}
});
test('null, zero, gap, reboot and no coverage remain distinct',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});const series=await Promise.all(fixtureNodes.map(n=>api.getMeshTelemetry({node:n.publicKey})));
 assert.equal(series[2].data.samples[0].reading.batteryPercent,null);assert.equal(series[3].data.samples[0].reading.batteryPercent,0);assert.equal(series[1].data.samples.length,9);assert.equal(series[3].data.reboots.length,1);assert.equal(series[4].data.coverage.samples,0);assert.equal(series[5].data.truncated,true);
});
test('partial short pages preserve continuation and filtering',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch({scenario:'partial'})});const all=[];
 for await(const page of paginate(token=>api.listEvents({layer:['MESH'],pageSize:50,pageToken:token})))all.push(...page.events);
 assert.equal(all.length,6);assert(all.every(x=>x.layer==='MESH'));
 const limited=[];for await(const page of paginate(token=>api.listEvents({pageToken:token}),1))limited.push(page);assert.notEqual(limited[0].nextPageToken,'');
});
test('bounded history rejects missing or inverted windows',()=>{
 const api=createSierraClient();assert.throws(()=>api.listHistory({from:FIXTURE_NOW,to:'2026-11-01T00:00:00Z'}),RangeError);
});
test('304, plain-text deploy error and invalid JSON contract are explicit',async()=>{
 const api=createSierraClient({fetch:async()=>new Response(null,{status:304,headers:{ETag:'test'}})});assert.equal((await api.listEvents()).notModified,true);
 await assert.rejects(createSierraClient({fetch:async()=>new Response('handoff',{status:503,headers:{'Retry-After':'1'}})}).listEvents(),e=>e instanceof SierraApiError&&e.retryAfter==='1');
 await assert.rejects(createSierraClient({fetch:async()=>Response.json({events:null})}).listEvents());
});
test('deadline and caller cancellation propagate',async()=>{
 const slow:typeof fetch=async(_input,init)=>new Promise((_,reject)=>{init?.signal?.addEventListener('abort',()=>reject(init.signal.reason),{once:true});});
 await assert.rejects(createSierraClient({fetch:slow,timeoutMs:5}).listEvents(),{name:'TimeoutError'});
 const controller=new AbortController();const result=createSierraClient({fetch:slow}).listEvents({}, {signal:controller.signal});controller.abort();await assert.rejects(result,{name:'AbortError'});
});
test('stale and unavailable are not healthy empty',async()=>{
 for(const scenario of ['stale','unavailable'] as const){const api=createSierraClient({fetch:createFixtureFetch({scenario})});const map=await api.getMapLayer('ebbetts-pass','mesh_node');assert.equal(map.data.metadata.sourceStatus,scenario.toUpperCase());}
 const empty=await createSierraClient({fetch:createFixtureFetch({scenario:'empty'})}).listEvents();assert.deepEqual(empty.data.events,[]);
});

test('unavailable data paths fail while diagnostics remain readable',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch({scenario:'unavailable'})});
 for(const load of [()=>api.listEvents(),()=>api.getEvent(fixtureNodes[0].id),()=>api.getEventHistory(fixtureNodes[0].id),()=>api.listHistory({from:'2026-11-07T00:00:00Z',to:FIXTURE_NOW}),()=>api.getMeshTelemetry({node:fixtureNodes[0].publicKey})]){
  await assert.rejects(load(),e=>e instanceof SierraApiError&&e.status===503&&e.codeName==='UNAVAILABLE'&&e.retryAfter==='1');
 }
 await assert.rejects(api.listMeshLinks(),e=>e instanceof SierraApiError&&e.status===503&&e.body==='Synthetic deployment handoff');
 const sources=await api.listSources();assert.equal(sources.data.sources[0].status,'UNAVAILABLE');assert.equal(sources.data.sources[0].lastSuccessAt,null);
 const map=await api.getMapLayer('ebbetts-pass','mesh_node');assert.equal(map.data.metadata.sourceStatus,'UNAVAILABLE');assert.deepEqual(map.data.features,[]);
 assert.equal((await api.getPlaceSummary('ebbetts-pass')).data.summary.activeEvacuations,null);
});
test('partial archive failure does not erase successful nodes',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch({scenario:'partial'})});
 const results=await Promise.allSettled(fixtureNodes.map(node=>api.getMeshTelemetry({node:node.publicKey})));
 assert.equal(results[2].status,'rejected');assert.equal(results.filter(x=>x.status==='rejected').length,1);
 if(results[2].status==='rejected')assert.equal(results[2].reason.codeName,'UNAVAILABLE');
 assert.equal(results[0].status,'fulfilled');if(results[0].status==='fulfilled'){assert.equal(results[0].value.data.samples.length,12);assert.equal(results[0].value.data.truncated,true);}
 assert.equal((await api.listMeshLinks()).data.links.length,4);
});
test('stale diagnostics carry old timestamps and unknown layers fail',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch({scenario:'stale'})});
 const source=(await api.listSources()).data.sources[0];assert.equal(source.status,'STALE');assert.equal(Date.parse(FIXTURE_NOW)-Date.parse(source.lastSuccessAt),2*86400000);
 const summary=(await api.getPlaceSummary('ebbetts-pass')).data;assert.equal(summary.sources[0].lastSuccessAt,source.lastSuccessAt);
 const map=(await api.getMapLayer('ebbetts-pass','mesh_node')).data;assert.equal(map.metadata.lastSourceUpdate,source.lastSuccessAt);
 const fetcher=createFixtureFetch();assert.equal((await fetcher('https://fixture.test/api/v1/places/ebbetts-pass/map/bogus.geojson')).status,404);
 assert.equal((await fetcher('https://fixture.test/api/v1/places/ebbetts-pass/map/wildfire.geojson')).status,404);
});

test('fixture Point centroids and bounds agree with their actual coordinates',()=>{
 for(const event of fixtureData.events){
  const g=event.geometry;if(g?.object?.type!=='Point')continue;
  const [lng,lat]=g.object.coordinates;
  assert.deepEqual(g.centroid,{lat,lng});
  assert.deepEqual(g.bbox,{minLat:lat,maxLat:lat,minLng:lng,maxLng:lng});
 }
 const outside=fixtureData.events.find(x=>x.headline==='Outside Relay')!;
 const area=fixtureData.places.find(x=>x.slug==='ebbetts-pass')!;
 const [lng,lat]=outside.geometry.object.coordinates;
 const b=area.geometry.bbox;
 assert(lng<b.minLng||lng>b.maxLng||lat<b.minLat||lat>b.maxLat);
 assert.deepEqual(outside.placeIds,[]);
});
test('a chain-control stretch keeps its ends and nested signs',()=>{
 const sign=(id:string,place:string,direction:string,coordinates:[number,number])=>({id,place,direction,level:'R2',since:'2026-11-13T14:00:00-08:00',coordinates,source:'cwwp2.dot.ca.gov'});
 const parsed=schemas.zMapChainControlProps.parse({level:'R2',highway:'Highway 4',
  from:{place:'Lower Checkpoint',coordinates:[-120.2,38.4]},to:{place:'Upper Checkpoint',coordinates:[-120.0,38.5]},
  signs:[sign('cc:10-CAL-4-1-E-01E','LOWER CHECKPOINT','Eastbound',[-120.2,38.4]),sign('cc:10-CAL-4-9-W-02W','UPPER CHECKPOINT','Westbound',[-120.0,38.5])]});
 assert.equal(parsed.from?.place,'Lower Checkpoint');assert.equal(parsed.to?.place,'Upper Checkpoint');assert.equal(parsed.signs?.length,2);assert.equal(parsed.signs?.[1].direction,'Westbound');assert.equal(parsed.inferred,undefined);
 // A closure or a truck level is still one point with none of the stretch fields.
 assert.deepEqual(schemas.zMapChainControlProps.parse({highway:'Highway 4',direction:'Eastbound'}),{highway:'Highway 4',direction:'Eastbound'});
});

test('text search adds a total, counts, snippets and coverage; plain lists carry none',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const plain=await api.listEvents();
 assert.equal(plain.data.totalMatches,null);assert.deepEqual(plain.data.counts,[]);assert.deepEqual(plain.data.matches,{});assert.equal(plain.data.search,null);
 const node=fixtureNodes[0];const word=node.name.split(/\s+/)[0];
 const found=await api.listEvents({q:word,layer:['MESH']});
 assert(found.data.events.some(x=>x.id===node.id));
 assert.equal(found.data.totalMatches,found.data.events.length);
 assert.equal(found.data.counts.reduce((n,c)=>n+c.events,0),found.data.totalMatches);
 assert.equal(found.data.search?.query,word.toLowerCase());assert(found.data.search?.note);
 const match=found.data.matches[node.id];assert.equal(match.field,'title');
 assert.equal(match.parts.map(p=>p.text).join(''),node.name,'parts concatenate to the title as written');
 assert(match.parts.some(p=>p.hit&&p.text.toLowerCase()===word.toLowerCase()));
 // Whole words unless the box says it is still being typed.
 const half=word.slice(0,Math.max(2,word.length-1));
 assert.equal((await api.listEvents({q:half,layer:['MESH']})).data.events.some(x=>x.id===node.id),half===word);
 assert((await api.listEvents({q:half,qTyping:true,layer:['MESH']})).data.events.some(x=>x.id===node.id));
 // A total without a text query.
 const counted=await api.listEvents({counts:true,layer:['MESH'],pageSize:1});
 assert.equal(counted.data.events.length,1);assert.equal(counted.data.totalMatches,6);assert.equal(counted.data.search,null);
 // Nothing matched is a zero, stated, with the note; not an absence.
 const none=await api.listEvents({q:'zzzznothing'});
 assert.equal(none.data.totalMatches,0);assert.deepEqual(none.data.events,[]);assert(none.data.search?.note);
});
test('history search answers per revision or collapsed per event',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});const window={from:'2026-11-07T00:00:00Z',to:FIXTURE_NOW};
 const plain=await api.listHistory(window);
 assert.equal(plain.data.totalMatches,null);assert.deepEqual(plain.data.collapsed,[]);assert(plain.data.revisions.every(r=>r.match===null));
 const node=fixtureNodes[0];const word=node.name.split(/\s+/)[0];
 const revs=await api.listHistory({...window,q:word,layer:['MESH']});
 assert(revs.data.revisions.length>0);assert(revs.data.revisions.every(r=>r.match!==null));assert.equal(revs.data.totalMatches,revs.data.revisions.length);
 const collapsed=await api.listHistory({...window,q:word,layer:['MESH'],collapse:'event'});
 assert.deepEqual(collapsed.data.revisions,[]);
 const row=collapsed.data.collapsed.find(x=>x.eventId===node.id);assert(row);
 assert.equal(row.first.revision,1);assert.equal(row.lastRevision,2);assert.equal(row.matchingRevisions,2);assert(row.first.match);
 assert.equal(collapsed.data.totalMatches,collapsed.data.collapsed.length);
 await assert.rejects(api.listHistory({...window,collapse:'event'}),e=>e instanceof SierraApiError&&e.status===400);
});
test('the finder returns typed hits per kind, totals, and what it could not search',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const node=fixtureNodes[0];const word=node.name.split(/\s+/)[0];
 const res=await api.search({q:word});
 const hit=res.data.hits.find(x=>x.kind==='MESH_NODE'&&x.id===node.id);assert(hit);
 assert.equal(hit.apiPath,`/api/v1/events/${node.id}`);assert.equal(hit.event?.layer,'MESH');assert(hit.event?.observedAt);
 assert.deepEqual(res.data.totals.map(x=>x.kind),['PLACE','ROAD','EVENT','MESH_NODE','CAMERA','SCANNER']);
 assert.deepEqual(res.data.unavailable,[]);assert(res.data.search.note);
 const place=await api.search({q:'ebbetts',kind:['PLACE']});
 assert.equal(place.data.hits[0].kind,'PLACE');assert.equal(place.data.hits[0].apiPath,'/api/v1/places/ebbetts-pass/summary');assert.equal(place.data.hits[0].event,null,'only event hits carry event facts');
 assert.deepEqual(place.data.totals.map(x=>x.kind),['PLACE']);
 // A kind that could not be searched is named, and has no total: unknown, not none.
 const down=await createSierraClient({fetch:createFixtureFetch({scenario:'unavailable'})}).search({q:word});
 assert.deepEqual(down.data.unavailable,['CAMERA']);assert(!down.data.totals.some(x=>x.kind==='CAMERA'));
 await assert.rejects(api.search({q:'  '}),e=>e instanceof SierraApiError&&e.status===400);
});

const ROAD='chp:fixture-road';
/** A fixture-backed client that records the URLs it requested and may edit the JSON on the way back. */
const recording=(edit:(body:any)=>void=()=>{})=>{
 const urls:URL[]=[];
 const api=createSierraClient({fetch:async(input,init)=>{
  urls.push(new URL(String(input)));const response=await createFixtureFetch()(input,init);
  if(!response.ok)return response;
  const body=await response.json();edit(body);return Response.json(body);
 }});
 return {api,urls};
};
const badRequest=(pattern:RegExp)=>(e:unknown)=>e instanceof SierraApiError&&e.status===400&&e.codeName==='INVALID_ARGUMENT'&&pattern.test(e.message);
test('kind serialises as repeated parameters on both history routes',async()=>{
 const {api,urls}=recording();
 await api.getEventHistory(ROAD,{kind:['CHANGE','READING']});
 assert.equal(urls[0].pathname,`/api/v1/events/${encodeURIComponent(ROAD)}/history`);
 assert.deepEqual(urls[0].searchParams.getAll('kind'),['CHANGE','READING']);
 assert.match(urls[0].search,/kind=CHANGE&kind=READING/);
 await api.listHistory({from:'2026-11-07T00:00:00Z',to:FIXTURE_NOW,kind:['READING']});
 assert.deepEqual(urls[1].searchParams.getAll('kind'),['READING']);
 await api.getEventHistory(ROAD);assert.equal(urls[2].searchParams.has('kind'),false,'no kind unless asked');
});
test('fixture history returns changes unless readings are asked for',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});const window={from:'2026-11-07T00:00:00Z',to:FIXTURE_NOW};
 const shape=(revisions:{revision:number,kind?:string}[])=>revisions.map(r=>`${r.revision}:${r.kind}`);
 assert.equal(FIXTURE_READING_EVENT_ID,ROAD);
 // One event: default and CHANGE are the two changes, READING the one reading, both all three, newest first.
 assert.deepEqual(shape((await api.getEventHistory(ROAD)).data.revisions),['2:CHANGE','1:CHANGE']);
 assert.deepEqual(shape((await api.getEventHistory(ROAD,{kind:['CHANGE']})).data.revisions),['2:CHANGE','1:CHANGE']);
 const readings=(await api.getEventHistory(ROAD,{kind:['READING']})).data.revisions;
 assert.deepEqual(shape(readings),['3:READING']);assert.equal(readings[0].event.revision,3);assert.equal(readings[0].event.status,'ACTIVE');
 assert.deepEqual(shape((await api.getEventHistory(ROAD,{kind:['CHANGE','READING']})).data.revisions),['3:READING','2:CHANGE','1:CHANGE']);
 // The event agrees with its history: revision 3, of which one is a reading.
 const event=(await api.getEvent(ROAD)).data;assert.equal(event.revision,3);assert.equal(event.readings,1);
 // An event without readings answers an empty list, not an error.
 assert.deepEqual((await api.getEventHistory(fixtureNodes[0].id,{kind:['READING']})).data.revisions,[]);
 // The archive: same rule across events.
 const changes=(await api.listHistory(window)).data.revisions;
 assert.equal(changes.length,14);assert(changes.every(r=>r.kind==='CHANGE'));
 assert.deepEqual(shape((await api.listHistory({...window,kind:['READING']})).data.revisions),['3:READING']);
 assert.equal((await api.listHistory({...window,kind:['CHANGE','READING']})).data.revisions.length,15);
 // Time bounds apply to readings too (the reading is at 11:00).
 assert.deepEqual((await api.listHistory({from:'2026-11-07T00:00:00Z',to:'2026-11-07T10:30:00Z',kind:['READING']})).data.revisions,[]);
});
test('fixture history rejects an unknown kind, and q with READING, as the API does',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});const window={from:'2026-11-07T00:00:00Z',to:FIXTURE_NOW};
 const fetcher=createFixtureFetch();
 for(const url of [`https://fixture.test/api/v1/events/${ROAD}/history?kind=BOGUS`,'https://fixture.test/api/v1/history?from=2026-11-07T00:00:00Z&to=2026-11-07T12:00:00Z&kind=CHANGE&kind=BOGUS','https://fixture.test/api/v1/history?from=2026-11-07T00:00:00Z&to=2026-11-07T12:00:00Z&kind=REVISION_KIND_UNSPECIFIED']){
  const response=await fetcher(url);assert.equal(response.status,400);
  const body=await response.json();assert.equal(body.codeName,'INVALID_ARGUMENT');assert.match(body.message,/^unknown kind: ".+" \(CHANGE or READING\)$/);
 }
 // Lowercase and comma-separated spellings are accepted, as by the API.
 assert.equal((await (await fetcher(`https://fixture.test/api/v1/events/${ROAD}/history?kind=change,reading`)).json()).revisions.length,3);
 await assert.rejects(api.listHistory({...window,q:'road',kind:['READING']}),badRequest(/q cannot be combined with kind=READING/));
 await assert.rejects(api.listHistory({...window,q:'road',kind:['CHANGE','READING']}),badRequest(/q cannot be combined with kind=READING/));
 const searched=await api.listHistory({...window,q:'relay',kind:['CHANGE']});assert(searched.data.revisions.length>0);assert(searched.data.revisions.every(r=>r.kind==='CHANGE'));
});
test('fixtures reject an unknown layer or status instead of answering an empty list',async()=>{
 const fetcher=createFixtureFetch();
 for(const [url,message] of [
  ['https://fixture.test/api/v1/events?layer=BOGUS','unknown layer: "BOGUS"'],
  ['https://fixture.test/api/v1/events?layer=MESH,bogus','unknown layer: "bogus"'],
  ['https://fixture.test/api/v1/events?layer=LAYER_UNSPECIFIED','unknown layer: "LAYER_UNSPECIFIED"'],
  ['https://fixture.test/api/v1/history?from=2026-11-07T00:00:00Z&to=2026-11-07T12:00:00Z&layer=BOGUS','unknown layer: "BOGUS"'],
  ['https://fixture.test/api/v1/events?status=BOGUS','unknown status: "BOGUS"'],
 ]){const response=await fetcher(url);assert.equal(response.status,400,url);assert.equal((await response.json()).message,message);}
 const api=createSierraClient({fetch:createFixtureFetch()});
 // A known layer with no fixture events is a true empty list; slugs and the mesh aliases still resolve.
 assert.deepEqual((await api.listEvents({layer:['ROAD_SEGMENT','SOURCE_HEALTH','CHAIN_CONTROL']})).data.events,[]);
 for(const spelling of ['mesh','mesh_node','network'])assert.equal((await (await fetcher(`https://fixture.test/api/v1/events?layer=${spelling}`)).json()).events.length,6,spelling);
 assert.equal((await api.listEvents({layer:['ROAD_INCIDENT'],status:['ACTIVE']})).data.events.length,1);
});
test('getEventSamples requests the samples route with an encoded id',async()=>{
 const urls:URL[]=[];const id='road:hwy 4/east?';
 const api=createSierraClient({fetch:async input=>{urls.push(new URL(String(input)));return Response.json({eventId:id,layer:'ROAD_SEGMENT',from:'2026-11-06T12:00:00Z',to:FIXTURE_NOW,coverage:{first:'2026-11-06T12:05:00Z',last:'2026-11-06T12:20:00Z',samples:2},bucketSeconds:0,gaps:[],road:[
  {at:'2026-11-06T12:05:00Z',samples:1,status:'OPEN',congestion:'CLEAR',durationMinutes:28,durationMinutesMin:28,durationMinutesMax:28,delayMinutes:1,delayMinutesMax:1},
  {at:'2026-11-06T12:20:00Z',samples:1,status:'CLOSED',congestion:'',durationMinutes:null,durationMinutesMin:null,durationMinutesMax:null,delayMinutes:null,delayMinutesMax:null}],weather:[]});}});
 const result=await api.getEventSamples(id,{from:'2026-11-06T12:00:00Z',to:FIXTURE_NOW});
 assert.equal(urls[0].pathname,'/api/v1/events/road%3Ahwy%204%2Feast%3F/samples');
 assert.equal(urls[0].searchParams.get('from'),'2026-11-06T12:00:00Z');assert.equal(urls[0].searchParams.get('to'),FIXTURE_NOW);
 assert.equal(urls[0].searchParams.has('geometryFormat'),false);
 assert.equal(result.data.eventId,id);assert.equal(result.data.bucketSeconds,0);assert.equal(result.data.coverage.samples,2);
 assert.equal(result.data.road[0].durationMinutes,28);assert.equal(result.data.road[1].durationMinutes,null,'a closed road has no travel time');
 await api.getEventSamples(id);assert.equal(urls[1].search,'');
 await api.getEventSamples(id,{maxPoints:100});assert.equal(urls[2].searchParams.get('maxPoints'),'100');
});
test('weather samples: a WEATHER event\'s points, decimals as reported and null for what was not',async()=>{
 const id='weather:bear-valley';
 const point=(over:Record<string,unknown>)=>({at:'2026-11-20T12:00:00Z',samples:3,conditions:[{weatherMain:'Snow',weatherDescription:'light snow',samples:3}],temperatureCelsius:-0.62,temperatureCelsiusMin:-0.9,temperatureCelsiusMax:-0.4,feelsLikeCelsius:-5.4,feelsLikeCelsiusMin:-5.9,humidityPercent:93,windSpeedKmh:16.56,windSpeedKmhMax:18.36,windDirectionDegrees:250,windGustKmhMax:null,visibilityKm:0.8,visibilityKmMin:0.6,rainMmPerHour:null,rainMmPerHourMax:null,snowMmPerHour:1.27,snowMmPerHourMax:1.5,...over});
 const body=(weather:unknown[])=>({eventId:id,layer:'WEATHER',from:'2026-11-20T00:00:00Z',to:FIXTURE_NOW,coverage:{first:'2026-11-20T12:00:00Z',last:'2026-11-20T12:10:00Z',samples:3},bucketSeconds:900,gaps:[],road:[],weather});
 const api=(weather:unknown[])=>createSierraClient({fetch:async()=>Response.json(body(weather))});
 const result=await api([point({})]).getEventSamples(id);
 const p=result.data.weather[0];
 assert.equal(result.data.layer,'WEATHER');assert.deepEqual(result.data.road,[]);
 assert.equal(p.temperatureCelsius,-0.62,'as reported, not the whole number /conditions serves');
 assert.equal(p.windGustKmhMax,null,'no gust reported is null, never 0');
 assert.equal(p.rainMmPerHour,null);assert.equal(p.snowMmPerHour,1.27);
 assert.equal(p.conditions[0].weatherMain,'Snow');
 await assert.rejects(api([point({temperatureCelsius:undefined})]).getEventSamples(id),'every member is present, null when unknown');
 await assert.rejects(createSierraClient({fetch:async()=>{const b:any=body([]);delete b.weather;return Response.json(b);}}).getEventSamples(id),'weather is required');
});
test('getMeshPath: the route between two sets of nodes, and found false is not an error',async()=>{
 const a='a'.repeat(64),b='b'.repeat(64),c='c'.repeat(64);const urls:URL[]=[];
 const node={name:'Synthetic',nodeType:'repeater',status:'ACTIVE',lastHeardAt:null,lastRelayedAt:null,location:null};
 const link={a,b:c,bestSnr:10,daysActive:1,firstSeen:'2026-11-20T00:00:00Z',lastSeen:'2026-11-20T01:00:00Z',observations:4};
 const body=(found:boolean)=>({found,from:[a],to:[b],window:'72h',generatedAt:FIXTURE_NOW,basis:'synthetic',linkCounts:{[a]:1,[b]:found?1:0},nodes:{[a]:node,[b]:node,[c]:node},
  path:found?{hops:2,nodes:[a,c,b],links:[link,{...link,a:c,b}]}:null,alternate:null});
 let found=true;
 const api=createSierraClient({fetch:async input=>{urls.push(new URL(String(input)));return Response.json(body(found));}});
 const hit=(await api.getMeshPath({from:a,to:b,window:'72h'})).data;
 assert.equal(urls[0].pathname,'/api/v1/mesh/path');assert.equal(urls[0].searchParams.get('from'),a);assert.equal(urls[0].searchParams.get('to'),b);
 assert.equal(hit.found,true);assert.deepEqual(hit.path?.nodes,[a,c,b]);assert.equal(hit.nodes[c].name,'Synthetic');
 found=false;
 const miss=(await api.getMeshPath({from:a,to:b})).data;
 assert.equal(miss.found,false);assert.equal(miss.path,null,'not observed, which is not "no path"');
});
test('fixture events keep no samples: the API\'s 404, not an invented series',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const notFound=(message:string)=>(e:unknown)=>e instanceof SierraApiError&&e.status===404&&e.codeName==='NOT_FOUND'&&e.message===message;
 await assert.rejects(api.getEventSamples(ROAD),notFound('events on the ROAD_INCIDENT layer keep no samples (ROAD_SEGMENT and WEATHER events do)'));
 await assert.rejects(api.getEventSamples(fixtureNodes[0].id),notFound('events on the MESH layer keep no samples (ROAD_SEGMENT and WEATHER events do)'));
 await assert.rejects(api.getEventSamples('road:nowhere'),notFound('unknown event: "road:nowhere"'));
 await assert.rejects(createSierraClient({fetch:createFixtureFetch({scenario:'unavailable'})}).getEventSamples(ROAD),e=>e instanceof SierraApiError&&e.status===503);
});
test('road.chains on a road_segment feature: a list, an empty list, or absent when not known',async()=>{
 const base=(await createSierraClient({fetch:createFixtureFetch()}).getMapLayer('ebbetts-pass','mesh_node')).data as any;
 const layer=(road:Record<string,unknown>)=>createSierraClient({fetch:async()=>Response.json({...base,features:[{type:'Feature',geometry:{type:'LineString',coordinates:[[-120.3,38.2],[-120.0,38.4]]},properties:{id:'road:hwy4-arnold-bearvalley',layer:'ROAD_SEGMENT',kind:'Road segment',severity:'INFO',severityRank:0,headline:'Hwy 4 — Arnold to Bear Valley',status:'OPEN',source:{id:'google',name:'Google Routes + Caltrans',attribution:'Google'},road:{roadId:'hwy4-arnold-bearvalley',...road}}}]})}).getMapLayer('ebbetts-pass','road_segment');
 const chain={level:'R2',eventId:'cc:hwy4:r2',headline:'Hwy 4 chains required, Mill Creek to Mount Reba Road (R2)',from:'Mill Creek',to:'Mount Reba Road',since:'2026-11-18T08:53:41-08:00',inferred:false};
 const chains=async(road:Record<string,unknown>)=>((await layer(road)).data.features[0]!.properties as any).road.chains;
 assert.deepEqual(await chains({chains:[chain]}),[chain]);
 assert.deepEqual(await chains({chains:[]}),[]);
 assert.equal(await chains({}),undefined);
 // A level this release does not know is passed through, not rejected.
 assert.equal((await chains({chains:[{...chain,level:'R4'}]}))[0].level,'R4');
});
test('roadSegment.chains on a monitored-road event: a list beside the status',async()=>{
 const base=(await createSierraClient({fetch:createFixtureFetch()}).getEvent(ROAD)).data as any;
 const road=(detail:Record<string,unknown>)=>createSierraClient({fetch:async()=>Response.json({...base,id:'road:hwy4-arnold-bearvalley',layer:'ROAD_SEGMENT',category:'chains',headline:'Hwy 4 Arnold to Bear Valley: open, chains required (R2)',roadIncident:undefined,roadSegment:{roadId:'hwy4-arnold-bearvalley',name:'Hwy 4',section:'Arnold to Bear Valley',status:'OPEN',beyond:[],causes:[],...detail}})}).getEvent('road:hwy4-arnold-bearvalley');
 const under=(await road({chains:[{level:'R2',eventId:'cc:hwy4:r2'},{level:'R1',eventId:'cc:hwy4:r1'}]})).data;
 assert.equal(under.roadSegment?.status,'OPEN','chains do not change the status');
 assert.deepEqual(under.roadSegment?.chains,[{level:'R2',eventId:'cc:hwy4:r2'},{level:'R1',eventId:'cc:hwy4:r1'}]);
 assert.equal(under.category,'chains');
 assert.deepEqual((await road({chains:[]})).data.roadSegment?.chains,[]);
 // Required since 0.12.0: every supported Grid sends it.
 await assert.rejects(road({}));
 // An entry is the two strings, and a level this release does not know is passed through.
 assert.equal((await road({chains:[{level:'R4',eventId:'cc:hwy4:r4'}]})).data.roadSegment?.chains?.[0]?.level,'R4');
 await assert.rejects(road({chains:[{level:'R2'}]}));
});
test('fields that were new in earlier releases are required: a response without one fails',async()=>{
 // Nothing is optional-because-new in this release (FIELDS_ADDED_SINCE_PREVIOUS_RELEASE is empty).
 await assert.rejects(recording(body=>{if('id' in body&&'layer' in body)delete body.subhead;}).api.getEvent(ROAD));
 await assert.rejects(recording(body=>{if('id' in body&&'layer' in body)delete body.readings;}).api.getEvent(ROAD));
 await assert.rejects(recording(body=>{for(const row of body.revisions??[])delete row.kind;}).api.getEventHistory(ROAD));
 const base=(await createSierraClient({fetch:createFixtureFetch()}).getEvent(ROAD)).data as any;
 const road=(detail:Record<string,unknown>)=>createSierraClient({fetch:async()=>Response.json({...base,roadIncident:undefined,roadSegment:{roadId:'r',name:'Hwy 4',section:'A to B',status:'CLOSED',beyond:[],...detail}})}).getEvent(ROAD);
 await assert.rejects(road({}));
 await assert.rejects(road({causes:[]}),'chains (0.11.0) is required');
 await assert.rejects(road({chains:[]}),'causes (0.8.0) is required');
 assert.deepEqual((await road({causes:[],chains:[]})).data.roadSegment?.causes,[]);
});

// --- 0.14.0: what the gateway radios heard, single packets, pushed telemetry ---
const SUMMIT=fixtureNodes[0].id,VALLEY=fixtureNodes[2].id,PINE=fixtureNodes[4].id,OUTSIDE=fixtureNodes[5].id;
test('getMeshDelivery: the default answer is the stored fixture, and query fields reach the URL as written',async()=>{
 const {api,urls}=recording();
 const answer=(await api.getMeshDelivery()).data;
 assert.equal(urls[0].pathname,'/api/v1/mesh/delivery');assert.equal(urls[0].search,'','no geometryFormat, nothing invented');
 assert.deepEqual(answer,schemas.zV1MeshDelivery.parse(fixtureData.meshDelivery),'hours, places and reach are derived exactly as stored');
 await api.getMeshDelivery({from:'2026-11-06T12:00:00Z',to:FIXTURE_NOW,place:'arnold',bucket:'WINDOW',radiusKm:15});
 assert.deepEqual(Object.fromEntries(urls[1].searchParams),{from:'2026-11-06T12:00:00Z',to:FIXTURE_NOW,place:'arnold',bucket:'WINDOW',radiusKm:'15'});
});
test('getMeshDelivery: an unknown share is null, a real zero is 0, and a radio that was not listening has no bucket',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const {receivers,minComparedPackets}=(await api.getMeshDelivery()).data;
 assert.deepEqual(receivers.map(x=>x.id),[SUMMIT,VALLEY,PINE,OUTSIDE]);
 const hour=(id:string,start:string)=>receivers.find(x=>x.id===id)!.buckets.find(x=>x.start===start);
 // 08:00: two radios listened and heard nothing in common. The one compared against 20 packets has a share of 0; the one compared against 10 has none.
 const outside=hour(OUTSIDE,'2026-11-07T08:00:00Z')!,summit=hour(SUMMIT,'2026-11-07T08:00:00Z')!;
 assert.equal(outside.otherPackets,minComparedPackets);assert.equal(outside.shareHeard,0);
 assert.equal(summit.otherPackets,10);assert.equal(summit.sharedPackets,0);assert.equal(summit.shareHeard,null,'under the minimum: unknown, not 0');
 assert.equal(hour(VALLEY,'2026-11-07T08:00:00Z'),undefined,'not listening is an absent bucket, not a bucket of zeros');
 // 10:00: it listened too briefly for the hour to count. The bucket is there, the share is not.
 const brief=hour(VALLEY,'2026-11-07T10:00:00Z')!;
 assert.equal(brief.hours,1);assert.equal(brief.hoursCounted,0);assert.equal(brief.otherReceivers,0);assert.equal(brief.shareHeard,null);
 // A radio in scope with nothing in the window is listed, with when it last had an hour on record.
 const pine=receivers.find(x=>x.id===PINE)!;assert.deepEqual(pine.buckets,[]);assert.equal(pine.lastHeardHour,'2026-11-03T04:00:00Z');
 for(const receiver of receivers)for(const b of receiver.buckets)assert.equal(b.shareHeard,b.otherPackets>=minComparedPackets?b.sharedPackets/b.otherPackets:null);
});
test('getMeshDelivery: longer buckets sum the hours and divide; they never average the shares',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const hourly=(await api.getMeshDelivery()).data,window=(await api.getMeshDelivery({bucket:'WINDOW'})).data,daily=(await api.getMeshDelivery({bucket:'DAY'})).data;
 assert.equal(window.bucket,'WINDOW');assert.equal(daily.bucket,'DAY');
 for(const receiver of hourly.receivers){
  const whole=window.receivers.find(x=>x.id===receiver.id)!.buckets;
  if(!receiver.buckets.length){assert.deepEqual(whole,[]);continue;}
  const sum=(pick:(b:typeof receiver.buckets[number])=>number)=>receiver.buckets.reduce((n,b)=>n+pick(b),0);
  assert.equal(whole.length,1);assert.equal(whole[0].start,window.from);
  assert.equal(whole[0].otherPackets,sum(b=>b.otherPackets));assert.equal(whole[0].sharedPackets,sum(b=>b.sharedPackets));assert.equal(whole[0].hours,sum(b=>b.hours));
  assert.equal(whole[0].shareHeard,sum(b=>b.sharedPackets)/sum(b=>b.otherPackets));
 }
 // Summit's 08:00 hour had no share by itself; its packets still count in the window.
 const summit=window.receivers.find(x=>x.id===SUMMIT)!.buckets[0];
 assert.equal(summit.shareHeard,193/238);assert.equal(summit.otherReceivers,1,'the fewest it was compared with');assert.equal(summit.hoursCompared,6);
 // UTC days, none starting before the window does.
 assert.deepEqual(daily.receivers.find(x=>x.id===SUMMIT)!.buckets.map(x=>x.start),['2026-11-06T12:00:00Z','2026-11-07T00:00:00Z']);
 assert.deepEqual(daily.activity.map(x=>x.hours),[2,4]);
});
test('getMeshDelivery: origin classes add up to the flooded packets, and are null until classed',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const classes=(o:{channel:object,direct:object,other:object,notClassed:number})=>[o.channel,o.direct,o.other].flatMap(x=>Object.values(x) as number[]).reduce((n,x)=>n+x,0)+o.notClassed;
 const hourly=(await api.getMeshDelivery()).data.activity;
 assert.equal(hourly.length,6);
 for(const bucket of hourly.slice(0,5)){assert(bucket.origin);assert.equal(classes(bucket.origin),bucket.floodPackets);assert.equal(bucket.origin.notClassed,0);}
 assert.equal(hourly[5].origin,null,'the newest hour is not classed yet: unknown, not zeros');assert.equal(hourly[5].floodPackets,66);
 // In a longer bucket the unclassed hour's packets are notClassed, which is not the class `unknown`.
 const whole=(await api.getMeshDelivery({bucket:'WINDOW'})).data.activity[0];
 assert(whole.origin);assert.equal(whole.origin.notClassed,66);assert.equal(classes(whole.origin),whole.floodPackets);assert.equal(whole.floodPackets,352);
 assert.equal(whole.origin.channel.unknown,16);
 // A window that holds only the unclassed hour has no origin at all.
 assert.equal((await api.getMeshDelivery({from:'2026-11-07T11:00:00Z',to:FIXTURE_NOW,bucket:'WINDOW'})).data.activity[0].origin,null);
});
test('getMeshDelivery: a place keeps its radios and gives a range, never one share',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const area=(await api.getMeshDelivery({place:'ebbetts-pass',bucket:'WINDOW'})).data;
 assert.deepEqual(area.scope,{kind:'ATTACHED',radiusKm:null});
 assert.deepEqual(area.receivers.map(x=>x.id),[SUMMIT,VALLEY,PINE],'the radio outside the area is not listed');
 assert.equal(area.places.length,1);assert.equal(area.places[0].place,'ebbetts-pass');
 assert.deepEqual(area.places[0].buckets,[{start:'2026-11-06T12:00:00Z',receivers:2,shareHeardBest:193/238,shareHeardWorst:88/189,hoursCounted:6,hoursCompared:4,otherReceivers:1,packetsCompared:189}]);
 assert.equal(area.activity[0].floodPackets,352,'activity stays network-wide');
 // A town takes the radios within radiusKm of it: 10 km by default, and the answer says which was used.
 const town=(await api.getMeshDelivery({place:'arnold',bucket:'WINDOW'})).data;
 assert.deepEqual(town.scope,{kind:'RADIUS',radiusKm:10});assert.deepEqual(town.receivers.map(x=>x.id),[VALLEY,PINE]);
 assert.equal(town.places[0].buckets[0].shareHeardBest,town.places[0].buckets[0].shareHeardWorst,'one radio with a share: best equals worst');
 assert.deepEqual((await api.getMeshDelivery({place:'arnold',radiusKm:15})).data.receivers.map(x=>x.id),[SUMMIT,VALLEY,PINE]);
 // An hour in which no radio of the place has a share: the range is null and the counts beside it are 0.
 const quiet=(await api.getMeshDelivery({place:'arnold',from:'2026-11-07T10:00:00Z',to:'2026-11-07T11:00:00Z'})).data.places[0].buckets;
 assert.deepEqual(quiet,[{start:'2026-11-07T10:00:00Z',receivers:0,shareHeardBest:null,shareHeardWorst:null,hoursCounted:0,hoursCompared:0,otherReceivers:0,packetsCompared:0}]);
 await assert.rejects(api.getMeshDelivery({place:'nowhere'}),e=>e instanceof SierraApiError&&e.status===404);
});
test('getMeshDelivery: radio checks give a share only on enough known outcomes and a sender that was ever recorded',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const {reach,minReachChecks}=(await api.getMeshDelivery()).data;
 const pair=(sender:string,receiver:string)=>reach.find(x=>x.sender===sender&&x.receiver===receiver)!;
 const heard=pair(SUMMIT,VALLEY);assert.equal(heard.shareDelivered,0.75);assert.equal(heard.checks,heard.heard+heard.missed+heard.unknown);assert.equal(heard.medianHops,1);assert.equal(heard.medianDelayMs,1800);
 const few=pair(SUMMIT,OUTSIDE);assert(few.heard+few.missed<minReachChecks);assert.equal(few.unknown,3);assert.equal(few.shareDelivered,null,'unknown outcomes are not misses');assert.equal(few.medianHops,null);assert.equal(few.medianDelayMs,null);
 const never=pair(OUTSIDE,SUMMIT);assert.equal(never.senderEvidence,'EVIDENCE_NEVER');assert.equal(never.missed,3);assert.equal(never.shareDelivered,null,'never 0% for a sender no radio ever recorded');
 // With a place, a pair is listed when either radio is in scope, and says which.
 // One row per ordered pair of listed radios whose sender sent a check; a radio that was not listening is all unknown, never missed.
 assert.deepEqual(reach.map(x=>[x.sender,x.receiver]),[[SUMMIT,VALLEY],[SUMMIT,PINE],[SUMMIT,OUTSIDE],[OUTSIDE,SUMMIT],[OUTSIDE,VALLEY],[OUTSIDE,PINE]]);
 for(const row of reach){assert.equal(row.checks,row.heard+row.missed+row.unknown);assert.equal(row.checks,row.sender===SUMMIT?4:3,'every receiver is measured against the same checks');}
 for(const row of reach.filter(x=>x.receiver===PINE)){assert.equal(row.unknown,row.checks);assert.equal(row.missed,0);assert.equal(row.shareDelivered,null);}
 assert.equal(pair(OUTSIDE,VALLEY).shareDelivered,null,'EVIDENCE_NEVER is a property of the sender: null on each of its rows');
 const scoped=(await api.getMeshDelivery({place:'ebbetts-pass'})).data.reach;
 assert.equal(scoped.length,6);assert.deepEqual(scoped.map(x=>[x.senderInScope,x.receiverInScope]),[[true,true],[true,true],[true,false],[false,true],[false,true],[false,true]]);
 // A town whose radius holds neither sender still lists the pairs that end at one of its radios.
 assert.deepEqual((await api.getMeshDelivery({place:'arnold'})).data.reach.map(x=>[x.sender,x.receiver,x.senderInScope,x.receiverInScope]),[[SUMMIT,VALLEY,false,true],[SUMMIT,PINE,false,true],[OUTSIDE,VALLEY,false,true],[OUTSIDE,PINE,false,true]]);
});
test('getMeshDelivery: nothing reporting, a record that is behind, a cut answer and an outage are four different answers',async()=>{
 const at=(scenario:'empty'|'stale'|'partial'|'unavailable')=>createSierraClient({fetch:createFixtureFetch({scenario})});
 const empty=(await at('empty').getMeshDelivery()).data;
 assert.deepEqual(empty.stream,{lastReceivedAt:null,rolledUpThrough:null});assert.equal(empty.to,empty.from,'nothing in the window is covered');
 assert.deepEqual([empty.receivers,empty.places,empty.activity,empty.reach],[[],[],[],[]]);
 const stale=(await at('stale').getMeshDelivery()).data;
 assert.equal(stale.stream.rolledUpThrough,'2026-11-05T12:00:00Z');assert.equal(stale.to,stale.from);assert.deepEqual(stale.activity,[]);
 assert.equal(stale.receivers.length,4,'the radios are still listed');assert(stale.receivers.every(x=>x.buckets.length===0),'hours missing, not hours in which little was heard');
 assert.equal(stale.receivers[0].lastHeardHour,'2026-11-05T11:00:00Z');
 const partial=(await at('partial').getMeshDelivery()).data;
 assert.equal(partial.truncated,true);assert.equal(partial.to,'2026-11-07T09:00:00Z','the whole hour the answer stops at');assert.equal(partial.activity.length,3);
 await assert.rejects(at('unavailable').getMeshDelivery(),e=>e instanceof SierraApiError&&e.status===503&&e.codeName==='UNAVAILABLE');
 // The answer of a Grid whose relay does not report yet, with the timestamps the API writes (nanoseconds on the packet list).
 const off=createSierraClient({fetch:async input=>Response.json(String(input).includes('/packets')
  ?{from:'2026-11-06T12:00:00.862755752Z',to:'2026-11-07T12:00:00.862755752Z',keptSince:null,packets:[],truncated:false,nextBefore:'',scanLimited:false,scope:{kind:'ALL',radiusKm:null}}
  :{from:'2026-11-06T12:00:00Z',to:'2026-11-06T12:00:00Z',bucket:'HOUR',minListeningSeconds:1200,minComparedPackets:20,minReachChecks:3,stream:{lastReceivedAt:null,rolledUpThrough:null},truncated:false,scope:{kind:'ALL',radiusKm:null},receivers:[],places:[],activity:[],reach:[]})});
 assert.equal((await off.getMeshDelivery()).data.stream.rolledUpThrough,null);
 const list=(await off.listMeshPackets()).data;assert.equal(list.from,'2026-11-06T12:00:00.862755752Z','delivered as written');assert.equal(list.keptSince,null);
});
test('getMeshDelivery and listMeshPackets refuse what the API refuses',async()=>{
 const fetcher=createFixtureFetch();const status=async(path:string)=>(await fetcher('https://fixture.test/api/v1/mesh/'+path)).status;
 assert.equal(await status('delivery?bucket=hour'),400,'lower case is refused');assert.equal(await status('delivery?bucket=HOUR'),200);assert.equal(await status('delivery?bucket=3'),200,'the enum number');assert.equal(await status('delivery?bucket=9'),400);
 assert.equal(await status('delivery?from=2026-10-20T00:00:00Z&bucket=HOUR'),400,'HOUR answers at most 7 days');assert.equal(await status('delivery?from=2026-10-20T00:00:00Z'),200);
 assert.equal(await status('delivery?from=2026-10-01T00:00:00Z'),400,'at most 31 days');assert.equal(await status('delivery?radiusKm=51'),400);
 assert.equal((await (await fetcher('https://fixture.test/api/v1/mesh/delivery?from=2026-10-20T00:00:00Z')).json()).bucket,'DAY','DAY over 72 hours when not asked');
 assert.equal(await status('packets?kind=advert'),400);assert.equal(await status('packets?kind=ADVERT'),200);assert.equal(await status('packets?limit=-1'),400);assert.equal(await status('packets?from=2026-11-07T12:00:00Z&to=2026-11-07T00:00:00Z'),400);
});
test('listMeshPackets: newest first, the header only, and nextBefore until the list is not truncated',async()=>{
 const {api,urls}=recording();
 const page=(await api.listMeshPackets()).data;
 assert.equal(urls[0].pathname,'/api/v1/mesh/packets');assert.equal(urls[0].search,'');
 assert.deepEqual(page.packets.map(x=>x.hash),['a1','a7','b2','c3','86','f6','97','d4'].map(x=>x.repeat(8)),'the last 24 hours, newest first');
 assert.equal(page.truncated,false);assert.equal(page.nextBefore,'');assert.equal(page.scanLimited,false);assert.equal(page.keptSince,'2026-10-31T12:00:00Z');
 assert.deepEqual(Object.keys(page.packets[0]).sort(),['check','copiesCapped','firstHeardAt','firstHops','hash','kind','maxHops','message','receivers','route','sender'],'the header, and of the content only `sender` and `message`');
 // A packet that was not flooded has no hops to give: null, never 0 (0 is "every copy straight from the sender").
 const direct=page.packets[7];assert.equal(direct.route,'NOT_FLOODED');assert.equal(direct.maxHops,null);assert.equal(page.packets[0].maxHops,2);
 // Only a radio check names its sending radio.
 assert.deepEqual(page.packets.map(x=>x.check?.sender?.id??null),[null,null,null,SUMMIT,null,null,null,null]);assert.equal(page.packets[3].kind,'RADIO_CHECK');
 const old=(await api.listMeshPackets({from:'2026-10-01T00:00:00Z',kind:'CHANNEL_DATA',limit:10})).data;
 assert.deepEqual(Object.fromEntries(urls[1].searchParams),{from:'2026-10-01T00:00:00Z',kind:'CHANNEL_DATA',limit:'10'});
 assert.equal(old.from,old.keptSince,'the start moves up to where the raw record starts');assert.deepEqual(old.packets.map(x=>x.hash),['e5'.repeat(8)]);
 // place: packets a radio of the place recorded; receivers still counts every listed radio.
 const town=(await api.listMeshPackets({place:'arnold',from:'2026-11-01T00:00:00Z'})).data;
 assert.deepEqual(town.scope,{kind:'RADIUS',radiusKm:10});assert.deepEqual(town.packets.map(x=>x.hash.slice(0,2)),['a1','a7','b2','c3','f6']);assert.equal(town.packets[0].receivers,3);
 // Paging: a short page is not the end. Follow nextBefore with the same other parameters while truncated.
 const partial=createSierraClient({fetch:createFixtureFetch({scenario:'partial'})});const seen:string[]=[];let before:string|undefined;let pages=0;
 do{const {data}=await partial.listMeshPackets({from:'2026-11-01T00:00:00Z',before});seen.push(...data.packets.map(x=>x.hash));assert.equal(data.scanLimited,data.truncated);assert.equal(data.nextBefore==='',!data.truncated);before=data.nextBefore;pages++;}while(before);
 assert.equal(pages,5);assert.deepEqual(seen,['a1','a7','b2','c3','86','f6','97','d4','e5'].map(x=>x.repeat(8)),'nothing repeated, nothing skipped');
 const two=(await api.listMeshPackets({limit:2})).data;assert.equal(two.truncated,true);assert.equal(two.scanLimited,false,'cut by limit, not by the scan');
 assert.deepEqual((await createSierraClient({fetch:createFixtureFetch({scenario:'empty'})}).listMeshPackets()).data.packets,[]);
 await assert.rejects(createSierraClient({fetch:createFixtureFetch({scenario:'unavailable'})}).listMeshPackets(),e=>e instanceof SierraApiError&&e.status===503);
});
test('getMeshPacket: who received it, who was listening and did not, and who cannot be said',async()=>{
 const {api,urls}=recording();
 const advert=(await api.getMeshPacket('a1'.repeat(8))).data;
 assert.equal(urls[0].pathname,'/api/v1/mesh/packets/a1a1a1a1a1a1a1a1');assert.equal(urls[0].search,'');
 assert.deepEqual(advert.packet,(await api.listMeshPackets()).data.packets[0],'the packet as the list gives it');
 assert.deepEqual(advert.copies.map(x=>[x.radio.id,x.hops,x.path.map(h=>h.prefix)]),[[SUMMIT,0,[]],[VALLEY,1,['2222']],[OUTSIDE,2,['2222','4444']]]);
 assert.equal(advert.copies[2].snr,-3.5);assert.equal(advert.copies[2].rssi,-112);assert.equal(advert.copies[0].timesHeard,2);
 assert.equal(advert.copies[1].path[0].node?.name,'Meadow Relay','a 2-byte prefix one known repeater carries is named');
 // Links never start at the sender; the end of a link at a receiving radio has no prefix.
 assert.deepEqual(advert.links.filter(x=>x.toReceiver).map(x=>[x.from.prefix,x.to.prefix,x.to.node?.id]),[['2222','',SUMMIT],['2222','',VALLEY],['4444','',OUTSIDE]]);
 assert.deepEqual(advert.notHeard,[]);assert.deepEqual(advert.unknown.map(x=>x.id),[PINE],'unknown is not missed');
 // 1-byte prefixes are never named, whatever candidates says; a late copy still counts as received.
 const text=(await api.getMeshPacket('b2'.repeat(8),{at:'2026-11-07T10:25:00Z'})).data;
 assert.equal(urls.at(-1)!.searchParams.get('at'),'2026-11-07T10:25:00Z');
 assert.deepEqual(text.copies[1].path.map(x=>[x.prefix,x.node,x.candidates]),[['22',null,1],['7e',null,0],['7e',null,0]]);
 assert.equal(text.copies[1].late,true);assert.equal(text.packet.receivers,2);assert.equal(text.links.filter(x=>x.samePrefix).length,1);
 assert.deepEqual(text.notHeard.map(x=>x.id),[SUMMIT]);
 // Not flooded: no hops on any copy (null), no path and no links.
 const direct=(await api.getMeshPacket('d4'.repeat(8))).data;assert.equal(direct.copies[0].hops,null);assert.deepEqual(direct.copies[0].path,[]);assert.deepEqual(direct.links,[]);
 // On a radio check the sending radio is in neither list.
 const check=(await api.getMeshPacket('c3'.repeat(8))).data;assert.equal(check.packet.check?.id,'fixture-check-1');
 assert(![...check.notHeard,...check.unknown,...check.copies.map(x=>x.radio)].some(x=>x.id===SUMMIT));
 // A hash nobody recorded, and a time that is not this packet's, are the API's 404; the hash is encoded into the path.
 const notFound=(e:unknown)=>e instanceof SierraApiError&&e.status===404&&e.codeName==='NOT_FOUND';
 await assert.rejects(api.getMeshPacket('0'.repeat(16)),notFound);await assert.rejects(api.getMeshPacket('b2'.repeat(8),{at:'2026-11-07T10:31:00Z'}),notFound);
 // An `at` that is not a time is a bad request, not an unknown packet.
 const bad=await createFixtureFetch()('https://fixture.test/api/v1/mesh/packets/'+'a1'.repeat(8)+'?at=yesterday');
 assert.equal(bad.status,400);assert.equal((await bad.json()).codeName,'INVALID_ARGUMENT');
 await assert.rejects(api.getMeshPacket('a/b?c'),notFound);assert.equal(urls.at(-1)!.pathname,'/api/v1/mesh/packets/a%2Fb%3Fc');
 await assert.rejects(createSierraClient({fetch:createFixtureFetch({scenario:'unavailable'})}).getMeshPacket('a1'.repeat(8)),e=>e instanceof SierraApiError&&e.status===503);
});
test('getMeshTelemetry: pushed readings sit beside the samples and keep their nulls; a reading says how it was got',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const meadow=(await api.getMeshTelemetry({node:fixtureNodes[1].publicKey})).data;
 assert.equal(meadow.pushed.length,4);assert.equal(meadow.pushedTruncated,false);
 assert.deepEqual(meadow.pushed.slice(0,2).map(x=>[x.at,x.batteryVolts,x.temperatureC]),[['2026-11-07T04:20:00Z',3.74,null],['2026-11-07T05:40:00Z',null,9.5]],'a push that did not carry a value says null');
 assert.equal(meadow.samples.length,9);assert.equal(meadow.coverage.samples,9,'pushes are not reads: coverage does not count them');assert.equal(meadow.cadenceSeconds,'3600','still a decimal string');
 assert(meadow.samples.every(x=>x.reading.how===''&&x.reading.readAt===null),'archived samples are reads; readAt is null there');
 assert.equal(meadow.samples[0].reading.packetsSent,'2000');
 // The window applies to pushes as it does to samples.
 assert.deepEqual((await api.getMeshTelemetry({node:fixtureNodes[1].publicKey,from:'2026-11-07T05:00:00Z',to:'2026-11-07T07:00:00Z'})).data.pushed.map(x=>x.at),['2026-11-07T05:40:00Z','2026-11-07T06:10:00Z']);
 const none=(await api.getMeshTelemetry({node:fixtureNodes[0].publicKey})).data;assert.deepEqual(none.pushed,[]);
 assert.deepEqual((await api.getMeshTelemetry({node:fixtureNodes[4].publicKey})).data.pushed,[],'no archive: an empty list, not a missing field');
 // On the node's event: a push or an "alive" answer reached the node at lastSuccessAt, but the values were read at readAt.
 const admin=async(i:number)=>(await api.getEvent(fixtureNodes[i].id)).data.mesh!.telemetry!.admin!;
 const read=await admin(0);assert.equal(read.how,'');assert.equal(read.readAt,read.lastSuccessAt);
 const pushed=await admin(1);assert.equal(pushed.how,'push');assert.equal(pushed.lastSuccessAt,'2026-11-07T11:30:00Z');assert.equal(pushed.readAt,'2026-11-07T11:00:00Z');
 const alive=await admin(3);assert.equal(alive.how,'alive');assert.equal(alive.readAt,null,'the monitor does not say: unknown, not lastSuccessAt');
 // A value of `how` newer than this SDK is delivered unchanged.
 const future=createSierraClient({fetch:async(input,init)=>{const body=await (await createFixtureFetch()(input,init)).json();body.mesh.telemetry.admin.how='relayed';return Response.json(body);}});
 assert.equal((await future.getEvent(fixtureNodes[0].id)).data.mesh!.telemetry!.admin!.how,'relayed');
});
test('getPlaceSummary: comms.meshHeard is a range over the place\'s radios, and null wherever it is not known',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const domains=(await api.getPlaceSummary('ebbetts-pass')).data.domains;
 assert.deepEqual(domains.filter(x=>x.meshHeard!==null).map(x=>x.domain),['comms']);
 assert.deepEqual(domains.find(x=>x.domain==='comms')!.meshHeard,{best:193/238,worst:88/189,receivers:2,hoursCounted:6,hoursCompared:4,comparedWith:1,packetsCompared:189,asOf:FIXTURE_NOW});
 const town=(await api.getPlaceSummary('arnold')).data.domains.find(x=>x.domain==='comms')!.meshHeard!;
 assert.equal(town.receivers,1);assert.equal(town.best,town.worst);assert.equal(town.best,88/189);
 for(const scenario of ['empty','stale','unavailable'] as const){
  const comms=(await createSierraClient({fetch:createFixtureFetch({scenario})}).getPlaceSummary('ebbetts-pass')).data.domains.find(x=>x.domain==='comms')!;
  assert.equal(comms.meshHeard,null,`${scenario}: no share is unknown, never a share of 0`);
 }
});
test('the fields 0.14.0 added are required: the Grid sends them on every answer',async()=>{
 const node=fixtureNodes[1];
 await assert.rejects(recording(body=>{delete body.pushed;}).api.getMeshTelemetry({node:node.publicKey}));
 await assert.rejects(recording(body=>{delete body.pushedTruncated;}).api.getMeshTelemetry({node:node.publicKey}));
 await assert.rejects(recording(body=>{delete body.samples[0].reading.how;}).api.getMeshTelemetry({node:node.publicKey}));
 await assert.rejects(recording(body=>{delete body.samples[0].reading.readAt;}).api.getMeshTelemetry({node:node.publicKey}),'null is sent; absent is not null');
 await assert.rejects(recording(body=>{delete body.mesh.telemetry.admin.how;}).api.getEvent(node.id));
 await assert.rejects(recording(body=>{delete body.domains[0].meshHeard;}).api.getPlaceSummary('ebbetts-pass'));
 // Every member of a delivery bucket and of a packet copy is present, null when unknown.
 await assert.rejects(recording(body=>{delete body.receivers[0].buckets[0].shareHeard;}).api.getMeshDelivery());
 await assert.rejects(recording(body=>{delete body.activity[0].origin;}).api.getMeshDelivery());
 await assert.rejects(recording(body=>{delete body.packets[0].maxHops;}).api.listMeshPackets());
 await assert.rejects(recording(body=>{delete body.copies[0].hops;}).api.getMeshPacket('a1'.repeat(8)));
});

// --- 0.15.0: public channel messages, heard-from, advert reach ---
const MEADOW=fixtureNodes[1].id,RIDGE=fixtureNodes[3].id;
test('listMeshPackets: firstHops, an advert\'s sender, a public message, and the channel and hasMessage filters',async()=>{
 const {api,urls}=recording();
 const packets=(await api.listMeshPackets()).data.packets;const by=(hash:string)=>packets.find(x=>x.hash===hash.repeat(8))!;
 // firstHops is the earliest copy's hops, which is not maxHops; null when that copy was not flooded (0 is "straight from the sender").
 assert.deepEqual(packets.map(x=>[x.firstHops,x.maxHops]),[[0,2],[0,1],[1,3],[1,1],[2,2],[0,1],[1,3],[null,null]]);
 for(const packet of packets)assert.equal((await api.getMeshPacket(packet.hash,{at:packet.firstHeardAt})).data.copies[0].hops,packet.firstHops,'the hops of the first entry of the detail\'s copies');
 // sender: only on an advert of a node the Grid serves. An advert of any other node, and every other kind, says null.
 assert.equal(by('a7').sender?.id,RIDGE);assert.equal(by('d4').sender?.id,MEADOW);assert.equal(by('a1').kind,'ADVERT');assert.equal(by('a1').sender,null);
 assert(packets.filter(x=>x.kind!=='ADVERT').every(x=>x.sender===null));
 // message: only a text heard on a published public channel. A channel text of any other channel is listed without it.
 assert.deepEqual(packets.filter(x=>x.message).map(x=>x.hash.slice(0,2)),['b2','86','f6']);
 assert.equal(by('97').kind,'CHANNEL_TEXT');assert.equal(by('97').message,null,'its text is not held');
 assert.deepEqual(by('f6').message,{channel:'Public',senderName:'Demo Base',text:'Synthetic message: radio test from the demo base',sentAt:'2024-01-01T00:00:12Z',corroboratedBy:2});
 const only=(await api.listMeshPackets({hasMessage:true})).data.packets;
 assert.equal(urls.at(-1)!.searchParams.get('hasMessage'),'true');assert.deepEqual(only.map(x=>x.hash.slice(0,2)),['b2','86','f6']);
 // channel implies hasMessage, and `#` is encoded into the URL.
 const trail=(await api.listMeshPackets({channel:'#fixture-trail'})).data.packets;
 assert.match(urls.at(-1)!.search,/channel=%23fixture-trail/);assert.deepEqual(trail.map(x=>x.hash.slice(0,2)),['b2']);
 assert.deepEqual((await api.listMeshPackets({channel:'Public',kind:'ADVERT'})).data.packets,[]);
 await assert.rejects(api.listMeshPackets({channel:'#not-published'}),e=>e instanceof SierraApiError&&e.status===400&&e.codeName==='INVALID_ARGUMENT');
 // Required in 0.15.0: the Grid sends all three on every entry, null when there is nothing to say.
 for(const key of ['firstHops','message','sender'])await assert.rejects(recording(body=>{delete body.packets[0][key];}).api.listMeshPackets(),`${key} is required`);
 await assert.rejects(recording(body=>{delete body.packet.firstHops;}).api.getMeshPacket('a1'.repeat(8)));
});
test('listMeshMessages: text and name as typed, receivers are copies of the packet, corroboratedBy is who vouches for the wording',async()=>{
 const {api,urls}=recording();
 const list=(await api.listMeshMessages()).data;
 assert.equal(urls[0].pathname,'/api/v1/mesh/messages');assert.equal(urls[0].search,'');
 assert.deepEqual(list.channels,['Public','#fixture-trail']);assert.deepEqual(list.messages.map(x=>x.hash.slice(0,2)),['b2','86','f6'],'newest first');
 assert.equal(list.truncated,false);assert.equal(list.nextBefore,'');assert.equal(list.keptSince,'2026-10-31T12:00:00Z');
 const [trail,unvouched,base]=list.messages;
 // receivers counts radios with a copy of the packet; corroboratedBy counts the listed radios that reported this text. They are different figures.
 assert.equal(base.receivers.length,2);assert.equal(base.corroboratedBy,2);
 assert.equal(trail.receivers.length,2);assert.equal(trail.corroboratedBy,1,'two radios received the packet; the text rests on one gateway host');
 assert.equal(unvouched.receivers.length,1);assert.equal(unvouched.corroboratedBy,0,'0 is served, and is not "nobody received it"');
 // The name and the text are a stranger's, delivered exactly as written: nothing is escaped or stripped by the SDK.
 assert.equal(unvouched.senderName,'<b>Not A Ranger</b>');assert.equal(unvouched.text,'Synthetic message: a name is whatever was typed & proves nothing');
 // sentAt is the sender's clock, which can be wrong by any amount; firstHeardAt is when it was received.
 assert.equal(base.sentAt,'2024-01-01T00:00:12Z');assert.equal(base.firstHeardAt,'2026-11-07T09:10:00Z');
 // Each radio once, by its first copy, first to hear it first; a late copy is still received.
 assert.deepEqual(trail.receivers.map(x=>[x.radio.id,x.heardAt,x.hops,x.late]),[[VALLEY,'2026-11-07T10:20:00Z',1,false],[OUTSIDE,'2026-11-07T10:22:30Z',3,true]]);
 assert.equal(trail.firstHops,1);assert.equal(trail.maxHops,3);
 // A message is its packet: same hash, same text, and the detail says who was listening and has no copy.
 for(const message of list.messages){
  const detail=(await api.getMeshPacket(message.hash,{at:message.firstHeardAt})).data;
  assert.deepEqual(detail.packet.message,{channel:message.channel,senderName:message.senderName,text:message.text,sentAt:message.sentAt,corroboratedBy:message.corroboratedBy});
  assert.deepEqual(detail.copies.map(x=>[x.radio.id,x.hops]),message.receivers.map(x=>[x.radio.id,x.hops]));assert(message.receivers.length>0,'never empty');
 }
 await api.listMeshMessages({channel:'#fixture-trail',from:'2026-11-07T00:00:00Z',to:FIXTURE_NOW,place:'arnold',radiusKm:15,limit:10});
 assert.deepEqual(Object.fromEntries(urls.at(-1)!.searchParams),{channel:'#fixture-trail',from:'2026-11-07T00:00:00Z',to:FIXTURE_NOW,place:'arnold',radiusKm:'15',limit:'10'});
 assert.deepEqual((await api.listMeshMessages({channel:'Public'})).data.messages.map(x=>x.channel),['Public','Public']);
 // place: messages a radio of the place recorded; receivers still lists every listed radio.
 const area=(await api.listMeshMessages({place:'ebbetts-pass'})).data;
 assert.deepEqual(area.scope,{kind:'ATTACHED',radiusKm:null});assert.deepEqual(area.messages.map(x=>x.hash.slice(0,2)),['b2','f6']);assert.equal(area.messages[0].receivers[1].radio.id,OUTSIDE);
 await assert.rejects(api.listMeshMessages({channel:'#not-published'}),e=>e instanceof SierraApiError&&e.status===400);
 await assert.rejects(api.listMeshMessages({place:'nowhere'}),e=>e instanceof SierraApiError&&e.status===404);
});
test('listMeshMessages: pages by nextBefore; no channels, a quiet window and an outage are different answers',async()=>{
 const partial=createSierraClient({fetch:createFixtureFetch({scenario:'partial'})});const seen:string[]=[];let before:string|undefined;let pages=0;
 do{const {data}=await partial.listMeshMessages({before});seen.push(...data.messages.map(x=>x.hash.slice(0,2)));assert.equal(data.nextBefore==='',!data.truncated);assert.equal(data.scanLimited,data.truncated);before=data.nextBefore;pages++;}while(before);
 assert.equal(pages,2);assert.deepEqual(seen,['b2','86','f6']);
 const api=createSierraClient({fetch:createFixtureFetch()});
 const one=(await api.listMeshMessages({limit:1})).data;assert.equal(one.truncated,true);assert.equal(one.scanLimited,false);assert.equal(one.messages.length,1);
 // A quiet window on a Grid that publishes channels: the channels are named, and no message is not proof of a quiet channel on the air.
 const quiet=(await api.listMeshMessages({from:'2026-11-07T00:00:00Z',to:'2026-11-07T06:00:00Z'})).data;assert.deepEqual(quiet.messages,[]);assert.equal(quiet.channels.length,2);
 // A Grid that publishes no channel says so: `channels` is empty and asking for any channel is refused.
 const off=createSierraClient({fetch:createFixtureFetch({scenario:'empty'})});
 const none=(await off.listMeshMessages()).data;assert.deepEqual(none.channels,[]);assert.deepEqual(none.messages,[]);assert.equal(none.keptSince,null);
 await assert.rejects(off.listMeshMessages({channel:'Public'}),e=>e instanceof SierraApiError&&e.status===400);
 await assert.rejects(createSierraClient({fetch:createFixtureFetch({scenario:'unavailable'})}).listMeshMessages(),e=>e instanceof SierraApiError&&e.status===503);
 await assert.rejects(recording(body=>{delete body.messages[0].corroboratedBy;}).api.listMeshMessages());
 await assert.rejects(recording(body=>{delete body.channels;}).api.listMeshMessages());
});
test('getMeshHeardFrom: rows are prefixes, not nodes, and a radio\'s rows add up to its packets',async()=>{
 const {api,urls}=recording();
 const answer=(await api.getMeshHeardFrom()).data;
 assert.equal(urls[0].pathname,'/api/v1/mesh/heard-from');assert.equal(urls[0].search,'','the default window, which is the answer the Grid keeps');
 assert.equal(answer.from,'2026-11-06T12:00:00Z');assert.equal(answer.to,FIXTURE_NOW);assert.equal(answer.windowShortened,false);
 assert.deepEqual(answer.radios.map(x=>x.radio.id),[SUMMIT,VALLEY,OUTSIDE],'a listed radio with nothing recorded (Pine) is absent, which is not "hears nobody"');
 for(const radio of answer.radios){
  assert.equal(radio.packets,radio.heardFrom.reduce((n,x)=>n+x.packets,0));assert.equal(radio.copies,radio.heardFrom.reduce((n,x)=>n+x.copies,0));assert.equal(radio.rows,radio.heardFrom.length);assert.equal(radio.truncated,false);
  assert(radio.heardFrom.filter(x=>x.fromSender).length<=1);
  for(const row of radio.heardFrom){
   assert.equal(row.fromSender,row.prefix==='');assert(row.copies>=row.packets);
   // Named only where the packet route would name the hop: 2 bytes or more and exactly one known node. An inference.
   if(row.node){assert(row.prefix.length>=4);assert.equal(row.candidates,1);assert(row.node.id.startsWith('meshcore:'+row.prefix));}
   if(row.prefix.length===2)assert.equal(row.node,null,'a 1-byte prefix is never a node, whatever candidates says');
  }
 }
 const summit=answer.radios[0];
 // Copies with no hops came from the packets' own senders, taken together: one row, no node, no prefix.
 assert.deepEqual(summit.heardFrom[0],{prefix:'',fromSender:true,node:null,candidates:0,packets:3,copies:3,lastHeardAt:'2026-11-07T11:40:00.120Z',snrMedian:11.5,rssiMedian:-84});
 // A packet counts on the row of its first copy; its repeat through a repeater is a copy on that repeater's row.
 const meadow=summit.heardFrom[1];assert.equal(meadow.node?.name,'Meadow Relay');assert.equal(meadow.packets,2);assert.equal(meadow.copies,3);
 // The same mesh can show a repeater under several prefixes, and a prefix nobody known carries.
 assert.deepEqual(answer.radios[1].heardFrom.map(x=>[x.prefix,x.node?.id??null,x.candidates]),[['2222',MEADOW,1],['',null,0],['22',null,1]]);
 assert.deepEqual(answer.radios[2].heardFrom.map(x=>[x.prefix,x.candidates]),[['4444',1],['7e',0],['7e7e',0]]);
 // Bounds move down to the hour; the answer says what it covered.
 const window=(await api.getMeshHeardFrom({from:'2026-11-07T09:30:00Z',to:'2026-11-07T11:59:00Z',place:'ebbetts-pass'})).data;
 assert.deepEqual(Object.fromEntries(urls.at(-1)!.searchParams),{from:'2026-11-07T09:30:00Z',to:'2026-11-07T11:59:00Z',place:'ebbetts-pass'});
 assert.equal(window.from,'2026-11-07T09:00:00Z');assert.equal(window.to,'2026-11-07T11:00:00Z');assert.deepEqual(window.scope,{kind:'ATTACHED',radiusKm:null});
 assert.deepEqual(window.radios.map(x=>[x.radio.id,x.packets]),[[VALLEY,4],[SUMMIT,2]]);
 // When the radios recorded more than one request reads, whole hours are dropped from the old end and the answer says so.
 const cut=(await createSierraClient({fetch:createFixtureFetch({scenario:'partial'})}).getMeshHeardFrom()).data;
 assert.equal(cut.windowShortened,true);assert.equal(cut.from,'2026-11-07T00:00:00Z');assert.equal(cut.radios.find(x=>x.radio.id===SUMMIT)!.packets,4);
 assert.deepEqual((await createSierraClient({fetch:createFixtureFetch({scenario:'empty'})}).getMeshHeardFrom()).data.radios,[]);
 await assert.rejects(recording(body=>{delete body.radios[0].heardFrom[0].node;}).api.getMeshHeardFrom());
});
test('getMeshAdvertReach and getMeshReachOf: being heard, one way, and null hops when no copy said how far it came',async()=>{
 const {api,urls}=recording();
 const reach=(await api.getMeshAdvertReach()).data;
 assert.equal(urls[0].pathname,'/api/v1/mesh/advert-reach');assert.equal(urls[0].search,'');
 assert.equal(reach.radiosAsked,4);assert.equal(reach.totalNodes,2);assert.equal(reach.truncated,false);
 // Most radios first. Only adverts of nodes the Grid serves are counted: the advert whose sender is null is nobody's.
 assert.deepEqual(reach.nodes.map(x=>[x.node.id,x.radios,x.adverts,x.hopsMin]),[[RIDGE,2,1,0],[MEADOW,1,1,null]]);
 assert.equal(reach.nodes[1].hopsMin,null,'heard without being flooded: no copy said how far it came, which is not 0');
 const limited=(await api.getMeshAdvertReach({limit:1,place:'arnold',radiusKm:15})).data;
 assert.deepEqual(Object.fromEntries(urls.at(-1)!.searchParams),{limit:'1',place:'arnold',radiusKm:'15'});
 assert.equal(limited.truncated,true);assert.equal(limited.totalNodes,2);assert.equal(limited.nodes.length,1);assert.equal(limited.radiosAsked,3);assert.deepEqual(limited.scope,{kind:'RADIUS',radiusKm:15});
 assert.equal((await createSierraClient({fetch:createFixtureFetch({scenario:'partial'})}).getMeshAdvertReach()).data.windowShortened,true);
 // One node, radio by radio. `adverts` here and on advert-reach agree.
 const ridge=(await api.getMeshReachOf({node:RIDGE})).data;
 assert.equal(urls.at(-1)!.pathname,'/api/v1/mesh/reach-of');assert.equal(urls.at(-1)!.searchParams.get('node'),RIDGE);
 assert.equal(ridge.node.name,'Ridge Relay');assert.equal(ridge.adverts,reach.nodes[0].adverts);assert.equal(ridge.radiosAsked,4);assert.equal(ridge.advertsCapped,false);
 assert.deepEqual(ridge.radios.map(x=>[x.radio.id,x.adverts,x.hopsMin,x.hopsMedian,x.hopsMax]),[[SUMMIT,1,1,1,1],[VALLEY,1,0,0,0]]);
 // The bare 64-character key names the same node.
 assert.deepEqual((await api.getMeshReachOf({node:fixtureNodes[3].publicKey})).data,ridge);
 const meadow=(await api.getMeshReachOf({node:MEADOW})).data.radios[0];
 assert.deepEqual([meadow.hopsMin,meadow.hopsMedian,meadow.hopsMax],[null,null,null],'all three null together, never 0');
 // No radio recorded an advert of it: an empty list, which is not proof the node is out of reach.
 const summit=(await api.getMeshReachOf({node:SUMMIT})).data;assert.deepEqual(summit.radios,[]);assert.equal(summit.adverts,0);
 const capped=(await createSierraClient({fetch:createFixtureFetch({scenario:'partial'})}).getMeshReachOf({node:RIDGE})).data;
 assert.equal(capped.advertsCapped,true);assert.equal(capped.windowShortened,false,'one node\'s window is never shortened');
 await assert.rejects(api.getMeshReachOf({node:'not-a-key'}),e=>e instanceof SierraApiError&&e.status===400&&e.codeName==='INVALID_ARGUMENT');
 await assert.rejects(api.getMeshReachOf({node:'meshcore:'+'9'.repeat(64)}),e=>e instanceof SierraApiError&&e.status===404&&e.codeName==='NOT_FOUND');
 await assert.rejects(recording(body=>{delete body.radios[0].hopsMedian;}).api.getMeshReachOf({node:RIDGE}));
 await assert.rejects(recording(body=>{delete body.nodes[0].hopsMin;}).api.getMeshAdvertReach());
});
test('a summary refused under load is a 503 the caller can retry: retryAfter is the server\'s wait, and nothing retries by itself',async()=>{
 // What the API answers while as many summaries as it computes at once are running.
 let calls=0;
 const busy=createSierraClient({fetch:async()=>{calls++;return new Response(JSON.stringify({code:14,codeName:'UNAVAILABLE',message:'synthetic: the server is computing as many summaries as it does at once',details:[]}),{status:503,headers:{'Content-Type':'application/json','Retry-After':'7'}});}});
 for(const load of [()=>busy.getMeshHeardFrom(),()=>busy.getMeshAdvertReach(),()=>busy.getMeshReachOf({node:RIDGE})]){
  await assert.rejects(load(),e=>e instanceof SierraApiError&&e.status===503&&e.codeName==='UNAVAILABLE'&&e.retryAfter==='7'&&Number(e.retryAfter)===7);
 }
 assert.equal(calls,3,'one request each: the SDK never retries by itself');
 // A caller's retry: wait retryAfter seconds, ask again, and get the answer.
 let refused=true;const real=createFixtureFetch();
 const api=createSierraClient({fetch:async(input,init)=>{if(refused){refused=false;return new Response(JSON.stringify({code:14,codeName:'UNAVAILABLE',message:'synthetic',details:[]}),{status:503,headers:{'Retry-After':'0'}});}return real(input,init);}});
 // The documented recipe: the header's seconds when it is a finite number, a few seconds when it is absent (null) or an HTTP-date (NaN).
 const waitSeconds=(e:SierraApiError,fallback=5)=>{const s=Number(e.retryAfter);return e.retryAfter!==null&&Number.isFinite(s)&&s>=0?s:fallback;};
 const refusal=async(headers:Record<string,string>)=>{try{await createSierraClient({fetch:async()=>new Response('{}',{status:503,headers})}).getMeshHeardFrom();}catch(e){if(e instanceof SierraApiError)return e;}throw new Error('expected a 503');};
 const bare=await refusal({}),dated=await refusal({'Retry-After':'Fri, 11 Dec 2026 05:00:00 GMT'});
 assert.equal(bare.retryAfter,null);assert.equal(Number(bare.retryAfter),0,'why the unguarded recipe retries at once');assert.equal(waitSeconds(bare),5);
 assert(Number.isNaN(Number(dated.retryAfter)),'why the unguarded recipe never fires a sane timer');assert.equal(waitSeconds(dated),5);
 assert.equal(waitSeconds(await refusal({'Retry-After':'7'})),7);assert.equal(waitSeconds(await refusal({'Retry-After':'0'})),0);
 const retrying=async<R,>(load:()=>Promise<R>):Promise<R>=>{try{return await load();}catch(e){if(!(e instanceof SierraApiError)||e.status!==503)throw e;await new Promise(done=>setTimeout(done,waitSeconds(e)*1000));return load();}};
 assert.equal((await retrying(()=>api.getMeshHeardFrom())).data.radios.length,3);
 // The fixtures' outage answers the same way on the three routes.
 const down=createSierraClient({fetch:createFixtureFetch({scenario:'unavailable'})});
 for(const load of [()=>down.getMeshHeardFrom(),()=>down.getMeshAdvertReach(),()=>down.getMeshReachOf({node:RIDGE})])await assert.rejects(load(),e=>e instanceof SierraApiError&&e.status===503&&e.retryAfter==='5','the API\'s Retry-After on a refused summary');
 assert.equal((await createFixtureFetch({scenario:'unavailable'})('https://fixture.test/api/v1/mesh/delivery')).headers.get('Retry-After'),'1','every other outage keeps 1');
});

test('fixtures read a mesh window as the API does: the default start is 24 hours before the end asked for, then the end is brought back to now',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});const now=Date.parse(FIXTURE_NOW);const at=(hours:number)=>new Date(now+hours*3600000).toISOString().replace('.000Z','Z');
 // An end more than 24 hours ahead leaves nothing: 200, from == to, no rows. On every windowed route.
 const far={to:at(30)};
 const packets=(await api.listMeshPackets(far)).data;assert.equal(packets.from,at(6));assert.equal(packets.to,packets.from);assert.deepEqual(packets.packets,[]);
 const messages=(await api.listMeshMessages(far)).data;assert.equal(messages.to,messages.from);assert.deepEqual(messages.messages,[]);
 const delivery=(await api.getMeshDelivery(far)).data;assert.equal(delivery.from,at(6));assert.equal(delivery.to,delivery.from);assert.deepEqual(delivery.activity,[]);assert(delivery.receivers.every(x=>x.buckets.length===0));
 const heard=(await api.getMeshHeardFrom(far)).data;assert.equal(heard.to,heard.from);assert.deepEqual(heard.radios,[]);
 const adverts=(await api.getMeshAdvertReach(far)).data;assert.equal(adverts.to,adverts.from);assert.deepEqual(adverts.nodes,[]);
 const reach=(await api.getMeshReachOf({node:RIDGE,...far})).data;assert.equal(reach.to,reach.from);assert.deepEqual(reach.radios,[]);
 // An end 2 hours ahead is a 22 hour window (from 14:00 the day before), not the last 24 hours.
 const near=(await api.listMeshPackets({to:at(2)})).data;assert.equal(near.from,at(-22));assert.equal(near.to,FIXTURE_NOW);assert.equal(near.packets.length,8);
 const nearHeard=(await api.getMeshHeardFrom({to:at(2)})).data;assert.equal(nearHeard.from,at(-22));assert.equal(nearHeard.to,FIXTURE_NOW);
 // 13 hours ahead: the window starts at 01:00, after the 23:05 advert.
 assert.deepEqual((await api.listMeshPackets({to:at(13)})).data.packets.map(x=>x.hash.slice(0,2)),['a1','a7','b2','c3','86','f6','97']);
 assert.equal((await api.getMeshDelivery({to:at(13),bucket:'WINDOW'})).data.activity[0].hours,4);
 // A window wholly in the future is not an error either.
 const ahead=(await api.listMeshPackets({from:at(1),to:at(2)})).data;assert.equal(ahead.from,at(1));assert.equal(ahead.to,ahead.from);
 await assert.rejects(api.listMeshPackets({from:at(2),to:at(1)}),e=>e instanceof SierraApiError&&e.status===400);
});
test('fixtures refuse a time that is not an RFC 3339 date-time, as the API does',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 const refused=(e:unknown)=>e instanceof SierraApiError&&e.status===400&&e.codeName==='INVALID_ARGUMENT';
 for(const bad of ['2026-11-01','2026-11-01T00:00:00','2026-11-01T00:00Z','2026-11-01t00:00:00z','2026-11-01 00:00:00Z','yesterday']){
  for(const load of [()=>api.getMeshDelivery({from:bad}),()=>api.listMeshPackets({from:bad}),()=>api.listMeshPackets({to:bad}),()=>api.listMeshMessages({from:bad}),()=>api.getMeshHeardFrom({from:bad}),()=>api.getMeshAdvertReach({from:bad}),()=>api.getMeshReachOf({node:RIDGE,from:bad}),()=>api.getMeshPacket('a1'.repeat(8),{at:bad})])await assert.rejects(load(),refused,bad);
 }
 // An offset and fractional seconds are date-times.
 assert.equal((await api.listMeshPackets({from:'2026-11-06T04:00:00-08:00'})).data.from,'2026-11-06T12:00:00Z');
 assert.equal((await api.listMeshPackets({from:'2026-11-06T12:00:00.500Z'})).data.packets.length,8);
});
test('fixtures: an empty channel is no filter, and reach-of reads its node and ignores place as the API does',async()=>{
 const api=createSierraClient({fetch:createFixtureFetch()});
 // channel: '' is not "a channel that is not published" (400): it is no filter, and on packets it does not imply hasMessage.
 assert.equal((await api.listMeshMessages({channel:''})).data.messages.length,3);
 const packets=(await api.listMeshPackets({channel:''})).data.packets;assert.equal(packets.length,8);assert(packets.some(x=>x.message===null));
 // The key's hex in either case, bare or prefixed; the prefix itself in lower case only.
 const key=fixtureNodes[3].publicKey,ridge=(await api.getMeshReachOf({node:RIDGE})).data;
 assert.deepEqual((await api.getMeshReachOf({node:'meshcore:'+key.toUpperCase()})).data,ridge);
 for(const node of ['MESHCORE:'+key,'Meshcore:'+key])await assert.rejects(api.getMeshReachOf({node}),e=>e instanceof SierraApiError&&e.status===400&&e.codeName==='INVALID_ARGUMENT');
 // It asks every listed radio: a place, known or not, and a radius change nothing.
 const fetcher=createFixtureFetch();
 for(const extra of ['&place=nowhere','&place=arnold','&radiusKm=99']){const response=await fetcher('https://fixture.test/api/v1/mesh/reach-of?node='+key+extra);assert.equal(response.status,200,extra);assert.deepEqual(await response.json(),ridge);}
 // Everywhere else an unknown place is still a 404.
 await assert.rejects(api.getMeshHeardFrom({place:'nowhere'}),e=>e instanceof SierraApiError&&e.status===404);
});
