import type { PlanResult } from "./core.ts";
export function graficoSvg(res: PlanResult): string {
  const cuts = res.catalog;
  const max = Math.max(...cuts.map((c) => c.thickness_mm), 1);
  const bw = 620 / cuts.length;
  let bars = "";
  cuts.forEach((c, i) => {
    const bh = Math.max(6, (c.thickness_mm / max) * 230);
    const x = 70 + i * bw;
    const focus = res.cuts.some((f) => f.name === c.name);
    bars += `<rect x="${x.toFixed(1)}" y="${(330 - bh).toFixed(1)}" width="${(bw * 0.66).toFixed(1)}" height="${bh.toFixed(1)}" rx="6" fill="${focus ? "#a3e635" : "#34d399"}"/>`;
    bars += `<text x="${(x + bw * 0.33).toFixed(1)}" y="352" fill="#c8d6e4" font-size="11" text-anchor="middle" transform="rotate(-28 ${(x + bw * 0.33).toFixed(1)} 352)">${c.name}</text>`;
    bars += `<text x="${(x + bw * 0.33).toFixed(1)}" y="${(318 - bh).toFixed(1)}" fill="#eef4fb" font-size="12" font-weight="bold" text-anchor="middle">${c.thickness_mm}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 400" font-family="sans-serif"><rect width="760" height="400" fill="#0b1220"/><text x="32" y="44" fill="#eef4fb" font-size="24" font-weight="bold">ARA 1905 · cut thickness (mm)</text>${bars}</svg>\n`;
}
