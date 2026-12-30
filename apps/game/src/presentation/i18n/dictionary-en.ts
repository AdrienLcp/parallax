import { defineDictionary, defineTranslation } from '@adrienlcp/i18n'

export const EN_DICTIONARY = defineDictionary({
  claw: {
    cue: {
      aim: 'Steer the claw',
      chute: 'Drop it in a chute',
      grab: 'Grab a prize'
    },
    drop: 'Drop',
    grab: 'Grab',
    map: 'Map of the pit, seen from above',
    outcome: {
      lost: 'Lost',
      tie: 'Tie',
      won: 'Won'
    },
    points: defineTranslation('{points:plural}', {
      plural: { points: { one: '{?} point', other: '{?} points' } }
    }),
    prize: {
      bear: 'the bear',
      bunny: 'the bunny',
      capsule: 'a capsule',
      duck: 'the duck',
      octopus: 'the octopus'
    },
    standings: {
      caught: '{seat} grabs {prize}',
      cue: 'Most points in 1 min · capsule = 3',
      noWinner: 'Nobody caught anything',
      tie: 'Tie: {seats:list}',
      timeLeft: '{seconds:number} s left',
      timeUp: 'Time’s up',
      title: 'The claw',
      won: '{seat} wins · {points}'
    }
  },
  crash: {
    message:
      'The page ran into a problem. Reload it, or start again from the home page.',
    reload: 'Reload',
    title: 'Something went wrong'
  },
  games: {
    claw: { name: 'Claw' },
    globe: { name: 'Earth' },
    sumo: { name: 'Sumo' },
    tower: { name: 'Tower' }
  },
  globe: {
    cue: {
      plant: 'Plant the pin',
      turn: 'Turn the globe',
      zoom: 'Zoom with the loupe'
    },
    kind: {
      city: 'City',
      country: 'Country',
      monument: 'Monument',
      mountain: 'Mountain'
    },
    outcome: {
      lost: 'Lost',
      won: 'Won'
    },
    plant: 'Plant',
    points: defineTranslation('{points:plural}', {
      plural: { points: { one: '{?} point', other: '{?} points' } }
    }),
    result: {
      far: '{km:number} km',
      inside: 'Right inside!',
      near: 'Close, {km:number} km'
    },
    standings: {
      cue: '{turns:number} turns each',
      noWinner: 'Nobody scored',
      planted: '{seat} · {result} · {points}',
      tie: 'Tie: {seats:list}',
      title: 'Earth',
      turn: '{kind} · {played:number}/{of:number}',
      turns: 'Turn {played:number}/{of:number}',
      won: '{seat} wins · {points}'
    },
    turn: {
      theirs: '{seat} is looking for {place}'
    }
  },
  home: {
    games: 'Games',
    open: 'Open the room',
    title: 'Parallax'
  },
  install: 'Install',
  legal: {
    host: {
      body: 'The site is hosted by:',
      heading: 'Host'
    },
    intro:
      'Who publishes this site, what it keeps about you, and how to change that.',
    measurement: {
      body: 'Visits are counted by a tool I built, without cookies. A page view records the page’s address, the site you came from, your browser’s language and theme, and the width of its window. It records no IP address, and nothing that tells one visitor from another.',
      counted: 'Your visits are counted, anonymously.',
      exemption:
        'This measurement needs no consent under the CNIL’s guidelines, and you can still refuse it for this browser.',
      heading: 'Audience measurement',
      refused: 'Your visits are not counted in this browser.',
      refusedByBrowser:
        'Your browser sends Global Privacy Control, so your visits are never counted.',
      retention: defineTranslation(
        'Each record is kept {months:plural} at most.',
        {
          plural: { months: { one: '{?} month', other: '{?} months' } }
        }
      ),
      saveFailed:
        'Your browser did not keep this choice. Try again, or turn on Global Privacy Control.',
      storageBlocked:
        'This browser blocks site storage, so a refusal cannot be kept here. Turning on Global Privacy Control in your browser refuses measurement on every site.',
      switch: 'Count my visits'
    },
    publisher: {
      address:
        'As a non-professional publisher, I give the host’s identity in place of a postal address (LCEN, article 6-III-2).',
      body: 'This site is published by {name}, a private individual, not a business. You can write to me through <contact>this contact page</contact>.',
      heading: 'Publisher'
    },
    rights: {
      body: 'Under the GDPR, you may access, correct or erase what concerns you, or object to its use. Ask through <contact>the contact page</contact>; I answer within a month.',
      complaint:
        'If you believe your rights are not respected, you may lodge a complaint with the <authority>CNIL</authority>.',
      heading: 'Your rights'
    },
    storage: {
      analyticsOptOut:
        'Your refusal of audience measurement, if you turn it off below.',
      device:
        'This site sets no cookies. What it remembers stays in your browser, for this site only, until you clear it:',
      heading: 'What this site stores',
      server: 'Nothing about you is kept on a server.',
      theme: 'The theme you picked, light or dark.'
    },
    thirdParties: {
      body: 'Your browser talks to this site only. Its host, Cloudflare, receives your IP address with each request, to deliver the page and protect the site from abuse.',
      heading: 'Who else receives your data'
    },
    title: 'Legal notice and privacy'
  },
  lobby: {
    fewest: 'At least {fewest:number} players',
    game: 'Game',
    leave: 'Leave',
    name: 'Nickname',
    ready: 'Ready',
    readyCount: defineTranslation('{ready:plural} of {present:number} ready', {
      plural: { ready: { one: '{?}', other: '{?}' } }
    })
  },
  notFound: {
    message: 'Nothing lives at this address.',
    title: 'Page not found',
    toHome: 'Back to the home page'
  },
  play: {
    connecting: 'Connecting…',
    reconnecting: 'Reconnecting…',
    refused: {
      left: 'You left the room',
      outdated: 'Page out of date',
      removed: 'Removed from the room',
      roomFull: 'Room full',
      roomGone: 'No room here',
      unexpected: 'Turned away'
    },
    retry: 'Try again',
    room: 'Room'
  },
  score: defineTranslation('{score:plural} won of {goal:number}', {
    plural: { score: { one: '{?} round', other: '{?} rounds' } }
  }),
  screen: {
    backToGames: {
      hold: 'Back to games (hold)',
      label: 'Games'
    },
    fullscreen: 'Full screen',
    join: 'Scan to play',
    lateJoin: 'Join',
    openFailed: 'The room did not open.',
    opening: 'Opening the room',
    players: '{fewest:number} to {most:number} players',
    qr: 'QR code to join room {code}',
    reconnecting: 'Reconnecting…',
    refused: 'The room turned this display away.',
    replaced: 'Another display took this room.',
    retry: 'Retry',
    roomCode: 'Room code',
    seat: {
      absent: 'away',
      free: 'Free',
      kick: 'Remove {name} from the room'
    },
    sound: 'Sound',
    stopGame: {
      hold: 'Stop the game (hold)',
      label: 'Stop'
    },
    takeBack: 'Take back'
  },
  seat: {
    black: 'Black',
    blue: 'Blue',
    green: 'Green',
    ivory: 'Ivory',
    ochre: 'Ochre',
    red: 'Red'
  },
  shell: {
    footer: {
      credit: 'Made by <author>{name}</author>',
      legal: 'Legal notice and privacy',
      source: 'Source code'
    },
    loading: 'Loading…',
    skipLink: 'Skip to content'
  },
  shipsLab: {
    about: {
      auto: 'The ship flies on by itself: the left stick picks its heading seen from above, the right one climbs, it fires on its own',
      depth:
        'The left stick moves along the floor seen from above, two buttons for height, the right stick aims',
      gyro: 'Point the phone at the screen: the nose follows it, the left stick thrusts',
      pilot: 'The ship turns and moves as in a first-person game',
      screen: 'The ship follows the screen, two buttons for depth'
    },
    connecting: 'Connecting…',
    down: 'Down',
    far: 'Far',
    fire: 'Fire',
    mode: {
      auto: 'Autopilot',
      depth: 'Depth stick',
      gyro: 'Phone tilt',
      pilot: 'FPS flight',
      screen: 'Screen flight'
    },
    near: 'Near',
    opening: 'Opening the room…',
    others: 'Other ways to fly',
    recenter: 'Recenter',
    refused: 'Room not found. Scan the code again.',
    retry: 'Retry',
    scan: 'Scan to fly',
    score: '{hits} hits · {shots} shots',
    tilt: {
      denied: 'Motion refused: allow it in the browser',
      unsupported: 'No motion sensor here'
    },
    tiltStart: 'Aim with the phone',
    title: 'Ships · trials',
    unknownMode: 'Unknown address.',
    up: 'Up'
  },
  sumo: {
    cue: {
      dodge: 'Jump to dodge',
      knockOut: 'Knock them off the table',
      steer: 'Steer with your thumb'
    },
    dash: 'Dash',
    jump: 'Jump',
    out: {
      pushedBy: 'by <seat>{name}</seat>',
      title: 'Fallen off'
    },
    standings: {
      ejected: defineTranslation('{seats:list} {count:plural}', {
        plural: { count: { one: 'fell off', other: 'fell off' } }
      }),
      firstTo: defineTranslation('First to {rounds:plural}', {
        plural: { rounds: { one: '{?} round', other: '{?} rounds' } }
      }),
      inPlay: defineTranslation('{count:plural}', {
        plural: { count: { one: '{?} in play', other: '{?} in play' } }
      }),
      matchWon: '{seat} wins the match',
      round: 'Round {number:number}',
      roundDrawn: 'Round drawn',
      roundWon: '{seat} wins the round'
    },
    won: {
      match: 'Match won',
      round: 'Round won'
    }
  },
  tower: {
    block: {
      arch: 'Arch',
      cube: 'Cube',
      cylinder: 'Cylinder',
      ell: 'Ell',
      plank: 'Plank',
      trapezoid: 'Trapezoid'
    },
    cue: {
      aim: 'Aim across and in depth',
      drop: 'Drop it on the tower'
    },
    drop: 'Drop',
    height: {
      centimetres: '{cm:number} cm',
      metres: '{metres:number} m {cm}'
    },
    outcome: {
      lost: 'Lost',
      won: 'You win'
    },
    rule: {
      label: 'Rule',
      race: 'Height race',
      shared: 'One tower'
    },
    score: '{score:number} points',
    standings: {
      ceiling: 'The tower touches the roof',
      race: 'Race',
      raceCue: 'The tallest wins',
      shared: 'The tower',
      sharedCue: 'Standing +1 · Knocked down −1',
      tie: 'A tie',
      timeLeft: '{seconds:number} s left',
      turns: 'Turn {played:number} / {of:number}',
      won: '{seat} wins · {height}',
      wonOnPoints: '{seat} wins · {score:number} points'
    },
    turn: {
      theirs: '{seat} aims'
    }
  },
  tuning: {
    backdrop: 'Backdrop',
    backdrops: {
      custom: 'Colour',
      felt: 'Felt',
      game: 'The game’s own',
      grey: 'Grey',
      ivory: 'Ivory',
      'lacquer-ink': 'Ink',
      slate: 'Slate',
      white: 'White'
    },
    camera: 'Camera',
    close: 'Close',
    download: 'Download',
    drum: 'Drum',
    fieldOfView: 'Field',
    fill: 'Fill',
    header: 'Header',
    height: 'Height',
    hud: 'Interface',
    light: 'Light',
    motion: 'Motion',
    orbit: 'Orbit',
    orbits: {
      always: 'Always',
      off: 'Off',
      waiting: 'Waiting'
    },
    pitch: 'Pitch',
    qr: 'QR',
    reset: 'Reset',
    roster: 'Roster',
    scene: 'Scene',
    shadow: 'Shadow',
    size: 'Size',
    speed: 'Speed',
    sway: 'Sway',
    title: 'Tuning',
    tops: 'Tops'
  }
})
