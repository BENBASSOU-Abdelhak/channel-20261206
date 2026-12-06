import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fonts are bundled locally (public/fonts) so renders never depend on a font CDN.
export const FONTS = { paper: "Fredoka", ink: "Caveat", pixel: "Pixelify Sans" };

loadFont({ family: FONTS.paper, url: staticFile("fonts/fredoka-600.woff2"), weight: "600" });
loadFont({ family: FONTS.ink, url: staticFile("fonts/caveat-700.woff2"), weight: "700" });
loadFont({ family: FONTS.pixel, url: staticFile("fonts/pixelify-500.woff2"), weight: "500" });
