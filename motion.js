/* Pequenas animações progressivas; o conteúdo continua acessível sem JavaScript. */
(() => {
  const targets = document.querySelectorAll(
    "main > h1, main > .subtitulo, .intro-projeto, .texto-pagina, .pessoa, .galeria img, .secao > h2, .media-placeholder"
  );

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("reveal-ready");

  targets.forEach((element, index) => {
    element.setAttribute("data-reveal", "");
    element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  targets.forEach((element) => observer.observe(element));
})();
