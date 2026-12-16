import { useEffect, useRef, useState } from "react"
import { Brain, Pause, Play, Server } from "lucide-react"
import { names, network, project, renderScene } from "./hero-scene"

type Props = {
  ml: boolean
  paused: boolean
  onSelect: (ml: boolean) => void
  onInteract: () => void
  onPause: () => void
}

export default function HeroVisual({ ml, paused, onSelect, onInteract, onPause }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const previous = useRef(ml)
  const offline = useRef(new Set<number>())
  const [status, setStatus] = useState("")
  const [lastMode, setLastMode] = useState(ml)
  const redraw = useRef<() => void>(() => {})
  const action = useRef<(id: number) => void>(() => {})
  const pause = useRef(paused)
  const interact = useRef(onInteract)

  useEffect(() => {
    interact.current = onInteract
    pause.current = paused
    redraw.current()
  }, [onInteract, paused])

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext("2d", { willReadFrequently: true })
    if (!el || !ctx) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const mobile = matchMedia("(max-width: 640px)")
    const changing = previous.current !== ml
    previous.current = ml
    let transition = changing && !reduced.matches ? 0 : 1
    let yaw = 0, pitch = 0, pan = 0, tilt = 0
    let hover = -1, focused = 0, server = 1, request = -5000
    let frame = 0, last = 0, time = 0, visible = false
    let drag: { x: number; y: number; yaw: number; pitch: number; moved: boolean } | null = null
    let dark = document.documentElement.classList.contains("dark")
    const disabled = offline.current
    const palette = new MutationObserver(() => {
      dark = document.documentElement.classList.contains("dark")
      schedule()
    })
    palette.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw)
    }
    const font = getComputedStyle(el).fontFamily
    function draw(now: number) {
      if (!ctx || !el) return
      frame = 0
      if (!visible) return
      const dt = Math.min(65,now-last)
      if (dt < (mobile.matches ? 39 : 30)) return schedule()
      last = now
      const animate = !pause.current && !reduced.matches
      if (animate || (time-request < 2400 && !reduced.matches)) time += dt
      transition = reduced.matches ? 1 : Math.min(1, transition + dt/(mobile.matches ? 950 : 1250))
      const ease = reduced.matches ? 1 : 1-Math.exp(-dt/125)
      yaw += (pan - yaw)*ease
      pitch += (tilt - pitch)*ease
      ctx.setTransform(el.width/580,0,0,el.height/400,0,0)
      ctx.font = "14px " + font
      renderScene({ctx, dark, hover, time, yaw, pitch, lowPower: mobile.matches,
        offline: disabled, request, server, ml, transition})
      if (animate || transition < 1 || (!reduced.matches && time-request < 2400) ||
        Math.abs(yaw-pan)+Math.abs(pitch-tilt) > .001) schedule()
    }
    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 1.5)
      el.width = Math.round(el.clientWidth * ratio)
      el.height = Math.round(el.clientHeight * ratio)
      schedule()
    })
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      schedule()
    })
    size.observe(el)
    view.observe(el)
    function locate(e: PointerEvent) {
      if (!el) return -1
      const rect = el.getBoundingClientRect()
      const x = (e.clientX-rect.left)*580/rect.width
      const y = (e.clientY-rect.top)*400/rect.height
      let nearest = -1, distance = ml ? 24 : 47
      project(ml,yaw,pitch).forEach((p,id) => {
        const d = Math.hypot(p.x-x,p.y-y)
        if (d < distance) { nearest = id; distance = d }
      })
      return nearest
    }
    function activate(id: number) {
      interact.current()
      const live = () => [1,2,3].filter(n => !disabled.has(n))
      if (ml) {
        request = time
        setStatus(reduced.matches ? "Inference complete" : "Inference triggered")
      } else if (id === 0) {
        const available = live()
        if (!available.length) return setStatus("All services offline. Tap one to restore it.")
        server = available.find(n => n > server) ?? available[0]
        request = time
        setStatus("API → " + names[server] + " → " + names[server+3] + " → API")
      } else if (id >= 1 && id <= 3) {
        const restore = disabled.has(id)
        if (restore) disabled.delete(id)
        else disabled.add(id)
        const available = live()
        server = available[0] ?? 0
        request = available.length ? time : -5000
        setStatus(!available.length ? "All servers offline. Tap one to restore it." :
          names[id] + (restore ? " restored" : " offline") + " · Routing via " + names[server])
      } else if (id > 3) setStatus(names[id])
      if (reduced.matches) request = time-1100
      schedule()
    }
    action.current = activate
    function down(e: PointerEvent) {
      if (!e.isPrimary || !el) return
      el.setPointerCapture(e.pointerId)
      drag = { x:e.clientX, y:e.clientY, yaw, pitch, moved:false }
    }
    function move(e: PointerEvent) {
      if (!el || !e.isPrimary) return
      if (drag) {
        const dx = e.clientX-drag.x, dy = e.clientY-drag.y
        if (!drag.moved && Math.hypot(dx,dy) < 5) return
        if (!drag.moved) interact.current()
        drag.moved = true
        pan = drag.yaw + dx*.009
        tilt = Math.max(-.23,Math.min(.18,drag.pitch+dy*.003))
        hover = -1
      } else {
        hover = locate(e)
        el.style.cursor = hover >= 0 ? "pointer" : "grab"
        if (!reduced.matches && !pause.current && e.pointerType === "mouse") {
          const rect = el.getBoundingClientRect()
          pan = baseYaw + ((e.clientX-rect.left)/rect.width-.5)*.24
          tilt = basePitch + ((e.clientY-rect.top)/rect.height-.5)*.1
        }
      }
      schedule()
    }
    let baseYaw = 0, basePitch = 0
    function release() {
      if (drag?.moved) { baseYaw = pan; basePitch = tilt }
      drag = null
    }
    function up(e: PointerEvent) {
      if (!drag || !e.isPrimary) return
      if (!drag.moved) {
        const id = locate(e)
        if (ml || id >= 0) activate(id)
      }
      release()
    }
    function leave() {
      hover = -1
      if (!drag) { pan = baseYaw; tilt = basePitch }
      schedule()
    }
    function key(e: KeyboardEvent) {
      if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," "].includes(e.key)) return
      e.preventDefault()
      interact.current()
      const length = ml ? network.length : names.length
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        baseYaw += e.key === "ArrowLeft" ? -.2 : .2
        pan = baseYaw
      } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        focused = (focused + (e.key === "ArrowDown" ? 1 : -1) + length)%length
        hover = focused
        setStatus(ml ? network[focused].label : names[focused])
      } else activate(focused)
      schedule()
    }
    el.addEventListener("pointerdown",down)
    el.addEventListener("pointermove",move)
    el.addEventListener("pointerup",up)
    el.addEventListener("lostpointercapture",release)
    el.addEventListener("pointerleave",leave)
    el.addEventListener("keydown",key)
    el.addEventListener("blur",leave)
    reduced.addEventListener("change",schedule)
    redraw.current = schedule
    return () => {
      cancelAnimationFrame(frame)
      palette.disconnect()
      size.disconnect()
      view.disconnect()
      el.removeEventListener("pointerdown",down)
      el.removeEventListener("pointermove",move)
      el.removeEventListener("pointerup",up)
      el.removeEventListener("lostpointercapture",release)
      el.removeEventListener("pointerleave",leave)
      el.removeEventListener("keydown",key)
      el.removeEventListener("blur",leave)
      reduced.removeEventListener("change",schedule)
      redraw.current = () => {}
    }
  }, [ml])

  if (lastMode !== ml) {
    setLastMode(ml)
    setStatus("")
  }

  return (
    <div className="relative mx-auto w-full max-w-[580px]">
      <canvas ref={canvas} tabIndex={0}
        className="aspect-[580/400] w-full touch-pan-y cursor-grab rounded-xl font-mono active:cursor-grabbing"
        aria-label={(ml ? "Neural network" : "Distributed system") + ". Drag or use left and right to rotate. Up and down select components. Enter activates."}
      />
      <div className="flex min-h-12 items-center justify-center gap-1 text-center font-mono text-[11px] text-muted-foreground sm:text-xs">
        <button type="button" className="rounded-lg p-2 hover:text-primary" onClick={() => action.current(0)}
          aria-label={ml ? "Run inference" : "Send API request"}>
          <span role="status">{status || (ml ? "Drag to rotate · Tap to run inference" : "Drag to rotate · Tap API or a service")}</span>
        </button>
        <button type="button" className="rounded-full p-2 hover:bg-accent hover:text-primary motion-reduce:hidden"
          aria-label={paused ? "Resume animation" : "Pause animation"} onClick={onPause}>
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
      <div className="mx-auto mb-3 grid w-full grid-cols-2 rounded-xl sm:w-4/5 border bg-card/85 p-1" role="group" aria-label="Explore specialties">
        {[Server,Brain].map((Icon,i) => (
          <button key={i} type="button" aria-pressed={ml === Boolean(i)} onClick={() => onSelect(Boolean(i))}
            className="flex min-h-11 items-center justify-center gap-2 rounded-lg px-1 text-xs font-medium text-muted-foreground transition-all hover:bg-accent/50 hover:text-primary aria-pressed:bg-accent aria-pressed:text-primary sm:text-sm">
            <Icon size={17} className="shrink-0" />
            {i ? "Machine Learning" : "Backend Engineering"}
          </button>
        ))}
      </div>
    </div>
  )
}
