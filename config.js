// ============================================================================
// OUR LIVING SKY — EASY CUSTOMIZATION FILE (Prattasha & Ovi)
// Every anniversary, just add a new year to `milestones` and new stars to `memories`!
// Put your photos inside the `photos/` folder (e.g. photos/1.jpg, photos/2.jpg).
// ============================================================================

window.OUR_SKY_CONFIG = {
  coupleNames: "Prattasha & Ovi",
  fullNames: "Prattasha Nawar Islam & Mohammed Iftekhar Ovi",
  weddingDateISO: "2025-12-05T15:00:00+06:00", // 5 Dec 2025, 3:00 PM BST
  venue: "Ascott Palace, Dhaka, Bangladesh",
  lat: 23.80352,
  lon: 90.41992,

  // Secret unlock passcode (DDMMYY of wedding day)
  passcode: "051225",
  passcodeHint: "Hint: The date we said Qubool (DDMMYY)",

  // Optional: drop an mp3 file named `song.mp3` in this folder to play her favorite song!
  // If no file is found, a gentle celestial piano melody plays automatically.
  customSongPath: "song.mp3",

  // --------------------------------------------------------------------------
  // LIVING SKY TIMELINE — Add a new entry every 5 December!
  // --------------------------------------------------------------------------
  milestones: [
    {
      id: "year-0",
      badge: "YEAR 0",
      label: "5 Dec 2025",
      title: "The Day We Said Qubool",
      subtitle: "Ascott Palace, Dhaka • 3:00 PM",
      year: 2025,
      month: 12,
      day: 5,
      hourUTC: 9.0, // 3:00 PM BST
      moonLabel: "Full Supermoon (100%)",
      story:
        "It was 3:00 PM in broad daylight — we couldn't see the sky above Ascott Palace. Yet hidden behind the afternoon blue, it was a 100% Full Moon and thousands of stars aligned right over our heads the moment we said Qubool."
    },
    {
      id: "year-1",
      badge: "YEAR I",
      label: "5 Dec 2026",
      title: "Our First Anniversary",
      subtitle: "365 Days of Us • Still Written in the Stars",
      year: 2026,
      month: 12,
      day: 5,
      hourUTC: 9.0, // 3:00 PM BST
      moonLabel: "Waning Crescent (15%)",
      story:
        "One full orbit around the Sun later. The Moon shifted from a radiant Full Moon to a quiet silver crescent, and 365 days brought laughter, lessons, and home — yet the same Milky Way still watches over us."
    }
    // Next year, simply uncomment & add Year II:
    // {
    //   id: "year-2",
    //   badge: "YEAR II",
    //   label: "5 Dec 2027",
    //   title: "Our Second Anniversary",
    //   subtitle: "730 Days of Us",
    //   year: 2027, month: 12, day: 5, hourUTC: 9.0,
    //   moonLabel: "Waxing Crescent",
    //   story: "Another year of growing together..."
    // }
  ],

  // --------------------------------------------------------------------------
  // MEMORY STARS — Tap any glowing star to open a memory!
  // Add photos in `our-sky/photos/` (e.g. `photos/1.jpg`) and set `photo: "photos/1.jpg"`
  // --------------------------------------------------------------------------
  memories: [
    {
      starName: "Vega",
      constellation: "LYRA",
      date: "5 December 2025",
      title: "The Moment Everything Changed",
      caption:
        "Dupur 3-tay Ascott Palace-e jokhon 'Qubool' bollam — oi ekta shobde amar puro prithibi-ta notun kore shuru holo.",
      photo: "" // Example: "photos/1.jpg"
    },
    {
      starName: "Altair",
      constellation: "AQUILA",
      date: "Our First Days",
      title: "Turning a House Into Home",
      caption:
        "Choto choto kotha, eksathe cha khawa, ar tomar hashi — bujhlam 'home' kono jayga na, 'home' holo tumi.",
      photo: "" // Example: "photos/2.jpg"
    },
    {
      starName: "Deneb",
      constellation: "CYGNUS",
      date: "Through Every Season",
      title: "My Quiet Strength",
      caption:
        "Shob din shoman jaini, kintu bhalo-mondo shob shomoy tumi pashe chile bole kono kichui kothin lageni.",
      photo: "" // Example: "photos/3.jpg"
    },
    {
      starName: "Antares",
      constellation: "SCORPIUS",
      date: "Countless Little Moments",
      title: "My Favorite Part of Every Day",
      caption:
        "Boro kono kichu na — diner sheshe tomar sathe golpo kora ar tomar chokher chokkho-ta dekhei amar shob klanti dure jay.",
      photo: "" // Example: "photos/4.jpg"
    },
    {
      starName: "Polaris",
      constellation: "URSA MINOR",
      date: "5 December 2026 & Forever",
      title: "My Constant North Star",
      caption:
        "Jemon Dhruvotara (Polaris) kokhono jayga bodlay na, temni tomar jonno amar bhalobasha protibochor aro gobhir hobe.",
      photo: "" // Example: "photos/5.jpg"
    }
  ],

  // --------------------------------------------------------------------------
  // ANNIVERSARY LETTER (Sealed Envelope Reveal)
  // Edit this anytime with your own personal words!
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
