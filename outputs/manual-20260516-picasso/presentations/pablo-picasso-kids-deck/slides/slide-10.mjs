import { appendixImageSlide } from "./appendix-common.mjs";

export async function slide10(presentation, ctx) {
  return appendixImageSlide(presentation, ctx, {
    imagePath: `${ctx.workspaceDir}/assets/three-musicians.jpg`,
    title: "Appendix: Three Musicians",
    subtitle: "1921. Flattened shapes, vivid color blocks, and a puzzle-like composition.",
    page: 10,
    footer: "Appendix gallery image: Three Musicians",
  });
}
