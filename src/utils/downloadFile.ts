export function downloadFile(
  filename: string,
  content: string,
  mimeType: string,
): void {
  const blob = new Blob([content], {
    type: mimeType,
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = filename;

  link.style.display = "none";

  document.body.appendChild(link);

  link.click();

  link.remove();

  /*
   * Allow the browser sufficient time
   * to begin handling the download.
   */

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 30_000);
}
