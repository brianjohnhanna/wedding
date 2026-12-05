const grass = document.querySelector(".panorama-motion")
const control = document.querySelector(".motion-control")
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

let pausedByVisitor = false
let request = 0
let maskReady

function showMotion(playing) {
  grass.hidden = !playing
  control.toggleAttribute("data-playing", playing)
  const label = playing ? "Pause background motion" : "Play background motion"
  control.setAttribute("aria-label", label)
  control.title = label
}

async function updateMotion() {
  const current = ++request
  if (reducedMotion.matches || pausedByVisitor) {
    grass.pause()
    showMotion(false)
    control.hidden = reducedMotion.matches
    return
  }

  if (!maskReady) {
    const mask = new Image()
    mask.src = "assets/video/foreground-mask.webp"
    maskReady = mask.decode().then(() => true, () => false)
  }
  if (!(await maskReady) || current !== request) return

  if (!grass.hasAttribute("src")) grass.src = grass.dataset.src
  try {
    await grass.play()
  } catch {
    if (current !== request) return
    pausedByVisitor = true
    showMotion(false)
    control.hidden = Boolean(grass.error)
    return
  }

  if (current === request) {
    showMotion(true)
    control.hidden = false
  }
}

if (CSS.supports("mask-image", 'url("")')) {
  control.addEventListener("click", () => {
    pausedByVisitor = !pausedByVisitor
    updateMotion()
  })
  grass.addEventListener("error", () => {
    showMotion(false)
    control.hidden = true
  })
  reducedMotion.addEventListener("change", updateMotion)
  updateMotion()
}
