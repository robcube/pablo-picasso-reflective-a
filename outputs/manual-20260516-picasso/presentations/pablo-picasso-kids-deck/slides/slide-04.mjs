import { addBg, addFooter, addRect, addRule, addText, palette } from "./common.mjs";

export async function slide04(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx, palette.cream);

  addText(slide, ctx, "Two works that made people stop and stare", 64, 44, 840, 64, {
    fontSize: 40,
    bold: true,
    typeface: "Georgia",
  });
  addText(slide, ctx, "One shocked art history. One shouted against war.", 64, 112, 680, 34, {
    fontSize: 22,
    color: palette.muted,
  });

  addRect(slide, ctx, 72, 168, 528, 430, palette.paper);
  addRect(slide, ctx, 680, 168, 528, 430, "#E9ECEF");

  addRect(slide, ctx, 112, 248, 110, 220, palette.rose);
  addRect(slide, ctx, 210, 214, 92, 254, palette.gold);
  addRect(slide, ctx, 286, 238, 98, 212, palette.sky);
  addRect(slide, ctx, 374, 220, 112, 228, palette.coral);
  addRule(slide, ctx, 116, 510, 360, palette.navy, 3);
  addText(slide, ctx, "Les Demoiselles d'Avignon", 104, 186, 382, 34, {
    fontSize: 26,
    bold: true,
    typeface: "Georgia",
  });
  addText(slide, ctx, "1907", 506, 190, 58, 22, {
    fontSize: 15,
    bold: true,
    color: palette.muted,
    align: "right",
  });
  addText(slide, ctx, "This painting is often seen as a turning point because it smashed the old expectation that art had to look smooth and realistic.", 104, 490, 448, 86, {
    fontSize: 19,
    color: palette.ink,
  });

  addRect(slide, ctx, 728, 228, 146, 190, "#656D78");
  addRect(slide, ctx, 870, 248, 124, 158, "#23272E");
  addRect(slide, ctx, 1000, 220, 136, 210, "#A3AAB5");
  addRect(slide, ctx, 760, 438, 344, 10, "#23272E");
  addRect(slide, ctx, 836, 454, 186, 12, "#23272E");
  addText(slide, ctx, "Guernica", 714, 186, 260, 34, {
    fontSize: 29,
    bold: true,
    typeface: "Georgia",
  });
  addText(slide, ctx, "1937", 1106, 190, 70, 22, {
    fontSize: 15,
    bold: true,
    color: palette.muted,
    align: "right",
  });
  addText(slide, ctx, "Painted after the bombing of a Spanish town during the Spanish Civil War, this work became a symbol of pain, fear, and anti-war protest.", 714, 490, 462, 90, {
    fontSize: 19,
    color: palette.ink,
  });

  addFooter(slide, ctx, 4, "Descriptions based on Britannica");
  return slide;
}
