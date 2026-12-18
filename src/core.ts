export interface Cut { name: string; family: string; thickness_mm: number; width_mm: number; length_mm: number; use: string; }
export const CUTS: Cut[] = [
  { name: "mince", family: "chop", thickness_mm: 1, width_mm: 2, length_mm: 3, use: "garlic, herbs, pastes" },
  { name: "fine julienne", family: "stick", thickness_mm: 1.5, width_mm: 1.5, length_mm: 50, use: "garnishes, slaws" },
  { name: "chiffonade", family: "ribbon", thickness_mm: 2, width_mm: 2, length_mm: 60, use: "basil, leafy greens" },
  { name: "julienne", family: "stick", thickness_mm: 3, width_mm: 3, length_mm: 50, use: "stir-fries, salads" },
  { name: "brunoise", family: "cube", thickness_mm: 3, width_mm: 3, length_mm: 3, use: "consomme garnish, fine dice" },
  { name: "batonnet", family: "stick", thickness_mm: 6, width_mm: 6, length_mm: 60, use: "fries, crudites, dice base" },
  { name: "small dice", family: "cube", thickness_mm: 6, width_mm: 6, length_mm: 6, use: "salsas, mirepoix fine" },
  { name: "paysanne", family: "flat", thickness_mm: 3, width_mm: 12, length_mm: 12, use: "soups, rustic stews" },
  { name: "medium dice", family: "cube", thickness_mm: 12, width_mm: 12, length_mm: 12, use: "mirepoix, roasting veg" },
  { name: "large dice", family: "cube", thickness_mm: 20, width_mm: 20, length_mm: 20, use: "stocks, chunky stews" },
];
export const STEELS: Record<string, { angle_deg: number; note: string }> = {
  japanese: { angle_deg: 12, note: "hard thin steel: acute angle, no honing rod, whetstone only" },
  german: { angle_deg: 20, note: "softer steel: robust angle, honing rod between sharpenings" },
  ceramic: { angle_deg: 15, note: "ceramic chips easily: diamond plate only, never a rod" },
  carbon: { angle_deg: 15, note: "carbon steel: keen edge, dry immediately to avoid rust" },
};
export const GRITS: Record<string, number[]> = {
  chipped: [220, 400, 1000, 3000],
  dull: [400, 1000, 3000],
  maintenance: [1000, 3000],
  polished: [3000, 8000],
};
const DRILLS = ["pinch grip + claw guide", "rock chop rhythm", "push cut, knuckle guide", "tip control and draw cuts", "honing / stropping routine", "board management and safety reset"];
export interface PlanRequest { level: string; sessions_per_week: number; minutes_per_session: number; focus_cuts: string[]; steel: string; condition: string; }
export function demoRequest(): PlanRequest {
  return { level: "intermediate", sessions_per_week: 3, minutes_per_session: 25,
    focus_cuts: ["julienne", "brunoise", "chiffonade"], steel: "japanese", condition: "dull" };
}
export function buildPlan(req: PlanRequest) {
  if (!["beginner", "intermediate", "advanced"].includes(req.level)) throw new Error("level must be beginner|intermediate|advanced");
  if (!(req.sessions_per_week >= 1 && req.sessions_per_week <= 7)) throw new Error("sessions_per_week must be 1..7");
  if (!(req.minutes_per_session >= 5 && req.minutes_per_session <= 120)) throw new Error("minutes_per_session must be 5..120");
  if (!Array.isArray(req.focus_cuts) || !req.focus_cuts.length) throw new Error("focus_cuts must be a non-empty list");
  const steel = STEELS[req.steel]; if (!steel) throw new Error("unknown steel: " + req.steel);
  const grits = GRITS[req.condition]; if (!grits) throw new Error("unknown condition: " + req.condition);
  const cuts = req.focus_cuts.map((name) => {
    const c = CUTS.find((x) => x.name === name.toLowerCase());
    if (!c) throw new Error("unknown cut: " + name);
    return c;
  });
  const speed = req.level === "beginner" ? 0.6 : req.level === "intermediate" ? 1 : 1.5;
  const sessions = [];
  for (let s = 0; s < req.sessions_per_week; s++) {
    const cut = cuts[s % cuts.length];
    const drill = DRILLS[(s * 2) % DRILLS.length];
    const reps = Math.round(req.minutes_per_session * 4 * speed / Math.max(cut.thickness_mm, 1));
    sessions.push({ day: s + 1, cut: cut.name, target_mm: cut.thickness_mm, drill,
      minutes: req.minutes_per_session, reps, produce_g: Math.round(reps * cut.thickness_mm * 2) });
  }
  const weeks = [1, 2, 3, 4].map((wk) => ({
    week: wk, tolerance_mm: Math.round((req.level === "beginner" ? 2.4 : 1.6) / wk * 10) / 10,
    goal: wk === 1 ? "even thickness, slow" : wk === 2 ? "same thickness, steady rhythm" :
          wk === 3 ? "speed without losing the claw" : "test: 100 g uniform cut, timed",
  }));
  return { level: req.level, sessions_per_week: req.sessions_per_week,
    minutes_per_session: req.minutes_per_session, weekly_minutes: req.sessions_per_week * req.minutes_per_session,
    steel: req.steel, angle_deg: steel.angle_deg, steel_note: steel.note,
    condition: req.condition, grits, strokes_per_side: grits.length * 12,
    cuts, sessions, weeks, catalog: CUTS };
}
export type PlanResult = ReturnType<typeof buildPlan>;
