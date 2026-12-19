// English catalog, and the shape every other language must follow (see Messages in ./index.ts).
// Inline tags such as <link>…</link> are filled in by the RichText component.
const en = {
  meta: {
    // Keyed by route name. The home title is used as-is; others get " · SignerScope" appended.
    pages: {
      home: {
        title: 'SignerScope: hardware wallet spy implant detector',
        description:
          'SignerScope is an open-hardware RF detector that finds hidden cellular spy implants in hardware wallets. A TEM cell sweep flags the absorption notch of an implanted LTE antenna.',
      },
      support: {
        title: 'Support the project',
        description:
          'Help bring SignerScope, a detector for spy implants in hardware wallets, from proof of concept to a certified device. Sponsor via GitHub, crypto or directly.',
      },
      about: {
        title: 'About',
        description:
          'SignerScope is built by Mark Karpeles and Karpeles Lab Inc. in Tokyo: an independent, device-agnostic detector for spy implants in hardware wallets.',
      },
      'sponsor-intro': {
        title: 'Sponsor introduction',
        description:
          'How to sponsor SignerScope, the device-agnostic detector for spy implants in hardware wallets: what it funds, how it works and how to get in touch.',
      },
      'not-found': { title: 'Page not found', description: '' },
    },
    tagline: 'Find the antenna that shouldn’t be there',
    videoDescription:
      'How a tampered hardware wallet with a hidden LTE modem can leak its recovery phrase, PIN and screens to an attacker.',
  },

  common: {
    city: 'Tokyo',
    independence: 'Sponsors fund the work; they have no say in how SignerScope works or in what it reports.',
    contact: 'Contact',
    currentSponsors: 'Current sponsors',
    talkToMark: 'Talk to Mark directly.',
  },

  header: {
    home: 'SignerScope home',
    main: 'Main',
    how: 'How it works',
    results: 'Results',
    status: 'Status',
    sponsors: 'Sponsors',
    support: 'Support us',
    language: 'Language',
  },

  footer: {
    note: 'Proof of concept complete; the SignerScope device is in development.',
    about: 'About',
    support: 'Support the project →',
  },

  contacts: { x: 'Direct message', telegram: 'Message', email: 'Write' },

  sponsorNotes: { first: 'First sponsor' },

  video: {
    narration: 'Narration language',
    credit: 'Animation by <link>Tibane Labs</link>',
  },

  chart: {
    title: 'Residual transmission through the TEM cell',
    desc: 'Two sweeps from 800 to 1600 MHz. The genuine wallet stays flat within about 0.2 dB. The tampered wallet shows a notch about 1 dB deep at 1171 MHz, inside the 1.0 to 1.45 GHz search window and below the 0.45 dB threshold.',
    window: 'search window',
    genuine: 'genuine',
    tampered: 'tampered',
    unit: 'residual |S21|, dB · MHz',
  },

  // What sponsorship pays for (shown on /support and /sponsor-intro).
  fundingNeeds: [
    {
      title: 'Prototype runs',
      body: 'Board fabrication and assembly for each revision, plus the cell parts, until the design is final.',
    },
    {
      title: 'Test equipment',
      body: 'RF instruments to characterise the on-board sweep and check every unit against a known reference.',
    },
    {
      title: 'Every wallet, every revision',
      body: 'Confirming a genuine wallet needs its measured profile, so the library needs every wallet and signer on the market, in every hardware revision, plus tampered samples.',
    },
    {
      title: 'Certification',
      body: 'EMC and radio compliance testing for CE marking in the EU and FCC authorisation in the US, so the device can be sold.',
    },
  ],

  home: {
    hero: {
      status: 'Proof of concept done · device in development',
      title: 'Find the antenna that shouldn’t be there.',
      lede: 'SignerScope is an open-hardware bench tool that checks a hardware wallet for a hidden cellular implant. Slide the wallet in, press one button, and read the answer: a green or red light, with the details on screen. Under the hood, it sweeps the LTE bands for the narrow absorption notch a tuned implant antenna leaves behind.',
      how: 'How it works',
      results: 'See the results',
    },
    threat: {
      eyebrow: 'The threat',
      title: 'A modem hidden in the shell.',
      p1: 'A supply-chain implant can add an LTE modem to a hardware wallet, giving an attacker a covert channel out of the one device that is supposed to stay offline. To reach a cell tower, that modem needs an antenna, and an antenna is a resonant structure that a genuine unit does not have.',
      p2: 'The wallet’s own copper (battery, ground plane, Bluetooth antenna, NFC coil) changes how RF passes through it, but broadly and smoothly. A tuned antenna absorbs sharply at its resonance. SignerScope looks for that difference.',
    },
    how: {
      eyebrow: 'How it works',
      title: 'No VNA, no cables, no positioning skill.',
      steps: [
        {
          title: 'Slide it in',
          body: 'The wallet goes into an open TEM cell: a metal septum held 20 mm above a ground plane, with tapered ramps at each end. It sets up a near-uniform field over an 80 × 80 mm test area, so the result barely depends on where the device lies.',
        },
        {
          title: 'Sweep',
          body: 'One button starts a scalar sweep from 800 to 1600 MHz in 5 MHz steps. A synthesizer drives the cell, a log detector measures what comes out the other side. No VNA, no cables, no probe to position.',
        },
        {
          title: 'Read the verdict',
          body: 'A tuned implant antenna absorbs energy at its resonance and leaves a narrow notch. Batteries, shields and the wallet’s own electronics only shift the sweep broadly. Green or red on the LED, details on the screen.',
        },
      ],
      ruleEyebrow: 'The detection rule',
      ruleNote: 'Needs no reference wallet. Known-wallet profiles add a second check.',
      rule: [
        ['Baseline', 'wallet sweep − empty-cell sweep'],
        ['Flatten', 'subtract a 200 MHz running median'],
        ['Search', '1.00 – 1.45 GHz'],
        ['Flag', 'notch ≥ 0.45 dB deep, 10 – 60 MHz wide'],
        ['Confirm', 're-seat and sweep again; two notches within 15 MHz → red'],
      ],
    },
    results: {
      eyebrow: 'First results',
      title: 'One tampered unit, flagged every time.',
      lede: 'NanoVNA captures through the TEM cell fixture, 2026-10-26: one genuine and one tampered Ledger Nano X. The implant antenna’s own S11 confirms the feature: it resonates at 1156 – 1245 MHz depending on what surrounds it.',
      items: [
        {
          label: 'Tampered, every placement and both orientations',
          value: '12 / 12 flagged',
          note: '0.79 – 1.02 dB at ~1171 MHz',
        },
        {
          label: 'Genuine',
          value: '13 / 14 clean',
          note: 'at most 0.24 dB; one outlier did not repeat',
        },
        {
          label: 'Re-seat and repeat',
          value: '8 / 8 · 0 / 10',
          note: 'tampered pairs confirmed · genuine pairs flagged',
        },
      ],
      caveat:
        'These captures set the target for the device: a sweep from 800 to 1600 MHz with at most 0.05 dB of noise per point. The device will be characterised on many more units before release.',
    },
    goal: {
      eyebrow: 'The goal',
      title: 'Catch every implant. Confirm every genuine wallet.',
      lede: 'Detect every known implant, and confirm that a genuine wallet is exactly what it claims to be. To pass, an implant would have to hide its antenna and leave the wallet’s entire RF profile unchanged.',
      layers: [
        {
          n: 'Layer 1',
          title: 'Detect any antenna',
          body: 'Look for antenna signatures in any device, with no reference needed. The aim is to cover every antenna type, across every band an implant could use.',
        },
        {
          n: 'Layer 2',
          title: 'Match the known profile',
          body: 'Compare the whole sweep against a library of measured genuine wallets. An exact match confirms the device is what it claims to be; anything that doesn’t match is flagged as unknown.',
        },
        {
          n: 'Always',
          title: 'Stay up to date',
          body: 'The firmware takes signed updates, so detection keeps pace as new implants appear, and the sweep hardware already covers 35 MHz to 4.4 GHz.',
        },
      ],
    },
    hardware: {
      eyebrow: 'The device',
      title: 'A simple box anyone can use.',
      lede: 'One button to start. A green or red LED you can read from across the room. A small screen for the details. Inside, a single board is both the floor of the TEM cell and all of the electronics.',
      topAlt:
        'Top of the rev 0.3 board: the TEM cell ground plane with an 80 by 80 mm test area, start button, green and red LEDs and the LCD footprint',
      topCaption: 'Top: test area, button, LEDs and screen (rev 0.3 board)',
      bottomAlt:
        'Underside of the rev 0.3 board with the RF synthesizer, log detector, ADC and Raspberry Pi Pico 2 module',
      bottomCaption: 'Underside: every part lives here',
      specs: [
        ['Board', '200 × 216 mm, 4 layers. RF crosses through fenced vias, so there are no cables.'],
        [
          'Signal chain',
          'ADF4351 synthesizer → 10 dB pad → cell → 6 dB pad → AD8318 log detector → ADS1115 16-bit ADC',
        ],
        [
          'Control',
          'Raspberry Pi Pico 2 (RP2350), 2″ LCD, green and red LEDs, one button, USB power and updates',
        ],
        ['Cell', 'Septum plate and ramps are separate PCBs on 20 mm nylon spacers'],
        [
          'Hackable',
          'Optional SMA ports to use the cell with a NanoVNA, a second synthesizer output, spare GPIO and ADC lines, test points on every RF block',
        ],
      ],
    },
    status: {
      eyebrow: 'Status',
      title: 'Where the project stands.',
      states: {
        explored: 'explored',
        done: 'done',
        poc: 'proof of concept',
        built: 'built',
        next: 'next',
      },
      timeline: [
        {
          tag: 'rev 0.1',
          title: 'Capacitive array + RF loop',
          body: 'A handheld with eight capacitive electrodes and a near-field loop for a NanoVNA. Set aside in favour of RF.',
        },
        {
          tag: 'sim',
          title: 'Electrostatic & FDTD simulations',
          body: 'Floating copper behind the battery is invisible capacitively, but RF shows a narrow in-band absorption that plain copper does not.',
        },
        {
          tag: '2026-10-18',
          title: 'First NanoVNA session',
          body: 'Resonance visible on a tampered unit, but only with the probe right over the antenna feed.',
        },
        {
          tag: '2026-10-26',
          title: 'RF fixture kit',
          body: 'Slot line and open TEM cell. The TEM cell sees the tampered notch at every placement and in both orientations.',
        },
        {
          tag: 'rev 0.2',
          title: 'Integrated TEM cell',
          body: 'The NanoVNA replaced by an on-board sweep: five boards built, with the synthesizer, detector, ADC, display and USB all working.',
        },
        {
          tag: 'rev 0.3',
          title: 'RF layout refinements',
          body: 'A cleaner RF layout for a flat sweep across the whole band, so the detection rule runs on the device itself.',
        },
        {
          tag: 'firmware',
          title: 'Detector firmware',
          body: 'Self-check, the detection rule, green/red verdict, signed updates and a HID interface for data collection.',
        },
        {
          tag: 'goal',
          title: 'Every antenna, every profile',
          body: 'Detection of all antenna types, and a library of measured genuine wallet profiles so a device can be confirmed as an exact match or flagged as unknown.',
        },
      ],
    },
    backers: {
      eyebrow: 'Sponsors',
      title: 'Implants are an ecosystem problem.',
      lede: 'A supply-chain implant threatens every hardware wallet maker and every user, whatever the brand. Turning the proof of concept into a device anyone can buy costs real money: prototype runs, RF test equipment, certification for the EU and US markets, and a reference library of every wallet and signer on the market, in every hardware revision. Our sponsors make that possible, and we are looking for more. Wallet makers are welcome to <link>send their devices</link>.',
      become: 'Become a sponsor',
    },
    open: {
      title: 'Open hardware, once the design is final.',
      lede: 'Schematics, firmware, captures and test notes will be published once testing is complete and the board design is frozen.',
    },
  },

  support: {
    eyebrow: 'Support SignerScope',
    title: 'Help every wallet owner check what’s inside.',
    lede: 'Supply-chain implants are a problem for the whole hardware wallet ecosystem, whatever the brand. The proof of concept works. Turning it into a certified device anyone can buy takes funding, and we welcome new sponsors.',
    contactUs: 'Contact us',
    costsEyebrow: 'Where the money goes',
    costsTitle: 'From proof of concept to a device on the shelf.',
    waysEyebrow: 'Ways to contribute',
    waysTitle: 'Pick whatever works for you.',
    ways: [
      {
        title: 'GitHub Sponsors',
        body: 'Monthly or one-time, by card. The simplest way for individuals and small teams.',
        action: 'Sponsor on GitHub',
      },
      {
        title: 'Crypto',
        body: 'Bitcoin, Ethereum and other assets are welcome. Get in touch and we’ll send you an address to use.',
        action: 'Ask for an address',
      },
      {
        title: 'Company sponsorship',
        body: 'Wallet makers, exchanges, custodians: invoiced or one-off contributions of any size. Let’s talk about what fits.',
        action: 'Get in touch',
      },
      {
        title: 'Devices',
        body: 'Lend or donate genuine units of any wallet or signer, or anything you suspect has been tampered with. Every device added to the library makes the detector better.',
        action: 'Offer a device',
      },
    ],
    makersEyebrow: 'For wallet makers',
    makersTitle: 'Send us your wallets.',
    makersBody:
      'SignerScope can only confirm that a device is genuine if it knows what a genuine unit looks like. Send us every model and hardware revision you ship, and your customers will be able to check that the device in their hands matches your design exactly.',
    makersAction: 'Arrange a shipment',
    contactLede:
      'Questions, crypto addresses, company sponsorship or devices to send: reach out on whichever channel you prefer.',
    named: 'Sponsors who wish to be named are listed on this site.',
  },

  about: {
    eyebrow: 'About',
    title: 'Who builds SignerScope.',
    lede: 'SignerScope is a project of Karpeles Lab Inc., based in Tokyo, Japan. It exists because supply-chain implants are a threat to every hardware wallet owner, and owners need a simple way to check their own device.',
    founderEyebrow: 'Founder',
    founderP1:
      'Mark is a long-standing and well-known figure in the crypto world, based in Tokyo. He leads SignerScope, from the RF measurements and the hardware design to the firmware.',
    founderP2: 'Follow the project and reach Mark on <link>X (@MagicalTux)</link>.',
    companyEyebrow: 'Company',
    location: 'Location',
    locationValue: 'Tokyo, Japan',
    project: 'Project',
    projectValue: 'SignerScope, a detector for spy implants in hardware wallets',
    principlesEyebrow: 'Principles',
    principlesTitle: 'How we work.',
    principles: [
      {
        title: 'Independent',
        body: 'Sponsors fund the work; they have no say in how SignerScope works or in what it reports.',
      },
      {
        title: 'Device-agnostic',
        body: 'SignerScope looks for antennas that shouldn’t be there, in any wallet or signer, whoever made it.',
      },
      {
        title: 'Open once it’s final',
        body: 'Schematics, firmware and test data will be published as open hardware once the design is frozen.',
      },
    ],
    credits:
      'Explainer animation by <credit>Tibane Labs</credit>. Funded with the help of our <sponsors>sponsors</sponsors>.',
    contactTitle: 'Get in touch.',
  },

  sponsorIntro: {
    eyebrow: 'Sponsor introduction',
    title: 'Sponsoring SignerScope',
    lede: 'SignerScope is a simple bench device that detects hidden antennas, the tell-tale sign of a cellular spy implant, in any hardware wallet or signer. Slide the device in, press one button, read a green or red light. The proof of concept is done; we are now building the device and need sponsors to bring it to market.',
    talk: 'Talk to us',
    watch: 'Watch the explainer',
    whyEyebrow: 'Why it matters',
    whyTitle: 'Implants are an ecosystem problem.',
    whyP1:
      'A supply-chain implant adds a cellular modem to a hardware wallet and quietly sends its secrets out over the mobile network. It threatens every maker and every user, whatever the brand.',
    whyP2:
      'SignerScope works in two layers: it looks for antenna signatures in any device, and it compares the whole device against measured profiles of genuine wallets. A match confirms the device is what it claims to be; anything else is flagged.',
    fundsEyebrow: 'What your sponsorship funds',
    fundsTitle: 'From proof of concept to a certified device.',
    benefitsEyebrow: 'What sponsors get',
    benefitsTitle: 'Visibility, and a detector that protects everyone.',
    benefits: [
      {
        title: 'Your name on the project',
        body: 'Logo and link in the sponsor sections of signerscope.com, if you wish to be named.',
      },
      {
        title: 'Your devices in the library',
        body: 'Wallet makers can send every model and hardware revision they ship, so their customers can confirm that a genuine unit matches the design exactly.',
      },
      {
        title: 'A safer ecosystem',
        body: 'An implant found in one brand’s device damages trust in all of them. A detector anyone can use protects every maker and every user.',
      },
    ],
    stepsEyebrow: 'How it works',
    stepsTitle: 'Five steps.',
    steps: [
      {
        title: 'Get in touch',
        body: 'Message Mark on X, Telegram or by email. Tell us who you are and what kind of support you have in mind.',
      },
      {
        title: 'Agree on the form',
        body: 'One-off or recurring, any size. We work out together what fits your organisation.',
      },
      {
        title: 'Contribute',
        body: 'Through GitHub Sponsors, in crypto (we send you an address on request), or on invoice.',
      },
      {
        title: 'Send your logo',
        body: 'SVG preferred, with a light and a dark (or monochrome) version, plus the link you want it to point to.',
      },
      {
        title: 'Get listed',
        body: 'Your logo appears with the other sponsors on signerscope.com, unless you prefer to stay anonymous.',
      },
    ],
    alt: 'Prefer to give as an individual? <github>GitHub Sponsors</github> takes monthly or one-time contributions by card, and every option is on the <support>support page</support>.',
    contactLede: 'Reach out on whichever channel you prefer.',
  },

  notFound: {
    eyebrow: '404 · no signal',
    title: 'Nothing resonates at this address.',
    back: 'Back to the home page',
  },
}

export default en
