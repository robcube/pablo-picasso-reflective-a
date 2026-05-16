import { appendixImageSlide } from "./appendix-common.mjs";

export async function slide08(presentation, ctx) {
  return appendixImageSlide(presentation, ctx, {
    imagePath: `${ctx.workspaceDir}/assets/family-of-saltimbanques.jpg`,
    title: "Appendix: Family of Saltimbanques",
    subtitle: "Rose Period, 1905. Warmer color, quieter emotion, and a theatrical group scene.",
    page: 8,
    footer: "Appendix gallery image: Family of Saltimbanques",
  });
}
