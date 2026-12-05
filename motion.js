const grass = document.querySelector(".panorama-motion")
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

let request = 0
let maskReady

function showStillPhoto() {
  grass.pause()
  grass.hidden = true
}

async function updateMotion() {
  const current = ++request
  if (reducedMotion.matches) {
    showStillPhoto()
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
    if (current === request) showStillPhoto()
    return
  }

  if (current === request) grass.hidden = false
}

if (CSS.supports("mask-image", 'url("")')) {
  grass.addEventListener("error", showStillPhoto)
  reducedMotion.addEventListener("change", updateMotion)
  updateMotion()
}
