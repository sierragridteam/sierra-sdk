// Type-level test, compiled (never run) by `pnpm check` through
// test/tsconfig.types.json. Response enums are open, request enums are closed:
// a caller cannot send a layer, status, kind or geometry format the API would
// answer with a 400, and an enum value read from a response cannot be passed
// back as a parameter without first being narrowed to a known one.
import {createSierraClient} from '../src/index.ts';
import type {EventQuery,HistoryQuery,MapLayer,SearchQuery,V1Event,V1Layer,V1Source,V1TimelineEntry} from '../src/index.ts';
import type * as T from '../src/generated/types.gen.ts';

type Equal<A,B>=(<X>()=>X extends A?1:2) extends (<X>()=>X extends B?1:2)?true:false;
const yes=<_T extends true>()=>{};
const no=<_T extends false>()=>{};

// Responses: any string is assignable, and the known values are still spelled out.
const layer:V1Layer='LAYER_FROM_THE_FUTURE';
const known:V1Layer='MESH';
const sourceId:V1Event['provenance']['sourceId']='source-from-the-future';
const kind:V1Source['kind']='SATELLITE';
const entry:V1TimelineEntry['kind']='TIMELINE_FROM_THE_FUTURE';
const severity:T.V1SummaryStats['highestSeverity']='CATASTROPHIC';
no<Equal<V1Layer,string>>(); // widened with `string & {}`, not collapsed to `string`
yes<'MESH' extends V1Layer?true:false>();
// @ts-expect-error a number is not an enum value
const wrong:V1Layer=7;
// Structural tags stay closed.
// @ts-expect-error GeoJSON geometry types are fixed
const geometry:T.MapGeometry['type']='Blob';

// Requests: closed unions.
type ElementOf<A>=A extends ReadonlyArray<infer E>?E:never;
no<string extends ElementOf<EventQuery['layer']>?true:false>();
no<string extends ElementOf<EventQuery['status']>?true:false>();
no<string extends NonNullable<EventQuery['severityMin']>?true:false>();
no<string extends NonNullable<EventQuery['geometryFormat']>?true:false>();
no<string extends ElementOf<HistoryQuery['layer']>?true:false>();
no<string extends ElementOf<SearchQuery['kind']>?true:false>();
no<string extends MapLayer?true:false>();
no<string extends NonNullable<NonNullable<T.GridServiceGetMeshDeliveryData['query']>['bucket']>?true:false>();
no<string extends NonNullable<NonNullable<T.GridServiceListMeshPacketsData['query']>['kind']>?true:false>();
// A bucket size or packet kind read from a response is open, like every response enum.
const bucketSize:T.V1MeshDelivery['bucket']='WEEK';
const packetKind:T.V1MeshPacket['kind']='BEACON';
const api=createSierraClient();
export const calls=[
 api.listEvents({layer:['MESH'],status:['ACTIVE'],geometryFormat:'OBJECT'}),
 // @ts-expect-error unknown layer
 api.listEvents({layer:['LAYER_FROM_THE_FUTURE']}),
 // @ts-expect-error unknown status
 api.listEvents({status:['STATUS_FROM_THE_FUTURE']}),
 // @ts-expect-error unknown geometry format
 api.getEvent('id',{geometryFormat:'WKT'}),
 // @ts-expect-error a response layer is not a request layer until narrowed
 api.listEvents({layer:[layer]}),
 // @ts-expect-error unknown search kind
 api.search({q:'x',kind:['PLANET']}),
 // @ts-expect-error unknown place kind
 api.listPlaces({kind:'PLANET'}),
 api.getEventHistory('id',{kind:['CHANGE','READING']}),
 // @ts-expect-error unknown revision kind
 api.getEventHistory('id',{kind:['REVISION_FROM_THE_FUTURE']}),
 // @ts-expect-error unknown revision kind
 api.listHistory({from:'2026-11-06T00:00:00Z',to:'2026-11-07T00:00:00Z',kind:['REVISION_FROM_THE_FUTURE']}),
 api.getMeshDelivery({bucket:'WINDOW',place:'ebbetts-pass',radiusKm:10}),
 // @ts-expect-error unknown bucket size (lower case is refused by the API)
 api.getMeshDelivery({bucket:'hour'}),
 api.listMeshPackets({kind:'RADIO_CHECK',limit:100,before:'opaque'}),
 // @ts-expect-error unknown packet kind
 api.listMeshPackets({kind:'DIRECT_TEXT'}),
 api.getMeshPacket('a1a1a1a1a1a1a1a1',{at:'2026-11-07T11:40:00Z'}),
 api.listMeshPackets({channel:'#fire',hasMessage:true}),
 api.listMeshMessages({channel:'Public',limit:50,before:'opaque',place:'arnold',radiusKm:10}),
 // @ts-expect-error messages are text only: there is no kind filter
 api.listMeshMessages({kind:'CHANNEL_TEXT'}),
 api.getMeshHeardFrom({place:'ebbetts-pass'}),
 api.getMeshAdvertReach({limit:10}),
 api.getMeshReachOf({node:'meshcore:'+'1'.repeat(64)}),
 // @ts-expect-error the node is required, though the API's description declares the parameter optional
 api.getMeshReachOf({}),
 // @ts-expect-error reach-of asks every listed radio: it takes no place
 api.getMeshReachOf({node:'1'.repeat(64),place:'arnold'}),
 // @ts-expect-error the hash is required
 api.getMeshPacket(),
 api.getMapLayer('ebbetts-pass','mesh_node'),
 // @ts-expect-error unknown map layer
 api.getMapLayer('ebbetts-pass','layer_from_the_future'),
];
export const values=[known,sourceId,kind,entry,severity,wrong,geometry,bucketSize,packetKind];
