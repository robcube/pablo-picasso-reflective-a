import { addBg, addCircle, addFaceBlocks, addFooter, addRect, addText, palette } from "./common.mjs";

function point(slide, ctx, left, top, number, title, body, color) {
  addCircle(slide, ctx, left, top, 42, color);
  addText(slide, ctx, number, left, top + 5, 42, 28, {
    fontSize: 22,
    bold: true,
    color: palette.cream,
    align: "center",
  });
  addText(slide, ctx, title, left + 58, top - 6, 320, 30, {
    fontSize: 25,
    bold: true,
    typeface: "Georgia",
  });
  addText(slide, ctx, body, left + 58, top + 32, 390, 76, {
    fontSize: 18,
    color: palette.muted,
  });
}

export async function slide03(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx);

  addText(slide, ctx, "Why did Picasso's art look so different?", 64, 44, 760, 70, {
    fontSize: 40,
    bold: true,
    typeface: "Georgia",
  });
  addText(slide, ctx, "Because he was not trying to copy a camera. He was trying to show an idea.", 64, 122, 760, 34, {
    fontSize: 22,
    color: palette.muted,
  });

  addRect(slide, ctx, 58, 172, 560, 454, palette.cream);
  addFaceBlocks(slide, ctx, 120, 250, 1.05);
  addText(slide, ctx, "Cubism = looking at one thing from more than one angle at the same time.", 96, 194, 490, 76, {
    fontSize: 29,
    bold: true,
    typeface: "Georgia",
    color: palette.navy,
    align: "center",
  });

  point(slide, ctx, 700, 202, "1", "Break it apart", "Faces, guitars, and tables could be split into sharp shapes instead of smooth realism.", palette.coral);
  point(slide, ctx, 700, 328, "2", "Show many views", "Instead of one angle, Cubism can feel like front, side, and memory all colliding together.", palette.gold);
  point(slide, ctx, 700, 454, "3", "Make people think", "The goal was not 'pretty first.' The goal was impact, surprise, and emotion.", palette.teal);

  addFooter(slide, ctx, 3, "Cubism overview adapted from The Met");
  return slide;
}
