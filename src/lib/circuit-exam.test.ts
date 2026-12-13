/// <reference types="bun" />
import { expect, test } from "bun:test";

// Independent arithmetic checks for the original course PDF, not generated answers.
test("page 33 downward current-source polarity gives 2.6 amperes", () => {
  const nodeVoltage = (10 / 6 - 4) / (1 / 6 + 1 / 4);
  expect((10 - nodeVoltage) / 6).toBeCloseTo(2.6, 10);
});

test("pages 44–47 bridge load currents use 2 volts and 4.8 ohms", () => {
  const voltage = 10 * 6 / (4 + 6) - 10 * 4 / (6 + 4);
  const resistance = 2 * (4 * 6 / (4 + 6));
  expect(voltage / (resistance + 1.2)).toBeCloseTo(1 / 3, 10);
  expect(voltage / (resistance + 5.2)).toBeCloseTo(0.2, 10);
});

test("pages 48–49 original circuit gives 0.8 amperes and 7 ohms, not the printed answers", () => {
  const leftConductance = 1 / ((3 * 6 / (3 + 6)) + 8);
  const voltage = (4 * leftConductance + 2) / (leftConductance + 1 / 10);
  const resistance = 1 / (leftConductance + 1 / 10);
  expect(voltage).toBeCloseTo(12, 10);
  expect(voltage / (resistance + 10)).toBeCloseTo(0.8, 10);
  expect(voltage - resistance).toBeCloseTo(7, 10);
});

test("pages 50–51 maximum power uses the unrounded equivalent resistance", () => {
  const voltage = (50 / 30 + 85 / 5) / (1 / 30 + 1 / 5);
  const resistance = 1 / (1 / 30 + 1 / 5);
  expect(resistance).toBeCloseTo(30 / 7, 10);
  expect(voltage ** 2 / (4 * resistance)).toBeCloseTo(1120 / 3, 10);
});

test("page 74 supplied voltmeter readings give 59.1514 ohms", () => {
  const current = 81.65 / 50;
  const inductiveReactance = ((111.54 ** 2 - 100 ** 2) / current ** 2 + 2500) / 100;
  const resistance = Math.sqrt((111.54 / current) ** 2 - inductiveReactance ** 2);
  expect(inductiveReactance).toBeCloseTo(34.1543, 4);
  expect(resistance).toBeCloseTo(59.1514, 4);
});

test("pages 78–79 initial capacitor current is positive 0.2 milliamperes", () => {
  const initialVoltage = 10 * 40000 / (10000 + 40000);
  expect((10 - initialVoltage) / 10000).toBeCloseTo(0.0002, 10);
});

test("pages 80–81 RLC continuity gives all five initial values", () => {
  const inductorCurrent = 12 / (4 + 6);
  const capacitorVoltage = 6 * inductorCurrent;
  const nodeVoltage = (12 / 4 - inductorCurrent) / (1 / 4 + 1 / 2);
  expect(inductorCurrent).toBeCloseTo(1.2, 10);
  expect(capacitorVoltage).toBeCloseTo(7.2, 10);
  expect(nodeVoltage).toBeCloseTo(2.4, 10);
  expect(nodeVoltage - capacitorVoltage).toBeCloseTo(-4.8, 10);
  expect(inductorCurrent - capacitorVoltage / 6).toBeCloseTo(0, 10);
});

test("pages 82–84 distinguish the left and right resistor outputs", () => {
  const inputVoltage = 1 / (1 / 2 + 1 / (1 + 1));
  const capacitorResistance = 1 / (1 / 1 + 1 / (1 + 2));
  expect(inputVoltage).toBeCloseTo(1, 10);
  expect(inputVoltage / 2).toBeCloseTo(0.5, 10);
  expect(capacitorResistance * 4).toBeCloseTo(3, 10);
});

test("pages 85–86 transient satisfies initial voltage, final voltage and time constant", () => {
  const finalVoltage = (2 + 30 / 60) / (1 / 30 + 1 / 60);
  const timeConstant = 0.5 / (1 / 30 + 1 / 60);
  const voltage = (t: number) => finalVoltage + (30 - finalVoltage) * Math.exp(-t / timeConstant);
  expect(finalVoltage).toBeCloseTo(50, 10);
  expect(timeConstant).toBeCloseTo(10, 10);
  expect(voltage(0)).toBeCloseTo(30, 10);
  expect((voltage(1000) - 30) / 60).toBeCloseTo(1 / 3, 10);
});

test("page 87 original source polarity gives minus 0.44 ampere final current", () => {
  const initialCurrent = (38 - 12) / (20 + 6);
  const resistance = 6 + 20 * 5 / (20 + 5);
  const finalCurrent = (38 * 5 / (20 + 5) - 12) / resistance;
  expect(initialCurrent).toBeCloseTo(1, 10);
  expect(finalCurrent).toBeCloseTo(-0.44, 10);
  expect(initialCurrent - finalCurrent).toBeCloseTo(1.44, 10);
  expect(resistance / 0.2).toBeCloseTo(50, 10);
});