import { addBg, addCircle, addFooter, addRect, addRule, addText, palette } from "./common.mjs";

function era(slide, ctx, left, top, width, color, year, title, note) {
  addRect(slide, ctx, left, top, width, 116, color);
  addText(slide, ctx, year, left + 14, top + 10, width - 28, 22, {
    fontSize: 14,
    bold: true,
    color: palette.cream,
  });
  addText(slide, ctx, title, left + 14, top + 34, width - 28, 28, {
    fontSize: 23,
    bold: true,
    color: palette.cream,
    typeface: "Georgia",
  });
  addText(slide, ctx, note, left + 14, top + 66, width - 28, 34, {
    fontSize: 12,
    color: palette.cream,
  });
}

export async function slide02(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx, palette.cream);

  addText(slide, ctx, "Picasso's story moved fast.", 64, 48, 660, 62, {
    fontSize: 38,
    bold: true,
    typeface: "Georgia",
  });
  addText(slide, ctx, "He kept changing styles instead of staying comfortable.", 64, 118, 640, 32, {
    fontSize: 21,
    color: palette.muted,
  });

  addRule(slide, ctx, 84, 334, 1110, palette.slate, 4);
  [120, 360, 610, 870, 1110].forEach((x) => addCircle(slide, ctx, x, 317, 38, palette.navy));

  era(slide, ctx, 72, 174, 190, palette.navy, "1881", "Born in Spain", "Malaga. Art talent showed up early.");
  era(slide, ctx, 302, 174, 190, "#3E6BA7", "1901", "Blue Period", "Sadder subjects. Heavy blue tones.");
  era(slide, ctx, 542, 174, 210, "#C97961", "1904", "Rose Period", "Warmer colors. Circus energy.");
  era(slide, ctx, 812, 174, 190, palette.teal, "1907", "Cubism", "Faces and objects broken into angles.");
  era(slide, ctx, 1042, 174, 170, "#384A5F", "1937", "Guernica", "A powerful anti-war painting.");

  addText(slide, ctx, "1973", 1064, 390, 110, 26, {
    fontSize: 15,
    bold: true,
    color: palette.muted,
    align: "center",
  });
  addText(slide, ctx, "Dies in France\nbut leaves a giant mark on modern art.", 968, 420, 280, 70, {
    fontSize: 20,
    color: palette.ink,
    bold: true,
    align: "center",
  });

  addText(slide, ctx, "Best way to think about him: he did not have one style. He kept reinventing the game.", 64, 552, 720, 62, {
    fontSize: 23,
    color: palette.ink,
  });
  addRect(slide, ctx, 830, 538, 346, 92, palette.paper);
  addText(slide, ctx, "\"He changed genres like a musician who got bored being predictable.\"", 846, 548, 316, 70, {
    fontSize: 21,
    color: palette.navy,
    typeface: "Georgia",
    bold: true,
    align: "center",
  });

  addFooter(slide, ctx, 2, "Key dates based on Britannica and Britannica Kids");
  return slide;
}
