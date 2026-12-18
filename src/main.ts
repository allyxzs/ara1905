import { readFileSync, writeFileSync } from "node:fs";
import { buildPlan, demoRequest, type PlanRequest, type PlanResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printPlan(res: PlanResult): void {
  console.log(res.level + " · " + res.sessions_per_week + " sessions/week x " + res.minutes_per_session +
    " min = " + res.weekly_minutes + " min/week · steel " + res.steel + " at " + res.angle_deg + " deg/side");
  console.log("sharpening (" + res.condition + "): grits " + res.grits.join(" -> ") + " · ~" + res.strokes_per_side + " strokes/side total");
  for (const c of res.cuts)
    console.log(c.name.padEnd(16) + c.thickness_mm + "x" + c.width_mm + "x" + c.length_mm + " mm · " + c.family + " · " + c.use);
  for (const s of res.sessions)
    console.log("day " + s.day + ": " + s.cut + " target " + s.target_mm + " mm · " + s.drill + " · " + s.minutes + " min · ~" + s.reps + " reps (~" + s.produce_g + " g produce)");
  for (const wk of res.weeks)
    console.log("week " + wk.week + ": tolerance +/-" + wk.tolerance_mm + " mm · " + wk.goal);
}
const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1905 1.0.0");
  else if (cmd === "demo") {
    console.log("ARA 1905 — Knife Skills Notebook (demo, 2026-12-18)");
    printPlan(buildPlan(demoRequest()));
  } else if (cmd === "plan") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1905 plan exemplo/pratica.json"); process.exit(2); }
    printPlan(buildPlan(JSON.parse(readFileSync(file, "utf8")) as PlanRequest));
  } else if (cmd === "grafico") {
    const svg = graficoSvg(buildPlan(demoRequest()));
    if (process.argv[3]) { writeFileSync(process.argv[3], svg); console.log("grafico written to " + process.argv[3]); }
    else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else { console.error("usage: ara1905 [demo|plan <file>|grafico [path]|serve|--version]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
