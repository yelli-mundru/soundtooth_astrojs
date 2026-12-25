let menuController: AbortController | undefined;

function initMenu() {
  menuController?.abort();
  menuController = new AbortController();
  const { signal } = menuController;

  const drawer = document.querySelector<HTMLElement>("[data-menu-drawer]");
  const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
  const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
  const links = document.querySelectorAll<HTMLAnchorElement>("[data-menu-link]");

  if (!drawer || !openBtn) return;

  const setOpen = (isOpen: boolean) => {
    if (!isOpen && drawer.contains(document.activeElement)) {
      openBtn.focus();
    }
    drawer.dataset.open = String(isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    openBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) {
      closeBtn?.focus();
    }
  };

  openBtn.addEventListener("click", () => setOpen(true), { signal });
  closeBtn?.addEventListener("click", () => setOpen(false), { signal });

  links.forEach((link) => {
    link.addEventListener("click", () => setOpen(false), { signal });
  });

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && drawer.dataset.open === "true") {
        setOpen(false);
        openBtn.focus();
      }
    },
    { signal }
  );
}

document.addEventListener("astro:page-load", initMenu);
document.addEventListener("astro:before-swap", () => {
  menuController?.abort();
  menuController = undefined;
  document.body.style.overflow = "";
});
