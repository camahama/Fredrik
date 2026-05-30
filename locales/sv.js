export default {
  app: {
    title: "Fredrik Batteritest",
    shortTitle: "FB",
    category: "Lastbilsbatterier",
    htmlLang: "sv",
  },
  sidebar: {
    aria: "Appinformation",
    methodEyebrow: "Metodik",
    methodSteps: [
      "Visuell kontroll",
      "Vilospänning efter vila",
      "CCA / konduktansprov",
      "Belastningsprov",
      "Återhämtning efter belastning",
    ],
    safetyEyebrow: "Säkerhet",
    safetyText:
      "Bedömningen är ett beslutsstöd. Följ alltid batteritillverkarens anvisningar, använd skyddsutrustning och testa varje 12 V-batteri separat i 24 V-system.",
  },
  language: {
    label: "Språk",
    sv: "Svenska",
    en: "English",
  },
  topbar: {
    eyebrow: "Testprotokoll",
    heading: "Bedöm hälsa på använda batterier",
    reset: "Rensa formuläret",
  },
  metrics: {
    aria: "Sammanfattning",
    healthScore: "Hälsopoäng",
    ccaRemaining: "CCA kvar",
    decision: "Bedömning",
    untested: "Ej testad",
  },
  sections: {
    batteryEyebrow: "Batteri",
    batteryHeading: "Grunddata",
    measurementsEyebrow: "Mätningar",
    measurementsHeading: "Testvärden",
    resultEyebrow: "Resultat",
    resultHeading: "Fyll i mätvärden",
    resultSummary:
      "Appen kombinerar vilospänning, CCA, belastningsprov, återhämtning, ålder och visuell kontroll till en samlad bedömning.",
    breakdownEyebrow: "Delresultat",
    recommendationEyebrow: "Rekommendation",
    historyEyebrow: "Historik",
    historyHeading: "Sparade tester",
  },
  fields: {
    batteryId: "ID / registrering",
    batteryIdPlaceholder: "Ex. Volvo FH #12",
    systemVoltage: "System",
    system12: "12 V batteri",
    system24: "24 V system, test per 12 V batteri",
    batteryType: "Batterityp",
    flooded: "Vattnat bly/syra",
    agm: "AGM",
    efb: "EFB",
    gel: "Gel",
    ageYears: "Ålder, år",
    ratedCca: "Märkt CCA, A",
    temperature: "Temperatur, °C",
    restVoltage: "Vilospänning, V",
    measuredCca: "Uppmätt CCA, A",
    loadCurrent: "Belastningsström, A",
    loadVoltage: "Spänning under last, V",
    loadSeconds: "Lasttid, sekunder",
    recoveryVoltage: "Återhämtningsspänning, V",
    visualDamage: "Synlig skada, läckage, svullnad eller kraftig korrosion",
    needsCharge: "Batteriet var inte fulladdat före test",
  },
  actions: {
    calculate: "Beräkna batterihälsa",
    save: "Spara test",
    clearHistory: "Rensa historik",
  },
  decisions: {
    replaceUnsafe: {
      title: "Byt / kassera",
      summary: "Synlig skada eller läckage gör batteriet olämpligt för drift.",
    },
    chargeRetest: {
      title: "Ladda och testa om",
      summary: "Batteriet verkar inte vara fulladdat. Ladda fullt och gör om testet.",
    },
    approved: {
      title: "Godkänt för fortsatt drift",
      summary: "Mätvärdena indikerar bra startförmåga och stabil återhämtning.",
    },
    monitor: {
      title: "Bevaka / begränsa användning",
      summary: "Batteriet fungerar troligen, men marginalerna är begränsade.",
    },
    replace: {
      title: "Byt batteri",
      summary: "Samlad testbild visar svag kapacitet eller dålig belastningstålighet.",
    },
  },
  parts: {
    rest: "Vilospänning",
    cca: "CCA kvar",
    load: "Belastningsprov",
    recovery: "Återhämtning",
    age: "Ålder",
  },
  recommendations: {
    removeFromService: "Ta batteriet ur bruk direkt och kontrollera miljöhantering.",
    chargeAndRetest:
      "Ladda batteriet fullt, låt det vila och gör om vilospännings- och belastningsprov.",
    lowCca:
      "CCA är låg i förhållande till märkvärdet. Jämför med identiskt testat systerbatteri.",
    lowLoadCurrent:
      "Belastningsströmmen är låg. Sikta på ungefär halva CCA-värdet vid klassiskt 15 sekunders belastningsprov.",
    criticalLoadDrop:
      "Spänningsfall under last är kritiskt. Kontrollera poler, kablage och prova igen med korrekt last.",
    weakRecovery: "Svag återhämtning tyder på hög intern resistans eller sulfatiering.",
    oldBattery:
      "Ålder över 6 år ökar risken för driftstopp även om enskilda värden är godkända.",
    normalFollowUp: "Dokumentera resultatet och sätt normal uppföljning enligt serviceintervall.",
  },
  history: {
    empty: "Inga sparade tester än.",
    unnamed: "Batteri utan ID",
  },
  units: {
    points: "p",
    years: "år",
  },
};
