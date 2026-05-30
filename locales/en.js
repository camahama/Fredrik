export default {
  app: {
    title: "Fredrik Battery Test",
    shortTitle: "FB",
    category: "Truck batteries",
    htmlLang: "en",
  },
  sidebar: {
    aria: "App information",
    methodEyebrow: "Method",
    methodSteps: [
      "Visual inspection",
      "Resting voltage after rest",
      "CCA / conductance test",
      "Load test",
      "Recovery after load",
    ],
    safetyEyebrow: "Safety",
    safetyText:
      "The assessment is decision support. Always follow the battery manufacturer's instructions, use protective equipment, and test each 12 V battery separately in 24 V systems.",
  },
  language: {
    label: "Language",
    sv: "Svenska",
    en: "English",
  },
  topbar: {
    eyebrow: "Test protocol",
    heading: "Assess used battery health",
    reset: "Clear form",
  },
  metrics: {
    aria: "Summary",
    healthScore: "Health score",
    ccaRemaining: "CCA remaining",
    decision: "Assessment",
    untested: "Not tested",
  },
  sections: {
    batteryEyebrow: "Battery",
    batteryHeading: "Basic data",
    measurementsEyebrow: "Measurements",
    measurementsHeading: "Test values",
    resultEyebrow: "Result",
    resultHeading: "Enter measured values",
    resultSummary:
      "The app combines resting voltage, CCA, load test, recovery, age, and visual inspection into one assessment.",
    breakdownEyebrow: "Breakdown",
    recommendationEyebrow: "Recommendation",
    historyEyebrow: "History",
    historyHeading: "Saved tests",
  },
  fields: {
    batteryId: "ID / registration",
    batteryIdPlaceholder: "E.g. Volvo FH #12",
    systemVoltage: "System",
    system12: "12 V battery",
    system24: "24 V system, test per 12 V battery",
    batteryType: "Battery type",
    flooded: "Flooded lead-acid",
    agm: "AGM",
    efb: "EFB",
    gel: "Gel",
    ageYears: "Age, years",
    ratedCca: "Rated CCA, A",
    temperature: "Temperature, °C",
    restVoltage: "Resting voltage, V",
    measuredCca: "Measured CCA, A",
    loadCurrent: "Load current, A",
    loadVoltage: "Voltage under load, V",
    loadSeconds: "Load time, seconds",
    recoveryVoltage: "Recovery voltage, V",
    visualDamage: "Visible damage, leakage, swelling, or heavy corrosion",
    needsCharge: "The battery was not fully charged before testing",
  },
  actions: {
    calculate: "Calculate battery health",
    save: "Save test",
    clearHistory: "Clear history",
  },
  decisions: {
    replaceUnsafe: {
      title: "Replace / recycle",
      summary: "Visible damage or leakage makes the battery unsuitable for service.",
    },
    chargeRetest: {
      title: "Charge and retest",
      summary: "The battery does not appear fully charged. Charge it fully and repeat the test.",
    },
    approved: {
      title: "Approved for service",
      summary: "The measurements indicate good starting ability and stable recovery.",
    },
    monitor: {
      title: "Monitor / limit use",
      summary: "The battery probably works, but its margins are limited.",
    },
    replace: {
      title: "Replace battery",
      summary: "The combined test picture shows weak capacity or poor load tolerance.",
    },
  },
  parts: {
    rest: "Resting voltage",
    cca: "CCA remaining",
    load: "Load test",
    recovery: "Recovery",
    age: "Age",
  },
  recommendations: {
    removeFromService: "Remove the battery from service immediately and check recycling routines.",
    chargeAndRetest:
      "Fully charge the battery, let it rest, and repeat the resting-voltage and load tests.",
    lowCca:
      "CCA is low compared with the rated value. Compare with an identically tested companion battery.",
    lowLoadCurrent:
      "The load current is low. Aim for about half the CCA rating in a classic 15-second load test.",
    criticalLoadDrop:
      "Voltage drop under load is critical. Check terminals and cabling, then retest with the correct load.",
    weakRecovery: "Weak recovery indicates high internal resistance or sulfation.",
    oldBattery:
      "Age over 6 years increases breakdown risk even if individual measurements are acceptable.",
    normalFollowUp: "Document the result and use normal follow-up according to the service interval.",
  },
  history: {
    empty: "No saved tests yet.",
    unnamed: "Battery without ID",
  },
  units: {
    points: "pts",
    years: "years",
  },
};
