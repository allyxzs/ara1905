import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer, PORT } from "../src/servidor.ts";

test("health, demo and plan endpoints", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + (srv.address() as any).port;
  try {
    assert.equal(PORT, 19050);
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1905", porta: 19050 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.equal(demo.angle_deg, 12);
    const post = await fetch(base + "/api/plan", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ level: "beginner", sessions_per_week: 2, minutes_per_session: 15, focus_cuts: ["batonnet"], steel: "german", condition: "maintenance" }) });
    assert.equal(post.status, 200);
    assert.equal((await post.json()).angle_deg, 20);
    const bad = await fetch(base + "/api/plan", { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
    const home = await (await fetch(base + "/")).text();
    assert.ok(home.includes("ARA 1905") && home.includes("data-lang"));
  } finally { srv.close(); }
});
