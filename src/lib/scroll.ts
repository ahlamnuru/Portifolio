export function scrollToSection(id: string) {
  if (id === "top") {
    window.scrollTo({ top: 0 });
    return;
  }
  document.getElementById(id)?.scrollIntoView();
}