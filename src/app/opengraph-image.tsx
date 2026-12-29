import { site } from "@/data/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${site.name}, ${site.headline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OgImage() {
  return ogImage({
    title: site.name,
    subtitle: "MSc in Artificial Intelligence. Machine learning, data and software projects.",
    colors: ["#f2b84b", "#5cc8c2", "#a3adf7"],
  });
}
