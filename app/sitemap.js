import { labs } from "../data/labs";

export default function sitemap() {
  return [{ url: "https://eudydeoleo.com" }, ...labs.map((l) => ({ url: `https://eudydeoleo.com/laboratorios/${l.id}` }))];
}
