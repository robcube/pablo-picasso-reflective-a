export const palette = {
  paper: "#F6EDDC",
  ink: "#13233A",
  muted: "#5E6572",
  coral: "#E76F51",
  gold: "#E9B44C",
  teal: "#2A9D8F",
  navy: "#19324A",
  cream: "#FFF9F0",
  charcoal: "#202020",
  sky: "#DCEBEE",
  rose: "#F4C7B8",
  slate: "#C9D3DE",
};

export function addBg(slide, ctx, fill = palette.paper) {
  return ctx.addShape(slide, {
    left: 0,
    top: 0,
    width: ctx.W,
    height: ctx.H,
    fill,
    line: ctx.line(),
  });
}

export function addText(slide, ctx, text, left, top, width, height, options = {}) {
  return ctx.addText(slide, {
    text,
    left,
    top,
    width,
    height,
    fontSize: options.fontSize ?? 20,
    color: options.color ?? palette.ink,
    bold: options.bold ?? false,
    typeface: options.typeface ?? "Avenir Next",
    align: options.align ?? "left",
    valign: options.valign ?? "top",
    fill: options.fill ?? "#00000000",
    line: options.line ?? ctx.line(),
    insets: options.insets ?? { left: 0, right: 0, top: 0, bottom: 0 },
    name: options.name,
  });
}

export function addRect(slide, ctx, left, top, width, height, fill, line = ctx.line()) {
  return ctx.addShape(slide, {
    left,
    top,
    width,
    height,
    fill,
    line,
  });
}

export function addRule(slide, ctx, left, top, width, fill, height = 2) {
  return addRect(slide, ctx, left, top, width, height, fill);
}

export function addCircle(slide, ctx, left, top, size, fill, line = ctx.line()) {
  return ctx.addShape(slide, {
    left,
    top,
    width: size,
    height: size,
    fill,
    line,
    geometry: "ellipse",
  });
}

export function addFaceBlocks(slide, ctx, x, y, scale = 1) {
  addRect(slide, ctx, x + 120 * scale, y + 10 * scale, 170 * scale, 215 * scale, palette.gold);
  addRect(slide, ctx, x + 225 * scale, y + 60 * scale, 150 * scale, 220 * scale, palette.coral);
  addRect(slide, ctx, x + 130 * scale, y + 215 * scale, 130 * scale, 135 * scale, palette.teal);
  addRect(slide, ctx, x + 40 * scale, y + 160 * scale, 140 * scale, 160 * scale, palette.navy);
  addCircle(slide, ctx, x + 165 * scale, y + 95 * scale, 34 * scale, palette.cream);
  addCircle(slide, ctx, x + 255 * scale, y + 132 * scale, 28 * scale, palette.cream);
  addRect(slide, ctx, x + 198 * scale, y + 140 * scale, 8 * scale, 120 * scale, palette.charcoal);
  addRect(slide, ctx, x + 178 * scale, y + 260 * scale, 105 * scale, 10 * scale, palette.charcoal);
  addRect(slide, ctx, x + 80 * scale, y + 62 * scale, 44 * scale, 180 * scale, palette.sky);
  addRect(slide, ctx, x + 300 * scale, y + 18 * scale, 52 * scale, 115 * scale, palette.rose);
}

export function addFooter(slide, ctx, page, note = "Original deck created for oral report") {
  addText(slide, ctx, `${String(page).padStart(2, "0")}  ${note}`, 64, 684, 780, 20, {
    fontSize: 10,
    bold: true,
    color: palette.muted,
  });
}
