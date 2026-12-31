// What sdwa5.org/docs/ holds and in which order: the index, its groups with their pages, and the repositories behind
// them. Data only, site.mjs builds the pages from it. A new page needs an entry here and nothing else.
//
// path         the address, which stays once search engines know it; a page below another has an address below it
// file         the Markdown source, seen from the root of this repository, where clone-siblings.sh puts the siblings;
//              an entry without one is a link to another site, with a card and no page here
// name         what cards and lists show, and the heading of a page made from a README.md
// title        what search engines and browser tabs show, followed by " – SdWa5", with sizes as people type them: 2x12
// description  what search engines and cards show, 50 to 160 characters
// drawings     true where the pictures are dark lines on white, which dark mode turns around
// card         true where a page below another has a card of its own

export const origin = 'https://sdwa5.org/docs';

export const home = {
  path: '/',
  name: 'Docs & build plans',
  lead: 'What SdWa5 writes down about its sound system, free for everyone to read.',
  title: 'Speaker build plans, live sound handbook and DSP software',
  description: 'Free speaker build plans and CAD models, a handbook on live sound and the software behind SdWa5, a '
    + 'free tekno sound system from Austria.',
  picture: '/build-plans/flexy-folded-horn-hybrid/preview-closed.webp',
};

/** What the German search knows of the main pages. The docs are English, and a visitor of sdwa5.org/de/ types German. */
export const german = {
  '/': 'Hier steht unsere Doku mit Bauplänen für Lautsprecher, einem Handbuch für Live-Sound und unserer Software. '
    + 'Alles ist gratis und auf Englisch.',
  '/sound-reinforcement/': 'Das Handbuch erklärt auf Englisch Live-Sound, Beschallung und Tontechnik, von Mikrofon und '
    + 'Mischpult über Verstärker und Lautsprecher bis zu Strom, Messung und Einstellung.',
  '/acoustics/': 'Die Tabellen zur Akustik zeigen, wie viel Schall Wände, Böden, Vorhänge und offene Fenster schlucken.',
  '/build-plans/': 'Wer eine Bauanleitung sucht, findet hier Baupläne, Zuschnittlisten, CAD-Dateien und 3D-Modelle für '
    + 'Lautsprecher, Boxen und Subwoofer zum Selberbauen.',
  '/build-plans/enclosure-types/': 'Der Vergleich zeigt dreizehn Gehäusetypen für Lautsprecher im Schnitt, darunter '
    + 'Bassreflex, Bandpass, gefaltetes Horn, W-Bin, Scoop, Tapped Horn und Paraflex, jeden mit seinem Frequenzgang.',
  '/build-plans/more-plans/': 'Diese Seiten haben Baupläne für PA-Lautsprecher, Subwoofer, Hörner und Tops.',
  '/build-plans/measuring-sound/': 'So misst man den Frequenzgang eines Lautsprechers mit Mikrofon und freier Software.',
  '/build-plans/scale-models/': 'So entsteht aus dem 3D-Modell eines Lautsprechers ein kleines Modell zum Drucken.',
  '/dsp/overview.html': 'Hier steht, wie unsere Anlage eingestellt, verkabelt und gemessen ist.',
  '/dsp/method.html': 'Hier steht unsere wissenschaftliche Methode, von der Frage über Messung und Grenzwerte bis zur '
    + 'Einstellung der Anlage.',
  '/dsp/event-runbook.html': 'Hier steht der Ablauf bei einem Event, vom Aufbau der Anlage bis zum Check.',
  '/dsp/wiring.html': 'Hier steht die Verkabelung der Anlage, mit jedem Kabel vom Mischpult bis zu den Boxen.',
  '/dsp/stack.html': 'Hier stehen die Einstellungen der Anlage mit Pegel, Delay, Trennfrequenz, Filter, EQ und Limiter '
    + 'für jede Lautsprechergruppe.',
  '/dsp/measurements.html': 'Hier stehen die Messungen an Lautsprechern, Prozessor und Anlage.',
  '/software/': 'Hier steht unsere freie Software für Sound Systems und Vereine, darunter ein 3D-Baukasten für '
    + 'Boxenwände, dazu Mods für den Pioneer XDJ-RR und ein Werkzeug für bootfähige USB-Sticks und Playlists.',
  '/association/': 'Hier stehen die Statuten des Vereins und der Weg zur Mitgliedschaft.',
};

/**
 * The sections of the index, the first two side by side where there is room. A group with a path is a page of its own
 * too. `chapters` marks the handbook, whose chapters follow from its files. `rig` names the main pages of SdWa5/dsp,
 * which come ready made from that repository and stand on the index as links without cards.
 */
export const groups = [
  {
    name: 'Our sound system',
    rig: ['overview', 'method', 'event-runbook', 'wiring', 'routing', 'stack', 'measurements'],
    pages: [{ path: 'https://sdwa5.org/Hardware/', name: 'Hardware list' }],
  },
  {
    name: 'Learn',
    pages: [
      {
        path: '/sound-reinforcement/',
        file: 'docs/sound-reinforcement.md',
        name: 'Sound reinforcement handbook',
        title: 'Sound reinforcement: a free handbook on live sound',
        description: 'Twenty chapters on live sound, from microphones and mixers to amplifiers, speakers, power, '
          + 'measurement and tuning. Free as web pages and as PDF.',
        chapters: true,
      },
      {
        path: '/acoustics/',
        file: 'docs/acoustics.md',
        name: 'Acoustics',
        title: 'Sound absorption of walls, floors and curtains',
        description: 'How much sound walls, floors, curtains and open windows absorb, reflect and let through, in ten '
          + 'octave bands from 31.5 Hz to 16 kHz.',
        drawings: true,
      },
    ],
  },
  {
    path: '/build-plans/',
    name: 'Build plans',
    title: 'Speaker build plans, cut lists and 3D models',
    description: 'Free build plans, cut lists, CAD files and 3D models of speaker cabinets, from the Flexy folded horn '
      + 'to the Achenbach 18 and the THA Fighter horn.',
    pages: [
      {
        path: '/build-plans/enclosure-types/',
        file: 'sdwa5-3d/docs/enclosures/README.md',
        name: 'Speaker enclosure types',
        title: 'Speaker enclosure types, cut open in 2D and 3D',
        description: 'Twelve speaker enclosures cut open, among them bass reflex, bandpass, folded horn, scoop, tapped '
          + 'horn and Paraflex, with the frequency range of each.',
      },
      {
        path: '/build-plans/flexy-folded-horn-hybrid/',
        file: 'sdwa5-3d/published/flexy-folded-horn-hybrid/README.md',
        name: 'Flexy folded horn',
        title: 'Flexy folded horn subwoofer: build plan and cut list',
        description: 'Build plan of the Flexy folded horn hybrid as 26 A3 sheets in English and German, with a cut '
          + 'list for 18 mm multiplex, CAD files and a 3D model.',
      },
      {
        path: '/build-plans/skram/',
        file: 'sdwa5-3d/published/skram/README.md',
        name: 'SKRAM',
        title: 'SKRAM 21 inch folded horn subwoofer: plans and measurements',
        description: 'Josh Ricci\'s SKRAM folded horn subwoofer for one 21 inch driver, with the link to his plans, '
          + 'its tuning by open vents, measurements and our filters.',
      },
      {
        path: '/build-plans/achenbach-18/',
        file: 'sdwa5-3d/published/achenbach-18/README.md',
        name: 'Achenbach 18″ subwoofer',
        title: 'Achenbach 18 inch subwoofer: FreeCAD model and 3D view',
        description: 'FreeCAD drawing, STL and 3D model of the Achenbach 18 inch subwoofer, 600 × 600 × 700 mm, with '
          + 'driver cut-out and corner braces.',
      },
      {
        path: '/build-plans/eighteensound-2way-15/',
        file: 'sdwa5-3d/published/eighteensound-2way-15/README.md',
        name: 'Eighteen Sound 15″ 2-way top',
        title: 'Eighteen Sound 15 inch 2-way top: FreeCAD model',
        description: 'FreeCAD drawing, STL and 3D model of a top built from Eighteen Sound\'s 15 inch 2-way kit, with '
          + 'horn cut-out, driver hole and ports.',
      },
      {
        path: '/build-plans/self-built-top-2x12/',
        file: 'sdwa5-3d/published/self-built-top-2x12/README.md',
        name: 'SdWa5 2×12″ top',
        title: 'SdWa5 2x12 inch three-way horn top: 3D model',
        description: '3D model, drivers and passive crossover design of the three-way horn top that SdWa5 built itself, '
          + 'with two 12 inch woofers and 3D-printed HF horns.',
      },
      {
        path: '/build-plans/tha-fighter-horn-15/',
        file: 'sdwa5-3d/standalone/tha-fighter-horn-15/README.md',
        name: 'THA 15″ Fighter horn',
        title: 'THA 15 inch Fighter horn: 3D model with cutaway view',
        description: 'Blender and GLB model of the THA 15 inch Fighter horn, a folded horn subwoofer with 15 mm '
          + 'panels, drawn from its plan.',
      },
      {
        path: '/build-plans/community-rs660/',
        file: 'sdwa5-3d/standalone/community-rs660/README.md',
        name: 'Community RS660',
        title: 'Community RS660: 3D model of the three-way top',
        description: 'Blender and GLB model of the Community RS660 from 1995, a three-way trapezoid top, drawn from '
          + 'its data sheet.',
      },
      {
        path: '/build-plans/more-plans/',
        file: 'docs/speaker-plans.md',
        name: 'Speaker plans by others',
        title: 'Free speaker plans: sites for subs, horns and tops',
        description: 'Ten sites with plans for PA speakers, from Speakerplans and FreeSpeakerPlans to Hornplans and '
          + 'Sound Agency, with what each of them holds.',
      },
      {
        path: '/build-plans/measuring-sound/',
        file: 'docs/measuring-sound.md',
        name: 'Measuring the sound of a cabinet',
        title: 'How to measure the frequency response of a speaker',
        description: 'Step by step to the frequency response of a speaker cabinet, with a microphone, an audio '
          + 'interface and the free Open Sound Meter.',
      },
      {
        path: '/build-plans/measuring/',
        file: 'sdwa5-3d/docs/measuring.md',
        name: 'Measuring the size and weight of a cabinet',
        title: 'Measuring the size and weight of a cabinet',
        description: 'Which numbers of a speaker cabinet to take from the data sheet and which to measure on the box, '
          + 'so that its 3D model is true to scale.',
      },
      {
        path: '/build-plans/scale-models/',
        file: 'sdwa5-3d/docs/print.md',
        name: 'Scale models',
        title: '3D-print speaker cabinets as scale models',
        description: 'How the 3D model of a speaker cabinet becomes a printable STL at any scale, with the published '
          + 'Flexy folded horn as example.',
      },
    ],
  },
  {
    path: '/software/',
    name: 'Software',
    title: 'Free software for sound systems and associations',
    description: 'A 3D builder for speaker walls, an editor for the t.racks DSP 8x8, a tool for USB sticks and '
      + 'playlists, mods for the Pioneer XDJ-RR and more, all free.',
    pages: [
      {
        path: 'https://3d.sdwa5.org/',
        name: 'Speaker Simulator 5',
        description: 'Build your own speaker wall in the browser, in 3D and with real speakers to scale. It opens our '
          + 'rigs and shows what floats or overlaps.',
      },
      {
        path: '/software/dsp-editor/',
        file: 'sdwa5-dsp/README.md',
        name: 'DSP editor for the t.racks 8x8',
        title: 't.racks DSP 8x8 Matrix editor for Linux',
        description: 'Free browser editor, command line and PHP library for the Thomann t.racks 8x8 Matrix DSP on '
          + 'Linux, over USB or LAN, with measurements and Auto EQ.',
      },
      {
        path: '/software/dsp-editor/manual/',
        file: 'sdwa5-dsp/docs/editor.md',
        name: 'Browser editor',
        title: 'Browser editor for the t.racks DSP 8x8',
        description: 'Languages, meters, EQ curves, aux routing, undo and preset files in the browser editor for the '
          + 't.racks 8x8 Matrix DSP.',
      },
      {
        path: '/software/dsp-editor/auto-eq/',
        file: 'sdwa5-dsp/docs/automation.md',
        name: 'Auto EQ and measurements',
        title: 'Auto EQ, gain rider and measurements for the t.racks DSP 8x8',
        description: 'Gain rider, compressor, Auto EQ, real-time analyzer, measurements and system tuning for the '
          + 't.racks 8x8 Matrix DSP.',
      },
      {
        path: '/software/dsp-editor/api/',
        file: 'sdwa5-dsp/docs/bridge.md',
        name: 'Device bridge and JSON API',
        title: 'JSON API for the t.racks DSP 8x8',
        description: 'Control the t.racks 8x8 Matrix DSP from your own software through a unix socket or an HTTP JSON '
          + 'API.',
      },
      {
        path: '/software/dsp-editor/protocol/',
        file: 'sdwa5-dsp/docs/protocol.md',
        name: 'Control protocol',
        title: 't.racks DSP 8x8 Matrix control protocol',
        description: 'The control protocol of the t.racks 8x8 Matrix DSP over USB-HID and TCP, reverse-engineered, and '
          + 'its official RS232 and RS485 commands.',
      },
      {
        path: 'https://github.com/bestcodename/yt-dlp-wrapper',
        name: 'USB stick and playlist tool',
        description: 'Makes USB sticks bootable with Ventoy and Debian live, copies finished sticks and prepares '
          + 'playlists for Rekordbox. On GitHub.',
      },
      {
        path: '/software/xdj-rr/mods/',
        file: 'sdwa5-xdj-rr/docs/mods.md',
        name: 'XDJ-RR modding',
        title: 'Pioneer XDJ-RR modding with RRMODS on firmware 1.08',
        description: 'What the free mod RRMODS adds to a Pioneer XDJ-RR, such as all 8 Beat FX, 12 more Color FX, slip '
          + 'and stems. It runs from a USB stick and installs nothing.',
        card: true,
      },
      {
        path: '/software/banksync/',
        file: 'sdwa5-banksync/README.md',
        name: 'Dolibarr BankSync',
        title: 'Dolibarr BankSync: import and reconcile bank transactions',
        description: 'Dolibarr module that imports, classifies, reconciles and posts bank and PayPal transactions, '
          + 'with a daily job, a queue and a REST API.',
      },
      {
        path: '/software/banksync/paypal/',
        file: 'sdwa5-banksync/docs/paypal.md',
        name: 'PayPal and auto-posting',
        title: 'PayPal import and auto-posting in Dolibarr',
        description: 'How BankSync fetches PayPal transactions every day, posts the unambiguous cases on its own and '
          + 'queues the rest for a person.',
      },
      {
        path: '/software/pmtools/',
        file: 'sdwa5-pmtools/README.md',
        name: 'Dolibarr PmTools',
        title: 'Dolibarr PmTools: REST and MCP tools for tickets',
        description: 'Dolibarr module with REST endpoints for ticket dictionaries and for closing, canceling and '
          + 'reopening tickets, and MCP tools for its ai module.',
      },
      {
        path: '/software/xdj-rr/',
        file: 'sdwa5-xdj-rr/README.md',
        name: 'DJ gear service app',
        title: 'Pioneer XDJ-RR service test mode: panel map and checklist',
        description: 'A small web app that leads through the service test mode of DJ gear with a panel map and a '
          + 'checklist. The first device is the Pioneer XDJ-RR.',
      },
      {
        path: '/software/xdj-rr/device-files/',
        file: 'sdwa5-xdj-rr/docs/devices.md',
        name: 'Device files',
        title: 'Device files of the DJ gear service app',
        description: 'The YAML format that describes a device for the service app, with the Pioneer XDJ-RR as the '
          + 'complete example.',
      },
      {
        path: 'https://github.com/bestcodename/agent-eta',
        name: 'agent-eta',
        description: 'Shows running Claude Code and Codex sessions on a Linux desktop, with state, remaining time '
          + 'and usage. On GitHub.',
      },
    ],
  },
  {
    path: '/association/',
    name: 'Association',
    title: 'SdWa5 association: statutes and membership',
    description: 'Statutes of the registered music association behind SdWa5, the free tekno sound system from Austria, '
      + 'and how to become a member.',
    pages: [
      {
        path: '/association/statutes/',
        file: 'docs/statuten.md',
        name: 'Statutes (German)',
        title: 'Statuten des Musikvereins Schmeiß die Wand an 5',
        description: 'Lesefassung der Statuten des Musikvereins Schmeiß die Wand an 5. Verbindlich ist die '
          + 'gestempelte Papierfassung.',
        lang: 'de',
      },
      {
        path: 'https://sdwa5.org/About-SdWa5/Membership/',
        name: 'Become a member',
        description: 'What a membership means and how to ask for one, on sdwa5.org.',
      },
    ],
  },
];

const creativeCommons = { licence: 'CC BY-SA 4.0', licenceFile: 'LICENSE-docs' };
const mit = { licence: 'MIT', licenceFile: 'LICENSE' };
const gpl = { licence: 'GPL-3.0-or-later', licenceFile: 'LICENSE' };

/**
 * The public repositories. `folder` is where a checkout of this repository holds them, `licence` covers their texts.
 * Whatever they hold in README.md and docs/ without a page here is listed below "More on GitHub".
 */
export const repositories = [
  { folder: '', name: 'docs', about: 'the association, its services and merch', ...creativeCommons },
  { folder: 'sdwa5-vps', name: 'vps', about: 'server and shop', ...creativeCommons },
  { folder: 'sdwa5-3d', name: '3d', about: '3D models of speakers and stages', ...creativeCommons },
  { folder: 'sdwa5-dsp', name: 'dsp', about: 'DSP editor and measurements', ...mit },
  { folder: 'sdwa5-xdj-rr', name: 'xdj-rr', about: 'service app for DJ gear', ...mit },
  { folder: 'sdwa5-banksync', name: 'banksync', about: 'bank import for Dolibarr', ...gpl },
  { folder: 'sdwa5-pmtools', name: 'dolibarr-pmtools', about: 'ticket tools for Dolibarr', ...gpl },
];

/** File names that are left out of "More on GitHub", because they help nobody but the people who work on them. */
export const leftOut = ['TODO.md', 'CHANGELOG.md', 'going-public.md'];
