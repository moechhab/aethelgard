/**
 * Aethelgard Studio Symmetrical Operational Architecture Engine
 * File Name: script.js
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. DISMISS MECHANICAL TIME LOADING SCREEN
  const loadingScreen = document.getElementById("loading-screen");
  const mainApp = document.getElementById("main-app");

  if (loadingScreen && mainApp) {
    setTimeout(() => {
      loadingScreen.style.opacity = "0";
      loadingScreen.style.visibility = "hidden";
      mainApp.classList.remove("app-hidden-state");
    }, 2600);
  }

  // 2. RESPONSIVE MOBILE LINK MENU DRAWER MANAGEMENT
  const mobileDrawer = document.getElementById("mobile-drawer");
  const openDrawerBtn = document.getElementById("mobile-menu-toggle");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const drawerLinks = document.querySelectorAll(".drawer-anchor");

  if (openDrawerBtn && mobileDrawer && closeDrawerBtn) {
    openDrawerBtn.addEventListener("click", () => {
      mobileDrawer.classList.add("open");
    });

    closeDrawerBtn.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
    });

    // Auto close panel when clicking a section link
    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
      });
    });
  }

  // 3. INTERACTIVE ATELIER CALCULATION DATA CORE
  const caseRadios = document.querySelectorAll('input[name="watch-case"]');
  const strapRadios = document.querySelectorAll('input[name="watch-strap"]');
  const dialRadios = document.querySelectorAll('input[name="watch-dial"]');

  const livePriceOutput = document.getElementById("live-config-total");
  const labelCase = document.getElementById("readout-case");
  const labelStrap = document.getElementById("readout-strap");
  const labelDial = document.getElementById("readout-dial");

  const runAtelierCalculations = () => {
    let runningCalculationTotal = 0;

    // Process active Selected Watch Case
    const checkedCase = document.querySelector(
      'input[name="watch-case"]:checked',
    );
    if (checkedCase) {
      runningCalculationTotal += parseFloat(
        checkedCase.getAttribute("data-price"),
      );
      if (labelCase)
        labelCase.textContent = checkedCase.getAttribute("data-label");
    }

    // Process active Selected Strap
    const checkedStrap = document.querySelector(
      'input[name="watch-strap"]:checked',
    );
    if (checkedStrap) {
      runningCalculationTotal += parseFloat(
        checkedStrap.getAttribute("data-price"),
      );
      if (labelStrap)
        labelStrap.textContent = checkedStrap.getAttribute("data-label");
    }

    // Process active Selected Dial Facet Face
    const checkedDial = document.querySelector(
      'input[name="watch-dial"]:checked',
    );
    if (checkedDial) {
      runningCalculationTotal += parseFloat(
        checkedDial.getAttribute("data-price"),
      );
      if (labelDial)
        labelDial.textContent = checkedDial.getAttribute("data-label");
    }

    // Re-render formatted cash totals into visual fields with comma separations
    if (livePriceOutput) {
      livePriceOutput.textContent =
        runningCalculationTotal.toLocaleString("en-US");
    }
  };

  // Attach configuration listeners
  const optionInteractionsCollection = [
    ...caseRadios,
    ...strapRadios,
    ...dialRadios,
  ];
  optionInteractionsCollection.forEach((radioElement) => {
    radioElement.addEventListener("change", runAtelierCalculations);
  });

  // Run first baseline standard load cycle
  runAtelierCalculations();
});
