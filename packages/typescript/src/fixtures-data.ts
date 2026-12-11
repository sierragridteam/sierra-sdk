// Generated from fixtures/scenarios.json by scripts/sync-fixtures.mjs
export const fixtureData = {
  "now": "2026-11-07T12:00:00Z",
  "places": [
    {
      "geometry": {
        "bbox": {
          "minLat": 38.15,
          "maxLat": 38.35,
          "minLng": -120.44999999999999,
          "maxLng": -120.25
        },
        "centroid": {
          "lat": 38.25,
          "lng": -120.35
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.35,
            38.25
          ]
        }
      },
      "id": "area:ebbetts-pass",
      "kind": "AREA",
      "name": "Ebbetts Pass",
      "parentId": "",
      "slug": "ebbetts-pass"
    },
    {
      "geometry": {
        "bbox": {
          "minLat": 38.05,
          "maxLat": 38.25,
          "minLng": -120.6,
          "maxLng": -120.4
        },
        "centroid": {
          "lat": 38.15,
          "lng": -120.5
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.5,
            38.15
          ]
        }
      },
      "id": "county:calaveras-county",
      "kind": "COUNTY",
      "name": "Calaveras County",
      "parentId": "",
      "slug": "calaveras-county"
    },
    {
      "geometry": {
        "bbox": {
          "minLat": 38.155,
          "maxLat": 38.355000000000004,
          "minLng": -120.451,
          "maxLng": -120.251
        },
        "centroid": {
          "lat": 38.255,
          "lng": -120.351
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.351,
            38.255
          ]
        }
      },
      "id": "town:arnold",
      "kind": "TOWN",
      "name": "Arnold",
      "parentId": "county:calaveras-county",
      "slug": "arnold"
    }
  ],
  "events": [
    {
      "areaLabel": "",
      "canonicalUrl": "",
      "category": "repeater",
      "description": "",
      "effective": null,
      "enhancement": null,
      "expires": null,
      "geometry": {
        "bbox": {
          "minLat": 38.2,
          "maxLat": 38.2,
          "minLng": -120.45,
          "maxLng": -120.45
        },
        "centroid": {
          "lat": 38.2,
          "lng": -120.45
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.45,
            38.2
          ]
        }
      },
      "headline": "Summit Relay",
      "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
      "ingestedAt": "2026-11-07T12:00:00Z",
      "layer": "MESH",
      "observedAt": "2026-11-07T12:00:00Z",
      "placeIds": [
        "area:ebbetts-pass",
        "county:calaveras-county"
      ],
      "provenance": {
        "attribution": "Synthetic demo data; not current conditions",
        "fetchedAt": "2026-11-07T12:00:00Z",
        "sourceId": "meshcore",
        "sourceName": "Synthetic MeshCore fixture",
        "sourceUrl": ""
      },
      "revision": 1,
      "readings": 0,
      "subhead": "",
      "severity": "INFO",
      "status": "ACTIVE",
      "summary": "",
      "mesh": {
        "name": "Summit Relay",
        "nodeType": "repeater",
        "publicKey": "1111111111111111111111111111111111111111111111111111111111111111",
        "reachability": "MESH_REACHABILITY_UNSPECIFIED",
        "telemetry": {
          "admin": {
            "airtimeMs": "0",
            "batteryPercent": 81,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "3100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "126000",
            "via": "",
            "how": "",
            "readAt": "2026-11-07T11:00:00Z"
          },
          "gateways": [],
          "hopCount": 0,
          "lastAdvertAt": null,
          "lastHeardAt": "2026-11-07T12:00:00Z",
          "lastRelayedAt": "2026-11-07T12:00:00Z",
          "rssi": -91,
          "snr": 12.5,
          "readVia": []
        }
      },
      "nature": "STATE"
    },
    {
      "areaLabel": "",
      "canonicalUrl": "",
      "category": "repeater",
      "description": "",
      "effective": null,
      "enhancement": null,
      "expires": null,
      "geometry": {
        "bbox": {
          "minLat": 38.220000000000006,
          "maxLat": 38.220000000000006,
          "minLng": -120.415,
          "maxLng": -120.415
        },
        "centroid": {
          "lat": 38.220000000000006,
          "lng": -120.415
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.415,
            38.220000000000006
          ]
        }
      },
      "headline": "Meadow Relay",
      "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
      "ingestedAt": "2026-11-07T12:00:00Z",
      "layer": "MESH",
      "observedAt": "2026-11-07T12:00:00Z",
      "placeIds": [
        "area:ebbetts-pass",
        "county:calaveras-county"
      ],
      "provenance": {
        "attribution": "Synthetic demo data; not current conditions",
        "fetchedAt": "2026-11-07T12:00:00Z",
        "sourceId": "meshcore",
        "sourceName": "Synthetic MeshCore fixture",
        "sourceUrl": ""
      },
      "revision": 1,
      "readings": 0,
      "subhead": "",
      "severity": "INFO",
      "status": "ACTIVE",
      "summary": "",
      "mesh": {
        "name": "Meadow Relay",
        "nodeType": "repeater",
        "publicKey": "2222222222222222222222222222222222222222222222222222222222222222",
        "reachability": "MESH_REACHABILITY_UNSPECIFIED",
        "telemetry": {
          "admin": {
            "airtimeMs": "0",
            "batteryPercent": 81,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:30:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:30:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "3100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:30:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "126000",
            "via": "",
            "how": "push",
            "readAt": "2026-11-07T11:00:00Z"
          },
          "gateways": [],
          "hopCount": 1,
          "lastAdvertAt": null,
          "lastHeardAt": "2026-11-07T12:00:00Z",
          "lastRelayedAt": "2026-11-07T12:00:00Z",
          "rssi": -91,
          "snr": 12.5,
          "readVia": []
        }
      },
      "nature": "STATE"
    },
    {
      "areaLabel": "",
      "canonicalUrl": "",
      "category": "repeater",
      "description": "",
      "effective": null,
      "enhancement": null,
      "expires": null,
      "geometry": {
        "bbox": {
          "minLat": 38.24,
          "maxLat": 38.24,
          "minLng": -120.38000000000001,
          "maxLng": -120.38000000000001
        },
        "centroid": {
          "lat": 38.24,
          "lng": -120.38000000000001
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.38000000000001,
            38.24
          ]
        }
      },
      "headline": "Valley Relay",
      "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
      "ingestedAt": "2026-11-07T12:00:00Z",
      "layer": "MESH",
      "observedAt": "2026-11-07T12:00:00Z",
      "placeIds": [
        "area:ebbetts-pass",
        "county:calaveras-county"
      ],
      "provenance": {
        "attribution": "Synthetic demo data; not current conditions",
        "fetchedAt": "2026-11-07T12:00:00Z",
        "sourceId": "meshcore",
        "sourceName": "Synthetic MeshCore fixture",
        "sourceUrl": ""
      },
      "revision": 1,
      "readings": 0,
      "subhead": "",
      "severity": "INFO",
      "status": "ACTIVE",
      "summary": "",
      "mesh": {
        "name": "Valley Relay",
        "nodeType": "repeater",
        "publicKey": "3333333333333333333333333333333333333333333333333333333333333333",
        "reachability": "MESH_REACHABILITY_UNSPECIFIED",
        "telemetry": {
          "admin": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "3100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "126000",
            "via": "",
            "how": "",
            "readAt": "2026-11-07T11:00:00Z"
          },
          "gateways": [],
          "hopCount": 2,
          "lastAdvertAt": null,
          "lastHeardAt": "2026-11-07T12:00:00Z",
          "lastRelayedAt": "2026-11-07T12:00:00Z",
          "rssi": -91,
          "snr": 0,
          "readVia": []
        }
      },
      "nature": "STATE"
    },
    {
      "areaLabel": "",
      "canonicalUrl": "",
      "category": "repeater",
      "description": "",
      "effective": null,
      "enhancement": null,
      "expires": null,
      "geometry": {
        "bbox": {
          "minLat": 38.260000000000005,
          "maxLat": 38.260000000000005,
          "minLng": -120.345,
          "maxLng": -120.345
        },
        "centroid": {
          "lat": 38.260000000000005,
          "lng": -120.345
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.345,
            38.260000000000005
          ]
        }
      },
      "headline": "Ridge Relay",
      "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
      "ingestedAt": "2026-11-07T12:00:00Z",
      "layer": "MESH",
      "observedAt": "2026-11-07T12:00:00Z",
      "placeIds": [
        "area:ebbetts-pass",
        "county:calaveras-county"
      ],
      "provenance": {
        "attribution": "Synthetic demo data; not current conditions",
        "fetchedAt": "2026-11-07T12:00:00Z",
        "sourceId": "meshcore",
        "sourceName": "Synthetic MeshCore fixture",
        "sourceUrl": ""
      },
      "revision": 1,
      "readings": 0,
      "subhead": "",
      "severity": "INFO",
      "status": "ACTIVE",
      "summary": "",
      "mesh": {
        "name": "Ridge Relay",
        "nodeType": "repeater",
        "publicKey": "4444444444444444444444444444444444444444444444444444444444444444",
        "reachability": "MESH_REACHABILITY_UNSPECIFIED",
        "telemetry": {
          "admin": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "500",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "18000",
            "via": "",
            "how": "alive",
            "readAt": null
          },
          "gateways": [],
          "hopCount": 3,
          "lastAdvertAt": null,
          "lastHeardAt": "2026-11-07T12:00:00Z",
          "lastRelayedAt": "2026-11-07T12:00:00Z",
          "rssi": -91,
          "snr": 12.5,
          "readVia": []
        }
      },
      "nature": "STATE"
    },
    {
      "areaLabel": "",
      "canonicalUrl": "",
      "category": "companion",
      "description": "",
      "effective": null,
      "enhancement": null,
      "expires": null,
      "geometry": {
        "bbox": {
          "minLat": 38.28,
          "maxLat": 38.28,
          "minLng": -120.31,
          "maxLng": -120.31
        },
        "centroid": {
          "lat": 38.28,
          "lng": -120.31
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.31,
            38.28
          ]
        }
      },
      "headline": "Pine Companion",
      "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
      "ingestedAt": "2026-11-07T12:00:00Z",
      "layer": "MESH",
      "observedAt": "2026-11-07T12:00:00Z",
      "placeIds": [
        "area:ebbetts-pass",
        "county:calaveras-county"
      ],
      "provenance": {
        "attribution": "Synthetic demo data; not current conditions",
        "fetchedAt": "2026-11-07T12:00:00Z",
        "sourceId": "meshcore",
        "sourceName": "Synthetic MeshCore fixture",
        "sourceUrl": ""
      },
      "revision": 1,
      "readings": 0,
      "subhead": "",
      "severity": "INFO",
      "status": "ACTIVE",
      "summary": "",
      "mesh": {
        "name": "Pine Companion",
        "nodeType": "companion",
        "publicKey": "5555555555555555555555555555555555555555555555555555555555555555",
        "reachability": "MESH_REACHABILITY_UNSPECIFIED",
        "telemetry": {
          "admin": null,
          "gateways": [],
          "hopCount": 4,
          "lastAdvertAt": null,
          "lastHeardAt": "2026-11-07T12:00:00Z",
          "lastRelayedAt": "2026-11-07T12:00:00Z",
          "rssi": -91,
          "snr": 12.5,
          "readVia": []
        }
      },
      "nature": "STATE"
    },
    {
      "areaLabel": "",
      "canonicalUrl": "",
      "category": "repeater",
      "description": "",
      "effective": null,
      "enhancement": null,
      "expires": null,
      "geometry": {
        "bbox": {
          "minLat": 38.45,
          "maxLat": 38.45,
          "minLng": -120.12,
          "maxLng": -120.12
        },
        "centroid": {
          "lat": 38.45,
          "lng": -120.12
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.12,
            38.45
          ]
        }
      },
      "headline": "Outside Relay",
      "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
      "ingestedAt": "2026-11-07T12:00:00Z",
      "layer": "MESH",
      "observedAt": "2026-11-07T12:00:00Z",
      "placeIds": [],
      "provenance": {
        "attribution": "Synthetic demo data; not current conditions",
        "fetchedAt": "2026-11-07T12:00:00Z",
        "sourceId": "meshcore",
        "sourceName": "Synthetic MeshCore fixture",
        "sourceUrl": ""
      },
      "revision": 1,
      "readings": 0,
      "subhead": "",
      "severity": "INFO",
      "status": "ACTIVE",
      "summary": "",
      "mesh": {
        "name": "Outside Relay",
        "nodeType": "repeater",
        "publicKey": "6666666666666666666666666666666666666666666666666666666666666666",
        "reachability": "MESH_REACHABILITY_UNSPECIFIED",
        "telemetry": {
          "admin": {
            "airtimeMs": "0",
            "batteryPercent": 81,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "3100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "126000",
            "via": "",
            "how": "",
            "readAt": "2026-11-07T11:00:00Z"
          },
          "gateways": [],
          "hopCount": 5,
          "lastAdvertAt": null,
          "lastHeardAt": "2026-11-07T12:00:00Z",
          "lastRelayedAt": "2026-11-07T12:00:00Z",
          "rssi": -91,
          "snr": 12.5,
          "readVia": []
        }
      },
      "nature": "STATE"
    },
    {
      "areaLabel": "",
      "canonicalUrl": "",
      "category": "incident",
      "description": "",
      "effective": null,
      "enhancement": null,
      "expires": null,
      "geometry": {
        "bbox": {
          "minLat": 38.25,
          "maxLat": 38.25,
          "minLng": -120.35,
          "maxLng": -120.35
        },
        "centroid": {
          "lat": 38.25,
          "lng": -120.35
        },
        "geojson": "",
        "object": {
          "type": "Point",
          "coordinates": [
            -120.35,
            38.25
          ]
        }
      },
      "headline": "Demo: tree obstructing Highway 4 shoulder",
      "id": "chp:fixture-road",
      "ingestedAt": "2026-11-07T12:00:00Z",
      "layer": "ROAD_INCIDENT",
      "observedAt": "2026-11-07T12:00:00Z",
      "placeIds": [
        "area:ebbetts-pass"
      ],
      "provenance": {
        "attribution": "Synthetic demo data; not current conditions",
        "fetchedAt": "2026-11-07T12:00:00Z",
        "sourceId": "chp",
        "sourceName": "Synthetic CHP fixture",
        "sourceUrl": ""
      },
      "revision": 3,
      "readings": 1,
      "subhead": "",
      "severity": "MODERATE",
      "status": "ACTIVE",
      "summary": "",
      "roadIncident": {
        "closure": null,
        "duration": "",
        "impact": "",
        "logNumber": "",
        "metadata": {},
        "log": []
      },
      "nature": "OCCURRENCE"
    }
  ],
  "links": [
    {
      "a": "1111111111111111111111111111111111111111111111111111111111111111",
      "b": "2222222222222222222222222222222222222222222222222222222222222222",
      "bestSnr": 11.5,
      "daysActive": 2,
      "firstSeen": "2026-11-06T12:00:00Z",
      "lastSeen": "2026-11-07T12:00:00Z",
      "observations": 50
    },
    {
      "a": "2222222222222222222222222222222222222222222222222222222222222222",
      "b": "3333333333333333333333333333333333333333333333333333333333333333",
      "bestSnr": 11.5,
      "daysActive": 2,
      "firstSeen": "2026-11-06T12:00:00Z",
      "lastSeen": "2026-11-07T12:00:00Z",
      "observations": 60
    },
    {
      "a": "3333333333333333333333333333333333333333333333333333333333333333",
      "b": "4444444444444444444444444444444444444444444444444444444444444444",
      "bestSnr": 11.5,
      "daysActive": 2,
      "firstSeen": "2026-11-06T12:00:00Z",
      "lastSeen": "2026-11-07T12:00:00Z",
      "observations": 70
    },
    {
      "a": "1111111111111111111111111111111111111111111111111111111111111111",
      "b": "6666666666666666666666666666666666666666666666666666666666666666",
      "bestSnr": 11.5,
      "daysActive": 2,
      "firstSeen": "2026-11-06T12:00:00Z",
      "lastSeen": "2026-11-07T12:00:00Z",
      "observations": 50
    }
  ],
  "telemetry": {
    "1111111111111111111111111111111111111111111111111111111111111111": {
      "cadenceSeconds": "3600",
      "coverage": {
        "from": "2026-11-07T00:00:00Z",
        "samples": 12,
        "to": "2026-11-07T11:00:00Z"
      },
      "from": "2026-11-07T00:00:00Z",
      "node": "1111111111111111111111111111111111111111111111111111111111111111",
      "reboots": [],
      "samples": [
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 70,
            "batteryPercentSource": "",
            "batteryVolts": 3.7,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T00:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T00:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "0",
            "packetsSent": "2000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T00:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.0,
            "txQueueLen": null,
            "uptimeSeconds": "86400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T00:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 71,
            "batteryPercentSource": "",
            "batteryVolts": 3.71,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T01:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T01:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "200",
            "packetsSent": "2100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T01:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.4,
            "txQueueLen": null,
            "uptimeSeconds": "90000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T01:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 72,
            "batteryPercentSource": "",
            "batteryVolts": 3.72,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T02:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T02:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "400",
            "packetsSent": "2200",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T02:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.8,
            "txQueueLen": null,
            "uptimeSeconds": "93600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T02:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 73,
            "batteryPercentSource": "",
            "batteryVolts": 3.73,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T03:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T03:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "600",
            "packetsSent": "2300",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T03:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.2,
            "txQueueLen": null,
            "uptimeSeconds": "97200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T03:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 74,
            "batteryPercentSource": "",
            "batteryVolts": 3.74,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T04:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T04:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "800",
            "packetsSent": "2400",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T04:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.6,
            "txQueueLen": null,
            "uptimeSeconds": "100800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T04:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 75,
            "batteryPercentSource": "",
            "batteryVolts": 3.75,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T05:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T05:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1000",
            "packetsSent": "2500",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T05:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.0,
            "txQueueLen": null,
            "uptimeSeconds": "104400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T05:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 76,
            "batteryPercentSource": "",
            "batteryVolts": 3.7600000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T06:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T06:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1200",
            "packetsSent": "2600",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T06:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.4,
            "txQueueLen": null,
            "uptimeSeconds": "108000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T06:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 77,
            "batteryPercentSource": "",
            "batteryVolts": 3.77,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T07:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T07:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1400",
            "packetsSent": "2700",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T07:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.8,
            "txQueueLen": null,
            "uptimeSeconds": "111600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T07:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 78,
            "batteryPercentSource": "",
            "batteryVolts": 3.7800000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T08:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T08:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1600",
            "packetsSent": "2800",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T08:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.2,
            "txQueueLen": null,
            "uptimeSeconds": "115200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T08:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 79,
            "batteryPercentSource": "",
            "batteryVolts": 3.79,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T09:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T09:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1800",
            "packetsSent": "2900",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T09:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.6,
            "txQueueLen": null,
            "uptimeSeconds": "118800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T09:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 80,
            "batteryPercentSource": "",
            "batteryVolts": 3.8000000000000003,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T10:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T10:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2000",
            "packetsSent": "3000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T10:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.0,
            "txQueueLen": null,
            "uptimeSeconds": "122400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T10:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 81,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "3100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "126000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T11:00:00Z"
        }
      ],
      "to": "2026-11-07T12:00:00Z",
      "truncated": false,
      "pushed": [],
      "pushedTruncated": false
    },
    "2222222222222222222222222222222222222222222222222222222222222222": {
      "cadenceSeconds": "3600",
      "coverage": {
        "from": "2026-11-07T00:00:00Z",
        "samples": 9,
        "to": "2026-11-07T11:00:00Z"
      },
      "from": "2026-11-07T00:00:00Z",
      "node": "2222222222222222222222222222222222222222222222222222222222222222",
      "reboots": [],
      "samples": [
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 70,
            "batteryPercentSource": "",
            "batteryVolts": 3.7,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T00:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T00:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "0",
            "packetsSent": "2000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T00:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.0,
            "txQueueLen": null,
            "uptimeSeconds": "86400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T00:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 71,
            "batteryPercentSource": "",
            "batteryVolts": 3.71,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T01:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T01:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "200",
            "packetsSent": "2100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T01:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.4,
            "txQueueLen": null,
            "uptimeSeconds": "90000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T01:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 72,
            "batteryPercentSource": "",
            "batteryVolts": 3.72,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T02:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T02:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "400",
            "packetsSent": "2200",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T02:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.8,
            "txQueueLen": null,
            "uptimeSeconds": "93600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T02:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 73,
            "batteryPercentSource": "",
            "batteryVolts": 3.73,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T03:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T03:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "600",
            "packetsSent": "2300",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T03:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.2,
            "txQueueLen": null,
            "uptimeSeconds": "97200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T03:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 77,
            "batteryPercentSource": "",
            "batteryVolts": 3.77,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T07:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T07:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1400",
            "packetsSent": "2700",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T07:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.8,
            "txQueueLen": null,
            "uptimeSeconds": "111600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T07:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 78,
            "batteryPercentSource": "",
            "batteryVolts": 3.7800000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T08:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T08:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1600",
            "packetsSent": "2800",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T08:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.2,
            "txQueueLen": null,
            "uptimeSeconds": "115200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T08:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 79,
            "batteryPercentSource": "",
            "batteryVolts": 3.79,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T09:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T09:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1800",
            "packetsSent": "2900",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T09:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.6,
            "txQueueLen": null,
            "uptimeSeconds": "118800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T09:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 80,
            "batteryPercentSource": "",
            "batteryVolts": 3.8000000000000003,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T10:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T10:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2000",
            "packetsSent": "3000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T10:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.0,
            "txQueueLen": null,
            "uptimeSeconds": "122400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T10:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 81,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "3100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "126000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T11:00:00Z"
        }
      ],
      "to": "2026-11-07T12:00:00Z",
      "truncated": false,
      "pushed": [
        {
          "at": "2026-11-07T04:20:00Z",
          "batteryVolts": 3.74,
          "receivedAt": "2026-11-07T04:20:00Z",
          "reporterId": "fixture-monitor",
          "temperatureC": null
        },
        {
          "at": "2026-11-07T05:40:00Z",
          "batteryVolts": null,
          "receivedAt": "2026-11-07T05:40:00Z",
          "reporterId": "fixture-monitor",
          "temperatureC": 9.5
        },
        {
          "at": "2026-11-07T06:10:00Z",
          "batteryVolts": 3.76,
          "receivedAt": "2026-11-07T06:10:00Z",
          "reporterId": "fixture-monitor",
          "temperatureC": 10.1
        },
        {
          "at": "2026-11-07T11:30:00Z",
          "batteryVolts": 3.82,
          "receivedAt": "2026-11-07T11:30:00Z",
          "reporterId": "fixture-monitor",
          "temperatureC": 14.2
        }
      ],
      "pushedTruncated": false
    },
    "3333333333333333333333333333333333333333333333333333333333333333": {
      "cadenceSeconds": "3600",
      "coverage": {
        "from": "2026-11-07T00:00:00Z",
        "samples": 12,
        "to": "2026-11-07T11:00:00Z"
      },
      "from": "2026-11-07T00:00:00Z",
      "node": "3333333333333333333333333333333333333333333333333333333333333333",
      "reboots": [],
      "samples": [
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.7,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T00:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T00:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "0",
            "packetsSent": "2000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T00:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.0,
            "txQueueLen": null,
            "uptimeSeconds": "86400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T00:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.71,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T01:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T01:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "200",
            "packetsSent": "2100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T01:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.4,
            "txQueueLen": null,
            "uptimeSeconds": "90000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T01:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.72,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T02:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T02:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "400",
            "packetsSent": "2200",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T02:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.8,
            "txQueueLen": null,
            "uptimeSeconds": "93600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T02:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.73,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T03:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T03:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "600",
            "packetsSent": "2300",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T03:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.2,
            "txQueueLen": null,
            "uptimeSeconds": "97200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T03:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.74,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T04:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T04:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "800",
            "packetsSent": "2400",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T04:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.6,
            "txQueueLen": null,
            "uptimeSeconds": "100800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T04:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.75,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T05:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T05:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1000",
            "packetsSent": "2500",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T05:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.0,
            "txQueueLen": null,
            "uptimeSeconds": "104400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T05:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.7600000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T06:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T06:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1200",
            "packetsSent": "2600",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T06:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.4,
            "txQueueLen": null,
            "uptimeSeconds": "108000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T06:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.77,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T07:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T07:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1400",
            "packetsSent": "2700",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T07:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.8,
            "txQueueLen": null,
            "uptimeSeconds": "111600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T07:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.7800000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T08:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T08:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1600",
            "packetsSent": "2800",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T08:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.2,
            "txQueueLen": null,
            "uptimeSeconds": "115200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T08:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.79,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T09:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T09:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1800",
            "packetsSent": "2900",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T09:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.6,
            "txQueueLen": null,
            "uptimeSeconds": "118800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T09:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.8000000000000003,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T10:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T10:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2000",
            "packetsSent": "3000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T10:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.0,
            "txQueueLen": null,
            "uptimeSeconds": "122400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T10:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": null,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "3100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "126000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T11:00:00Z"
        }
      ],
      "to": "2026-11-07T12:00:00Z",
      "truncated": false,
      "pushed": [],
      "pushedTruncated": false
    },
    "4444444444444444444444444444444444444444444444444444444444444444": {
      "cadenceSeconds": "3600",
      "coverage": {
        "from": "2026-11-07T00:00:00Z",
        "samples": 12,
        "to": "2026-11-07T11:00:00Z"
      },
      "from": "2026-11-07T00:00:00Z",
      "node": "4444444444444444444444444444444444444444444444444444444444444444",
      "reboots": [
        "2026-11-07T06:00:00Z"
      ],
      "samples": [
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.7,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T00:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T00:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "0",
            "packetsSent": "2000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T00:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.0,
            "txQueueLen": null,
            "uptimeSeconds": "86400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T00:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.71,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T01:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T01:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "200",
            "packetsSent": "2100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T01:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.4,
            "txQueueLen": null,
            "uptimeSeconds": "90000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T01:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.72,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T02:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T02:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "400",
            "packetsSent": "2200",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T02:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.8,
            "txQueueLen": null,
            "uptimeSeconds": "93600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T02:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.73,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T03:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T03:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "600",
            "packetsSent": "2300",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T03:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.2,
            "txQueueLen": null,
            "uptimeSeconds": "97200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T03:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.74,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T04:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T04:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "800",
            "packetsSent": "2400",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T04:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.6,
            "txQueueLen": null,
            "uptimeSeconds": "100800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T04:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.75,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T05:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T05:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1000",
            "packetsSent": "2500",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T05:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.0,
            "txQueueLen": null,
            "uptimeSeconds": "104400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T05:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.7600000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T06:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T06:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1200",
            "packetsSent": "0",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T06:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.4,
            "txQueueLen": null,
            "uptimeSeconds": "0",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T06:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.77,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T07:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T07:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1400",
            "packetsSent": "100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T07:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.8,
            "txQueueLen": null,
            "uptimeSeconds": "3600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T07:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.7800000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T08:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T08:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1600",
            "packetsSent": "200",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T08:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.2,
            "txQueueLen": null,
            "uptimeSeconds": "7200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T08:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.79,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T09:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T09:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1800",
            "packetsSent": "300",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T09:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.6,
            "txQueueLen": null,
            "uptimeSeconds": "10800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T09:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.8000000000000003,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T10:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T10:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2000",
            "packetsSent": "400",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T10:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.0,
            "txQueueLen": null,
            "uptimeSeconds": "14400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T10:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 0,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "500",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "18000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T11:00:00Z"
        }
      ],
      "to": "2026-11-07T12:00:00Z",
      "truncated": false,
      "pushed": [],
      "pushedTruncated": false
    },
    "5555555555555555555555555555555555555555555555555555555555555555": {
      "cadenceSeconds": null,
      "coverage": {
        "from": null,
        "samples": 0,
        "to": null
      },
      "from": "2026-11-07T00:00:00Z",
      "node": "5555555555555555555555555555555555555555555555555555555555555555",
      "reboots": [],
      "samples": [],
      "to": "2026-11-07T12:00:00Z",
      "truncated": false,
      "pushed": [],
      "pushedTruncated": false
    },
    "6666666666666666666666666666666666666666666666666666666666666666": {
      "cadenceSeconds": "3600",
      "coverage": {
        "from": "2026-11-07T00:00:00Z",
        "samples": 12,
        "to": "2026-11-07T11:00:00Z"
      },
      "from": "2026-11-07T00:00:00Z",
      "node": "6666666666666666666666666666666666666666666666666666666666666666",
      "reboots": [],
      "samples": [
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 70,
            "batteryPercentSource": "",
            "batteryVolts": 3.7,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T00:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T00:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "0",
            "packetsSent": "2000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T00:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.0,
            "txQueueLen": null,
            "uptimeSeconds": "86400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T00:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 71,
            "batteryPercentSource": "",
            "batteryVolts": 3.71,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T01:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T01:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "200",
            "packetsSent": "2100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T01:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.4,
            "txQueueLen": null,
            "uptimeSeconds": "90000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T01:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 72,
            "batteryPercentSource": "",
            "batteryVolts": 3.72,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T02:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T02:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "400",
            "packetsSent": "2200",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T02:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 12.8,
            "txQueueLen": null,
            "uptimeSeconds": "93600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T02:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 73,
            "batteryPercentSource": "",
            "batteryVolts": 3.73,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T03:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T03:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "600",
            "packetsSent": "2300",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T03:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.2,
            "txQueueLen": null,
            "uptimeSeconds": "97200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T03:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 74,
            "batteryPercentSource": "",
            "batteryVolts": 3.74,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T04:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T04:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "800",
            "packetsSent": "2400",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T04:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 13.6,
            "txQueueLen": null,
            "uptimeSeconds": "100800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T04:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 75,
            "batteryPercentSource": "",
            "batteryVolts": 3.75,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T05:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T05:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1000",
            "packetsSent": "2500",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T05:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.0,
            "txQueueLen": null,
            "uptimeSeconds": "104400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T05:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 76,
            "batteryPercentSource": "",
            "batteryVolts": 3.7600000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T06:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T06:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1200",
            "packetsSent": "2600",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T06:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.4,
            "txQueueLen": null,
            "uptimeSeconds": "108000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T06:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 77,
            "batteryPercentSource": "",
            "batteryVolts": 3.77,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T07:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T07:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1400",
            "packetsSent": "2700",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T07:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 14.8,
            "txQueueLen": null,
            "uptimeSeconds": "111600",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T07:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 78,
            "batteryPercentSource": "",
            "batteryVolts": 3.7800000000000002,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T08:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T08:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1600",
            "packetsSent": "2800",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T08:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.2,
            "txQueueLen": null,
            "uptimeSeconds": "115200",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T08:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 79,
            "batteryPercentSource": "",
            "batteryVolts": 3.79,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T09:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T09:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "1800",
            "packetsSent": "2900",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T09:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 15.6,
            "txQueueLen": null,
            "uptimeSeconds": "118800",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T09:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 80,
            "batteryPercentSource": "",
            "batteryVolts": 3.8000000000000003,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T10:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T10:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2000",
            "packetsSent": "3000",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T10:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.0,
            "txQueueLen": null,
            "uptimeSeconds": "122400",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T10:00:00Z"
        },
        {
          "reading": {
            "airtimeMs": "0",
            "batteryPercent": 81,
            "batteryPercentSource": "",
            "batteryVolts": 3.81,
            "directDups": "0",
            "floodDups": "0",
            "fullEvents": "0",
            "humidity": null,
            "lastAttemptAt": "2026-11-07T11:00:00Z",
            "lastRssiDbm": null,
            "lastSnrDb": null,
            "lastSuccessAt": "2026-11-07T11:00:00Z",
            "noiseFloorDbm": -110,
            "packetsReceived": "2200",
            "packetsSent": "3100",
            "pressure": null,
            "recvDirect": "0",
            "recvErrors": "0",
            "recvFlood": "0",
            "reportedAt": "2026-11-07T11:00:00Z",
            "reporterId": "fixture-monitor",
            "rxAirtimeMs": "0",
            "sentDirect": "0",
            "sentFlood": "0",
            "temperatureC": 16.4,
            "txQueueLen": null,
            "uptimeSeconds": "126000",
            "via": "",
            "how": "",
            "readAt": null
          },
          "receivedAt": "2026-11-07T11:00:00Z"
        }
      ],
      "to": "2026-11-07T12:00:00Z",
      "truncated": true,
      "pushed": [],
      "pushedTruncated": false
    }
  },
  "sources": [
    {
      "attribution": "Synthetic demo data",
      "expireAfterSeconds": 0,
      "homepageUrl": "",
      "id": "meshcore",
      "kind": "FEED",
      "lastAttemptAt": null,
      "lastError": "",
      "lastSuccessAt": null,
      "name": "Synthetic MeshCore fixture",
      "pollIntervalSeconds": 0,
      "staleAfterSeconds": 0,
      "status": "OK"
    }
  ],
  "summary": {
    "domains": [],
    "generatedAt": "2026-11-07T12:00:00Z",
    "mode": "QUIET",
    "place": "",
    "placeId": "",
    "placeName": "",
    "sources": [],
    "summary": {
      "activeEvacuations": null,
      "evacuationSourceUrl": "",
      "evacuationStatus": "OK",
      "highestSeverity": "INFO",
      "highestSeverityRank": 0,
      "severityCounts": {},
      "topEvents": [],
      "totalActive": 0
    }
  },
  "conditions": {
    "fireWeather": null,
    "forecast": [],
    "lastUpdated": null,
    "weather": [],
    "locations": [],
    "weatherStatus": "UNAVAILABLE"
  },
  "cameras": {
    "attribution": "",
    "cameras": [],
    "lastSourceUpdate": null,
    "sourceStatus": "OK"
  },
  "scanners": {
    "scanners": []
  },
  "meshDelivery": {
    "activity": [
      {
        "channelPackets": 9,
        "directPackets": 2,
        "floodPackets": 60,
        "hours": 1,
        "origin": {
          "channel": {
            "firstHand": 1,
            "unknown": 3,
            "viaOther": 2,
            "viaSierra": 3
          },
          "direct": {
            "firstHand": 0,
            "unknown": 1,
            "viaOther": 0,
            "viaSierra": 0
          },
          "notClassed": 0,
          "other": {
            "firstHand": 6,
            "unknown": 20,
            "viaOther": 10,
            "viaSierra": 14
          }
        },
        "receiverHours": 3,
        "receivers": 3,
        "start": "2026-11-06T22:00:00Z"
      },
      {
        "channelPackets": 7,
        "directPackets": 1,
        "floodPackets": 52,
        "hours": 1,
        "origin": {
          "channel": {
            "firstHand": 0,
            "unknown": 3,
            "viaOther": 2,
            "viaSierra": 2
          },
          "direct": {
            "firstHand": 0,
            "unknown": 0,
            "viaOther": 0,
            "viaSierra": 1
          },
          "notClassed": 0,
          "other": {
            "firstHand": 5,
            "unknown": 18,
            "viaOther": 9,
            "viaSierra": 12
          }
        },
        "receiverHours": 3,
        "receivers": 3,
        "start": "2026-11-06T23:00:00Z"
      },
      {
        "channelPackets": 3,
        "directPackets": 0,
        "floodPackets": 30,
        "hours": 1,
        "origin": {
          "channel": {
            "firstHand": 0,
            "unknown": 2,
            "viaOther": 0,
            "viaSierra": 1
          },
          "direct": {
            "firstHand": 0,
            "unknown": 0,
            "viaOther": 0,
            "viaSierra": 0
          },
          "notClassed": 0,
          "other": {
            "firstHand": 3,
            "unknown": 11,
            "viaOther": 5,
            "viaSierra": 8
          }
        },
        "receiverHours": 2,
        "receivers": 2,
        "start": "2026-11-07T08:00:00Z"
      },
      {
        "channelPackets": 12,
        "directPackets": 3,
        "floodPackets": 70,
        "hours": 1,
        "origin": {
          "channel": {
            "firstHand": 2,
            "unknown": 4,
            "viaOther": 2,
            "viaSierra": 4
          },
          "direct": {
            "firstHand": 0,
            "unknown": 1,
            "viaOther": 1,
            "viaSierra": 0
          },
          "notClassed": 0,
          "other": {
            "firstHand": 7,
            "unknown": 22,
            "viaOther": 11,
            "viaSierra": 16
          }
        },
        "receiverHours": 3,
        "receivers": 3,
        "start": "2026-11-07T09:00:00Z"
      },
      {
        "channelPackets": 10,
        "directPackets": 2,
        "floodPackets": 74,
        "hours": 1,
        "origin": {
          "channel": {
            "firstHand": 1,
            "unknown": 4,
            "viaOther": 2,
            "viaSierra": 3
          },
          "direct": {
            "firstHand": 0,
            "unknown": 1,
            "viaOther": 0,
            "viaSierra": 0
          },
          "notClassed": 0,
          "other": {
            "firstHand": 8,
            "unknown": 25,
            "viaOther": 12,
            "viaSierra": 18
          }
        },
        "receiverHours": 2,
        "receivers": 2,
        "start": "2026-11-07T10:00:00Z"
      },
      {
        "channelPackets": 8,
        "directPackets": 1,
        "floodPackets": 66,
        "hours": 1,
        "origin": null,
        "receiverHours": 3,
        "receivers": 3,
        "start": "2026-11-07T11:00:00Z"
      }
    ],
    "bucket": "HOUR",
    "from": "2026-11-06T12:00:00Z",
    "minComparedPackets": 20,
    "minListeningSeconds": 1200,
    "minReachChecks": 3,
    "places": [
      {
        "buckets": [
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 40,
            "receivers": 2,
            "shareHeardBest": 0.825,
            "shareHeardWorst": 0.45652173913043476,
            "start": "2026-11-06T22:00:00Z"
          },
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 36,
            "receivers": 2,
            "shareHeardBest": 0.8333333333333334,
            "shareHeardWorst": 0.45,
            "start": "2026-11-06T23:00:00Z"
          },
          {
            "hoursCompared": 0,
            "hoursCounted": 1,
            "otherReceivers": 0,
            "packetsCompared": 0,
            "receivers": 0,
            "shareHeardBest": null,
            "shareHeardWorst": null,
            "start": "2026-11-07T08:00:00Z"
          },
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 50,
            "receivers": 2,
            "shareHeardBest": 0.82,
            "shareHeardWorst": 0.4716981132075472,
            "start": "2026-11-07T09:00:00Z"
          },
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 58,
            "receivers": 1,
            "shareHeardBest": 0.8448275862068966,
            "shareHeardWorst": 0.8448275862068966,
            "start": "2026-11-07T10:00:00Z"
          },
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 44,
            "receivers": 2,
            "shareHeardBest": 0.9090909090909091,
            "shareHeardWorst": 0.48,
            "start": "2026-11-07T11:00:00Z"
          }
        ],
        "place": "ebbetts-pass",
        "placeId": "area:ebbetts-pass",
        "placeName": "Ebbetts Pass"
      },
      {
        "buckets": [
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 40,
            "receivers": 2,
            "shareHeardBest": 0.825,
            "shareHeardWorst": 0.45652173913043476,
            "start": "2026-11-06T22:00:00Z"
          },
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 36,
            "receivers": 2,
            "shareHeardBest": 0.8333333333333334,
            "shareHeardWorst": 0.45,
            "start": "2026-11-06T23:00:00Z"
          },
          {
            "hoursCompared": 0,
            "hoursCounted": 1,
            "otherReceivers": 0,
            "packetsCompared": 0,
            "receivers": 0,
            "shareHeardBest": null,
            "shareHeardWorst": null,
            "start": "2026-11-07T08:00:00Z"
          },
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 50,
            "receivers": 2,
            "shareHeardBest": 0.82,
            "shareHeardWorst": 0.4716981132075472,
            "start": "2026-11-07T09:00:00Z"
          },
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 58,
            "receivers": 1,
            "shareHeardBest": 0.8448275862068966,
            "shareHeardWorst": 0.8448275862068966,
            "start": "2026-11-07T10:00:00Z"
          },
          {
            "hoursCompared": 1,
            "hoursCounted": 1,
            "otherReceivers": 2,
            "packetsCompared": 44,
            "receivers": 2,
            "shareHeardBest": 0.9090909090909091,
            "shareHeardWorst": 0.48,
            "start": "2026-11-07T11:00:00Z"
          }
        ],
        "place": "calaveras-county",
        "placeId": "county:calaveras-county",
        "placeName": "Calaveras County"
      }
    ],
    "reach": [
      {
        "checks": 4,
        "heard": 3,
        "lastSentAt": "2026-11-07T10:15:00Z",
        "medianDelayMs": 1800,
        "medianHops": 1,
        "missed": 1,
        "receiver": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
        "receiverInScope": true,
        "receiverName": "Valley Relay",
        "sender": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
        "senderEvidence": "EVIDENCE_CURRENT",
        "senderInScope": true,
        "senderName": "Summit Relay",
        "shareDelivered": 0.75,
        "unknown": 0
      },
      {
        "checks": 4,
        "heard": 0,
        "lastSentAt": "2026-11-07T10:15:00Z",
        "medianDelayMs": null,
        "medianHops": null,
        "missed": 0,
        "receiver": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
        "receiverInScope": true,
        "receiverName": "Pine Companion",
        "sender": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
        "senderEvidence": "EVIDENCE_CURRENT",
        "senderInScope": true,
        "senderName": "Summit Relay",
        "shareDelivered": null,
        "unknown": 4
      },
      {
        "checks": 4,
        "heard": 0,
        "lastSentAt": "2026-11-07T10:15:00Z",
        "medianDelayMs": null,
        "medianHops": null,
        "missed": 1,
        "receiver": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
        "receiverInScope": true,
        "receiverName": "Outside Relay",
        "sender": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
        "senderEvidence": "EVIDENCE_CURRENT",
        "senderInScope": true,
        "senderName": "Summit Relay",
        "shareDelivered": null,
        "unknown": 3
      },
      {
        "checks": 3,
        "heard": 0,
        "lastSentAt": "2026-11-07T09:30:00Z",
        "medianDelayMs": null,
        "medianHops": null,
        "missed": 3,
        "receiver": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
        "receiverInScope": true,
        "receiverName": "Summit Relay",
        "sender": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
        "senderEvidence": "EVIDENCE_NEVER",
        "senderInScope": true,
        "senderName": "Outside Relay",
        "shareDelivered": null,
        "unknown": 0
      },
      {
        "checks": 3,
        "heard": 0,
        "lastSentAt": "2026-11-07T09:30:00Z",
        "medianDelayMs": null,
        "medianHops": null,
        "missed": 2,
        "receiver": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
        "receiverInScope": true,
        "receiverName": "Valley Relay",
        "sender": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
        "senderEvidence": "EVIDENCE_NEVER",
        "senderInScope": true,
        "senderName": "Outside Relay",
        "shareDelivered": null,
        "unknown": 1
      },
      {
        "checks": 3,
        "heard": 0,
        "lastSentAt": "2026-11-07T09:30:00Z",
        "medianDelayMs": null,
        "medianHops": null,
        "missed": 0,
        "receiver": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
        "receiverInScope": true,
        "receiverName": "Pine Companion",
        "sender": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
        "senderEvidence": "EVIDENCE_NEVER",
        "senderInScope": true,
        "senderName": "Outside Relay",
        "shareDelivered": null,
        "unknown": 3
      }
    ],
    "receivers": [
      {
        "buckets": [
          {
            "distinctPackets": 52,
            "floodPackets": 48,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 40,
            "otherReceivers": 2,
            "packets": 70,
            "shareHeard": 0.825,
            "sharedPackets": 33,
            "start": "2026-11-06T22:00:00Z"
          },
          {
            "distinctPackets": 45,
            "floodPackets": 41,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 36,
            "otherReceivers": 2,
            "packets": 61,
            "shareHeard": 0.8333333333333334,
            "sharedPackets": 30,
            "start": "2026-11-06T23:00:00Z"
          },
          {
            "distinctPackets": 22,
            "floodPackets": 20,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 10,
            "otherReceivers": 1,
            "packets": 30,
            "shareHeard": null,
            "sharedPackets": 0,
            "start": "2026-11-07T08:00:00Z"
          },
          {
            "distinctPackets": 60,
            "floodPackets": 55,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 1,
            "otherPackets": 50,
            "otherReceivers": 2,
            "packets": 80,
            "shareHeard": 0.82,
            "sharedPackets": 41,
            "start": "2026-11-07T09:00:00Z"
          },
          {
            "distinctPackets": 66,
            "floodPackets": 60,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 58,
            "otherReceivers": 2,
            "packets": 90,
            "shareHeard": 0.8448275862068966,
            "sharedPackets": 49,
            "start": "2026-11-07T10:00:00Z"
          },
          {
            "distinctPackets": 58,
            "floodPackets": 52,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 44,
            "otherReceivers": 2,
            "packets": 75,
            "shareHeard": 0.9090909090909091,
            "sharedPackets": 40,
            "start": "2026-11-07T11:00:00Z"
          }
        ],
        "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
        "lastHeardHour": "2026-11-07T11:00:00Z",
        "name": "Summit Relay",
        "placeIds": [
          "area:ebbetts-pass",
          "county:calaveras-county"
        ]
      },
      {
        "buckets": [
          {
            "distinctPackets": 31,
            "floodPackets": 28,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 46,
            "otherReceivers": 2,
            "packets": 40,
            "shareHeard": 0.45652173913043476,
            "sharedPackets": 21,
            "start": "2026-11-06T22:00:00Z"
          },
          {
            "distinctPackets": 29,
            "floodPackets": 27,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 2,
            "otherPackets": 40,
            "otherReceivers": 2,
            "packets": 38,
            "shareHeard": 0.45,
            "sharedPackets": 18,
            "start": "2026-11-06T23:00:00Z"
          },
          {
            "distinctPackets": 35,
            "floodPackets": 30,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 53,
            "otherReceivers": 2,
            "packets": 44,
            "shareHeard": 0.4716981132075472,
            "sharedPackets": 25,
            "start": "2026-11-07T09:00:00Z"
          },
          {
            "distinctPackets": 5,
            "floodPackets": 5,
            "hours": 1,
            "hoursCompared": 0,
            "hoursCounted": 0,
            "lost": 0,
            "otherPackets": 0,
            "otherReceivers": 0,
            "packets": 6,
            "shareHeard": null,
            "sharedPackets": 0,
            "start": "2026-11-07T10:00:00Z"
          },
          {
            "distinctPackets": 33,
            "floodPackets": 30,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 50,
            "otherReceivers": 2,
            "packets": 41,
            "shareHeard": 0.48,
            "sharedPackets": 24,
            "start": "2026-11-07T11:00:00Z"
          }
        ],
        "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
        "lastHeardHour": "2026-11-07T11:00:00Z",
        "name": "Valley Relay",
        "placeIds": [
          "area:ebbetts-pass",
          "county:calaveras-county"
        ]
      },
      {
        "buckets": [],
        "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
        "lastHeardHour": "2026-11-03T04:00:00Z",
        "name": "Pine Companion",
        "placeIds": [
          "area:ebbetts-pass",
          "county:calaveras-county"
        ]
      },
      {
        "buckets": [
          {
            "distinctPackets": 20,
            "floodPackets": 18,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 50,
            "otherReceivers": 2,
            "packets": 25,
            "shareHeard": 0.24,
            "sharedPackets": 12,
            "start": "2026-11-06T22:00:00Z"
          },
          {
            "distinctPackets": 18,
            "floodPackets": 16,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 44,
            "otherReceivers": 2,
            "packets": 22,
            "shareHeard": 0.22727272727272727,
            "sharedPackets": 10,
            "start": "2026-11-06T23:00:00Z"
          },
          {
            "distinctPackets": 12,
            "floodPackets": 10,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 20,
            "otherReceivers": 1,
            "packets": 15,
            "shareHeard": 0.0,
            "sharedPackets": 0,
            "start": "2026-11-07T08:00:00Z"
          },
          {
            "distinctPackets": 22,
            "floodPackets": 20,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 58,
            "otherReceivers": 2,
            "packets": 28,
            "shareHeard": 0.25862068965517243,
            "sharedPackets": 15,
            "start": "2026-11-07T09:00:00Z"
          },
          {
            "distinctPackets": 24,
            "floodPackets": 21,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 60,
            "otherReceivers": 2,
            "packets": 30,
            "shareHeard": 0.26666666666666666,
            "sharedPackets": 16,
            "start": "2026-11-07T10:00:00Z"
          },
          {
            "distinctPackets": 21,
            "floodPackets": 19,
            "hours": 1,
            "hoursCompared": 1,
            "hoursCounted": 1,
            "lost": 0,
            "otherPackets": 55,
            "otherReceivers": 2,
            "packets": 26,
            "shareHeard": 0.2545454545454545,
            "sharedPackets": 14,
            "start": "2026-11-07T11:00:00Z"
          }
        ],
        "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
        "lastHeardHour": "2026-11-07T11:00:00Z",
        "name": "Outside Relay",
        "placeIds": []
      }
    ],
    "scope": {
      "kind": "ALL",
      "radiusKm": null
    },
    "stream": {
      "lastReceivedAt": "2026-11-07T12:05:00Z",
      "rolledUpThrough": "2026-11-07T12:00:00Z"
    },
    "to": "2026-11-07T12:00:00Z",
    "truncated": false
  },
  "meshPackets": {
    "channels": [
      "Public",
      "#fixture-trail"
    ],
    "keptSince": "2026-10-31T12:00:00Z",
    "packets": [
      {
        "copies": [
          {
            "heardAt": "2026-11-07T11:40:00.120Z",
            "hops": 0,
            "late": false,
            "path": [],
            "radio": {
              "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
              "name": "Summit Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -84,
            "snr": 11.5,
            "timesHeard": 2
          },
          {
            "heardAt": "2026-11-07T11:40:01.300Z",
            "hops": 1,
            "late": false,
            "path": [
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                  "name": "Meadow Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "2222"
              }
            ],
            "radio": {
              "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
              "name": "Valley Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -101,
            "snr": 6.25,
            "timesHeard": 1
          },
          {
            "heardAt": "2026-11-07T11:40:02.900Z",
            "hops": 2,
            "late": false,
            "path": [
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                  "name": "Meadow Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "2222"
              },
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                  "name": "Ridge Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "4444"
              }
            ],
            "radio": {
              "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
              "name": "Outside Relay",
              "placeIds": []
            },
            "rssi": -112,
            "snr": -3.5,
            "timesHeard": 1
          }
        ],
        "links": [
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                "name": "Meadow Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "2222"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
                "name": "Summit Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": ""
            },
            "toReceiver": true
          },
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                "name": "Meadow Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "2222"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
                "name": "Valley Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": ""
            },
            "toReceiver": true
          },
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                "name": "Meadow Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "2222"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                "name": "Ridge Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "4444"
            },
            "toReceiver": false
          },
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                "name": "Ridge Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "4444"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
                "name": "Outside Relay",
                "placeIds": []
              },
              "prefix": ""
            },
            "toReceiver": true
          }
        ],
        "notHeard": [],
        "packet": {
          "check": null,
          "copiesCapped": false,
          "firstHeardAt": "2026-11-07T11:40:00.120Z",
          "firstHops": 0,
          "hash": "a1a1a1a1a1a1a1a1",
          "kind": "ADVERT",
          "maxHops": 2,
          "message": null,
          "receivers": 3,
          "route": "FLOOD",
          "sender": null
        },
        "unknown": [
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ]
      },
      {
        "copies": [
          {
            "heardAt": "2026-11-07T10:40:00Z",
            "hops": 0,
            "late": false,
            "path": [],
            "radio": {
              "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
              "name": "Valley Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -88,
            "snr": 10.0,
            "timesHeard": 1
          },
          {
            "heardAt": "2026-11-07T10:40:01.500Z",
            "hops": 1,
            "late": false,
            "path": [
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                  "name": "Meadow Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "2222"
              }
            ],
            "radio": {
              "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
              "name": "Summit Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -103,
            "snr": 5.5,
            "timesHeard": 1
          }
        ],
        "links": [
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                "name": "Meadow Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "2222"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
                "name": "Summit Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": ""
            },
            "toReceiver": true
          }
        ],
        "notHeard": [
          {
            "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
            "name": "Outside Relay",
            "placeIds": []
          }
        ],
        "packet": {
          "check": null,
          "copiesCapped": false,
          "firstHeardAt": "2026-11-07T10:40:00Z",
          "firstHops": 0,
          "hash": "a7a7a7a7a7a7a7a7",
          "kind": "ADVERT",
          "maxHops": 1,
          "message": null,
          "receivers": 2,
          "route": "FLOOD",
          "sender": {
            "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
            "name": "Ridge Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        },
        "unknown": [
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ]
      },
      {
        "copies": [
          {
            "heardAt": "2026-11-07T10:20:00Z",
            "hops": 1,
            "late": false,
            "path": [
              {
                "candidates": 1,
                "node": null,
                "prefix": "22"
              }
            ],
            "radio": {
              "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
              "name": "Valley Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -98,
            "snr": 7.75,
            "timesHeard": 1
          },
          {
            "heardAt": "2026-11-07T10:22:30Z",
            "hops": 3,
            "late": true,
            "path": [
              {
                "candidates": 1,
                "node": null,
                "prefix": "22"
              },
              {
                "candidates": 0,
                "node": null,
                "prefix": "7e"
              },
              {
                "candidates": 0,
                "node": null,
                "prefix": "7e"
              }
            ],
            "radio": {
              "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
              "name": "Outside Relay",
              "placeIds": []
            },
            "rssi": -115,
            "snr": -6.0,
            "timesHeard": 1
          }
        ],
        "links": [
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": null,
              "prefix": "22"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
                "name": "Valley Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": ""
            },
            "toReceiver": true
          },
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": null,
              "prefix": "22"
            },
            "samePrefix": false,
            "to": {
              "candidates": 0,
              "node": null,
              "prefix": "7e"
            },
            "toReceiver": false
          },
          {
            "copies": 1,
            "from": {
              "candidates": 0,
              "node": null,
              "prefix": "7e"
            },
            "samePrefix": true,
            "to": {
              "candidates": 0,
              "node": null,
              "prefix": "7e"
            },
            "toReceiver": false
          },
          {
            "copies": 1,
            "from": {
              "candidates": 0,
              "node": null,
              "prefix": "7e"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
                "name": "Outside Relay",
                "placeIds": []
              },
              "prefix": ""
            },
            "toReceiver": true
          }
        ],
        "notHeard": [
          {
            "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
            "name": "Summit Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ],
        "packet": {
          "check": null,
          "copiesCapped": false,
          "firstHeardAt": "2026-11-07T10:20:00Z",
          "firstHops": 1,
          "hash": "b2b2b2b2b2b2b2b2",
          "kind": "CHANNEL_TEXT",
          "maxHops": 3,
          "message": {
            "channel": "#fixture-trail",
            "corroboratedBy": 1,
            "senderName": "Demo Hiker 2",
            "sentAt": "2026-11-07T10:19:58Z",
            "text": "Synthetic message: gate at the demo trailhead is open"
          },
          "receivers": 2,
          "route": "FLOOD",
          "sender": null
        },
        "unknown": [
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ]
      },
      {
        "copies": [
          {
            "heardAt": "2026-11-07T10:15:01Z",
            "hops": 1,
            "late": false,
            "path": [
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                  "name": "Meadow Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "2222"
              }
            ],
            "radio": {
              "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
              "name": "Valley Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -97,
            "snr": 8.0,
            "timesHeard": 1
          }
        ],
        "links": [
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                "name": "Meadow Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "2222"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
                "name": "Valley Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": ""
            },
            "toReceiver": true
          }
        ],
        "notHeard": [],
        "packet": {
          "check": {
            "id": "fixture-check-1",
            "sender": {
              "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
              "name": "Summit Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "sentAt": "2026-11-07T10:15:00Z"
          },
          "copiesCapped": false,
          "firstHeardAt": "2026-11-07T10:15:01Z",
          "firstHops": 1,
          "hash": "c3c3c3c3c3c3c3c3",
          "kind": "RADIO_CHECK",
          "maxHops": 1,
          "message": null,
          "receivers": 1,
          "route": "FLOOD",
          "sender": null
        },
        "unknown": [
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          },
          {
            "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
            "name": "Outside Relay",
            "placeIds": []
          }
        ]
      },
      {
        "copies": [
          {
            "heardAt": "2026-11-07T09:40:00Z",
            "hops": 2,
            "late": false,
            "path": [
              {
                "candidates": 0,
                "node": null,
                "prefix": "7e7e"
              },
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                  "name": "Ridge Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "4444"
              }
            ],
            "radio": {
              "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
              "name": "Outside Relay",
              "placeIds": []
            },
            "rssi": -109,
            "snr": -1.25,
            "timesHeard": 1
          }
        ],
        "links": [
          {
            "copies": 1,
            "from": {
              "candidates": 0,
              "node": null,
              "prefix": "7e7e"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                "name": "Ridge Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "4444"
            },
            "toReceiver": false
          },
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                "name": "Ridge Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "4444"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
                "name": "Outside Relay",
                "placeIds": []
              },
              "prefix": ""
            },
            "toReceiver": true
          }
        ],
        "notHeard": [
          {
            "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
            "name": "Summit Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          },
          {
            "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
            "name": "Valley Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ],
        "packet": {
          "check": null,
          "copiesCapped": false,
          "firstHeardAt": "2026-11-07T09:40:00Z",
          "firstHops": 2,
          "hash": "8686868686868686",
          "kind": "CHANNEL_TEXT",
          "maxHops": 2,
          "message": {
            "channel": "Public",
            "corroboratedBy": 0,
            "senderName": "<b>Not A Ranger</b>",
            "sentAt": "2026-11-07T09:39:57Z",
            "text": "Synthetic message: a name is whatever was typed & proves nothing"
          },
          "receivers": 1,
          "route": "FLOOD",
          "sender": null
        },
        "unknown": [
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ]
      },
      {
        "copies": [
          {
            "heardAt": "2026-11-07T09:10:00Z",
            "hops": 0,
            "late": false,
            "path": [],
            "radio": {
              "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
              "name": "Summit Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -86,
            "snr": 9.5,
            "timesHeard": 1
          },
          {
            "heardAt": "2026-11-07T09:10:01.200Z",
            "hops": 1,
            "late": false,
            "path": [
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                  "name": "Meadow Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "2222"
              }
            ],
            "radio": {
              "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
              "name": "Valley Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -100,
            "snr": 6.0,
            "timesHeard": 1
          }
        ],
        "links": [
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                "name": "Meadow Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "2222"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
                "name": "Valley Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": ""
            },
            "toReceiver": true
          }
        ],
        "notHeard": [
          {
            "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
            "name": "Outside Relay",
            "placeIds": []
          }
        ],
        "packet": {
          "check": null,
          "copiesCapped": false,
          "firstHeardAt": "2026-11-07T09:10:00Z",
          "firstHops": 0,
          "hash": "f6f6f6f6f6f6f6f6",
          "kind": "CHANNEL_TEXT",
          "maxHops": 1,
          "message": {
            "channel": "Public",
            "corroboratedBy": 2,
            "senderName": "Demo Base",
            "sentAt": "2024-01-01T00:00:12Z",
            "text": "Synthetic message: radio test from the demo base"
          },
          "receivers": 2,
          "route": "FLOOD",
          "sender": null
        },
        "unknown": [
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ]
      },
      {
        "copies": [
          {
            "heardAt": "2026-11-07T08:30:00Z",
            "hops": 1,
            "late": false,
            "path": [
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                  "name": "Meadow Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "2222"
              }
            ],
            "radio": {
              "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
              "name": "Summit Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -99,
            "snr": 7.0,
            "timesHeard": 1
          },
          {
            "heardAt": "2026-11-07T08:30:02Z",
            "hops": 3,
            "late": false,
            "path": [
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                  "name": "Meadow Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "2222"
              },
              {
                "candidates": 1,
                "node": {
                  "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                  "name": "Ridge Relay",
                  "placeIds": [
                    "area:ebbetts-pass",
                    "county:calaveras-county"
                  ]
                },
                "prefix": "4444"
              },
              {
                "candidates": 0,
                "node": null,
                "prefix": "7e7e"
              }
            ],
            "radio": {
              "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
              "name": "Outside Relay",
              "placeIds": []
            },
            "rssi": -113,
            "snr": -4.0,
            "timesHeard": 1
          }
        ],
        "links": [
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                "name": "Meadow Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "2222"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
                "name": "Summit Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": ""
            },
            "toReceiver": true
          },
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
                "name": "Meadow Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "2222"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                "name": "Ridge Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "4444"
            },
            "toReceiver": false
          },
          {
            "copies": 1,
            "from": {
              "candidates": 1,
              "node": {
                "id": "meshcore:4444444444444444444444444444444444444444444444444444444444444444",
                "name": "Ridge Relay",
                "placeIds": [
                  "area:ebbetts-pass",
                  "county:calaveras-county"
                ]
              },
              "prefix": "4444"
            },
            "samePrefix": false,
            "to": {
              "candidates": 0,
              "node": null,
              "prefix": "7e7e"
            },
            "toReceiver": false
          },
          {
            "copies": 1,
            "from": {
              "candidates": 0,
              "node": null,
              "prefix": "7e7e"
            },
            "samePrefix": false,
            "to": {
              "candidates": 1,
              "node": {
                "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
                "name": "Outside Relay",
                "placeIds": []
              },
              "prefix": ""
            },
            "toReceiver": true
          }
        ],
        "notHeard": [],
        "packet": {
          "check": null,
          "copiesCapped": false,
          "firstHeardAt": "2026-11-07T08:30:00Z",
          "firstHops": 1,
          "hash": "9797979797979797",
          "kind": "CHANNEL_TEXT",
          "maxHops": 3,
          "message": null,
          "receivers": 2,
          "route": "FLOOD",
          "sender": null
        },
        "unknown": [
          {
            "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
            "name": "Valley Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          },
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ]
      },
      {
        "copies": [
          {
            "heardAt": "2026-11-06T23:05:00Z",
            "hops": null,
            "late": false,
            "path": [],
            "radio": {
              "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
              "name": "Summit Relay",
              "placeIds": [
                "area:ebbetts-pass",
                "county:calaveras-county"
              ]
            },
            "rssi": -79,
            "snr": 12.25,
            "timesHeard": 1
          }
        ],
        "links": [],
        "notHeard": [
          {
            "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
            "name": "Valley Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          },
          {
            "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
            "name": "Outside Relay",
            "placeIds": []
          }
        ],
        "packet": {
          "check": null,
          "copiesCapped": false,
          "firstHeardAt": "2026-11-06T23:05:00Z",
          "firstHops": null,
          "hash": "d4d4d4d4d4d4d4d4",
          "kind": "ADVERT",
          "maxHops": null,
          "message": null,
          "receivers": 1,
          "route": "NOT_FLOODED",
          "sender": {
            "id": "meshcore:2222222222222222222222222222222222222222222222222222222222222222",
            "name": "Meadow Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        },
        "unknown": [
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ]
      },
      {
        "copies": [
          {
            "heardAt": "2026-11-05T09:00:00Z",
            "hops": 0,
            "late": false,
            "path": [],
            "radio": {
              "id": "meshcore:6666666666666666666666666666666666666666666666666666666666666666",
              "name": "Outside Relay",
              "placeIds": []
            },
            "rssi": -90,
            "snr": 9.0,
            "timesHeard": 1
          }
        ],
        "links": [],
        "notHeard": [
          {
            "id": "meshcore:1111111111111111111111111111111111111111111111111111111111111111",
            "name": "Summit Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ],
        "packet": {
          "check": null,
          "copiesCapped": false,
          "firstHeardAt": "2026-11-05T09:00:00Z",
          "firstHops": 0,
          "hash": "e5e5e5e5e5e5e5e5",
          "kind": "CHANNEL_DATA",
          "maxHops": 0,
          "message": null,
          "receivers": 1,
          "route": "FLOOD",
          "sender": null
        },
        "unknown": [
          {
            "id": "meshcore:3333333333333333333333333333333333333333333333333333333333333333",
            "name": "Valley Relay",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          },
          {
            "id": "meshcore:5555555555555555555555555555555555555555555555555555555555555555",
            "name": "Pine Companion",
            "placeIds": [
              "area:ebbetts-pass",
              "county:calaveras-county"
            ]
          }
        ]
      }
    ]
  }
};
