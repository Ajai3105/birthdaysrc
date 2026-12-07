// ==========================================
// 🎂 CUSTOMIZE YOUR BIRTHDAY SURPRISE HERE
// Edit the text, names, reasons, photos, and letter below!
// ==========================================

window.BIRTHDAY_CONFIG = {
  // Recipient & Sender details
  recipientName: "VARSHA ",
  senderName: "AJAI",
  turningAge: "23",

  // Color Theme ("black-pink-red", "sapphire-rose", "lavender-dream", "emerald-gold", "crimson-gold")
  theme: "black-pink-red",

  // Background Music Settings
  // Tip: Unoda song MP3 (e.g. "song.mp3") folder-la pottu inga name kudunga!
  // Empty ("")-ah irundha built-in music-box melody play aagum.
  musicFile: "audio1.mpeg",
  musicVolume: 0.55,
  musicStyle: "birthday", // "birthday" (Happy Birthday tune) or "dreamy" (soft chords)

  // Intro & Unwrap Screen
  browserTitle: "For Varsha — A Birthday Surprise",
  introLabel: "A SURPRISE FOR",
  introSubtext: "made this — just for you.",

  // Scene 2: Bow & Heart
  bowTopText: "a little something, for you",
  bowInstruction: "PULL & RELEASE",

  // Scene 3: Red Reveal
  revealTopText: "make a wish...",
  revealTitle: "Happy Birthday",
  revealBottomText: "to someone worth celebrating",

  // Scene 4: Heart-Bloom Tree
  treeEyebrow: "it's officially your day",
  treeHeadingPrefix: "Happy Birthday,",
  treeSubtext: "and just like that, you're turning",

  // Scene 5: Cake Building
  cakeTopText: "First things first 🎂",
  cakeLoadingText: "Baking something sweet...",
  cakeWishText: "Make a wish ✨",
  cakeTapText: "Tap anywhere to continue",

  // Scene 6: 5 Glowing Sky Lanterns (5 Photos + 5 Quotes)
  lanternsTitle: "Light the 5 Sky Lanterns 🏮",
  lanternsSubtitle: "Tap each lantern to reveal a memory photo & why you're special ✨",
  lanternQuotes: [
    {
      image: "img3.jpg",
      text: "En sirippukku pinnadi irukkura azhagana reason nee dhaan! ❤️🫂"
    },
    {
      image: "img8.jpeg",
      text: "Enna situation vandhaalum en pakkam nikkura person nee! 🫂☀️"
    },
    {
      image: "22.jpg",
      text: "Un care-ku eppovume naan adimai dhaan! 🥹🫂"
    },
    {
      image: "img1.jpeg",
      text: "Namma chinna chinna sandaigal kooda enakku beautiful memories! 💗✨"
    },
    {
      image: "19.jpg",
      text: "Enakku kidaicha best blessing nee dhaan, Akka! 🫶🏻💚"
    }
  ],
  lanternsFooterText: "...and a thousand more reasons 💛",

  // Scene 6.5: Lots of Photos Wall (Before Scene 7 Memory Lane)
  // Tip: Ingaye ethana photos venumnaalum add pannikalam (8, 12, 20+ photos)!
  // Simple-ah filename mattum ("pic1.jpg") alladhu { image: "pic1.jpg", caption: "..." } nu podalam.
  collageTitle: "Every Smile, Every Moment 📸",
  collageSubtitle: "So many memories together — tap any photo to zoom ✨",
  collageButtonText: "Walk down memory lane →",
  collagePhotos: [
    { image: "23.jpg", caption: "Always smiling 💛" },
    { image: "img9.jpeg", caption: "Unforgettable day ✨" },
    { image: "img2.jpg", caption: "Best Akka ever 🫂" },
    { image: "img4.jpg", caption: "Crazy laughs 😂" },
    { image: "11.jpg", caption: "Favorite snap 📸" },
    { image: "12.jpg", caption: "Pure happiness ❤️" },
    { image: "26.jpg", caption: "Forever moments 🌟" },
    { image: "img1.jpeg", caption: "Partner in crime 💖" },
    { image: "img7.jpg", caption: "Sweetest memories 🥰" },
    { image: "img5.jpg", caption: "My biggest support 💚" }
  ],

  // Scene 7: Memory Lane Polaroids (3 Images + 2 Videos)
  // Tip: Image add panna image: "file.jpg" use pannunga,
  //      Video add panna video: "file.mp4" use pannunga!
  // (Render aagum podhu empty-ah irundha cute built-in art kaatum)
  memoriesTitle: "A walk down memory lane",
  memoriesSubtitle: "swipe through 💕",
  memoriesButtonText: "Keep going",
  memories: [
    {
      image: "appa2.png",
      caption: "Appa🥹",
      theme: "sunset"
    },
    {
      image: "anju.png",
      caption: " Anju✨",
      theme: "night"
    },
    {
      image: "18.jpg",
      caption: "appu🫶🏻 ",
      theme: "cozy"
    },
    {
      image: "31.png",
      caption: "sissy💕 ",
      theme: "golden"
    },
    {
      image: "img6.jpg",
      caption: "bloodyyy Anna😊💖",
      theme: "roses"
    },
    {
      image: "20.jpg",
      caption: "Bloodyy thambi🫶🏻💖",
      theme: "gem"
    }
   
  ],

  // Scene 7.5: Scratch-Off Birthday Coupons (After Memory Lane)
  scratchTitle: "Wait... 3 little gifts for you 🎁",
  scratchSubtitle: "Scratch the gold cards to unlock your birthday coupons ✨",
  scratchButtonText: "Continue →",
  scratchCoupons: [
    {
      badge: "GIFT NO. 1 🍕",
      text: "One Free Food Treat (Un favourite dish!)"
    },
    {
      badge: "GIFT NO. 2 🛍️",
      text: "Surprise Shopping / Ice Cream Outing"
    },
    {
      badge: "GIFT NO. 3 🫂",
      text: "1-Week 'No Sandai' & Extra Pasam Pass"
    }
  ],

  // Scene 8: Love Letter
  letterPreTitle: "One last thing,",
  letterSubTitle: "wrote you a letter.",
  letterTapText: "Tap to open your letter",
  letterGreeting: "Dear varsha,",
  letterOpening: "Happy Birthday ❤️ Didi",
  letterParagraphs: [
    "My Dear Thokka......!!❤️🥹                                                                                                             Unakku birthday wishes solla words pathaadhu! Nee enakku just Akka mattum illa, en happiness, my biggest support and my forever favourite person. Namma sandai, sirippu, memories ellame enakku romba special. Sometimes naan sollama irundhaalum, unna evlo love panren nu unakku theriyanum. Eppovume happy-ah iru, un dreams ellame achieve pannu. Un life full-ah happiness and love nirainjirukkanum!!!!!!🫂💗❤️"
  ],
  letterClosing: "With all my pasam,",
  letterButtonText: "Continue",

  // Scene 9: Grand Finale
  finaleTopText: "HAPPY BIRTHDAY my lusu thokka didi Varsha Jackson...!!🥹🫂❤️",
  finaleFooterPrefix: "Made with love, just for you —",
  finaleReplayText: "Replay Surprise 🔄"
};
