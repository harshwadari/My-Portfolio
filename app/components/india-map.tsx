"use client"

import { useEffect, useId, useState } from "react"

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata", hour12: true, hour: "2-digit", minute: "2-digit", second: "2-digit",
})

export function LocalTime() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])
  return <time className="block whitespace-nowrap font-mono text-lg text-primary">{time || "--:--:-- --"} IST</time>
}

export function IndiaMap() {
  const dots = useId()
  return (
    <a href="https://www.google.com/maps/search/?api=1&query=Mumbai%2CIndia" target="_blank" rel="noopener noreferrer"
      aria-label="View Mumbai, India on Google Maps" className="group block text-primary">
      <svg viewBox="0 0 230 244" aria-hidden="true" className="w-full">
        <defs>
          <pattern id={dots} width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.4" fill="currentColor" />
          </pattern>
        </defs>
        <path fill={"url(#" + dots + ")"} className="opacity-50 transition-opacity group-hover:opacity-80"
          d="M63 10 76 3 91 10 99 21 110 19 105 33 100 40 115 52 126 70 153 83 172 77 178 65 193 65 207 50 226 56 216 73 202 83 196 105 185 99 182 89 171 93 164 87 152 94 142 113 119 130 107 147 104 167 95 188 88 208 82 219 75 240 62 220 51 192 44 173 39 152 33 135 26 126 17 130 5 117 15 115 3 110 10 100 27 102 29 86 42 70 50 57 60 50 58 31 67 24Z" />
        <g transform="translate(34 137)" fill="currentColor">
          <circle r="9" opacity=".18" />
          <circle r="6" opacity=".4" className="motion-safe:animate-ping" />
          <circle r="4" />
        </g>
      </svg>
    </a>
  )
}
