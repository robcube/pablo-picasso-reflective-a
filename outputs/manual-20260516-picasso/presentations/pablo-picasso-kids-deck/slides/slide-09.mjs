import { appendixImageSlide } from "./appendix-common.mjs";

export async function slide09(presentation, ctx) {
  return appendixImageSlide(presentation, ctx, {
    imagePath: `${ctx.workspaceDir}/assets/les-demoiselles.jpg`,
    title: "Appendix: Les Demoiselles d'Avignon",
    subtitle: "Early Cubism, 1907. This is where the rule-breaking becomes impossible to ignore.",
    page: 9,
    footer: "Appendix gallery image: Les Demoiselles d'Avignon",
  });
}
