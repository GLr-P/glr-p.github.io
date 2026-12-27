// Everything on the page. Add or edit an entry, then run `node build.mjs`.
// repo + asset: the Download button finds the newest release file by itself (asset = how the file name ends).
export const featured = {
  name: 'Deep Static', icon: 'deepstatic-icon.webp', shot: 'deepstatic.webp', pixel: true,
  kind: 'Game · Browser, PC or iPhone',
  text: 'A drill in a dead city digs up ore and gems. Grow a town around it, train a hero and raid what lives underneath.',
  button: ['Play', 'https://glr-p.github.io/DeepStatic/'],
  links: [['Source', 'https://github.com/GLr-P/DeepStatic']],
}

export const sections = [
  {
    id: 'apps', title: 'Apps',
    note: 'Windows may warn you the first time you open a download, because I don’t pay for a signing certificate. Click More info, then Run anyway.',
    apps: [
      {
        name: 'Troubleshootr', icon: 'troubleshootr-icon.webp', shot: 'troubleshootr.webp', tint: '#23385f',
        kind: 'PC diagnostics · Windows',
        text: 'The first thing to open when a PC acts up. One quick scan lists what’s wrong, worst first, and what to do about it. Runs from a USB stick.',
        repo: 'Troubleshootr', asset: 'Troubleshootr.exe', size: '7 MB',
        button: ['Download', 'https://github.com/GLr-P/Troubleshootr/releases/latest/download/Troubleshootr.exe'],
        links: [['Website', 'https://glr-p.github.io/Troubleshootr/'], ['Source', 'https://github.com/GLr-P/Troubleshootr']],
      },
      {
        name: 'Plannr', icon: 'plannr-icon.webp', shot: 'plannr.webp', tint: '#2f6ae0',
        kind: 'Organizer · Windows',
        text: 'Notes, calendar, customers, tickets, money and a locked vault in one app. Everything stays on your computer.',
        repo: 'plannr', asset: '.exe', size: '112 MB',
        button: ['Download', 'https://github.com/GLr-P/plannr/releases/latest'],
        links: [['Website', 'https://glr-p.github.io/plannr/'], ['Source', 'https://github.com/GLr-P/plannr']],
      },
      {
        name: 'Lockr', icon: 'lockr-icon.webp', shot: 'lockr.webp', tint: '#6b5222',
        kind: 'Deadlock stats · Browser or Windows',
        text: 'What to buy on every Deadlock hero, taken from the players who win, plus a look at how your own games are going.',
        repo: 'Lockr', asset: '.exe', size: '122 MB', second: 'Windows app',
        button: ['Open', 'https://glr-p.github.io/Lockr/'],
        links: [['Windows app', 'https://github.com/GLr-P/Lockr/releases/latest'], ['Source', 'https://github.com/GLr-P/Lockr']],
      },
    ],
  },
  {
    id: 'more-games', title: 'More games', half: true,
    apps: [
      {
        name: 'Feltr', icon: 'feltr-icon.webp', shot: 'feltr.webp', tint: '#2d5a52',
        kind: 'Pet game · Browser, PC or iPhone',
        text: 'Adopt felt pets, find eggs on a patchwork map, and raise them into something ridiculous. Decorate their room while you wait.',
        button: ['Play', 'https://feltr.nanotechservices.workers.dev'],
        links: [['Source', 'https://github.com/GLr-P/Feltr']],
      },
      {
        name: 'Floor Is Gone', icon: 'floorisgone-icon.webp', shot: 'floorisgone.webp', tint: '#3a2470',
        kind: 'Party game · Browser, PC or iPhone · Cartoon gore',
        text: 'Everyone picks one move in secret, then it all happens at once and the floor keeps falling away. Limbs come off, hats get stolen. 2 to 8 players, or alone against bots.',
        button: ['Play', 'https://floorisgone.nanotechservices.workers.dev'],
        links: [['Source', 'https://github.com/GLr-P/FloorIsGone']],
      },
      {
        name: 'Dumb Weapons', icon: 'dumbweapons-icon.webp', shot: 'dumbweapons.webp', tint: '#5a1a1c',
        kind: 'Party game · Browser, PC or iPhone · Cartoon gore',
        text: 'Type a weapon, armor, pet or spell and an AI builds it. Customize your robot and watch it fight on a shark lake, in a hospital, on a volcano or the moon, with a new twist every round. 2 to 4 players.',
        button: ['Play', 'https://dumbweapons.nanotechservices.workers.dev'],
        links: [['Source', 'https://github.com/GLr-P/DumbWeapons']],
      },
      {
        name: 'Rippr', icon: 'rippr-icon.webp', shot: 'rippr.webp', tint: '#4a2a63',
        kind: 'Spinning top fights · Browser, PC or iPhone',
        text: 'Build a spinning top, give it a weapon, and knock the other one out of the bowl. A hard campaign, or 1v1 against a friend.',
        button: ['Play', 'https://rippr.nanotechservices.workers.dev'],
        links: [['Source', 'https://github.com/GLr-P/Rippr']],
      },
      {
        name: 'Sketche', icon: 'sketche-icon.svg', shot: 'sketche.webp', tint: '#1f5650', flat: true,
        kind: 'Party games · Browser · Adult humour',
        text: 'Three crude drawing and sound games for a Discord call. Make a room, send the link, regret it.',
        button: ['Play', 'https://sketche.nanotechservices.workers.dev'], links: [],
      },
    ],
  },
  {
    id: 'repairs', title: 'My business', half: true,
    apps: [
      {
        name: 'Nano Tech Services', icon: 'nanotech-icon.webp', iconBg: '#fff', shot: 'nanotech.webp', tint: '#197b32',
        kind: 'My repair business · Osoyoos, BC',
        text: 'Computer, phone and tablet repair, new device setup and remote help. Prices are on the site.',
        button: ['Visit', 'https://nanotech.it.com'], links: [],
      },
    ],
  },
]

export const rows = [
  {
    id: 'building', title: 'Still building',
    apps: [
      { name: 'SeedFindr', icon: 'seedfindr.svg', text: 'Hunts random Minecraft seeds for strange, rare and speedrun-worthy worlds.', button: ['Follow', 'https://github.com/GLr-P/SeedFindr'] },
      { name: 'NanoCore', icon: 'nanocore.svg', text: 'A Paper plugin for small Minecraft servers: economy, player shops, quests and events.', button: ['Follow', 'https://github.com/GLr-P/NanoCore'] },
    ],
  },
  {
    id: 'retired', title: 'Retired',
    apps: [
      { name: 'RainbwStats', icon: 'rainbwstats-icon.webp', text: 'Rainbow Six Siege lobby stats and operator picks. No more updates, but the last version is still up.', button: ['Get', 'https://github.com/GLr-P/RainbwStats/releases/latest'] },
    ],
  },
]
