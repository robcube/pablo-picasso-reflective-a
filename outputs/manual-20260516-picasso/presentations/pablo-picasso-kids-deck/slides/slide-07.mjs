import { appendixImageSlide } from "./appendix-common.mjs";

export async function slide07(presentation, ctx) {
  return appendixImageSlide(presentation, ctx, {
    imagePath: `${ctx.workspaceDir}/assets/old-guitarist-detail.jpg`,
    title: "Appendix: The Old Guitarist",
    subtitle: "Blue Period, 1903-1904. Notice the cool blue tone and the feeling of isolation.",
    page: 7,
    footer: "Appendix gallery image: The Old Guitarist",
  });
}
