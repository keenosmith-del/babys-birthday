export function serializeArtwork(container: HTMLElement): string {
  const svg = container.querySelector("svg");

  if (!svg) {
    throw new Error("Keepsake artwork is missing");
  }

  const clone = svg.cloneNode(true) as SVGSVGElement;

  const { width, height } = svg.viewBox.baseVal;

  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  clone.setAttribute("width", String(width * 2));

  clone.setAttribute("height", String(height * 2));

  clone.removeAttribute("class");

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    new XMLSerializer().serializeToString(clone),
  )}`;
}
