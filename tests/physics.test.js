import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateBatteryHealth,
  scoreCca,
  scoreLoad,
  scoreRestVoltage,
} from "../src/batteryPhysics.js";

test("healthy measurements produce an approved result", () => {
  const result = calculateBatteryHealth({
    ageYears: 2,
    ratedCca: 950,
    measuredCca: 900,
    restVoltage: 12.72,
    loadCurrent: 475,
    loadVoltage: 10.35,
    loadSeconds: 15,
    recoveryVoltage: 12.58,
  });

  assert.equal(result.decision.key, "approved");
  assert.ok(result.score >= 80);
});

test("visible damage caps health and forces replacement", () => {
  const result = calculateBatteryHealth({
    visualDamage: true,
    measuredCca: 950,
    restVoltage: 12.8,
    loadVoltage: 10.5,
    recoveryVoltage: 12.6,
  });

  assert.equal(result.decision.key, "replaceUnsafe");
  assert.ok(result.score <= 35);
});

test("low resting voltage asks for charge and retest", () => {
  const result = calculateBatteryHealth({
    restVoltage: 12.2,
  });

  assert.equal(result.decision.key, "chargeRetest");
});

test("cold CCA readings are compensated", () => {
  assert.ok(scoreCca(700, 950, -5) > scoreCca(700, 950, 20));
});

test("weak load current reduces load-test score", () => {
  assert.ok(scoreLoad(10.25, 15, 250, 950) < scoreLoad(10.25, 15, 475, 950));
});

test("resting voltage thresholds are ordered", () => {
  assert.ok(scoreRestVoltage(12.7) > scoreRestVoltage(12.3));
});
