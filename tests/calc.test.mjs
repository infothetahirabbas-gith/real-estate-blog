// Formula tests against independently computed expected values.
import { test } from "node:test";
import assert from "node:assert";
import { mortgagePayment, rentalYield, capRate, cashFlow, stampDutyFromBands, downPayment } from "../src/lib/calc.ts";
const pmt = mortgagePayment;
test("mortgage payment known value", () => {
  // 300,000 at 6% for 30 years = 1,798.65 (standard amortisation tables)
  assert.ok(Math.abs(pmt(300000, 6, 30) - 1798.65) < 0.01);
});
test("zero rate payment", () => assert.equal(pmt(120000, 0, 10), 1000));
test("rental yield", () => {
  const r = rentalYield(400000, 2000, 6000); assert.equal(r.gross, 6); assert.equal(r.net, 4.5);
});
test("cap rate", () => assert.equal(capRate(400000, 24000, 6000), 4.5));
test("cash flow with vacancy", () => assert.equal(cashFlow(2000, 1500, 500, 5).monthly, -100));
test("stamp duty progressive bands", () => {
  assert.equal(stampDutyFromBands(500000, [{upTo:250000,ratePct:0},{upTo:925000,ratePct:5}]), 12500);
});
test("down payment split", () => { const r = downPayment(400000, 20); assert.equal(r.deposit, 80000); assert.equal(r.loan, 320000); });
