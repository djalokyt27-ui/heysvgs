// Hackpack — 24px interface icon set.
// Every icon is drawn on a 24×24 grid with 1.8px rounded strokes.
// Stroke uses `currentColor`, so one CSS rule can recolor the whole set.

export const icons = [
  // ── Interface ────────────────────────────────────────────────────────────
  {
    slug: 'home', name: 'Home', group: 'Interface',
    desc: 'A house with a pitched roof and an open door.',
    tags: ['house', 'start', 'dashboard', 'landing'],
    body: `
      <g id="roof" data-layer="roof">
        <path d="M3 10.8 12 3l9 7.8"/>
      </g>
      <g id="walls" data-layer="walls">
        <path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/>
      </g>
      <g id="door" data-layer="door">
        <path d="M9.5 21v-6.5h5V21"/>
      </g>`,
  },
  {
    slug: 'search', name: 'Search', group: 'Interface',
    desc: 'A magnifying glass with a glass highlight.',
    tags: ['find', 'lookup', 'magnifier', 'explore'],
    body: `
      <g id="lens" data-layer="lens">
        <circle cx="11" cy="11" r="7"/>
        <path d="M8.2 8.4a4 4 0 0 1 2.6-1.7" opacity=".55"/>
      </g>
      <g id="handle" data-layer="handle">
        <path d="m16.3 16.3 4.7 4.7"/>
      </g>`,
  },
  {
    slug: 'menu', name: 'Menu', group: 'Interface',
    desc: 'Three horizontal bars, with the bottom bar shortened.',
    tags: ['hamburger', 'navigation', 'bars', 'list'],
    body: `
      <g id="bars" data-layer="bars">
        <path d="M4 7h16"/>
        <path d="M4 12h16"/>
        <path d="M4 17h10"/>
      </g>`,
  },
  {
    slug: 'close', name: 'Close', group: 'Interface',
    desc: 'A simple diagonal cross for closing panels and dialogs.',
    tags: ['x', 'dismiss', 'cancel', 'exit'],
    body: `
      <g id="cross" data-layer="cross">
        <path d="M6 6l12 12"/>
        <path d="M18 6 6 18"/>
      </g>`,
  },
  {
    slug: 'arrow-right', name: 'Arrow right', group: 'Interface',
    desc: 'A long right-pointing arrow for next steps and links.',
    tags: ['next', 'forward', 'continue', 'go'],
    body: `
      <g id="shaft" data-layer="shaft"><path d="M4 12h16"/></g>
      <g id="head" data-layer="head"><path d="m13 5 7 7-7 7"/></g>`,
  },
  {
    slug: 'arrow-up-right', name: 'Arrow up right', group: 'Interface',
    desc: 'A diagonal arrow for external links and outbound actions.',
    tags: ['external', 'open', 'outbound', 'new tab'],
    body: `
      <g id="shaft" data-layer="shaft"><path d="M7 17 17 7"/></g>
      <g id="head" data-layer="head"><path d="M8 7h9v9"/></g>`,
  },
  {
    slug: 'chevron-down', name: 'Chevron down', group: 'Interface',
    desc: 'A downward chevron for dropdowns and accordions.',
    tags: ['dropdown', 'expand', 'select', 'accordion'],
    body: `<g id="chevron" data-layer="chevron"><path d="m6 9 6 6 6-6"/></g>`,
  },
  {
    slug: 'plus', name: 'Plus', group: 'Interface',
    desc: 'A plus sign for adding items or opening a menu.',
    tags: ['add', 'new', 'create', 'insert'],
    body: `
      <g id="lines" data-layer="lines">
        <path d="M12 5v14"/>
        <path d="M5 12h14"/>
      </g>`,
  },
  {
    slug: 'check', name: 'Check', group: 'Interface',
    desc: 'A bold tick mark for success and completed states.',
    tags: ['done', 'success', 'tick', 'complete'],
    body: `<g id="tick" data-layer="tick"><path d="m4.5 12.5 5 5L20 6.5"/></g>`,
  },
  {
    slug: 'settings', name: 'Settings', group: 'Interface',
    desc: 'Two sliders with round knobs for preferences and filters.',
    tags: ['sliders', 'preferences', 'controls', 'tune'],
    body: `
      <g id="track-one" data-layer="track-one">
        <path d="M4 7h9"/><path d="M18.5 7H20"/>
      </g>
      <g id="track-two" data-layer="track-two">
        <path d="M4 17h2.5"/><path d="M12 17h8"/>
      </g>
      <g id="knobs" data-layer="knobs">
        <circle cx="15.5" cy="7" r="2.5"/>
        <circle cx="9.2" cy="17" r="2.5"/>
      </g>`,
  },
  {
    slug: 'filter', name: 'Filter', group: 'Interface',
    desc: 'A funnel for filtering lists, search results, and tables.',
    tags: ['funnel', 'refine', 'sort', 'search'],
    body: `<g id="funnel" data-layer="funnel"><path d="M4 5h16l-6.2 7.3v5.9L10.2 20v-7.7L4 5Z"/></g>`,
  },
  {
    slug: 'bookmark', name: 'Bookmark', group: 'Interface',
    desc: 'A ribbon bookmark with a V-cut tail.',
    tags: ['save', 'favorite', 'read later', 'keep'],
    body: `<g id="ribbon" data-layer="ribbon"><path d="M6 4h12v17l-6-4-6 4V4Z"/></g>`,
  },
  {
    slug: 'heart', name: 'Heart', group: 'Interface',
    desc: 'A rounded heart for likes, favorites, and support.',
    tags: ['like', 'love', 'favorite', 'save'],
    body: `<g id="heart" data-layer="heart"><path d="M12 20.5S4 15.6 4 9.3A4.3 4.3 0 0 1 12 6.8a4.3 4.3 0 0 1 8 2.5c0 6.3-8 11.2-8 11.2Z"/></g>`,
  },
  {
    slug: 'star', name: 'Star', group: 'Interface',
    desc: 'A five-point star for ratings and featured items.',
    tags: ['rate', 'favorite', 'featured', 'review'],
    body: `<g id="star" data-layer="star"><path d="m12 3.5 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.9l6-.9L12 3.5Z"/></g>`,
  },
  {
    slug: 'bell', name: 'Bell', group: 'Interface',
    desc: 'A notification bell with a clapper below the rim.',
    tags: ['notification', 'alert', 'reminder', 'inbox'],
    body: `
      <g id="bell" data-layer="bell">
        <path d="M6 9a6 6 0 0 1 12 0c0 5 2 5.5 2 8H4c0-2.5 2-3 2-8Z"/>
      </g>
      <g id="clapper" data-layer="clapper"><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/></g>`,
  },
  {
    slug: 'user', name: 'User', group: 'Interface',
    desc: 'A single person avatar outline for profiles and accounts.',
    tags: ['profile', 'account', 'person', 'avatar'],
    body: `
      <g id="head" data-layer="head"><circle cx="12" cy="8" r="4"/></g>
      <g id="shoulders" data-layer="shoulders"><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></g>`,
  },
  {
    slug: 'users', name: 'Team', group: 'Interface',
    desc: 'Two overlapping people for teams, members, and communities.',
    tags: ['team', 'group', 'people', 'members', 'community'],
    body: `
      <g id="front-person" data-layer="front-person">
        <circle cx="9" cy="8" r="3.5"/>
        <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/>
      </g>
      <g id="back-person" data-layer="back-person">
        <path d="M16 5.2a3.5 3.5 0 0 1 0 6.8"/>
        <path d="M17.5 14.4c2.3.5 4 2.4 4 5.6"/>
      </g>`,
  },
  {
    slug: 'calendar', name: 'Calendar', group: 'Interface',
    desc: 'A calendar page with binding rings and date marks.',
    tags: ['date', 'schedule', 'event', 'deadline'],
    body: `
      <g id="frame" data-layer="frame">
        <rect x="3" y="5" width="18" height="16" rx="3"/>
        <path d="M3 10h18"/>
      </g>
      <g id="binding" data-layer="binding">
        <path d="M8 3v4"/><path d="M16 3v4"/>
      </g>
      <g id="dates" data-layer="dates" stroke-width="2.2">
        <path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/>
        <path d="M8 17.5h.01"/><path d="M12 17.5h.01"/>
      </g>`,
  },
  {
    slug: 'clock', name: 'Clock', group: 'Interface',
    desc: 'A round clock face with hands at ten past ten.',
    tags: ['time', 'schedule', 'deadline', 'timer'],
    body: `
      <g id="face" data-layer="face"><circle cx="12" cy="12" r="9"/></g>
      <g id="hands" data-layer="hands"><path d="M12 7v5.2l3.5 2"/></g>`,
  },
  {
    slug: 'map-pin', name: 'Map pin', group: 'Interface',
    desc: 'A location pin with a round center mark.',
    tags: ['location', 'place', 'venue', 'pin'],
    body: `
      <g id="pin" data-layer="pin"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/></g>
      <g id="center" data-layer="center"><circle cx="12" cy="10" r="2.5"/></g>`,
  },

  // ── Files & data ────────────────────────────────────────────────────────
  {
    slug: 'folder', name: 'Folder', group: 'Files & data',
    desc: 'A file folder with a raised tab and front pocket line.',
    tags: ['files', 'directory', 'project', 'archive'],
    body: `
      <g id="folder-back" data-layer="folder-back">
        <path d="M3 7a2 2 0 0 1 2-2h4.8l2 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>
      </g>
      <g id="folder-front" data-layer="folder-front"><path d="M3 11h18"/></g>`,
  },
  {
    slug: 'file-text', name: 'Document', group: 'Files & data',
    desc: 'A folded-corner document with two lines of text.',
    tags: ['file', 'document', 'page', 'notes', 'readme'],
    body: `
      <g id="page" data-layer="page">
        <path d="M6 3h8l4 4v14H6V3Z"/>
        <path d="M14 3v4h4"/>
      </g>
      <g id="text-lines" data-layer="text-lines">
        <path d="M9 12h6"/><path d="M9 16h6"/>
      </g>`,
  },
  {
    slug: 'image', name: 'Image', group: 'Files & data',
    desc: 'A framed picture with a sun and two mountain peaks.',
    tags: ['photo', 'picture', 'gallery', 'media'],
    body: `
      <g id="frame" data-layer="frame"><rect x="3" y="4" width="18" height="16" rx="3"/></g>
      <g id="sun" data-layer="sun"><circle cx="8.5" cy="9.5" r="1.7"/></g>
      <g id="mountains" data-layer="mountains"><path d="m4.5 17 4.8-4.2 3.8 3 2.7-2.2 3.9 3.4"/></g>`,
  },
  {
    slug: 'code', name: 'Code', group: 'Files & data',
    desc: 'Angle brackets and a slash for source code and developers.',
    tags: ['developer', 'source', 'brackets', 'programming'],
    body: `
      <g id="brackets" data-layer="brackets">
        <path d="M8 7 3 12l5 5"/><path d="m16 7 5 5-5 5"/>
      </g>
      <g id="slash" data-layer="slash"><path d="m14 4-4 16"/></g>`,
  },
  {
    slug: 'terminal', name: 'Terminal', group: 'Files & data',
    desc: 'A command window with a prompt chevron and cursor line.',
    tags: ['shell', 'command', 'console', 'cli', 'dev'],
    body: `
      <g id="window" data-layer="window"><rect x="3" y="4" width="18" height="16" rx="3"/></g>
      <g id="prompt" data-layer="prompt">
        <path d="m7 9 3 3-3 3"/>
        <path d="M12.5 15H17"/>
      </g>`,
  },
  {
    slug: 'database', name: 'Database', group: 'Files & data',
    desc: 'A stacked three-tier database cylinder.',
    tags: ['data', 'storage', 'backend', 'sql', 'server'],
    body: `
      <g id="top" data-layer="top"><ellipse cx="12" cy="5.5" rx="8" ry="3"/></g>
      <g id="tiers" data-layer="tiers">
        <path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>
        <path d="M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>
      </g>`,
  },
  {
    slug: 'cloud', name: 'Cloud', group: 'Files & data',
    desc: 'A soft cloud outline for storage, sync, and hosting.',
    tags: ['storage', 'sync', 'hosting', 'server', 'deploy'],
    body: `<g id="cloud" data-layer="cloud"><path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.2a4.7 4.7 0 0 1-.8 9.3H7Z"/></g>`,
  },
  {
    slug: 'upload', name: 'Upload', group: 'Files & data',
    desc: 'An upward arrow leaving a tray for uploads and submissions.',
    tags: ['submit', 'deploy', 'send', 'publish'],
    body: `
      <g id="arrow" data-layer="arrow"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/></g>
      <g id="tray" data-layer="tray"><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></g>`,
  },
  {
    slug: 'download', name: 'Download', group: 'Files & data',
    desc: 'A downward arrow entering a tray for downloads and exports.',
    tags: ['export', 'save', 'get', 'file'],
    body: `
      <g id="arrow" data-layer="arrow"><path d="M12 4v12"/><path d="m7 11 5 5 5-5"/></g>
      <g id="tray" data-layer="tray"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></g>`,
  },
  {
    slug: 'link', name: 'Link', group: 'Files & data',
    desc: 'Two interlocking chain links for URLs and connections.',
    tags: ['url', 'chain', 'connect', 'anchor'],
    body: `
      <g id="upper-link" data-layer="upper-link"><path d="M10 13.5a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1.3 1.3"/></g>
      <g id="lower-link" data-layer="lower-link"><path d="M14 10.5a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1.3-1.3"/></g>`,
  },
  {
    slug: 'copy', name: 'Copy', group: 'Files & data',
    desc: 'Two overlapping sheets for duplicating text or components.',
    tags: ['duplicate', 'clipboard', 'clone', 'paste'],
    body: `
      <g id="front-sheet" data-layer="front-sheet"><rect x="9" y="9" width="11" height="11" rx="2.5"/></g>
      <g id="back-sheet" data-layer="back-sheet"><path d="M5 15h-.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></g>`,
  },
  {
    slug: 'trash', name: 'Trash', group: 'Files & data',
    desc: 'A lidded bin with two vertical slats for deleting items.',
    tags: ['delete', 'remove', 'bin', 'discard'],
    body: `
      <g id="lid" data-layer="lid"><path d="M4 7h16"/><path d="M9 7V4.5h6V7"/></g>
      <g id="bin" data-layer="bin">
        <path d="m6.5 7 .8 12.2a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8L17.5 7"/>
        <path d="M10 11v6"/><path d="M14 11v6"/>
      </g>`,
  },
  {
    slug: 'edit', name: 'Edit', group: 'Files & data',
    desc: 'A pencil drawing a line for editing and writing.',
    tags: ['pencil', 'write', 'modify', 'draft'],
    body: `
      <g id="pencil" data-layer="pencil">
        <path d="M4 20h4L19 9l-4-4L4 16v4Z"/>
        <path d="m13.5 6.5 4 4"/>
      </g>
      <g id="tip" data-layer="tip"><path d="m4 20 4.5-.8"/></g>`,
  },
  {
    slug: 'layers', name: 'Layers', group: 'Files & data',
    desc: 'Three stacked diamonds for layers, design files, and stacks.',
    tags: ['stack', 'design', 'levels', 'architecture'],
    body: `
      <g id="top-layer" data-layer="top-layer"><path d="M12 3 3 8l9 5 9-5-9-5Z"/></g>
      <g id="middle-layer" data-layer="middle-layer"><path d="m3 12.5 9 5 9-5"/></g>
      <g id="bottom-layer" data-layer="bottom-layer"><path d="m3 17 9 5 9-5"/></g>`,
  },

  // ── Social & comms ──────────────────────────────────────────────────────
  {
    slug: 'message', name: 'Message', group: 'Social & comms',
    desc: 'A speech bubble with three dots and a bottom-left tail.',
    tags: ['chat', 'comment', 'bubble', 'talk', 'support'],
    body: `
      <g id="bubble" data-layer="bubble">
        <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/>
      </g>
      <g id="typing-dots" data-layer="typing-dots" stroke-width="2.6">
        <path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/>
      </g>`,
  },
  {
    slug: 'mail', name: 'Mail', group: 'Social & comms',
    desc: 'An envelope with a V-shaped flap for email and invites.',
    tags: ['email', 'envelope', 'invite', 'newsletter'],
    body: `
      <g id="envelope" data-layer="envelope"><rect x="3" y="5" width="18" height="14" rx="3"/></g>
      <g id="flap" data-layer="flap"><path d="m4 7 8 6 8-6"/></g>`,
  },
  {
    slug: 'send', name: 'Send', group: 'Social & comms',
    desc: 'A paper plane pointing up and right for messages and submissions.',
    tags: ['paper plane', 'submit', 'message', 'share'],
    body: `
      <g id="plane" data-layer="plane"><path d="M21 3 10.5 13.5"/><path d="M21 3 14.5 21l-4-8-8-4L21 3Z"/></g>`,
  },
  {
    slug: 'share', name: 'Share', group: 'Social & comms',
    desc: 'Three connected nodes for sharing and social links.',
    tags: ['network', 'social', 'nodes', 'spread'],
    body: `
      <g id="links" data-layer="links"><path d="m8.2 10.8 7.6-4.5"/><path d="m8.2 13.2 7.6 4.5"/></g>
      <g id="nodes" data-layer="nodes">
        <circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/>
      </g>`,
  },
  {
    slug: 'git-branch', name: 'Git branch', group: 'Social & comms',
    desc: 'A version-control branch with three commits.',
    tags: ['git', 'branch', 'commit', 'merge', 'repo'],
    body: `
      <g id="lines" data-layer="lines">
        <path d="M6 7.5v9"/>
        <path d="M18 9.5c0 3.3-2.8 4.5-6 5-3.2.5-6 1.8-6 4.5"/>
      </g>
      <g id="commits" data-layer="commits">
        <circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="7" r="2.5"/>
      </g>`,
  },
  {
    slug: 'globe', name: 'Globe', group: 'Social & comms',
    desc: 'A globe with a meridian oval and equator for websites and regions.',
    tags: ['world', 'web', 'website', 'language', 'region'],
    body: `
      <g id="outline" data-layer="outline"><circle cx="12" cy="12" r="9"/></g>
      <g id="meridian" data-layer="meridian"><ellipse cx="12" cy="12" rx="4" ry="9"/></g>
      <g id="equator" data-layer="equator"><path d="M3 12h18"/></g>`,
  },
  {
    slug: 'hash', name: 'Channel', group: 'Social & comms',
    desc: 'A tilted hash mark for channels, tags, and numbers.',
    tags: ['hashtag', 'channel', 'number', 'tag', 'slack'],
    body: `
      <g id="hash" data-layer="hash">
        <path d="M9 3 7 21"/><path d="m17 3-2 18"/>
        <path d="M4 8.5h16"/><path d="M3 15.5h16"/>
      </g>`,
  },

  // ── Hackathon ───────────────────────────────────────────────────────────
  {
    slug: 'sparkles', name: 'Sparkles', group: 'Hackathon',
    desc: 'One large four-point sparkle with two smaller stars for AI and magic.',
    tags: ['ai', 'magic', 'shine', 'new', 'generate'],
    body: `
      <g id="main-star" data-layer="main-star">
        <path d="M10.5 3.5 12.2 8.3 17 10l-4.8 1.7-1.7 4.8-1.7-4.8L4 10l4.8-1.7 1.7-4.8Z"/>
      </g>
      <g id="small-stars" data-layer="small-stars">
        <path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>
        <path d="M18.5 2.5v3"/><path d="M17 4h3"/>
      </g>`,
  },
  {
    slug: 'rocket', name: 'Rocket', group: 'Hackathon',
    desc: 'A rocket with fins, a round window, and a small flame.',
    tags: ['launch', 'ship', 'startup', 'fast', 'deploy'],
    body: `
      <g id="body" data-layer="body">
        <path d="M12 3c3 2.5 4.5 5.8 4.5 9.5L12 16l-4.5-3.5C7.5 8.8 9 5.5 12 3Z"/>
        <circle cx="12" cy="9" r="1.7"/>
      </g>
      <g id="fins" data-layer="fins">
        <path d="M7.7 11.5 4.5 14.5 5 18l3-1.5"/>
        <path d="m16.3 11.5 3.2 3-.5 3.5-3-1.5"/>
      </g>
      <g id="flame" data-layer="flame"><path d="M10.5 16.5c0 2 .8 3.5 1.5 4.5.7-1 1.5-2.5 1.5-4.5"/></g>`,
  },
  {
    slug: 'trophy', name: 'Trophy', group: 'Hackathon',
    desc: 'A two-handled trophy cup on a stem and base.',
    tags: ['win', 'winner', 'award', 'prize', 'first place'],
    body: `
      <g id="cup" data-layer="cup"><path d="M8 4h8v5.5a4 4 0 0 1-8 0V4Z"/></g>
      <g id="handles" data-layer="handles">
        <path d="M8 6H4.5v2A3.5 3.5 0 0 0 8 11.5"/>
        <path d="M16 6h3.5v2A3.5 3.5 0 0 1 16 11.5"/>
      </g>
      <g id="stem" data-layer="stem"><path d="M12 13.5V18"/><path d="M8.5 21h7"/><path d="M9.5 18h5v3"/></g>`,
  },
  {
    slug: 'lightbulb', name: 'Lightbulb', group: 'Hackathon',
    desc: 'A glowing idea bulb with a screw base and glass highlight.',
    tags: ['idea', 'innovation', 'think', 'solution', 'insight'],
    body: `
      <g id="glass" data-layer="glass">
        <path d="M8.5 15.2A6.5 6.5 0 1 1 15.5 15.2c-.8.7-1.2 1.5-1.2 2.3h-4.6c0-.8-.4-1.6-1.2-2.3Z"/>
        <path d="M9.6 8.3a3.2 3.2 0 0 1 2.6-1.7" opacity=".6"/>
      </g>
      <g id="base" data-layer="base"><path d="M9.5 20.5h5"/></g>`,
  },
  {
    slug: 'zap', name: 'Zap', group: 'Hackathon',
    desc: 'A sharp lightning bolt for speed, energy, and instant actions.',
    tags: ['bolt', 'fast', 'power', 'energy', 'instant'],
    body: `<g id="bolt" data-layer="bolt"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z"/></g>`,
  },
  {
    slug: 'shield', name: 'Shield', group: 'Hackathon',
    desc: 'A security shield with a check mark for trust and safety.',
    tags: ['security', 'safe', 'trust', 'privacy', 'verified'],
    body: `
      <g id="shield" data-layer="shield"><path d="M12 3 4.5 6v6c0 4.3 3 7.5 7.5 9 4.5-1.5 7.5-4.7 7.5-9V6L12 3Z"/></g>
      <g id="check" data-layer="check"><path d="m8.8 12 2.2 2.2 4.2-4.4"/></g>`,
  },
  {
    slug: 'award', name: 'Award', group: 'Hackathon',
    desc: 'A round medal with two ribbon tails for awards and ranks.',
    tags: ['medal', 'prize', 'winner', 'badge', 'rank'],
    body: `
      <g id="medal" data-layer="medal"><circle cx="12" cy="9" r="5.5"/><circle cx="12" cy="9" r="2"/></g>
      <g id="ribbons" data-layer="ribbons"><path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5"/></g>`,
  },
  {
    slug: 'flag', name: 'Flag', group: 'Hackathon',
    desc: 'A waving flag on a pole for milestones and finish lines.',
    tags: ['milestone', 'finish', 'goal', 'checkpoint'],
    body: `
      <g id="pole" data-layer="pole"><path d="M5 21V4"/></g>
      <g id="cloth" data-layer="cloth"><path d="M5 4.5h11l-2 4 2 4H5"/></g>`,
  },
  {
    slug: 'coffee', name: 'Coffee', group: 'Hackathon',
    desc: 'A hot coffee cup with a handle, saucer, and two steam curls.',
    tags: ['break', 'cafe', 'fuel', 'drink', 'morning'],
    body: `
      <g id="steam" data-layer="steam">
        <path d="M8 3.5c-.8 1.2.8 1.8 0 3"/><path d="M12 3.5c-.8 1.2.8 1.8 0 3"/>
      </g>
      <g id="cup" data-layer="cup">
        <path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V8Z"/>
        <path d="M16 9h1.5a3 3 0 0 1 0 6H16"/>
      </g>
      <g id="saucer" data-layer="saucer"><path d="M4 21h13"/></g>`,
  },
  {
    slug: 'bug', name: 'Bug', group: 'Hackathon',
    desc: 'A friendly bug with antennae and six legs for debugging.',
    tags: ['debug', 'error', 'fix', 'issue', 'hack'],
    body: `
      <g id="bug" data-layer="bug">
        <rect x="7" y="8" width="10" height="12" rx="5"/>
        <path d="M9.5 8a2.5 2.5 0 0 1 5 0"/>
        <path d="M12 9v10"/>
      </g>
      <g id="antennae" data-layer="antennae"><path d="M9.5 6 8 3.5"/><path d="m14.5 6 1.5-2.5"/></g>
      <g id="legs" data-layer="legs">
        <path d="M7 11H4"/><path d="M7 15H3.5"/><path d="m8.5 18-2.5 2"/>
        <path d="M17 11h3"/><path d="M17 15h3.5"/><path d="m15.5 18 2.5 2"/>
      </g>`,
  },
];

export const iconGroups = ['Interface', 'Files & data', 'Social & comms', 'Hackathon'];
