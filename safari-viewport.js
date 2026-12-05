const safariVersion = navigator.userAgent.match(/\bVersion\/(\d+).*\bSafari\//)

if (/\biPhone\b/.test(navigator.userAgent) && Number(safariVersion?.[1]) >= 26 && window.visualViewport) {
  const viewport = window.visualViewport
  const portraitTab = window.matchMedia("(orientation: portrait) and (display-mode: browser)")
  const root = document.documentElement
  const wedding = document.querySelector(".save-the-date")
  const bleedClass = "safari-toolbar-bleed"

  function updateToolbarBleed() {
    if (viewport.scale !== 1) return

    const textFits = wedding.getBoundingClientRect().height <= viewport.height + 1
    root.classList.toggle(bleedClass, portraitTab.matches && textFits)
  }

  // Block swipes through the decorative extension while allowing pinch zoom
  // and scrolling when the text no longer fits on one screen.
  wedding.addEventListener("touchmove", event => {
    if (root.classList.contains(bleedClass) && viewport.scale === 1 && event.touches.length === 1) {
      event.preventDefault()
    }
  }, { passive: false })

  new ResizeObserver(updateToolbarBleed).observe(wedding)
  viewport.addEventListener("resize", updateToolbarBleed)
  portraitTab.addEventListener("change", updateToolbarBleed)
  updateToolbarBleed()
}
