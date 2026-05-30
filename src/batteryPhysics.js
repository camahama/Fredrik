export const defaultBatteryValues = Object.freeze({
  batteryId: "",
  systemVoltage: "12",
  batteryType: "flooded",
  ageYears: 3,
  ratedCca: 950,
  temperature: 20,
  restVoltage: 12.55,
  measuredCca: 760,
  loadCurrent: 475,
  loadVoltage: 10.25,
  loadSeconds: 15,
  recoveryVoltage: 12.42,
  visualDamage: false,
  needsCharge: false,
});

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function scoreRestVoltage(voltage) {
  if (voltage >= 12.65) return 100;
  if (voltage >= 12.5) return 85;
  if (voltage >= 12.35) return 65;
  if (voltage >= 12.2) return 40;
  return 15;
}

export function scoreCca(measured, rated, temperature) {
  const coldCorrection = temperature < 0 ? 1.12 : temperature < 10 ? 1.06 : 1;
  const ratio = rated > 0 ? (measured * coldCorrection) / rated : 0;
  return clamp(ratio * 100, 0, 110);
}

export function scoreLoad(loadVoltage, seconds, loadCurrent, ratedCca) {
  const timePenalty = seconds < 10 ? 12 : seconds < 15 ? 6 : 0;
  const targetCurrent = ratedCca * 0.5;
  const currentRatio = targetCurrent > 0 ? loadCurrent / targetCurrent : 0;
  const currentPenalty = currentRatio < 0.8 ? 18 : currentRatio < 0.95 ? 8 : 0;

  if (loadVoltage >= 10.2) return 100 - timePenalty - currentPenalty;
  if (loadVoltage >= 9.8) return 78 - timePenalty - currentPenalty;
  if (loadVoltage >= 9.6) return 55 - timePenalty - currentPenalty;
  return 20 - timePenalty - currentPenalty;
}

export function scoreRecovery(recoveryVoltage, restVoltage) {
  const voltageDrop = restVoltage - recoveryVoltage;

  if (recoveryVoltage >= 12.45 && voltageDrop <= 0.18) return 100;
  if (recoveryVoltage >= 12.3 && voltageDrop <= 0.3) return 75;
  if (recoveryVoltage >= 12.15) return 45;
  return 15;
}

export function scoreAge(ageYears) {
  if (ageYears <= 2) return 100;
  if (ageYears <= 4) return 82;
  if (ageYears <= 6) return 58;
  if (ageYears <= 8) return 32;
  return 15;
}

export function getDecision(score, values) {
  if (values.visualDamage) {
    return {
      level: "bad",
      key: "replaceUnsafe",
    };
  }

  if (values.needsCharge || values.restVoltage < 12.35) {
    return {
      level: "watch",
      key: "chargeRetest",
    };
  }

  if (score >= 80) {
    return {
      level: "good",
      key: "approved",
    };
  }

  if (score >= 60) {
    return {
      level: "watch",
      key: "monitor",
    };
  }

  return {
    level: "bad",
    key: "replace",
  };
}

export function buildRecommendationKeys(values, result) {
  const recommendations = [];

  if (values.visualDamage) {
    recommendations.push("removeFromService");
  }

  if (values.restVoltage < 12.35 || values.needsCharge) {
    recommendations.push("chargeAndRetest");
  }

  if (result.parts.cca.score < 70) {
    recommendations.push("lowCca");
  }

  if (values.loadCurrent < values.ratedCca * 0.4) {
    recommendations.push("lowLoadCurrent");
  }

  if (result.parts.load.score < 60) {
    recommendations.push("criticalLoadDrop");
  }

  if (result.parts.recovery.score < 60) {
    recommendations.push("weakRecovery");
  }

  if (values.ageYears >= 6) {
    recommendations.push("oldBattery");
  }

  if (recommendations.length === 0) {
    recommendations.push("normalFollowUp");
  }

  return recommendations;
}

export function calculateBatteryHealth(inputValues) {
  const values = {
    ...defaultBatteryValues,
    ...inputValues,
  };
  const ccaPercent = values.ratedCca > 0 ? (values.measuredCca / values.ratedCca) * 100 : 0;
  const parts = {
    rest: {
      key: "rest",
      score: scoreRestVoltage(values.restVoltage),
      weight: 0.22,
      values: {
        voltage: values.restVoltage,
      },
    },
    cca: {
      key: "cca",
      score: scoreCca(values.measuredCca, values.ratedCca, values.temperature),
      weight: 0.28,
      values: {
        percent: ccaPercent,
      },
    },
    load: {
      key: "load",
      score: scoreLoad(
        values.loadVoltage,
        values.loadSeconds,
        values.loadCurrent,
        values.ratedCca,
      ),
      weight: 0.24,
      values: {
        voltage: values.loadVoltage,
        current: values.loadCurrent,
        seconds: values.loadSeconds,
      },
    },
    recovery: {
      key: "recovery",
      score: scoreRecovery(values.recoveryVoltage, values.restVoltage),
      weight: 0.16,
      values: {
        voltage: values.recoveryVoltage,
      },
    },
    age: {
      key: "age",
      score: scoreAge(values.ageYears),
      weight: 0.1,
      values: {
        years: values.ageYears,
      },
    },
  };

  let weightedScore = Object.values(parts).reduce((sum, part) => {
    return sum + clamp(part.score, 0, 100) * part.weight;
  }, 0);

  if (values.visualDamage) weightedScore = Math.min(weightedScore, 35);
  if (values.needsCharge) weightedScore = Math.min(weightedScore, 68);

  const score = Math.round(clamp(weightedScore, 0, 100));
  const result = {
    score,
    ccaPercent,
    decision: getDecision(score, values),
    parts,
    values,
  };

  return {
    ...result,
    recommendationKeys: buildRecommendationKeys(values, result),
  };
}
