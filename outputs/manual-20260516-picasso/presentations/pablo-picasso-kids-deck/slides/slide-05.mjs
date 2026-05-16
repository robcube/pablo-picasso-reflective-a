import { addBg, addCircle, addFooter, addRect, addText, palette } from "./common.mjs";

export async function slide05(presentation, ctx) {
  const slide = presentation.slides.add();
  addBg(slide, ctx, palette.navy);

  addText(slide, ctx, "If Picasso lived now, he probably still would not play it safe.", 64, 46, 920, 112, {
    fontSize: 44,
    bold: true,
    typeface: "Georgia",
    color: palette.cream,
  });
  addText(slide, ctx, "That is why he still matters.", 64, 168, 500, 36, {
    fontSize: 24,
    color: "#C7D6E5",
  });

  addRect(slide, ctx, 64, 232, 510, 320, "#29445E");
  addText(slide, ctx, "Main takeaway", 94, 260, 220, 24, {
    fontSize: 15,
    bold: true,
    color: "#D6E3F0",
  });
  addText(slide, ctx, "\"Picasso proved that breaking the rules can be exactly how history gets made.\"", 94, 300, 438, 170, {
    fontSize: 36,
    bold: true,
    typeface: "Georgia",
    color: palette.cream,
  });

  addText(slide, ctx, "Good lines to say out loud:", 642, 238, 360, 30, {
    fontSize: 22,
    bold: true,
    color: palette.cream,
  });

  const bullets = [
    "If his art looks weird, that is kind of the point.",
    "He did not want art to copy life. He wanted art to make people think.",
    "Whether you love his style or not, he changed the game.",
  ];

  bullets.forEach((line, index) => {
    const top = 286 + index * 96;
    addCircle(slide, ctx, 652, top + 4, 18, [palette.coral, palette.gold, palette.teal][index]);
    addText(slide, ctx, line, 682, top - 8, 510, 72, {
      fontSize: 26,
      color: "#E9F1F7",
    });
  });

  addText(slide, ctx, "End on this idea: Picasso did not just paint pictures. He changed what people believed art could be.", 64, 596, 1100, 54, {
    fontSize: 24,
    color: "#D6E3F0",
  });

  addFooter(slide, ctx, 5, "Closing slide for spoken delivery");
  return slide;
}
