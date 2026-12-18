import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPlan, demoRequest, CUTS } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo plan: angle, grits and weekly minutes", () => {
  const r = buildPlan(demoRequest());
  assert.equal(r.angle_deg, 12);
  assert.deepEqual(r.grits, [400, 1000, 3000]);
  assert.equal(r.weekly_minutes, 75);
  assert.equal(r.sessions.length, 3);
});
test("german steel and maintenance grits", () => {
  const r = buildPlan({ ...demoRequest(), steel: "german", condition: "maintenance" });
  assert.equal(r.angle_deg, 20);
  assert.deepEqual(r.grits, [1000, 3000]);
});
test("catalog cuts have sane dimensions", () => {
  assert.ok(CUTS.length >= 10);
  for (const c of CUTS) assert.ok(c.thickness_mm > 0 && c.length_mm >= c.thickness_mm);
  const jul = CUTS.find((c) => c.name === "julienne")!;
  assert.equal(jul.thickness_mm, 3);
});
test("sessions rotate focus cuts and scale reps", () => {
  const r = buildPlan({ ...demoRequest(), sessions_per_week: 6 });
  assert.equal(r.sessions[3].cut, "julienne");
  assert.ok(r.sessions.every((s) => s.reps > 0 && s.produce_g > 0));
});
test("validation rejects bad input", () => {
  assert.throws(() => buildPlan({ ...demoRequest(), focus_cuts: ["laser"] }));
  assert.throws(() => buildPlan({ ...demoRequest(), sessions_per_week: 9 }));
  assert.throws(() => buildPlan({ ...demoRequest(), steel: "plastic" }));
});
test("grafico is deterministic svg with focus highlight", () => {
  const a = graficoSvg(buildPlan(demoRequest()));
  assert.equal(a, graficoSvg(buildPlan(demoRequest())));
  assert.ok(a.includes("<svg") && a.includes("#a3e635") && a.includes("julienne"));
});
