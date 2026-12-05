const countdown = document.querySelector("[data-countdown-to]")
const countdownFallback = document.querySelector(".countdown-fallback")
const countdownEnd = Date.parse(countdown.dataset.countdownTo)
const minuteMs = 60_000

const countdownDays = countdown.querySelector("[data-countdown-days]")
const countdownHours = countdown.querySelector("[data-countdown-hours]")
const countdownMinutes = countdown.querySelector("[data-countdown-minutes]")
const countdownDayLabel = countdown.querySelector("[data-countdown-day-label]")

function updateCountdown() {
  const remainingMs = countdownEnd - Date.now()
  if (remainingMs <= 0) {
    countdown.hidden = true
    return
  }

  const totalMinutes = Math.ceil(remainingMs / minuteMs)
  const days = Math.floor(totalMinutes / (24 * 60))
  const hours = Math.floor(totalMinutes / 60) % 24
  const minutes = totalMinutes % 60
  const dayLabel = days === 1 ? "Day" : "Days"

  countdownDays.textContent = days
  countdownHours.textContent = String(hours).padStart(2, "0")
  countdownMinutes.textContent = String(minutes).padStart(2, "0")
  countdownDayLabel.textContent = dayLabel
  countdown.setAttribute("aria-label", `${days} ${dayLabel.toLowerCase()}, ${hours} ${hours === 1 ? "hour" : "hours"}, ${minutes} ${minutes === 1 ? "minute" : "minutes"} until the wedding date`)
  countdown.hidden = false

  const nextMinute = remainingMs % minuteMs || minuteMs
  window.setTimeout(updateCountdown, nextMinute)
}

if (Number.isFinite(countdownEnd)) {
  countdownFallback.hidden = true
  updateCountdown()
}
