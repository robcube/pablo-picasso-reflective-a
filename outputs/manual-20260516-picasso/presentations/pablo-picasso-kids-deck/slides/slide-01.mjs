import { addBg, addFaceBlocks, addFooter, addRect, addRule, addText, palette } from "./common.mjs";

export async function slide01(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx);

  addRect(slide, ctx, 58, 54, 6, 86, palette.navy);
  addText(slide, ctx, "PABLO PICASSO", 82, 56, 300, 26, {
    fontSize: 15,
    bold: true,
    color: palette.muted,
  });
  addText(slide, ctx, "The Artist Who Broke the Rules", 82, 84, 590, 150, {
    fontSize: 43,
    bold: true,
    typeface: "Georgia",
    color: palette.ink,
  });
  addText(slide, ctx, "What if the most famous artist in the room became legendary by refusing to paint the room the normal way?", 82, 244, 540, 132, {
    fontSize: 25,
    color: palette.ink,
  });
  addRule(slide, ctx, 82, 398, 270, palette.coral, 4);
  addText(slide, ctx, "Quick idea: Picasso changed art by proving it did not have to look realistic to be powerful.", 82, 424, 510, 98, {
    fontSize: 22,
    color: palette.muted,
  });

  addFaceBlocks(slide, ctx, 730, 112, 1.18);
  addText(slide, ctx, "Bold shapes.\nBig feelings.\nZero interest in playing safe.", 790, 496, 390, 132, {
    fontSize: 30,
    typeface: "Georgia",
    bold: true,
    color: palette.navy,
    align: "center",
  });

  addFooter(slide, ctx, 1);
  return slide;
}
