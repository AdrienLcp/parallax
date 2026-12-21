import { parseArgs } from 'node:util'

import { PROTOCOL_VERSION } from '../packages/protocol/src/version.ts'

const HELP = `pnpm fake-phones <CODE> — fake players for a local room, playing sumo.

Stands in for phones while a display runs on \`corepack pnpm dev\`: each fake
phone opens its own socket on the local wrangler, takes a seat, marks it
ready (again after each match), pings every 4 s, sends a stick every 50 ms at
0.45 magnitude (at 1 almost every round ends in a draw) and a rare dash.
Only sumo inputs: the other games ignore them.

Usage:
  pnpm fake-phones <CODE> [--players 3] [--seconds 0] [--port 8798] [--dry-run]

Options:
  <CODE>         The room code the display shows (4 letters, case forgiven).
  --players N    How many fake phones, 1 to 6 (default 3).
  --seconds N    Stop after N seconds; 0 runs until Ctrl+C (default 0).
  --port N       The local wrangler port (default 8798). Only 127.0.0.1.
  --dry-run      Print the sockets and frames it would open and send, connect to nothing.
  --help         This text.

Prerequisites: \`corepack pnpm dev\` running, a display on /screen showing the code.
Each run uses fresh session ids (the process id is in them), so seats pile up
in a long-lived room until it answers room_full: clear \`parallax:screen-room\`
from the display's localStorage for a fresh room.

Exit codes: 0 ran to the end or Ctrl+C, 1 a phone got a fatal error or could
not connect, 2 bad usage.

Example:
  pnpm fake-phones QX7M --players 2 --seconds 60`

const SCOPE = 'fake-phones'
const PING_EVERY_MS = 4000
const STICK_EVERY_MS = 50
const STICK_MAGNITUDE = 0.45
const DASH_CHANCE_PER_STICK = 0.01
// ROOM_SEAT_LIMIT in packages/protocol/src/room.ts, whose imports carry no extension node can load
const ROOM_SEAT_LIMIT = 6
const MAX_PLAYERS = ROOM_SEAT_LIMIT
const ROOM_CODE = /^[ABCDEFGHJKLMNPQRTUVWXY346789]{4}$/

const out = (line: string) => process.stdout.write(`${line}\n`)
const err = (line: string) => process.stderr.write(`${line}\n`)

const fail = (message: string, code: number): never => {
  err(`[${SCOPE}] ${message}`)
  process.exit(code)
}

const { positionals, values } = (() => {
  try {
    return parseArgs({
      allowPositionals: true,
      options: {
        'dry-run': { type: 'boolean' },
        help: { type: 'boolean' },
        players: { default: '3', type: 'string' },
        port: { default: '8798', type: 'string' },
        seconds: { default: '0', type: 'string' }
      }
    })
  } catch (error) {
    return fail(
      `${error instanceof Error ? error.message : String(error)} (see --help)`,
      2
    )
  }
})()

if (values.help) {
  out(HELP)
  process.exit(0)
}

const code = (positionals[0] ?? '').replace(/\s/g, '').toUpperCase()
const players = Number(values.players)
const port = Number(values.port)
const seconds = Number(values.seconds)

if (!ROOM_CODE.test(code)) {
  fail('give the room code the display shows, such as QX7M (see --help)', 2)
}
if (!Number.isInteger(players) || players < 1 || players > MAX_PLAYERS) {
  fail(`--players takes 1 to ${MAX_PLAYERS}`, 2)
}
if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  fail('--port takes a port number', 2)
}
if (!Number.isFinite(seconds) || seconds < 0) {
  fail('--seconds takes 0 or more', 2)
}

// wrangler listens on IPv4 only: `localhost` may resolve to ::1 and never connect
const url = `ws://127.0.0.1:${port}/ws/rooms/${code}`
const sessionIdOf = (phone: number) => `fake-${process.pid}-phone-${phone}`
const helloOf = (phone: number) => ({
  credentials: { role: 'player', sessionId: sessionIdOf(phone) },
  protocolVersion: PROTOCOL_VERSION,
  type: 'hello'
})
const READY = { name: null, type: 'seat.ready' }

const randomStick = () => {
  const angle = Math.random() * 2 * Math.PI
  return {
    type: 'sumo.stick',
    x: STICK_MAGNITUDE * Math.cos(angle),
    y: STICK_MAGNITUDE * Math.sin(angle)
  }
}

if (values['dry-run']) {
  out(`[${SCOPE}] dry run: ${players} socket(s) on ${url}`)
  for (let phone = 1; phone <= players; phone++) {
    out(`  phone ${phone}: ${JSON.stringify(helloOf(phone))}`)
  }
  out(`  then ${JSON.stringify(READY)} in each lobby`)
  out(
    `  ping every ${PING_EVERY_MS} ms, e.g. ${JSON.stringify({ type: 'ping' })}`
  )
  out(`  every ${STICK_EVERY_MS} ms, e.g. ${JSON.stringify(randomStick())}`)
  out(`  ~${DASH_CHANCE_PER_STICK * 100} % of ticks: {"type":"sumo.dash"}`)
  process.exit(0)
}

type PhoneReport = {
  error: string | null
  readyCount: number
  seatId: string | null
}

const reports: PhoneReport[] = []
const sockets: WebSocket[] = []
const timers: NodeJS.Timeout[] = []

const summarizeAndExit = () => {
  for (const timer of timers) clearInterval(timer)
  for (const socket of sockets) socket.close()
  let failed = false
  for (const [index, report] of reports.entries()) {
    failed ||= report.error !== null
    out(
      `  phone ${index + 1}: seat ${report.seatId ?? '—'}, ready ${report.readyCount}×${report.error ? `, error ${report.error}` : ''}`
    )
  }
  out(
    `[${SCOPE}] ${failed ? 'FAILED' : 'done'}: ${players} phone(s) in room ${code}`
  )
  process.exit(failed ? 1 : 0)
}

const startPhone = (phone: number) => {
  const report: PhoneReport = { error: null, readyCount: 0, seatId: null }
  reports.push(report)
  let isReadySent = false
  const socket = new WebSocket(url)
  sockets.push(socket)
  const send = (frame: object) => {
    if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(frame))
  }

  socket.addEventListener('open', () => {
    send(helloOf(phone))
    timers.push(setInterval(() => send({ type: 'ping' }), PING_EVERY_MS))
    timers.push(
      setInterval(() => {
        if (report.seatId === null) return
        send(randomStick())
        if (Math.random() < DASH_CHANCE_PER_STICK) send({ type: 'sumo.dash' })
      }, STICK_EVERY_MS)
    )
  })

  socket.addEventListener('message', (event) => {
    const message = JSON.parse(String(event.data))
    if (message.type === 'error') {
      err(`[${SCOPE}] phone ${phone}: ${message.code}`)
      if (message.isFatal || message.code === 'room_full') {
        report.error = message.code
        summarizeAndExit()
      }
      return
    }
    if (message.type !== 'room.updated') return
    if (report.seatId === null) {
      report.seatId = message.youId
      out(`[${SCOPE}] phone ${phone} seated as ${message.youId}`)
    }
    const seat = message.seats.find(
      (candidate: { seatId: string }) => candidate.seatId === message.youId
    )
    // a match or a game change spends the ready marks: mark again once the seat shows unready
    if (message.phase !== 'lobby' || seat?.isReady) {
      isReadySent = false
    } else if (seat && !isReadySent) {
      isReadySent = true
      report.readyCount++
      send(READY)
    }
  })

  socket.addEventListener('close', () => {
    report.error ??= 'the socket closed (wrangler restarted?)'
    summarizeAndExit()
  })

  socket.addEventListener('error', () => {
    report.error ??= `could not connect to ${url} (is \`corepack pnpm dev\` running?)`
    summarizeAndExit()
  })
}

for (let phone = 1; phone <= players; phone++) startPhone(phone)
process.on('SIGINT', summarizeAndExit)
if (seconds > 0) setTimeout(summarizeAndExit, seconds * 1000)
