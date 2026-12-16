export type Point = { x: number; y: number; depth: number }
type Position = [number, number, number]
export const names = ["API gateway", "Auth", "Orders", "Events", "Redis cache", "Database", "Kafka"]
const cluster: Position[] = [
  [0, 0, 0], [-166, 0, -161], [0, 0, -193], [166, 0, -161],
  [-166, 0, 152], [0, 0, 193], [166, 0, 152],
]

const layers = [4, 6, 6, 3]
export const network = layers.flatMap((size, layer) =>
  Array.from({length: size}, (_, i) => ({
    layer, label: ["Input", "Hidden 1", "Hidden 2", "Output"][layer] + " / " + (i + 1),
    position: [(layer - 1.5) * 133, (i - (size - 1) / 2) * 52, 34 * Math.sin(i * 2 + layer)] as Position,
  }))
)

const tau = Math.PI * 2
const clamp = (n: number) => Math.max(0, Math.min(1, n))
type XY = Pick<Point, "x" | "y">
const mix = (a: XY, b: XY, t: number) => ({ x: a.x + (b.x-a.x)*t, y: a.y + (b.y-a.y)*t })

export function project(ml: boolean, yaw: number, pitch: number) {
  const sin = Math.sin(yaw), cos = Math.cos(yaw)
  const tilt = (ml ? .17 : .67) + pitch
  const positions = ml ? network.map(n => n.position) : cluster
  return positions.map(([x, y, z]) => {
    const d = z * cos + x * sin
    const depth = d * Math.cos(tilt) - y * Math.sin(tilt)
    const scale = 1 + depth / 2100
    return {
      x: 290 + (x * cos - z * sin) * scale,
      y: 194 + (y * Math.cos(tilt) + d * Math.sin(tilt)) * scale,
      depth,
    }
  })
}

type Scene = {
  ctx: CanvasRenderingContext2D
  dark: boolean
  hover: number
  time: number
  yaw: number
  pitch: number
  lowPower: boolean
  offline: Set<number>
  request: number
  server: number
  ml: boolean
  transition: number
}

export function renderScene(scene: Scene) {
  const { ctx, dark, hover, time, yaw, pitch, offline, request, server, ml, transition } = scene
  const mint = dark ? "#5eead4" : "#00796e"
  const bright = dark ? "#dcfffa" : "#004c47"
  const edge = dark ? "#659e9f" : "#407974"
  const ink = dark ? "#071319" : "#f4fffd"
  const text = dark ? "#ddf8f6" : "#133f40"
  const points = project(ml, yaw, pitch)
  const active = time - request
  const burst = active < 2400
  const phase = (burst ? active : time % 4200) / 2400

  function line(a: XY, b: XY, color: string, opacity: number, width = 1) {
    ctx.save()
    ctx.globalAlpha *= opacity
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    ctx.stroke()
    ctx.restore()
  }
  function dot(p: XY, r: number, color: string, glow = 0) {
    ctx.fillStyle = color
    if (glow) {
      const radius = r+glow
      const halo = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,radius)
      halo.addColorStop(0,mint+"95")
      halo.addColorStop(1,mint+"00")
      ctx.fillStyle = halo
      ctx.fillRect(p.x-radius,p.y-radius,radius*2,radius*2)
      ctx.fillStyle = color
    }
    ctx.beginPath()
    ctx.arc(p.x, p.y, r, 0, tau)
    ctx.fill()

  }
  function packet(a: Point, b: Point, t: number, size = 3) {
    if (t < 0 || t > 1) return
    const p = mix(a,b,t)
    line(mix(a,b,Math.max(0,t-.08)), p, mint, .8, size)
    dot(p, size, bright, 10)
  }
  function label(name: string, p: XY, offset: number) {
    ctx.font = "600 14px " + fontFamily
    ctx.textAlign = "center"
    const width = ctx.measureText(name).width + 16
    const x = Math.max(width/2, Math.min(580-width/2, p.x))
    const y = Math.max(14, Math.min(382, p.y + offset))
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.roundRect(x-width/2,y-12,width,24,6)
    ctx.fill()
    ctx.fillStyle = text
    ctx.fillText(name,x,y+5)
  }
  const fontFamily = ctx.font.slice(ctx.font.indexOf("px ") + 3)

  // Each rack is a stack of projected glass plates with separate shaded side faces.
  function device(p: Point, id: number) {
    const down = offline.has(id)
    const accent = down ? "#fb7185" : mint
    const highlight = hover === id || (burst && (id === server || id === 0))
    ctx.save()
    ctx.translate(p.x,p.y)
    const scale = (1 + p.depth / 2100) * (hover === id ? 1.09 : 1)
    ctx.scale(scale,scale)
    const tilt = .48 + pitch * .6
    const angle = yaw + .62
    const radius = id === 0 ? 57 : 42
    const sides = id === 0 ? 6 : id === 5 ? 40 : 4
    const steps = id === 0 ? 2 : 3
    const height = id === 0 ? 13 : 11
    const corners = Array.from({ length:sides }, (_, i) => {
      const a = angle + tau*i/sides
      return { x: Math.cos(a)*radius, y: Math.sin(a)*radius*tilt }
    })
    function face(vertices: XY[], fill: string | CanvasGradient, stroke: string) {
      ctx.beginPath()
      vertices.forEach(({x,y}) => ctx.lineTo(x,y))
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
      ctx.strokeStyle = stroke
      ctx.lineWidth = .95
      ctx.stroke()
    }
    ctx.save()
    ctx.scale(1,.42)
    const halo = ctx.createRadialGradient(0,46,1,0,46,75)
    halo.addColorStop(0,accent+(highlight ? "aa" : "58"))
    halo.addColorStop(1,accent+"00")
    ctx.beginPath()
    ctx.arc(0,46,75,0,tau)
    ctx.fillStyle = halo
    ctx.fill()
    ctx.restore()
    for (let layer = 0; layer < steps; layer++) {
      const y = (steps-1-layer)*(height+5) - 19
      const top = corners.map(v => ({ x:v.x, y:v.y+y }))
      if (id === 5) {
        const side = ctx.createLinearGradient(-radius,0,radius,0)
        side.addColorStop(0,edge)
        side.addColorStop(.38,ink)
        side.addColorStop(.87,edge)
        side.addColorStop(1,ink)
        ctx.fillStyle = side
        ctx.beginPath()
        ctx.ellipse(0,y+height,radius,radius*tilt,0,0,Math.PI)
        ctx.lineTo(-radius,y)
        ctx.ellipse(0,y,radius,radius*tilt,0,Math.PI,tau)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = accent
        ctx.stroke()
      } else for (let i = 0; i < sides; i++) {
        const a = top[i], b = top[(i+1)%sides]
        if (a.x < b.x) continue
        const c = { x:b.x, y:b.y+height }, d = { x:a.x, y:a.y+height }
        const metal = ctx.createLinearGradient(b.x,0,a.x,0)
        metal.addColorStop(0,dark ? "#24444c" : "#79adae")
        metal.addColorStop(.48,dark ? "#0c1b23" : "#c7e3e0")
        metal.addColorStop(1,dark ? "#32525c" : "#78999e")
        face([a,b,c,d],metal,edge)
        line(c,d,accent,.9,1.5)
        if (sides === 4 && a.x - b.x > 16) {
          const left = mix(b,c,.5), right = mix(a,d,.5)
          line(mix(left,right,.15),mix(left,right,.55),ink,.8,3)
          for (const t of [.73,.84]) dot(mix(left,right,t),1.55,accent,4)
        }
      }
      const glass = ctx.createLinearGradient(-radius,y-12,radius,y+12)
      glass.addColorStop(0,dark ? "#59858ddd" : "#ffffffef")
      glass.addColorStop(.52,dark ? "#19343fd9" : "#b2e8e2ee")
      glass.addColorStop(1,dark ? "#286563ed" : "#eaffffee")
      face(top,glass,highlight ? bright : accent)
      if (layer === steps-1) {
        ctx.save()
        ctx.translate(0,y)
        ctx.scale(1,.82)
        ctx.fillStyle = down ? accent : bright
        ctx.textAlign = "center"
        ctx.font = "bold " + (id === 0 ? 21 : id === 2 || id === 3 ? 12 : 14) + "px " + fontFamily
        ctx.fillText(down ? "OFF" : ["API","Auth","Orders","Events","R","DB","K"][id],0,5)
        ctx.restore()
      }
    }
    ctx.restore()
  }

  function backend() {
    const live = [1,2,3].filter(id => !offline.has(id))
    const target = live.includes(server) ? server : live[0]
    const edges = [[1,2],[2,3],[1,3],[1,4],[2,5],[3,6],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6]]
    for (const [a,b] of edges) {
      if (offline.has(a) || offline.has(b)) continue
      const lit = a === hover || b === hover
      line(points[a],points[b],mint,lit ? .95 : .45,lit ? 2 : 1.2)
      if (!burst && live.length && ((a === 0 && b <= 3) || a+3 === b)) {
        packet(points[a],points[b],(time / 2100 + b*.37 + a*.14)%1,2.5)
      }
    }
    if (burst && target) {
      const route = [0,target,target+3,0]
      for (let i=0; i<3; i++) {
        const a=points[route[i]], b=points[route[i+1]]
        line(a,b,mint,.85,2)
        packet(a,b,phase*3-i,5)
      }
    }
    points.map((p,id) => ({p,id})).sort((a,b) => a.p.depth-b.p.depth)
      .forEach(({p,id}) => device(p,id))
    if (Math.abs(Math.sin(yaw)) < .38 && hover === -1) {
      for (const id of [4,5,6]) label(names[id],points[id],52)
    }
  }

  function neural() {
    const stage = phase*3.4
    if (Math.abs(Math.cos(yaw)) > .82 && hover < 0) {
      ctx.save()
      ctx.font = "500 15px " + fontFamily
      ctx.textAlign = "center"
      const labels = ["Input", "Hidden 1", "Hidden 2", "Output"]
      labels.forEach((name, layer) => {
        const nodes = points.filter((_, i) => network[i].layer === layer)
        const x = nodes.reduce((sum, node) => sum + node.x, 0) / nodes.length
        ctx.fillStyle = Math.abs(stage-layer) < .5 ? mint : text+"aa"
        ctx.fillText(name, x, 384)
      })
      ctx.restore()
    }
    for (let i=0; i<(scene.lowPower ? 24 : 75); i++) {
      const angle = i*2.4 + time*.00005
      dot({ x:290 + Math.cos(angle)*(150+i%12*10), y:192 + Math.sin(angle)*(90+i%10*10) }, i%3*.5+.5, mint+"66")
    }
    points.forEach((a,i) => {
      const layer = network[i].layer
      points.forEach((b,j) => {
        if (network[j].layer !== layer+1) return
        const lit = hover === i || hover === j
        line(a,b,mint,lit ? .95 : hover >= 0 ? .08 : .32,lit ? 2 : 1)
        if (hover < 0 || lit) packet(a,b,stage-layer,2)
      })
    })
    points.forEach((p,i) => {
      const flash = clamp(1-Math.abs(stage-network[i].layer)*2.5)
      const lit = hover === i
      const r = 9 + p.depth*.017 + flash*4 + (lit ? 4 : 0)
      const grad = ctx.createRadialGradient(p.x-r*.32,p.y-r*.4,.4,p.x,p.y,r)
      grad.addColorStop(0,"#ffffff")
      grad.addColorStop(.45,lit || flash > .3 ? "#9affee" : mint)
      grad.addColorStop(1,dark ? "#0f766e" : "#074a48")
      const halo = r + (lit ? 24 : 8+flash*14)
      const light = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,halo)
      light.addColorStop(0,mint+"aa")
      light.addColorStop(1,mint+"00")
      ctx.fillStyle = light
      ctx.fillRect(p.x-halo,p.y-halo,halo*2,halo*2)
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(p.x,p.y,r,0,tau)
      ctx.fill()

    })
  }

  ctx.clearRect(0,0,580,400)
  ctx.save()
  if (transition < 1) {
    const from = project(!ml,yaw,pitch)
    const u = transition*transition*(3-2*transition)
    const spread = Math.sin(Math.PI*u)
    ctx.globalAlpha = Math.min(1,spread*3)
    for (let i=0; i<(scene.lowPower ? 100 : 540); i++) {
      const p = mix(from[i%from.length],points[i%points.length],u)
      const angle = i*2.399 + u*2
      p.x += Math.cos(angle)*(12+spread*(35+i%167))
      p.y += Math.sin(angle)*(10+spread*(30+i%119))
      dot(p,1+i%4*.37,i%5 === 0 ? bright : mint,i%11 === 0 ? 7 : 0)
    }
    ctx.globalAlpha = clamp((transition-.57)/.43)
  }
  if (ctx.globalAlpha > 0) {
    if (ml) neural()
    else backend()
    if (hover >= 0) label(ml ? network[hover].label : names[hover],points[hover],ml ? -28 : -62)
  }
  ctx.restore()
}
