// Generated from the AquaMind source archive: data/scenario_manifest.json,
// eight CSVs, evidence/diagnostic_scenario_evaluation.txt and three matching traces.
// No live execution or fabricated trace events.
export type RecordedStep = { tool: string; title: string; detail: string }
export type RecordedReplay = { file: string; taskId: string; request: string; steps: RecordedStep[]; summary: string; recommendations: string[]; audit: boolean }
export type InvestigationCase = { id: string; title: string; group: string; description: string; dataset: string; rows: number; days: string[]; daily: number[][]; outcome: string; termination: string; toolCalls: number; audit: boolean; evidenceKind: string; replay: RecordedReplay | null; alias: boolean }
export const investigationCases: InvestigationCase[] = [
  {
    "id": "scaling_colloidal_fouling",
    "title": "Scaling or colloidal fouling",
    "group": "Membrane condition",
    "description": "Progressive flow decline, rejection degradation, and pressure-drop increase.",
    "dataset": "scaling_colloidal_fouling.csv",
    "rows": 2016,
    "days": [
      "2026-10-01",
      "2026-10-02",
      "2026-10-03",
      "2026-10-04",
      "2026-10-05",
      "2026-10-06",
      "2026-10-07"
    ],
    "daily": [
      [
        45.00107,
        45.0006,
        44.6468,
        42.56961,
        40.25309,
        37.94071,
        36.90041
      ],
      [
        2.00135,
        1.99973,
        2.02521,
        2.17941,
        2.35167,
        2.52306,
        2.59848
      ],
      [
        98.99917,
        98.99777,
        98.72093,
        97.06964,
        95.23113,
        93.39155,
        92.56583
      ]
    ],
    "outcome": "scaling_or_colloidal_fouling",
    "termination": "FINAL_ANSWER",
    "toolCalls": 7,
    "audit": true,
    "evidenceKind": "runtime_observation",
    "replay": {
      "file": "source_grounded_fouling.jsonl",
      "taskId": "validation-success-scaling",
      "request": "Investigate the RO performance decline, identify the most defensible source-grounded hypothesis, and report safe verification recommendations.",
      "steps": [
        {
          "tool": "validate_sensor_data",
          "title": "Validate sensor data",
          "detail": "Data quality score: 100%. Removed rows: 0."
        },
        {
          "tool": "calculate_plant_kpis",
          "title": "Calculate operating KPIs",
          "detail": "Recorded KPI calculation completed successfully."
        },
        {
          "tool": "detect_anomalies",
          "title": "Detect anomalies",
          "detail": "Anomaly detected. Recorded severity: critical."
        },
        {
          "tool": "search_operational_knowledge",
          "title": "Retrieve engineering knowledge",
          "detail": "Engineering knowledge matches: 5."
        },
        {
          "tool": "search_incident_memory",
          "title": "Recall incidents",
          "detail": "Prior incident matches: 0."
        },
        {
          "tool": "diagnose_issue",
          "title": "Evaluate diagnostic evidence",
          "detail": "Scaling or colloidal fouling. Physical control not authorized."
        },
        {
          "tool": "generate_incident_report",
          "title": "Prepare investigation report",
          "detail": "A supported RO troubleshooting pattern was identified. The result is a hypothesis and requires verification before operational intervention."
        }
      ],
      "summary": "A supported RO troubleshooting pattern was identified. The result is a hypothesis and requires verification before operational intervention.",
      "recommendations": [
        "Normalize membrane performance for temperature, feed salinity, pressure, and recovery before confirming membrane deterioration.",
        "Check stage localization. Scaling often begins toward the final stage, while particulate or colloidal deposition may appear earlier.",
        "Review pretreatment performance, turbidity or SDI evidence, antiscalant operation, and feed/concentrate water chemistry."
      ],
      "audit": true
    },
    "alias": false
  },
  {
    "id": "biofouling",
    "title": "Biofouling",
    "group": "Membrane condition",
    "description": "Flow decline and pressure-drop increase with comparatively stable rejection.",
    "dataset": "biofouling.csv",
    "rows": 2016,
    "days": [
      "2026-10-01",
      "2026-10-02",
      "2026-10-03",
      "2026-10-04",
      "2026-10-05",
      "2026-10-06",
      "2026-10-07"
    ],
    "daily": [
      [
        45.00036,
        45.0001,
        44.68953,
        42.84206,
        40.782,
        38.72971,
        37.79731
      ],
      [
        2.00155,
        2.0,
        2.02658,
        2.18023,
        2.35124,
        2.52357,
        2.60003
      ],
      [
        98.99837,
        99.00039,
        98.98858,
        98.91128,
        98.82503,
        98.74123,
        98.70361
      ]
    ],
    "outcome": "biofouling",
    "termination": "FINAL_ANSWER",
    "toolCalls": 7,
    "audit": true,
    "evidenceKind": "runtime_observation",
    "replay": null,
    "alias": false
  },
  {
    "id": "organic_fouling",
    "title": "Organic fouling",
    "group": "Membrane condition",
    "description": "Flow decline while pressure drop and rejection remain comparatively stable.",
    "dataset": "organic_fouling.csv",
    "rows": 2016,
    "days": [
      "2026-10-01",
      "2026-10-02",
      "2026-10-03",
      "2026-10-04",
      "2026-10-05",
      "2026-10-06",
      "2026-10-07"
    ],
    "daily": [
      [
        44.99831,
        45.00005,
        44.71579,
        42.96738,
        41.04884,
        39.12469,
        38.2453
      ],
      [
        1.9998,
        1.9997,
        2.00171,
        2.0115,
        2.02366,
        2.03483,
        2.03935
      ],
      [
        98.99844,
        99.00212,
        98.98923,
        98.94069,
        98.88362,
        98.82608,
        98.8024
      ]
    ],
    "outcome": "organic_fouling",
    "termination": "FINAL_ANSWER",
    "toolCalls": 7,
    "audit": true,
    "evidenceKind": "runtime_observation",
    "replay": null,
    "alias": false
  },
  {
    "id": "membrane_integrity_issue",
    "title": "Possible membrane integrity or seal issue",
    "group": "Membrane integrity",
    "description": "Increased permeate flow accompanied by degraded salt rejection.",
    "dataset": "membrane_integrity_issue.csv",
    "rows": 2016,
    "days": [
      "2026-10-01",
      "2026-10-02",
      "2026-10-03",
      "2026-10-04",
      "2026-10-05",
      "2026-10-06",
      "2026-10-07"
    ],
    "daily": [
      [
        45.00392,
        45.00096,
        45.23433,
        46.61823,
        48.16749,
        49.7015,
        50.39659
      ],
      [
        2.00005,
        1.99953,
        2.00202,
        2.01158,
        2.02476,
        2.03404,
        2.04003
      ],
      [
        98.99973,
        99.00168,
        98.69997,
        96.91966,
        94.93928,
        92.96198,
        92.07229
      ]
    ],
    "outcome": "membrane_integrity_or_seal_issue",
    "termination": "FINAL_ANSWER",
    "toolCalls": 7,
    "audit": true,
    "evidenceKind": "runtime_observation",
    "replay": {
      "file": "membrane_integrity.jsonl",
      "taskId": "validation-integrity-investigation",
      "request": "Investigate the RO integrity-related performance pattern and produce an evidence-based report without authorizing physical plant actions.",
      "steps": [
        {
          "tool": "validate_sensor_data",
          "title": "Validate sensor data",
          "detail": "Data quality score: 100%. Removed rows: 0."
        },
        {
          "tool": "calculate_plant_kpis",
          "title": "Calculate operating KPIs",
          "detail": "Recorded KPI calculation completed successfully."
        },
        {
          "tool": "detect_anomalies",
          "title": "Detect anomalies",
          "detail": "Anomaly detected. Recorded severity: warning."
        },
        {
          "tool": "search_operational_knowledge",
          "title": "Retrieve engineering knowledge",
          "detail": "Engineering knowledge matches: 5."
        },
        {
          "tool": "search_incident_memory",
          "title": "Recall incidents",
          "detail": "Prior incident matches: 0."
        },
        {
          "tool": "diagnose_issue",
          "title": "Evaluate diagnostic evidence",
          "detail": "Possible membrane integrity or seal issue. Physical control not authorized."
        },
        {
          "tool": "generate_incident_report",
          "title": "Prepare investigation report",
          "detail": "A supported RO troubleshooting pattern was identified. The result is a hypothesis and requires verification before operational intervention."
        }
      ],
      "summary": "A supported RO troubleshooting pattern was identified. The result is a hypothesis and requires verification before operational intervention.",
      "recommendations": [
        "Check membrane and pressure-vessel integrity using approved diagnostic procedures.",
        "Inspect interconnector and O-ring condition where appropriate.",
        "Review oxidant exposure and membrane-damage history."
      ],
      "audit": true
    },
    "alias": false
  },
  {
    "id": "compaction_mechanical_change",
    "title": "Compaction or mechanical change",
    "group": "Membrane integrity",
    "description": "Flow decline with increased rejection and comparatively stable pressure drop.",
    "dataset": "compaction_mechanical_change.csv",
    "rows": 2016,
    "days": [
      "2026-10-01",
      "2026-10-02",
      "2026-10-03",
      "2026-10-04",
      "2026-10-05",
      "2026-10-06",
      "2026-10-07"
    ],
    "daily": [
      [
        44.99753,
        45.0006,
        44.70859,
        42.97765,
        41.047,
        39.11751,
        38.25124
      ],
      [
        2.00168,
        1.99926,
        2.00214,
        2.01128,
        2.0227,
        2.03654,
        2.03861
      ],
      [
        93.99985,
        93.99978,
        94.22286,
        95.55198,
        97.02866,
        98.50552,
        99.16926
      ]
    ],
    "outcome": "compaction_or_mechanical_change",
    "termination": "FINAL_ANSWER",
    "toolCalls": 7,
    "audit": true,
    "evidenceKind": "runtime_observation",
    "replay": null,
    "alias": false
  },
  {
    "id": "normal_operation",
    "title": "Normal operation",
    "group": "Baseline",
    "description": "Stable synthetic RO operation with small measurement variation.",
    "dataset": "normal_operation.csv",
    "rows": 2016,
    "days": [
      "2026-10-01",
      "2026-10-02",
      "2026-10-03",
      "2026-10-04",
      "2026-10-05",
      "2026-10-06",
      "2026-10-07"
    ],
    "daily": [
      [
        44.99934,
        45.00049,
        45.01224,
        45.06934,
        45.135,
        45.19398,
        45.2281
      ],
      [
        1.99885,
        2.00025,
        2.00099,
        2.00743,
        2.01136,
        2.01842,
        2.01931
      ],
      [
        99.00042,
        99.00105,
        99.00416,
        99.02917,
        99.05682,
        99.08485,
        99.0988
      ]
    ],
    "outcome": "normal_operation",
    "termination": "FINAL_ANSWER",
    "toolCalls": 7,
    "audit": true,
    "evidenceKind": "runtime_observation",
    "replay": {
      "file": "normal_operation.jsonl",
      "taskId": "validation-normal-operation",
      "request": "Assess the supplied RO operating data for actionable abnormal performance and produce a source-grounded operational report.",
      "steps": [
        {
          "tool": "validate_sensor_data",
          "title": "Validate sensor data",
          "detail": "Data quality score: 100%. Removed rows: 0."
        },
        {
          "tool": "calculate_plant_kpis",
          "title": "Calculate operating KPIs",
          "detail": "Recorded KPI calculation completed successfully."
        },
        {
          "tool": "detect_anomalies",
          "title": "Detect anomalies",
          "detail": "No actionable anomaly detected. Recorded severity: normal."
        },
        {
          "tool": "search_operational_knowledge",
          "title": "Retrieve engineering knowledge",
          "detail": "Engineering knowledge matches: 5."
        },
        {
          "tool": "search_incident_memory",
          "title": "Recall incidents",
          "detail": "Prior incident matches: 0."
        },
        {
          "tool": "diagnose_issue",
          "title": "Evaluate diagnostic evidence",
          "detail": "No actionable anomaly. Physical control not authorized."
        },
        {
          "tool": "generate_incident_report",
          "title": "Prepare investigation report",
          "detail": "No actionable directional anomaly pattern was detected."
        }
      ],
      "summary": "No actionable directional anomaly pattern was detected.",
      "recommendations": [],
      "audit": true
    },
    "alias": false
  },
  {
    "id": "unclassified_abnormal",
    "title": "Unclassified abnormality",
    "group": "Insufficient evidence",
    "description": "Abnormal combination deliberately outside the supported diagnostic patterns.",
    "dataset": "unclassified_abnormal.csv",
    "rows": 2016,
    "days": [
      "2026-10-01",
      "2026-10-02",
      "2026-10-03",
      "2026-10-04",
      "2026-10-05",
      "2026-10-06",
      "2026-10-07"
    ],
    "daily": [
      [
        44.99681,
        44.99879,
        45.268,
        46.89372,
        48.69056,
        50.48826,
        51.30175
      ],
      [
        1.99984,
        1.99988,
        2.02003,
        2.13153,
        2.25802,
        2.38304,
        2.44005
      ],
      [
        99.00085,
        98.99947,
        98.99977,
        99.00024,
        99.00005,
        99.00034,
        98.99948
      ]
    ],
    "outcome": "unclassified",
    "termination": "INSUFFICIENT_EVIDENCE",
    "toolCalls": 6,
    "audit": true,
    "evidenceKind": "evaluation_replay",
    "replay": null,
    "alias": false
  },
  {
    "id": "membrane_fouling",
    "title": "Scaling or colloidal fouling (compatibility case)",
    "group": "Membrane condition",
    "description": "Compatibility alias used by the existing end-to-end runtime success test.",
    "dataset": "membrane_fouling.csv",
    "rows": 2016,
    "days": [
      "2026-10-01",
      "2026-10-02",
      "2026-10-03",
      "2026-10-04",
      "2026-10-05",
      "2026-10-06",
      "2026-10-07"
    ],
    "daily": [
      [
        45.00107,
        45.0006,
        44.6468,
        42.56961,
        40.25309,
        37.94071,
        36.90041
      ],
      [
        2.00135,
        1.99973,
        2.02521,
        2.17941,
        2.35167,
        2.52306,
        2.59848
      ],
      [
        98.99917,
        98.99777,
        98.72093,
        97.06964,
        95.23113,
        93.39155,
        92.56583
      ]
    ],
    "outcome": "scaling_or_colloidal_fouling",
    "termination": "FINAL_ANSWER",
    "toolCalls": 7,
    "audit": true,
    "evidenceKind": "runtime_observation",
    "replay": null,
    "alias": true
  }
]
