// =====================================================
// ❤️ MY MEDIA — ONLY EDIT THIS SECTION
// =====================================================
// Put your photos/videos inside:
// public/assets/
//
// Filenames are case-sensitive.
// Example:
// her_main.mp4  ≠  Her_Main.mp4
// =====================================================

const MEDIA = {
  // ===================================================
  // HER SECTION
  // ===================================================

  // Main large video
  herMainVideo: "/assets/her_main.mp4",

  // 4 cards
  herCard1: "/assets/her_card1.jpg",
  herCard2: "/assets/her_card2.jpg",
  herCard3: "/assets/her_card3.jpg",
  herCard4: "/assets/her_card4.jpg",


  // ===================================================
  // THINGS I LOVE
  // ===================================================
  // Text-only section — no media required.


  // ===================================================
  // BUT MY FAVOURITE MEMORIES
  // ===================================================
  // 5 vertical videos

  memory1: "/assets/memory1.mp4",
  memory2: "/assets/memory2.mp4",
  memory3: "/assets/memory3.mp4",
  memory4: "/assets/memory4.mp4",
  memory5: "/assets/memory5.mp4",


  // ===================================================
  // BIKE RIDE
  // ===================================================

  bikeVideo: "/assets/bike.mp4",
  bikePhoto: "/assets/bike.jpg",


  // ===================================================
  // LITTLE THINGS
  // ===================================================

  littleThing1: "/assets/little1.mp4",
  littleThing2: "/assets/little2.mp4",
  littleThing3: "/assets/little3.mp4",
  littleThing4: "/assets/little4.mp4",
  littleThing5: "/assets/little5.mp4",


  // ===================================================
  // US — POLAROID WALL
  // ===================================================

  usPhoto1: "/assets/us1.jpg",
  usPhoto2: "/assets/us2.jpg",
  usPhoto3: "/assets/us3.jpg",
  usPhoto4: "/assets/us4.jpg",
  usPhoto5: "/assets/us5.jpg",


  // ===================================================
  // AUDIO
  // ===================================================
  // Abhi tumne audio files nahi daali hain,
  // isliye empty rakha hai.

  voiceMessage: "/assests/voice.mpeg",
  backgroundMusic: "/assets/music.mp3",


  // ===================================================
  // FINAL SECTION
  // ===================================================

  finalPhoto: "/assets/final.jpg",
};


// =====================================================
// INTERNAL HELPER
// =====================================================
// Empty path = elegant placeholder
// Wrong path = placeholder

const m = (path) => (path || "").trim();


// =====================================================
// ❤️ WEBSITE CONTENT
// =====================================================

export const content = {

  // ---------------------------------------------------
  // HER NAME
  // ---------------------------------------------------

  herName: "Anushka",


  // ===================================================
  // TEXT
  // ===================================================

  text: {

    // INTRO
    introLine1: "Hey, Birthday Girl... ✨",
    introLine2: "I made a little something for you.",
    introButton: "Tap to enter ♡",


    // HER SECTION
    herTitle: "Before anything else...",
    herCaption: "I just want you to know how pretty your smile is.",


    // THINGS I LOVE
    thingsTitle: "Things I secretly love about you",


    // MEMORIES
    memoriesTitle: "But my favourite memories...",


    // BIKE RIDE
    bikeTitle: "Some of my favourite moments weren't planned.",

    bikeLines: [
      "No big plans.",
      "No special place.",
      "Just you, me and a ride.",
    ],


    // LITTLE THINGS
    littleTitle: "POV: I kept the little things.",
    littleLine1: "You might call these random clips...",
    littleLine2: "I call them memories.",


    // US
    wallTitle: "Us",


    // VOICE
    voiceTitle: "Okay... enough scrolling.",
    voiceLine: "Listen to this instead.",


    // WISHES
    wishesTitle: "What I wish for you",


    // FINAL
    finalLine1: "Distance can keep us apart for a while...",

    finalLine2:
      "...but it can never take away what we've made, or stop us from making many more memories together.",

    finalTitle: "Happy Birthday",


    // CLOSING
    closing: [
      "Here's to more random meetings,",
      "more long rides,",
      "more laughs that give you those cute dimples,",
      "more pictures that we'll look back at someday,",
      "and most importantly,",
      "so many more memories together. ❤️",
    ],


    // RESTART
    restart: "↻ Start Again",
  },


  // ===================================================
  // AUDIO CONNECTION
  // ===================================================

  musicSrc: m(MEDIA.backgroundMusic),
  voiceSrc: m(MEDIA.voiceMessage),


  // ===================================================
  // HER SECTION
  // ===================================================

  // Main video
  herVideos: [
    m(MEDIA.herMainVideo),
  ],

  // 4 photos
  herPhotos: [
    m(MEDIA.herCard1),
    m(MEDIA.herCard2),
    m(MEDIA.herCard3),
    m(MEDIA.herCard4),
  ],

  // Labels shown below cards
  herCardLabels: [
    "Her smile",
    "Her fit checks",
    "Cute random moments",
    "Her photos",
  ],


  // ===================================================
  // THINGS I SECRETLY LOVE ABOUT YOU
  // ===================================================

  things: [

    {
      title: "Your smile",
      text: "Especially when you don't even realise you're smiling.",
    },

    {
      title: "Your random fit checks",
      text: "Madam's daily fashion inspection 😭",
    },

    {
      title: "Your little expressions",
      text: "You probably don't notice them. I definitely do.",
    },

    {
      title: "Ordinary moments",
      text: "The way you make them feel special.",
    },

    {
      title: "Your laugh",
      text: "And those little dimples that appear when you laugh… they make your smile even more beautiful.",
    },
    
    {
      title: "Just you",
      text: "I want you to know that every little effort you make matters to me. Even the things you think are small, I notice them, and they mean more to me than you know.",
    },

  ],


  // ===================================================
  // BUT MY FAVOURITE MEMORIES
  // ===================================================

  memories: [

    {
      title: "The first memories",
      caption: "Where it all started.",
      src: m(MEDIA.memory1),
    },

    {
      title: "Holding hands",
      caption: "That feeling when you hold my hand like this… it honestly makes me feel so close to you. ❤️",
      src: m(MEDIA.memory2),
    },

    {
      title: "The rides",
      caption: "The rides were already special, but riding together in the rain made them even more unforgettable. ❤️",
      src: m(MEDIA.memory3),
    },
    {
      title: "The laughs",
      caption: "The kind of laughs that make my stomach hurt, but somehow still make me want to hear you laugh again and again. ❤️",
      src: m(MEDIA.memory4),
      },

    {
      title: "Us",
      caption: "Exactly this.",
      src: m(MEDIA.memory5),
    },

  ],


  // ===================================================
  // BIKE RIDE
  // ===================================================

  bikeVideos: [
    m(MEDIA.bikeVideo),
  ],

  bikePhoto: m(MEDIA.bikePhoto),


  // ===================================================
  // LITTLE THINGS
  // ===================================================

  littleThings: [

    {
      label: "laughing",
      src: m(MEDIA.littleThing1),
    },

    {
      label: "fit check",
      src: m(MEDIA.littleThing2),
    },

    {
      label: "random expression",
      src: m(MEDIA.littleThing3),
    },

    {
      label: "walking",
      src: m(MEDIA.littleThing4),
    },

    {
      label: "looking at camera",
      src: m(MEDIA.littleThing5),
    },

  ],


  // ===================================================
  // US — POLAROID WALL
  // ===================================================

  ourPhotos: [

    {
      caption: "Our day",
      src: m(MEDIA.usPhoto1),
    },

    {
      caption: "That random meet",
      src: m(MEDIA.usPhoto2),
    },

    {
      caption: "That ride",
      src: m(MEDIA.usPhoto3),
    },

    {
      caption: "This smile",
      src: m(MEDIA.usPhoto4),
    },

    {
      caption: "One of my favourites",
      src: m(MEDIA.usPhoto5),
    },

  ],


  // ===================================================
  // BIRTHDAY WISHES
  // ===================================================

  wishes: [
    "I hope this year gives you even more reasons to smile.",
    "I hope you achieve everything you've been working and dreaming for.",
    "I hope you never lose the little things that make you the person I fell for.",
    "I hope you always remember how special and important you are to me.",
    "And I hope I get to be there for many more of your happiest moments.",
    "I hope we keep choosing each other, no matter how far apart we are.",
  ],

  // ===================================================
  // FINAL SECTION
  // ===================================================

  finalPhoto: m(MEDIA.finalPhoto),

  psLine:
    "Your actual birthday date is still pending with me. 😉",
};