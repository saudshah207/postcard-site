function setUpMenuToggle(navElement) {
  const navMenu = navElement.querySelector(".nav-menu"),
    menuToggle = navElement.querySelector(".menu-toggle"),
    navLogo = navElement.querySelector(".logo"),
    modalActiveBackdrop = document.querySelector(".modal-active-backdrop");

  if (!navMenu || !menuToggle) return;

  document.addEventListener("click", delegateClickToToggleMenu);

  function delegateClickToToggleMenu(event) {
    const clickTarget = event.target;

    if (
      menuToggle.contains(clickTarget) ||
      modalActiveBackdrop.contains(clickTarget)
    )
      toggleMenu();
  }

  function toggleMenu() {
    const menuDisplayCSSClass = "display-menu";

    navMenu.classList.toggle(menuDisplayCSSClass);
    indicateMenuOpenThroughToggleIcon();
    displayBackdrop();
    changeHeaderItemsBackground();
  }

  function indicateMenuOpenThroughToggleIcon() {
    const toggleIconIndicateMenuOpenCSSClass = "indicate-menu-open";

    menuToggle.classList.toggle(toggleIconIndicateMenuOpenCSSClass);
  }

  function displayBackdrop() {
    const backdropDisplayCSSClass = "display-backdrop";

    modalActiveBackdrop.classList.toggle(backdropDisplayCSSClass);
  }

  function changeHeaderItemsBackground() {
    const darkBackgroundCSSClass = "dominant-black-background";

    navLogo.classList.toggle(darkBackgroundCSSClass);
    menuToggle.classList.toggle(darkBackgroundCSSClass);
  }
}

setUpMenuToggle(document.querySelector("nav"));
