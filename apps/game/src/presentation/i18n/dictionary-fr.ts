import { defineDictionary, defineTranslation } from '@adrienlcp/i18n'

export default defineDictionary({
  claw: {
    cue: {
      aim: 'Guidez la pince',
      chute: 'Lâchez-le dans un trou',
      grab: 'Attrapez un lot'
    },
    drop: 'Lâcher',
    grab: 'Attraper',
    map: 'Plan de la fosse, vue de dessus',
    outcome: {
      lost: 'Perdu',
      tie: 'Égalité',
      won: 'Gagné'
    },
    points: defineTranslation('{points:plural}', {
      plural: { points: { one: '{?} point', other: '{?} points' } }
    }),
    prize: {
      bear: 'l’ours',
      bunny: 'le lapin',
      capsule: 'une capsule',
      duck: 'le canard',
      octopus: 'la pieuvre'
    },
    standings: {
      caught: '{seat} décroche {prize}',
      cue: 'Le plus de points en 1 min · capsule = 3',
      noWinner: 'Personne n’a rien attrapé',
      tie: 'Égalité : {seats:list}',
      timeLeft: 'Encore {seconds:number} s',
      timeUp: 'Temps écoulé',
      title: 'La pince',
      won: '{seat} gagne · {points}'
    }
  },
  crash: {
    message:
      'La page a rencontré un problème. Rechargez-la, ou repartez de l’accueil.',
    reload: 'Recharger',
    title: 'Quelque chose s’est mal passé'
  },
  games: {
    claw: { name: 'La pince' },
    globe: { name: 'Terre' },
    sumo: { name: 'Sumo' },
    tower: { name: 'La tour' }
  },
  globe: {
    cue: {
      plant: 'Plantez l’épingle',
      turn: 'Tournez le globe',
      zoom: 'Zoomez à la loupe'
    },
    kind: {
      city: 'Ville',
      country: 'Pays',
      monument: 'Monument',
      mountain: 'Montagne'
    },
    outcome: {
      lost: 'Perdu',
      won: 'Gagné'
    },
    plant: 'Planter',
    points: defineTranslation('{points:plural}', {
      plural: { points: { one: '{?} point', other: '{?} points' } }
    }),
    result: {
      far: '{km:number} km',
      inside: 'En plein dedans !',
      near: 'Tout près, {km:number} km'
    },
    standings: {
      cue: '{turns:number} tours chacun',
      noWinner: 'Personne n’a marqué',
      planted: '{seat} · {result} · {points}',
      tie: 'Égalité : {seats:list}',
      title: 'Terre',
      turn: '{kind} · {played:number}/{of:number}',
      turns: 'Tour {played:number}/{of:number}',
      won: '{seat} gagne · {points}'
    },
    turn: {
      theirs: '{seat} cherche {place}'
    }
  },
  home: {
    games: 'Jeux',
    open: 'Ouvrir la salle',
    title: 'Parallax'
  },
  install: 'Installer',
  legal: {
    host: {
      body: 'Le site est hébergé par :',
      heading: 'Hébergeur'
    },
    intro:
      'Qui édite ce site, ce qu’il conserve de vous, et comment le changer.',
    measurement: {
      body: 'Les visites sont comptées par un outil que j’ai construit, sans cookie. Une page vue enregistre l’adresse de la page, le site d’où vous venez, la langue et le thème de votre navigateur, et la largeur de sa fenêtre. Elle n’enregistre ni adresse IP, ni rien qui distingue un visiteur d’un autre.',
      counted: 'Vos visites sont comptées, anonymement.',
      exemption:
        'Cette mesure est dispensée de consentement selon les lignes directrices de la CNIL, et vous pouvez tout de même la refuser pour ce navigateur.',
      heading: 'Mesure d’audience',
      refused: 'Vos visites ne sont pas comptées dans ce navigateur.',
      refusedByBrowser:
        'Votre navigateur envoie le signal Global Privacy Control : vos visites ne sont jamais comptées.',
      retention: defineTranslation(
        'Chaque enregistrement est conservé {months:plural} au plus.',
        { plural: { months: { one: '{?} mois', other: '{?} mois' } } }
      ),
      saveFailed:
        'Votre navigateur n’a pas conservé ce choix. Réessayez, ou activez Global Privacy Control.',
      storageBlocked:
        'Ce navigateur bloque le stockage des sites : un refus ne peut pas y être conservé. Activer Global Privacy Control dans votre navigateur refuse la mesure sur tous les sites.',
      switch: 'Compter mes visites'
    },
    publisher: {
      address:
        'Éditeur non professionnel, je donne l’identité de l’hébergeur à la place d’une adresse postale (LCEN, article 6-III-2).',
      body: 'Ce site est édité par {name}, à titre de particulier et non de professionnel. Vous pouvez m’écrire depuis <contact>cette page de contact</contact>.',
      heading: 'Éditeur'
    },
    rights: {
      body: 'Le RGPD vous permet d’accéder à ce qui vous concerne, de le rectifier ou de l’effacer, et de vous opposer à son utilisation. Demandez-le depuis <contact>la page de contact</contact> ; je réponds sous un mois.',
      complaint:
        'Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la <authority>CNIL</authority>.',
      heading: 'Vos droits'
    },
    storage: {
      analyticsOptOut:
        'Votre refus de la mesure d’audience, si vous la désactivez plus bas.',
      device:
        'Ce site ne dépose aucun cookie. Ce qu’il retient reste dans votre navigateur, pour ce seul site, jusqu’à ce que vous l’effaciez :',
      heading: 'Ce que ce site conserve',
      server: 'Rien vous concernant n’est conservé sur un serveur.',
      theme: 'Le thème choisi, clair ou sombre.'
    },
    thirdParties: {
      body: 'Votre navigateur ne communique qu’avec ce site. Son hébergeur, Cloudflare, reçoit votre adresse IP à chaque requête, pour servir la page et protéger le site des abus.',
      heading: 'Qui d’autre reçoit vos données'
    },
    title: 'Mentions légales et confidentialité'
  },
  lobby: {
    fewest: '{fewest:number} joueurs minimum',
    game: 'Jeu',
    leave: 'Quitter',
    name: 'Pseudo',
    ready: 'Prêt',
    readyCount: defineTranslation('{ready:plural} sur {present:number}', {
      plural: { ready: { one: '{?} prêt', other: '{?} prêts' } }
    })
  },
  notFound: {
    message: 'Rien n’existe à cette adresse.',
    title: 'Page introuvable',
    toHome: 'Retour à l’accueil'
  },
  play: {
    connecting: 'Connexion…',
    reconnecting: 'Reconnexion…',
    refused: {
      left: 'Vous avez quitté la salle',
      outdated: 'Page périmée',
      removed: 'Retiré de la salle',
      roomFull: 'Salle pleine',
      roomGone: 'Aucune salle ici',
      unexpected: 'Entrée refusée'
    },
    retry: 'Réessayer',
    room: 'Salle'
  },
  score: defineTranslation('{score:plural} sur {goal:number}', {
    plural: { score: { one: '{?} manche', other: '{?} manches' } }
  }),
  screen: {
    backToGames: {
      hold: 'Retour aux jeux (maintenir)',
      label: 'Jeux'
    },
    fullscreen: 'Plein écran',
    join: 'Scannez pour jouer',
    lateJoin: 'Rejoindre',
    openFailed: 'La salle ne s’est pas ouverte.',
    opening: 'Ouverture de la salle',
    players: '{fewest:number} à {most:number} joueurs',
    qr: 'QR code pour rejoindre la salle {code}',
    reconnecting: 'Reconnexion…',
    refused: 'La salle a refusé cet affichage.',
    replaced: 'Un autre affichage a pris la salle.',
    retry: 'Réessayer',
    roomCode: 'Code de la salle',
    seat: {
      absent: 'absent',
      free: 'Libre',
      kick: 'Retirer {name} de la salle'
    },
    sound: 'Son',
    stopGame: {
      hold: 'Arrêter la partie (maintenir)',
      label: 'Arrêter'
    },
    takeBack: 'Reprendre'
  },
  seat: {
    black: 'Noir',
    blue: 'Bleu',
    green: 'Vert',
    ivory: 'Ivoire',
    ochre: 'Ocre',
    red: 'Rouge'
  },
  shell: {
    footer: {
      credit: 'Réalisé par <author>{name}</author>',
      legal: 'Mentions légales et confidentialité',
      source: 'Code source'
    },
    loading: 'Chargement…',
    skipLink: 'Aller au contenu'
  },
  shipsLab: {
    about: {
      auto: 'Le vaisseau avance seul : le stick gauche choisit son cap vu de dessus, le droit le fait monter, il tire tout seul',
      depth:
        'Le stick gauche se déplace sur le sol vu de dessus, deux boutons pour la hauteur, le stick droit vise',
      gyro: 'Pointez le téléphone vers l’écran : le nez le suit, le stick gauche accélère',
      pilot:
        'Le vaisseau tourne et avance comme dans un jeu à la première personne',
      screen: 'Le vaisseau suit l’écran, deux boutons pour la profondeur'
    },
    connecting: 'Connexion…',
    down: 'Bas',
    far: 'Loin',
    fire: 'Feu',
    mode: {
      auto: 'Vol automatique',
      depth: 'Profondeur au stick',
      gyro: 'Téléphone pointé',
      pilot: 'Pilotage FPS',
      screen: 'Pilotage écran'
    },
    near: 'Près',
    opening: 'Ouverture de la salle…',
    others: 'Autres pilotages',
    recenter: 'Recentrer',
    refused: 'Salle introuvable. Scannez à nouveau le code.',
    retry: 'Réessayer',
    scan: 'Scannez pour piloter',
    score: '{hits} touchées · {shots} tirs',
    tilt: {
      denied: 'Mouvement refusé : autorisez-le dans le navigateur',
      unsupported: 'Pas de capteur de mouvement ici'
    },
    tiltStart: 'Viser avec le téléphone',
    title: 'Vaisseaux · essais',
    unknownMode: 'Adresse inconnue.',
    up: 'Haut'
  },
  sumo: {
    cue: {
      dodge: 'Sautez pour esquiver',
      knockOut: 'Faites-les tomber de la table',
      steer: 'Pilotez au pouce'
    },
    dash: 'Foncer',
    jump: 'Sauter',
    out: {
      pushedBy: 'par <seat>{name}</seat>',
      title: 'Tombée'
    },
    standings: {
      ejected: defineTranslation('{seats:list} {count:plural}', {
        plural: { count: { one: 'est tombé', other: 'sont tombés' } }
      }),
      firstTo: defineTranslation('Premier à {rounds:plural}', {
        plural: { rounds: { one: '{?} manche', other: '{?} manches' } }
      }),
      inPlay: defineTranslation('{count:plural}', {
        plural: { count: { one: '{?} en lice', other: '{?} en lice' } }
      }),
      matchWon: '{seat} gagne la partie',
      round: 'Manche {number:number}',
      roundDrawn: 'Manche nulle',
      roundWon: '{seat} gagne la manche'
    },
    won: {
      match: 'Partie gagnée',
      round: 'Manche gagnée'
    }
  },
  tower: {
    block: {
      arch: 'Arche',
      cube: 'Cube',
      cylinder: 'Cylindre',
      ell: 'Équerre',
      plank: 'Planche',
      trapezoid: 'Trapèze'
    },
    cue: {
      aim: 'Visez en largeur et en profondeur',
      drop: 'Lâchez-le sur la tour'
    },
    drop: 'Lâcher',
    height: {
      centimetres: '{cm:number} cm',
      metres: '{metres:number} m {cm}'
    },
    outcome: {
      lost: 'Perdu',
      won: 'Gagné'
    },
    rule: {
      label: 'Règle',
      race: 'Course à la hauteur',
      shared: 'Tour commune'
    },
    score: '{score:number} points',
    standings: {
      ceiling: 'La tour touche le plafond',
      race: 'Course',
      raceCue: 'La plus haute gagne',
      shared: 'La tour',
      sharedCue: 'Debout +1 · Fait tomber −1',
      tie: 'Égalité',
      timeLeft: 'Encore {seconds:number} s',
      turns: 'Tour {played:number} / {of:number}',
      won: '{seat} gagne · {height}',
      wonOnPoints: '{seat} gagne · {score:number} points'
    },
    turn: {
      theirs: '{seat} vise'
    }
  },
  tuning: {
    backdrop: 'Fond',
    backdrops: {
      custom: 'Couleur',
      felt: 'Feutre',
      game: 'Celui du jeu',
      grey: 'Gris',
      ivory: 'Ivoire',
      'lacquer-ink': 'Encre',
      slate: 'Ardoise',
      white: 'Blanc'
    },
    camera: 'Caméra',
    close: 'Fermer',
    download: 'Télécharger',
    drum: 'Tambour',
    fieldOfView: 'Champ',
    fill: 'Cadrage',
    header: 'En-tête',
    height: 'Hauteur',
    hud: 'Interface',
    light: 'Lumière',
    motion: 'Mouvement',
    orbit: 'Orbite',
    orbits: {
      always: 'Toujours',
      off: 'Non',
      waiting: 'Attente'
    },
    pitch: 'Inclinaison',
    qr: 'QR',
    reset: 'Réinitialiser',
    roster: 'Sièges',
    scene: 'Scène',
    shadow: 'Ombre',
    size: 'Taille',
    speed: 'Vitesse',
    sway: 'Balancement',
    title: 'Réglages',
    tops: 'Toupies'
  }
})
