import { addBg, addFooter, addRect, addText, palette } from "./common.mjs";

export async function appendixImageSlide(presentation, ctx, options) {
  const slide = presentation.slides.add();
  addBg(slide, ctx, palette.charcoal);

  await ctx.addImage(slide, {
    path: options.imagePath,
    left: 0,
    top: 0,
    width: ctx.W,
    height: 610,
    fit: "contain",
    alt: options.title,
  });

  addRect(slide, ctx, 0, 610, ctx.W, 110, "#0F0F10");
  addText(slide, ctx, options.title, 56, 630, 720, 28, {
    fontSize: 24,
    bold: true,
    typeface: "Georgia",
    color: palette.cream,
  });
  addText(slide, ctx, options.subtitle, 56, 662, 900, 22, {
    fontSize: 13,
    color: "#D9D9D9",
  });
  addFooter(slide, ctx, options.page, options.footer);
  return slide;
}
