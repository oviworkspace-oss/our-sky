// ============================================================================
// OUR LIVING SKY — EASY CUSTOMIZATION FILE (Prattasha & Ovi)
// Add new years to `milestones` every 5 December, and drop photos into `photos/`!
// ============================================================================

window.OUR_SKY_CONFIG = {
  coupleNames: "Prattasha & Ovi",
  fullNames: "Prattasha Nawar Islam & Mohammed Iftekhar Ovi",
  weddingDateISO: "2025-12-05T15:00:00+06:00",
  venue: "Ascott Palace, Dhaka",
  lat: 23.80352,
  lon: 90.41992,

  // Secret Passcode (DDMMYY of Qubool day)
  passcode: "051225",
  passcodeHint: "Hint: The day we said Qubool (DDMMYY)",

  // Optional: drop her favorite song as `our-sky/song.mp3` (fallback: built-in celestial piano!)
  customSongPath: "song.mp3",

  // --------------------------------------------------------------------------
  // LIVING SKY TIMELINE (Switch years to watch the real sky & Moon evolve!)
  // --------------------------------------------------------------------------
  milestones: [
    {
      id: "year-0",
      badge: "YEAR 0",
      shortLabel: "2025 · Qubool",
      dateLabel: "5 December 2025 • 3:00 PM",
      title: "The Sky Above Us When We Said Qubool",
      year: 2025,
      month: 12,
      day: 5,
      hourUTC: 9.0,
      moonName: "Full Supermoon",
      moonPct: "100% Illuminated",
      whisper: "Even in the afternoon daylight, a 100% Full Supermoon and thousands of stars aligned above Ascott Palace."
    },
    {
      id: "year-1",
      badge: "YEAR I",
      shortLabel: "2026 · Year I",
      dateLabel: "5 December 2026 • 3:00 PM",
      title: "One Year Later — Still Written in the Stars",
      year: 2026,
      month: 12,
      day: 5,
      hourUTC: 9.0,
      moonName: "Silver Waning Crescent",
      moonPct: "15% Illuminated",
      whisper: "365 sunrises later, the Full Moon became a quiet silver crescent — and our love grew deeper beneath the same Milky Way."
    }
    // Every future anniversary, simply add Year II (2027), Year III (2028)... right here!
  ],

  // --------------------------------------------------------------------------
  // FLOATING MEMORY STARS (Anchored to REAL stars in your 5 Dec 2025 sky!)
  // Drop photos into `our-sky/photos/` and set `photo: "photos/your-photo.jpg"`
  // --------------------------------------------------------------------------
  memories: [
    {
      starName: "Altair",
      constellation: "AQUILA",
      ra: 297.70,
      dec: 8.87,
      date: "5 December 2025 • 3:00 PM",
      title: "When We Said Qubool",
      caption:
        "Dupur 3-tay Ascott Palace-e jokhon tomar hat dhore 'Qubool' bollam — oi ekta muhurte amar puro prithibi-ta notun kore shuru holo.",
      photo: "photos/qubool-hands.jpg"
    },
    {
      starName: "Vega",
      constellation: "LYRA",
      ra: 279.23,
      dec: 38.78,
      date: "Our First Days",
      title: "Turning a House Into Home",
      caption:
        "Choto choto golpo, eksathe cha khawa, ar tomar hashi — bujhlam 'home' kono char dewal na, 'home' holo tumi.",
      photo: ""
    },
    {
      starName: "Deneb",
      constellation: "CYGNUS",
      ra: 310.36,
      dec: 45.28,
      date: "Through Every Season",
      title: "My Quiet Strength",
      caption:
        "Shob din shoman jaini, kintu bhalo-mondo shob shomoy tumi pashe chile bole kono kichui kothin lageni.",
      photo: ""
    },
    {
      starName: "Rasalhague",
      constellation: "OPHIUCHUS",
      ra: 263.73,
      dec: 12.56,
      date: "Everyday Magic",
      title: "My Favorite Part of Every Day",
      caption:
        "Boro kono kichu na — diner sheshe tomar sathe golpo kora ar tomar hashi dekhei amar shob klanti dure jay.",
      photo: ""
    },
    {
      starName: "Markab",
      constellation: "PEGASUS",
      ra: 346.19,
      dec: 15.21,
      date: "5 December 2026 & Forever",
      title: "Every Year Ahead of Us",
      caption:
        "Ei akash-ta shudhu amader shurur din-er na — protibochor 5 December ei akashe amader notun notun tara ar smriti jog hobe, InshaAllah.",
      photo: ""
    }
  ],

  // --------------------------------------------------------------------------
  // SEALED 1ST ANNIVERSARY LETTER
  // --------------------------------------------------------------------------
  letter: {
    greeting: "Dear Prattasha,",
    paragraphs: [
      "Happy 1st Anniversary, my love.",
      "Ek bochor agey 5 December dupur 3-tay Ascott Palace-e jokhon amra Qubool bolechilam, tokhon din chilo tai amra akasher tara dekhte paini. Kintu oi din chilo 100% Purnima, ar thik oi muhurte amader mathar upore hajar hajar tara jwolchilo — thik jemon tomar ashar por amar jibon-ta alokito hoye geche.",
      "Ei ek bochore ami shikhechi bhalobasha mane shudhu boro boro din na; bhalobasha mane protidiner choto choto jotno, tomar pashe thaka, ar shob poristhitite ekjon arekjoner hat dhore rakha.",
      "Frame-er oi akash-ta shudhu amader shurur din-er, ar ei choto QR code-er vitorer akash-ta amader puro jiboner — protibochor 5 December ekhane notun tara ar notun golpo jog hobe, InshaAllah.",
      "Thank you for choosing me, for being my peace, and for making this first year the most meaningful chapter of my life."
    ],
    closing: "Always yours, under every sky,",
    signature: "Ovi"
  }
};
