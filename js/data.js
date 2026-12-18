/* all data */

const PORTFOLIO = {

  /* ---------- (welcome screen, About Me, computer) ---------- */
  name: "Shamir Asriel Cariaga",

  /* ---------- INSPIRATION CREDIT (shown on welcome screen, About Me and the computer's Welcome note) ---------- */
  credit: {
    name: "Larissa Cristina Benedito",
    url: "https://devcommunityportfoliochallenge2026-574008284484.us-central1.run.app/"
  },

  /* ---------- COMPUTER SOUND EFFECTS (power-on, start-up, welcome, shut down): true / false ---------- */
  computerSounds: true,

  /* ---------- GITHUB (used on Contacts + the computer) ---------- */
  github: "https://github.com/Shamriel-Cariaga",    

  /* ---------- ABOUT ME ---------- */
  about: {
    photo: "assets/images/profile.jpg",       
    role: "Student · Beginner Artist",
    tagline: "Belive in yourself as you belive in Him , Our Lord Jesus Christ.",
    bio: [                                       
      "Hi! I'm Shamir Asriel Casiño Cariaga, a 2nd Year BSIT student. I am 19 years old and I love my man so much. I am a beginner at digital art and Hoyoverse Player.",
      "I love learning new things and exploring the world of web development. One day, I will make game inspired by pokemon style."
    ],
    facts: [                                     
      { icon: "star", label: "Birthday", value: "June 2007" },
      { icon: "code", label: "Learning", value: "Web development, Games, Art" }
    ],
    skills: ["Digital Art","HTML", "CSS", "JavaScript"],
    /* EDUCATION */
    education: [                                 
      { school: "Northern Bukidnon State College", level: "Bachelor of Science in Information Technology ", years: "2025 – Present",
        details: "Senior High: Home Economics, Junior High: Special Program in Journalism " } 
    ]
  },

  /* ---------- COMPUTER  (opens in a NEW TAB) ---------- */
  projects: [
    { title: "Activity 1 · First Page", year: "2026", live: "projects/CARIAGA/activity1.html",
      desc: "My very first HTML page.", tags: ["HTML"], image: "assets/images/projects/act1.png" },
    { title: "Activity 2 · Lists", year: "2026", live: "projects/CARIAGA/activity2.html",
      desc: "Ordered and unordered lists with colours and a background.", tags: ["HTML", "Lists"], image: "assets/images/projects/act2.png" },
    { title: "Activity 3 · Image Table", year: "2026", live: "projects/CARIAGA/activity3/activity3.html",
      desc: "A table of my favourite character, food and place with pictures.", tags: ["HTML", "Tables", "Images"],
      image: "projects/CARIAGA/activity3/images/scara.jpg" },
    { title: "Activity 4 · CasaHub Studio", year: "2026", live: "projects/CARIAGA/activity4 simplified/index.html",
      desc: "A multi-page website for a creative studio: home, branches, collection and about.", tags: ["HTML", "CSS", "Website"],
      image: "projects/CARIAGA/activity4 simplified/pics/welcome.jpg" },
    { title: "Activity 4 · CasaHub (interactive)", year: "2026", live: "projects/CARIAGA/interactive website of activity4/index.html",
      desc: "The interactive version of the CasaHub Studio website.", tags: ["HTML", "CSS", "Website"],
      image: "projects/CARIAGA/interactive website of activity4/pics/main.jpg" },
    { title: "Activity 5 · Alert Box", year: "2026", live: "projects/CARIAGA/activity5.html",
      desc: "My first JavaScript alert box.", tags: ["JavaScript"], image: "assets/images/projects/act5.png" },
    { title: "Activity 6 · Prompt", year: "2026", live: "projects/CARIAGA/activity6.html",
      desc: "Asks for your name with a prompt and greets you.", tags: ["JavaScript"], image: "assets/images/projects/act6.png" },
    { title: "Activity 7 · Arithmetic", year: "2026", live: "projects/CARIAGA/activity7/activity7.html",
      desc: "Sum, difference, product, quotient and remainder of two numbers.", tags: ["JavaScript", "Operators"], image: "assets/images/projects/act7.png" },
    { title: "Activity 8 · Loops", year: "2026", live: "projects/CARIAGA/activity8/activity8.html",
      desc: "For-loop and other loop exercises.", tags: ["JavaScript", "Loops"], image: "assets/images/projects/act8.png" },
    { title: "Activity 9 · Random Number", year: "2026", live: "projects/CARIAGA/activity9/activity9.html",
      desc: "Generates a random number from 1 to 100.", tags: ["JavaScript", "Random"], image: "assets/images/projects/act9.png" },
    { title: "Activity 10 · Mouse Events", year: "2026", live: "projects/CARIAGA/activity10/activity10.html",
      desc: "Boxes that react to mouse move, enter and leave.", tags: ["JavaScript", "Events"], image: "assets/images/projects/act10.png" },
    { title: "Activity 11 · Random Name Picker", year: "2026", live: "projects/CARIAGA/activity11/activity11.html",
      desc: "Type names, press a button and a random one is picked (arrays).", tags: ["JavaScript", "Arrays"], image: "assets/images/projects/act11.png" },
    { title: "Activity 12 · API Integration", year: "2026", live: "projects/CARIAGA/activity12_API-Integration/index.html",
      desc: "Loads a user directory from a public API with fetch(). Needs internet.", tags: ["JavaScript", "API", "fetch"], image: "assets/images/projects/act12.png" },
    { title: "Activity 13 · Leaflet Map", year: "2026", live: "projects/CARIAGA/activity13/index.html",
      desc: "Interactive map with 10 pinned locations, search and dropdown. Needs internet for the map tiles.", tags: ["Leaflet", "Maps", "JavaScript"], image: "assets/images/projects/act13.png" }
  ],

  /* OTHER CODES */
  otherCodes: [
    { title: "Retro Portfolio", year: "2026", image: "assets/images/projects/full.png", tags: ["HTML", "CSS", "JavaScript"], name: "Big Full Portfolio", lang: "Web Portfolio", desc: "A full version of this retro portfolio.", live: "https://full-retro-portfolio.vercel.app/",
      code: "<body style=\"font-family:sans-serif;text-align:center;padding:30px\">\n<h2>BookVerse</h2>\n<h1 id=\"n\">0</h1>\n<button onclick=\"n.textContent=+n.textContent+1\">+1</button>\n</body>" },
    { title: "BookVerse", year: "2026", image: "assets/images/projects/bookverse.png", tags: ["HTML", "CSS", "JavaScript"], name: "Online Book Tracker", lang: "Web Application", desc: "BookVerse is a simple and user-friendly website where readers can find and explore different books, browse by category, view book details, and save books by their interest.", live: "https://shamriel-cariaga.github.io/final-project-cariaga-operio/",
      code: "<body style=\"font-family:sans-serif;text-align:center;padding:30px\">\n<h2>BookVerse</h2>\n<h1 id=\"n\">0</h1>\n<button onclick=\"n.textContent=+n.textContent+1\">+1</button>\n</body>" },
    { title: "Light/Dark Mode", year: "2026", image: "assets/images/projects/toggle.png", tags: ["HTML", "CSS", "JavaScript"], name: "Toggle Mode", lang: "Demo Activity", desc: "A demo of light/dark mode toggle.", live: "https://shamriel-cariaga.github.io/it23b-profile-card-demo-activity/",
      code: "<body id=\"b\" style=\"font-family:sans-serif;text-align:center;padding:30px;transition:.3s\">\n<h2>Light/Dark Mode</h2>\n<button onclick=\"b.style.background='#ffd86b'\">Gold</button>\n<button onclick=\"b.style.background='#f0b8e8'\">Pink</button>\n<button onclick=\"b.style.background='#8fe3d6'\">Mint</button>\n</body>" },
    { title: "Kape Tankulan", year: "2026", image: "assets/images/projects/kape.png", tags: ["HTML", "CSS"], name: "Kape Tankulan", lang: "Web Production", desc: "A simple coffee shop website.", live: "https://shamriel-cariaga.github.io/kape-tankulan-cariaga/",
      code: "<body style=\"font-family:sans-serif;text-align:center;padding:30px\">\n<h2>Kape Tankulan</h2>\n<p>Welcome to Kape Tankulan!</p>\n</body>" },
    { title: "Campus Guide", year: "2026", image: "assets/images/projects/guide.png", tags: ["HTML", "CSS"], name: "Campus Survival Guide", lang: "Guide", desc: "Campus Survival Guide for First Years.", live: "https://shamriel-cariaga.github.io/campus-guide-css-cariaga/",
      code: "<body style=\"font-family:monospace;text-align:center;padding:40px;background:#111;color:#8fe3d6\">\n<h1 id=\"t\" style=\"font-size:60px\"></h1>\n<script>setInterval(()=>t.textContent=new Date().toLocaleTimeString(),500)</script>\n</body>" }
  ],

  /* WELCOME window on the computer (each entry = one tab) */
  notes: [
    {"file": "welcome.txt", "text": "Welcome to my computer!\n\nPROJECTS = all my school activities (press Live to run them right here).\nOTHER CODES = extra experiments.\n\nUse START > Shut Down to go back to the room.\n\nThis portfolio was inspired by Larissa Cristina Benedito and her retro portfolio (Windows 95 desktop, PlayStation 2, games). Go visit hers!", "links": "credit"},
    {"file": "features.txt", "text": "FEATURES I USE\n\nIN MY SCHOOL ACTIVITIES\n- HTML: lists, tables, images, links, multi-page websites\n- CSS: colours, layouts, hover effects\n- JavaScript: alert, prompt, operators, loops, random numbers,\n  mouse events, arrays (random name picker)\n- API integration with fetch() (Activity 12)\n- Leaflet map with 10 markers, search and dropdown (Activity 13)\n\nIN THIS PORTFOLIO\n- Interactive pixel room: hover highlight, clickable objects\n- Sound effects (Web Audio)\n- Holy Bible reader with a highlighter\n- This desktop: windows you can drag, resize, minimise and maximise\n- Live preview of my projects and codes (iframes)\n- Contacts with a Leaflet map"},
    {"file": "about-larissa.txt", "text": "About Larissa Cristina Benedito\n\nShe is a front-end software engineer whose retro portfolio\nfeatures an interactive Windows 95 desktop, a PlayStation 2,\ngames and a curriculum paper.\n\nShe inspired the desktop in this room. Thank you, Larissa!", "links": "credit"}
  ],

  /* ---------- HOBBIES ---------- */
  hobbies: [                                    
    { icon: "note",    name: "Playing Piano", desc: "I like to play piano but not expert." },
    { icon: "gamepad", name: "Gaming",        desc: "I love playing RPG Open World Games especially Hoyoverse Play (Genshin Impact, Honkai Starrail and more), I also play Mobile Legends: Bang Bang. I always love to play with my man." },
    { icon: "camera",  name: "Photography",   desc: "I kinda like photography and wanna create an album with it." },
    { icon: "book",    name: "Reading",       desc: "I love reading manhwa, manhua and manga." }
  ],

  /* ---------- HOLY BIBLE (King James Version) with an Old / New Testament filter and a highlighter. */
  books: [
    { id: "bible", credit: "King James Version of the Holy Bible (1611). Public domain.", title: "Holy Bible", spine: "Holy Bible", wide: true, type: "Old & New Testament", author: "King James Version", color: "#7a2230",
      cover: "assets/images/covers/holy-bible.jpg", coverHasTitle: false, read: "bible",
      blurb: "The complete Holy Bible in one book. Use the filter to switch between the Old Testament and the New Testament.",
      readUrl: "", about: "https://en.wikipedia.org/wiki/King_James_Version" }
  ],

  /* ---------- COMPUTER START-UP CODE */
  bootCode: [
    "$ boot --portfolio {name}",
    "BIOS v1.0  ·  memory test ........ 640K OK",
    "const owner = \"{name}\";",
    "const projects   = {projects};   // school activities",
    "const otherCodes = {codes};    // extra code you can run Live",
    "pixelEngine.init({ cursor: 'pixel', theme: 'night' });",
    "desktop.mount('#screen');  // ready"
  ],

  /* ---------- CONTACTS (+ the leaflet map from Activity 13) ---------- */
  contacts: [                                    
    { icon: "code", label: "GitHub",   value: "github.com/Shamriel-Cariaga", href: "https://github.com/Shamriel-Cariaga" },
    { icon: "pin",  label: "Location", value: "Manolo Fortich, Bukidnon, Philippines" }
  ],
  map: "projects/CARIAGA/activity13/index.html",   // the Activity 13 leaflet (10 markers)
};
