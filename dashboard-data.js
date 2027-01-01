// Aggregated synthetic public sales data (month and region).
const DASHBOARD_DATA = [
  {
    "month": "2025-01",
    "region": "Nord",
    "revenue": 80524.85,
    "cost": 53459.3,
    "orders": 67,
    "plan": null
  },
  {
    "month": "2025-01",
    "region": "Ost",
    "revenue": 20133.95,
    "cost": 13294.7,
    "orders": 22,
    "plan": null
  },
  {
    "month": "2025-01",
    "region": "Süd",
    "revenue": 79398.45,
    "cost": 52377.93,
    "orders": 84,
    "plan": null
  },
  {
    "month": "2025-01",
    "region": "West",
    "revenue": 86666.65,
    "cost": 59193.35,
    "orders": 79,
    "plan": null
  },
  {
    "month": "2025-02",
    "region": "Nord",
    "revenue": 50211.75,
    "cost": 34010.2,
    "orders": 52,
    "plan": null
  },
  {
    "month": "2025-02",
    "region": "Ost",
    "revenue": 40895.2,
    "cost": 27148.57,
    "orders": 26,
    "plan": null
  },
  {
    "month": "2025-02",
    "region": "Süd",
    "revenue": 77225.35,
    "cost": 53137.64,
    "orders": 68,
    "plan": null
  },
  {
    "month": "2025-02",
    "region": "West",
    "revenue": 92834.55,
    "cost": 61435.63,
    "orders": 82,
    "plan": null
  },
  {
    "month": "2025-03",
    "region": "Nord",
    "revenue": 59114.65,
    "cost": 40234.75,
    "orders": 60,
    "plan": null
  },
  {
    "month": "2025-03",
    "region": "Ost",
    "revenue": 37137.25,
    "cost": 24668.27,
    "orders": 27,
    "plan": null
  },
  {
    "month": "2025-03",
    "region": "Süd",
    "revenue": 67026.05,
    "cost": 45992.42,
    "orders": 75,
    "plan": null
  },
  {
    "month": "2025-03",
    "region": "West",
    "revenue": 98830.95,
    "cost": 65054.91,
    "orders": 90,
    "plan": null
  },
  {
    "month": "2025-04",
    "region": "Nord",
    "revenue": 70239.85,
    "cost": 45845.06,
    "orders": 57,
    "plan": null
  },
  {
    "month": "2025-04",
    "region": "Ost",
    "revenue": 27299.4,
    "cost": 18276.52,
    "orders": 29,
    "plan": null
  },
  {
    "month": "2025-04",
    "region": "Süd",
    "revenue": 97556.95,
    "cost": 64258.34,
    "orders": 65,
    "plan": null
  },
  {
    "month": "2025-04",
    "region": "West",
    "revenue": 75367.4,
    "cost": 49339.61,
    "orders": 84,
    "plan": null
  },
  {
    "month": "2025-05",
    "region": "Nord",
    "revenue": 71725.15,
    "cost": 50005.5,
    "orders": 69,
    "plan": null
  },
  {
    "month": "2025-05",
    "region": "Ost",
    "revenue": 25155.8,
    "cost": 16807.68,
    "orders": 24,
    "plan": null
  },
  {
    "month": "2025-05",
    "region": "Süd",
    "revenue": 77118.2,
    "cost": 50900.98,
    "orders": 67,
    "plan": null
  },
  {
    "month": "2025-05",
    "region": "West",
    "revenue": 73580.7,
    "cost": 50463.63,
    "orders": 68,
    "plan": null
  },
  {
    "month": "2025-06",
    "region": "Nord",
    "revenue": 68814.05,
    "cost": 45130.47,
    "orders": 58,
    "plan": null
  },
  {
    "month": "2025-06",
    "region": "Ost",
    "revenue": 23882.95,
    "cost": 14481.24,
    "orders": 21,
    "plan": null
  },
  {
    "month": "2025-06",
    "region": "Süd",
    "revenue": 77834.15,
    "cost": 53157.54,
    "orders": 68,
    "plan": null
  },
  {
    "month": "2025-06",
    "region": "West",
    "revenue": 76390.1,
    "cost": 49845.77,
    "orders": 69,
    "plan": null
  },
  {
    "month": "2025-07",
    "region": "Nord",
    "revenue": 42101.5,
    "cost": 26241.95,
    "orders": 44,
    "plan": null
  },
  {
    "month": "2025-07",
    "region": "Ost",
    "revenue": 34475.1,
    "cost": 23463,
    "orders": 24,
    "plan": null
  },
  {
    "month": "2025-07",
    "region": "Süd",
    "revenue": 64811.1,
    "cost": 45945.02,
    "orders": 56,
    "plan": null
  },
  {
    "month": "2025-07",
    "region": "West",
    "revenue": 65037.15,
    "cost": 44220.83,
    "orders": 68,
    "plan": null
  },
  {
    "month": "2025-08",
    "region": "Nord",
    "revenue": 65782.45,
    "cost": 43335.38,
    "orders": 51,
    "plan": null
  },
  {
    "month": "2025-08",
    "region": "Ost",
    "revenue": 25701.95,
    "cost": 16970.33,
    "orders": 22,
    "plan": null
  },
  {
    "month": "2025-08",
    "region": "Süd",
    "revenue": 54743.7,
    "cost": 36253.82,
    "orders": 59,
    "plan": null
  },
  {
    "month": "2025-08",
    "region": "West",
    "revenue": 64736.2,
    "cost": 43854.64,
    "orders": 55,
    "plan": null
  },
  {
    "month": "2025-09",
    "region": "Nord",
    "revenue": 59829.85,
    "cost": 40447.11,
    "orders": 63,
    "plan": null
  },
  {
    "month": "2025-09",
    "region": "Ost",
    "revenue": 39061.35,
    "cost": 27231.68,
    "orders": 35,
    "plan": null
  },
  {
    "month": "2025-09",
    "region": "Süd",
    "revenue": 68337.5,
    "cost": 46103.78,
    "orders": 70,
    "plan": null
  },
  {
    "month": "2025-09",
    "region": "West",
    "revenue": 95910.05,
    "cost": 63311.13,
    "orders": 96,
    "plan": null
  },
  {
    "month": "2025-10",
    "region": "Nord",
    "revenue": 73749.45,
    "cost": 47736.18,
    "orders": 70,
    "plan": null
  },
  {
    "month": "2025-10",
    "region": "Ost",
    "revenue": 42104.75,
    "cost": 28780.21,
    "orders": 34,
    "plan": null
  },
  {
    "month": "2025-10",
    "region": "Süd",
    "revenue": 76795.35,
    "cost": 50214.07,
    "orders": 72,
    "plan": null
  },
  {
    "month": "2025-10",
    "region": "West",
    "revenue": 111393.7,
    "cost": 74759.97,
    "orders": 93,
    "plan": null
  },
  {
    "month": "2025-11",
    "region": "Nord",
    "revenue": 84437.6,
    "cost": 55897.79,
    "orders": 83,
    "plan": null
  },
  {
    "month": "2025-11",
    "region": "Ost",
    "revenue": 50309.85,
    "cost": 34640.79,
    "orders": 35,
    "plan": null
  },
  {
    "month": "2025-11",
    "region": "Süd",
    "revenue": 77332.35,
    "cost": 51481.87,
    "orders": 75,
    "plan": null
  },
  {
    "month": "2025-11",
    "region": "West",
    "revenue": 126961.55,
    "cost": 86144.86,
    "orders": 95,
    "plan": null
  },
  {
    "month": "2025-12",
    "region": "Nord",
    "revenue": 90426.4,
    "cost": 60494.75,
    "orders": 78,
    "plan": null
  },
  {
    "month": "2025-12",
    "region": "Ost",
    "revenue": 27556.55,
    "cost": 17958.28,
    "orders": 26,
    "plan": null
  },
  {
    "month": "2025-12",
    "region": "Süd",
    "revenue": 69349.65,
    "cost": 45448.5,
    "orders": 72,
    "plan": null
  },
  {
    "month": "2025-12",
    "region": "West",
    "revenue": 105610.7,
    "cost": 71172.59,
    "orders": 93,
    "plan": null
  },
  {
    "month": "2026-01",
    "region": "Nord",
    "revenue": 61978.05,
    "cost": 41943.88,
    "orders": 64,
    "plan": 75800
  },
  {
    "month": "2026-01",
    "region": "Ost",
    "revenue": 21263.05,
    "cost": 14250.92,
    "orders": 25,
    "plan": 36500
  },
  {
    "month": "2026-01",
    "region": "Süd",
    "revenue": 88563.25,
    "cost": 59518.05,
    "orders": 91,
    "plan": 82300
  },
  {
    "month": "2026-01",
    "region": "West",
    "revenue": 86530.85,
    "cost": 55073.54,
    "orders": 88,
    "plan": 99600
  },
  {
    "month": "2026-02",
    "region": "Nord",
    "revenue": 60920.1,
    "cost": 43400.67,
    "orders": 49,
    "plan": 68600
  },
  {
    "month": "2026-02",
    "region": "Ost",
    "revenue": 27407.4,
    "cost": 18899.7,
    "orders": 30,
    "plan": 33000
  },
  {
    "month": "2026-02",
    "region": "Süd",
    "revenue": 94053.2,
    "cost": 64917.97,
    "orders": 82,
    "plan": 74500
  },
  {
    "month": "2026-02",
    "region": "West",
    "revenue": 82632.65,
    "cost": 53496.26,
    "orders": 81,
    "plan": 90100
  },
  {
    "month": "2026-03",
    "region": "Nord",
    "revenue": 67368.75,
    "cost": 44142.54,
    "orders": 64,
    "plan": 75800
  },
  {
    "month": "2026-03",
    "region": "Ost",
    "revenue": 17913.7,
    "cost": 11753.99,
    "orders": 26,
    "plan": 36500
  },
  {
    "month": "2026-03",
    "region": "Süd",
    "revenue": 98268.3,
    "cost": 65623.09,
    "orders": 94,
    "plan": 82300
  },
  {
    "month": "2026-03",
    "region": "West",
    "revenue": 78628.75,
    "cost": 52647.03,
    "orders": 84,
    "plan": 99600
  },
  {
    "month": "2026-04",
    "region": "Nord",
    "revenue": 55923.2,
    "cost": 39280.39,
    "orders": 38,
    "plan": 70700
  },
  {
    "month": "2026-04",
    "region": "Ost",
    "revenue": 49084.2,
    "cost": 34248.02,
    "orders": 42,
    "plan": 34100
  },
  {
    "month": "2026-04",
    "region": "Süd",
    "revenue": 74580.45,
    "cost": 48104.96,
    "orders": 82,
    "plan": 76800
  },
  {
    "month": "2026-04",
    "region": "West",
    "revenue": 101394.45,
    "cost": 67709.22,
    "orders": 88,
    "plan": 92900
  },
  {
    "month": "2026-05",
    "region": "Nord",
    "revenue": 75001.4,
    "cost": 51935.52,
    "orders": 64,
    "plan": 68600
  },
  {
    "month": "2026-05",
    "region": "Ost",
    "revenue": 45324,
    "cost": 30227.19,
    "orders": 29,
    "plan": 33000
  },
  {
    "month": "2026-05",
    "region": "Süd",
    "revenue": 77692.3,
    "cost": 52603.75,
    "orders": 65,
    "plan": 74500
  },
  {
    "month": "2026-05",
    "region": "West",
    "revenue": 97773.2,
    "cost": 67974.49,
    "orders": 84,
    "plan": 90100
  },
  {
    "month": "2026-06",
    "region": "Nord",
    "revenue": 70485.6,
    "cost": 46513.92,
    "orders": 67,
    "plan": 64900
  },
  {
    "month": "2026-06",
    "region": "Ost",
    "revenue": 28210.55,
    "cost": 18028.48,
    "orders": 24,
    "plan": 31300
  },
  {
    "month": "2026-06",
    "region": "Süd",
    "revenue": 87235.1,
    "cost": 59523.31,
    "orders": 66,
    "plan": 70600
  },
  {
    "month": "2026-06",
    "region": "West",
    "revenue": 83006.95,
    "cost": 55423.76,
    "orders": 73,
    "plan": 85300
  },
  {
    "month": "2026-07",
    "region": "Nord",
    "revenue": 36128.75,
    "cost": 23065.98,
    "orders": 47,
    "plan": 57700
  },
  {
    "month": "2026-07",
    "region": "Ost",
    "revenue": 25227.6,
    "cost": 15899.93,
    "orders": 21,
    "plan": 27800
  },
  {
    "month": "2026-07",
    "region": "Süd",
    "revenue": 68957.95,
    "cost": 46022.49,
    "orders": 67,
    "plan": 62700
  },
  {
    "month": "2026-07",
    "region": "West",
    "revenue": 81259.65,
    "cost": 54778.29,
    "orders": 69,
    "plan": 75800
  },
  {
    "month": "2026-08",
    "region": "Nord",
    "revenue": 35475.5,
    "cost": 23821.41,
    "orders": 34,
    "plan": 56300
  },
  {
    "month": "2026-08",
    "region": "Ost",
    "revenue": 32847.9,
    "cost": 21009.97,
    "orders": 27,
    "plan": 27100
  },
  {
    "month": "2026-08",
    "region": "Süd",
    "revenue": 66102.05,
    "cost": 43215.73,
    "orders": 65,
    "plan": 61200
  },
  {
    "month": "2026-08",
    "region": "West",
    "revenue": 74297.9,
    "cost": 48214.46,
    "orders": 73,
    "plan": 74000
  },
  {
    "month": "2026-09",
    "region": "Nord",
    "revenue": 62873.75,
    "cost": 41945.02,
    "orders": 65,
    "plan": 79400
  },
  {
    "month": "2026-09",
    "region": "Ost",
    "revenue": 33825.8,
    "cost": 23276.23,
    "orders": 31,
    "plan": 38300
  },
  {
    "month": "2026-09",
    "region": "Süd",
    "revenue": 107311.15,
    "cost": 74821.13,
    "orders": 100,
    "plan": 86200
  },
  {
    "month": "2026-09",
    "region": "West",
    "revenue": 100075.55,
    "cost": 68158.28,
    "orders": 85,
    "plan": 104300
  },
  {
    "month": "2026-10",
    "region": "Nord",
    "revenue": 57483.85,
    "cost": 37196.06,
    "orders": 58,
    "plan": 80800
  },
  {
    "month": "2026-10",
    "region": "Ost",
    "revenue": 25440.7,
    "cost": 17424.89,
    "orders": 29,
    "plan": 39000
  },
  {
    "month": "2026-10",
    "region": "Süd",
    "revenue": 131838.55,
    "cost": 87782.34,
    "orders": 101,
    "plan": 87800
  },
  {
    "month": "2026-10",
    "region": "West",
    "revenue": 96875.05,
    "cost": 65025.61,
    "orders": 98,
    "plan": 106200
  },
  {
    "month": "2026-11",
    "region": "Nord",
    "revenue": 74965.6,
    "cost": 47402.31,
    "orders": 75,
    "plan": 86600
  },
  {
    "month": "2026-11",
    "region": "Ost",
    "revenue": 45644.5,
    "cost": 31729.14,
    "orders": 34,
    "plan": 41700
  },
  {
    "month": "2026-11",
    "region": "Süd",
    "revenue": 108794.9,
    "cost": 71753.05,
    "orders": 101,
    "plan": 94100
  },
  {
    "month": "2026-11",
    "region": "West",
    "revenue": 113772.15,
    "cost": 76336.77,
    "orders": 96,
    "plan": 113800
  },
  {
    "month": "2026-12",
    "region": "Nord",
    "revenue": 61948.25,
    "cost": 41660.37,
    "orders": 61,
    "plan": 80800
  },
  {
    "month": "2026-12",
    "region": "Ost",
    "revenue": 23246.65,
    "cost": 15591.95,
    "orders": 25,
    "plan": 39000
  },
  {
    "month": "2026-12",
    "region": "Süd",
    "revenue": 126401.95,
    "cost": 83525.59,
    "orders": 101,
    "plan": 87800
  },
  {
    "month": "2026-12",
    "region": "West",
    "revenue": 117384.45,
    "cost": 78736.37,
    "orders": 99,
    "plan": 106200
  }
];
