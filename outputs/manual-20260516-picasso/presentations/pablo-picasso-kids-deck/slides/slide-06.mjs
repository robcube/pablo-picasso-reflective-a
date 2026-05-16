import { addBg, addFooter, addRect, addText, palette } from "./common.mjs";

async function periodCard(slide, ctx, left, top, width, height, fill, period, years, works, imagePath) {
  addRect(slide, ctx, left, top, width, height, fill);
  if (imagePath) {
    await ctx.addImage(slide, {
      path: imagePath,
      left,
      top,
      width,
      height: 94,
      fit: "cover",
      alt: `${period} example painting`,
    });
    addRect(slide, ctx, left, top + 94, width, height - 94, fill);
  }
  const titleTop = imagePath ? top + 106 : top + 16;
  const yearsTop = imagePath ? top + 132 : top + 42;
  const worksTop = imagePath ? top + 154 : top + 72;
  const worksHeight = imagePath ? height - 166 : height - 88;

  addText(slide, ctx, period, left + 16, titleTop, width - 32, 24, {
    fontSize: 20,
    bold: true,
    typeface: "Georgia",
    color: palette.ink,
  });
  addText(slide, ctx, years, left + 16, yearsTop, width - 32, 18, {
    fontSize: 11,
    bold: true,
    color: palette.muted,
  });
  addText(slide, ctx, works, left + 16, worksTop, width - 32, worksHeight, {
    fontSize: 14,
    color: palette.ink,
  });
}

export async function slide06(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx, palette.paper);

  addText(slide, ctx, "Reflective Look: What did each period actually produce?", 64, 52, 760, 60, {
    fontSize: 29,
    bold: true,
    typeface: "Georgia",
  });
  addText(slide, ctx, "After hearing the story, these are useful examples to notice how much his style changed.", 64, 116, 780, 24, {
    fontSize: 16,
    color: palette.muted,
  });

  await periodCard(slide, ctx, 64, 164, 350, 210, palette.sky, "Blue Period", "1901-1904", "The Old Guitarist\nLa Vie\nThe Blue Room", `${ctx.workspaceDir}/assets/old-guitarist-detail.jpg`);
  await periodCard(slide, ctx, 446, 164, 350, 210, palette.rose, "Rose Period", "1904-1906", "Family of Saltimbanques\nGirl with a Goat\nBoy with a Pipe", `${ctx.workspaceDir}/assets/family-of-saltimbanques.jpg`);
  await periodCard(slide, ctx, 828, 164, 388, 210, "#E9D6A7", "Early Cubism", "1907-1909", "Les Demoiselles d'Avignon\nThree Women\nBread and Fruit Dish on a Table", `${ctx.workspaceDir}/assets/les-demoiselles.jpg`);

  await periodCard(slide, ctx, 64, 406, 350, 210, "#D9E7E1", "Analytic / Synthetic Cubism", "1909-1919", "Girl with a Mandolin\nMa Jolie\nStill Life with Chair Caning");
  await periodCard(slide, ctx, 446, 406, 350, 210, "#D6DCE6", "Neoclassical / Surrealist turns", "1920s-1930s", "Three Musicians\nThe Pipes of Pan\nGirl before a Mirror", `${ctx.workspaceDir}/assets/three-musicians.jpg`);
  await periodCard(slide, ctx, 828, 406, 388, 210, "#D9D9D9", "War and later years", "1937 onward", "Guernica\nWeeping Woman\nThe Charnel House", `${ctx.workspaceDir}/assets/guernica.jpg`);

  addFooter(slide, ctx, 6, "Representative works named for reflection and follow-up discussion");
  return slide;
}
