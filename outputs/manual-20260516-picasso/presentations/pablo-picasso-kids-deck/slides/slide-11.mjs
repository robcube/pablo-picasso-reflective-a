import { appendixImageSlide } from "./appendix-common.mjs";

export async function slide11(presentation, ctx) {
  return appendixImageSlide(presentation, ctx, {
    imagePath: `${ctx.workspaceDir}/assets/guernica.jpg`,
    title: "Appendix: Guernica",
    subtitle: "1937. A huge anti-war image full of pain, confusion, and fractured forms.",
    page: 11,
    footer: "Appendix gallery image: Guernica",
  });
}
