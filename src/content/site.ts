/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MDH TECHNOLOGIES — EVERY WORD ON THE SITE
 * ─────────────────────────────────────────────────────────────────────────────
 *  Edit words here; you never need to touch the components.
 *  Source: brand-kit/MDH Technologies Website Content.docx (content.md).
 *  Facts about ET Learning Hub: only what brand-kit/etlh-assets/FACTS.md allows.
 *  Never invent a fact, number, client, quote or photo. Never promise results,
 *  say "free" alone, or imply Ministry approval.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string; external?: boolean };

/** A real ET Learning Hub picture. Alt text from brand-kit/etlh-assets/FACTS.md */
export type Picture = { src: string; alt: string; width: number; height: number };

export type LessonStep = {
  prompt: string;
  choices: string[];
  answer: string;
  yes: string;
  hint: string;
};

export type ClimbStep = {
  /** Short name: Kindergarten, Lessons… */
  name: string;
  title: string;
  body: string;
};

export type TimelineItem = {
  title: string;
  org: string;
  place?: string;
  period: string;
  points: string[];
};

export type Project = {
  name: string;
  summary: string;
  tags: string[];
  link?: Link;
};

export type FounderProfile = {
  /** One-line professional headline */
  headline: string;
  /** Two or three sentences at the top of the profile */
  summary: string;
  /** Short proof points shown as chips under the name */
  highlights: string[];
  experience: TimelineItem[];
  projects: Project[];
  education: { degree: string; school: string; period: string; note?: string }[];
  skills: { group: string; items: string[] }[];
  recognition: { title: string; detail: string }[];
  languages: string[];
};

export type TeamMemberData = {
  /** URL segment for the profile page: /about/<slug> */
  slug: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  /** Optional — only where stated */
  location?: string;
  /**
   * Portraits are picked up automatically from /public/team/<slug>.jpg|.png|.webp.
   * Until a file exists the site shows a plain user icon.
   */
  links: Link[];
  profile: FounderProfile;
};


/* ── Company facts ──────────────────────────────────────────────────────── */

export const company = {
  name: "MDH Technologies",
  legalName: "MDH Technologies PLC",
  /** Shown in the footer © line — update each January */
  copyrightYear: 2026,
  /** [CONFIRM: final domain] — placeholder from the brief */
  url: "https://mdhtechnologies.com",
  phone: "+251 911 472 074",
  phoneHref: "tel:+251911472074",
  /** Public address — Contact page, footer; the contact form delivers here unless CONTACT_TO is set */
  infoEmail: "info@mdhtechnologies.com",
  telegram: { handle: "@etlearninghub_bot", href: "https://t.me/etlearninghub_bot" },
  address: {
    short: "TM5 Tower, 2nd floor, Bole, Addis Ababa",
    lines: [
      "TM5 Tower, 2nd floor",
      "Airport Road, Bole",
      "Near Dembel City Center",
      "Addis Ababa, Ethiopia",
    ],
    plusCode: "XQX9+7R6",
    street: "TM5 Tower, 2nd floor, Airport Road, Bole",
    city: "Addis Ababa",
    country: "ET",
  },
  map: {
    embed: "https://www.google.com/maps?q=XQX9%2B7R6+Addis+Ababa&output=embed",
    link: "https://www.google.com/maps/search/?api=1&query=XQX9%2B7R6+Addis+Ababa",
  },
  product: {
    telegram: "https://t.me/etlearninghub_bot",
    web: "https://etlearninghub.adonay.tech",
  },
};


/* ── ET Learning Hub pictures (real screens; alt text from FACTS.md) ───── */

const pic = (name: string, alt: string, width: number, height: number): Picture => ({
  src: `/etlh/screens/${name}.webp`,
  alt,
  width,
  height,
});

export const pictures = {
  kgHome: pic("kg-home", "Kindergarten home with four learning paths and a sticker book", 900, 1231),
  kgMatch: pic("kg-match", "A matching game: apple to apple, star to star, joined by coloured lines", 780, 1190),
  kgQuestion: pic("kg-question", "An Amharic counting question: how many stars?", 900, 1948),
  kgStickers: pic("kg-stickers", "A child's sticker book with the first stickers collected", 780, 1250),
  fidel: pic("fidel", "Four letters of the Amharic alphabet on large cards", 780, 970),
  today: pic("today", "A Grade 8 student's plan for today", 900, 1546),
  todayAmharic: pic("today-amharic", "A Grade 4 student's plan for today, in Amharic", 900, 1438),
  lessons: pic("lessons", "Grade 8 subjects, each with its progress", 900, 1273),
  units: pic("units", "Grade 12 Maths units, with how often each appears in the national exam", 900, 1523),
  tutorChat: pic("tutor-chat", "Solomon, the AI tutor, asking a biology question", 652, 1020),
  labDam: pic("lab-dam", "A lab where the student runs a dam turbine to make 300 MW", 900, 1081),
  labGraph: pic("lab-graph", "A lab where the student matches a parabola", 900, 738),
  labBalance: pic("lab-balance", "A lab where the student balances hydrogen and oxygen to make water", 900, 823),
  labs: pic("labs", "A list of labs: Addis Micro-Grid, Friction Arena, Stoichiometry", 900, 502),
  games: pic("games", "Three games: Quick Match, Duel and Class Challenge", 900, 1000),
  puzzles: pic("puzzles", "A list of Grade 12 puzzles", 900, 1354),
  puzzleGrid: pic("puzzle-grid", "A solved number grid puzzle", 900, 1002),
  examQuestion: pic("exam-question", "A Grade 12 Maths exam question", 900, 1100),
  examAnswer: pic("exam-answer", "A wrong answer, followed by the working and why each other option is wrong", 900, 1485),
  examPapers: pic("exam-papers", "A list of past Grade 12 papers", 900, 1400),
  examWorking: {
    src: "/etlh/crops/exam-working.webp",
    alt: "The working, and why each other option is wrong",
    width: 824,
    height: 900,
  },
  examCountdown: pic("exam-countdown", "186 days to a Grade 8 regional exam", 900, 1154),
};

export const clips = {
  mathsMultiply: {
    src: "/etlh/clips/maths-multiply.mp4",
    poster: "/etlh/clips/maths-multiply-poster.webp",
    alt: "Blocks double from 1 to 8",
    width: 320,
    height: 320,
  },  biologyDna: {
    src: "/etlh/clips/biology-dna.mp4",
    poster: "/etlh/clips/biology-dna-poster.webp",
    alt: "The DNA double helix turns",
    width: 320,
    height: 320,
  },
  labGraph: {
    src: "/etlh/clips/lab-graph.mp4",
    poster: "/etlh/clips/lab-graph-start-poster.webp",
    alt: "A student's curve moves onto the dashed target",
    width: 720,
    height: 540,
  },
};

/** The lion cub is decorative: empty alt */
export const lion = { src: "/etlh/art/lion.svg", happy: "/etlh/art/lion-happy.svg" };


/* ── Words for every place. Everything below is from the content document. ── */

const learn = { label: "Start learning", href: company.product.web, external: true };
const telegram = { label: "Open in Telegram", href: company.product.telegram, external: true };
const sayHello = { label: "Say hello", href: "/contact" };

export const site = {
  /** The five places — the dock and the footer */
  nav: [
    { label: "Home", href: "/" },
    { label: "Learning Hub", href: "/learning-hub" },
    { label: "Services", href: "/services" },
    { label: "About us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  ui: {
    skipToContent: "Skip to content",
    placesLabel: "Places",
    opensNewTab: "(opens in a new tab)",
    gamesLabel: "Games and puzzles",
    /** The four things we build, under their icons */
    buildTiles: ["Websites", "Apps", "Systems", "AI helpers"],
    back: "Back",
  },

  /** On Google and when shared */
  meta: {
    home: {
      title: "MDH Technologies | Hard things, in small steps",
      description:
        "A tech company in Addis Ababa. We make ET Learning Hub, the learning app for Kindergarten to Grade 12, plus websites, apps and systems.",
    },
    learningHub: {
      title: "ET Learning Hub | Lessons, labs, games and exams",
      description:
        "Lessons, labs, games and exam practice with an AI tutor, for Ethiopian students from Kindergarten to Grade 12. Free to start.",
    },
    build: {
      title: "Services | MDH Technologies",
      description:
        "Websites, apps, school and business systems, and AI that saves time. Built in Addis Ababa, one small step at a time.",
    },
    company: {
      title: "About us | MDH Technologies",
      description:
        "Three siblings making hard things climbable. The story and the people behind MDH Technologies and ET Learning Hub.",
    },
    hello: {
      title: "Contact | MDH Technologies",
      description: "Visit us in Bole, Addis Ababa, call +251 911 472 074, or send a message.",
    },
  },

  /* ── Home ─────────────────────────────────────────────────────────────── */
  home: {
    opening: {
      headline: "Every hard thing has a first step.",
      body: "We’re MDH Technologies, a tech company in Addis Ababa. We turn hard things into small steps. Our biggest one so far is ET Learning Hub, the learning app for Kindergarten to Grade 12.",
      start: { label: "Start", href: company.product.web, external: true },
      tryStep: { label: "Try one step", href: "#try" },
      telegram: { label: "Open in Telegram", href: company.product.telegram, external: true },
    },

    lesson: {
      headline: "This looks hard. For about 30 seconds.",
      lead: "Don’t solve it yet. Break it first.",
      question: "2, 5, 8, 11, … What is the 10th number?",
      breakDown: "Break it down",
      steps: [
        {
          prompt: "Step one. How much is added each time?",
          choices: ["2", "3", "5"],
          answer: "3",
          yes: "Yes. 3 each time.",
          hint: "Not yet. Try this: what takes you from 2 to 5?",
        },
        {
          prompt: "Step two. How many jumps from the 1st number to the 10th?",
          choices: ["9", "10", "11"],
          answer: "9",
          yes: "Yes. 9 jumps.",
          hint: "Not yet. Try this: from the 1st number to the 2nd is one jump. From the 1st to the 3rd is two.",
        },
        {
          prompt: "Step three. Start at 2. Make 9 jumps of 3. Where do you land?",
          choices: ["27", "29", "32"],
          answer: "29",
          yes: "29. That’s the 10th number.",
          hint: "Not yet. Try this: work out 9 × 3, then add the 2 you started with.",
        },
      ],
      done: "You just climbed it. One hard question became three easy ones. That’s how we teach.",
      again: "Do it again",
      elsewhere: { label: "Climb something else", href: "/learning-hub" },
      stepLabel: "Step",
      choicesLabel: "Choices",
    },

    climb: {
      headline: "From first letter to final exam.",
      body: "Meet ET Learning Hub, one app that grows up with the student. It starts with a matching game and a friendly lion. It ends with real Grade 12 exam papers. In between, there is always a next step, and it is always a small one.",
      steps: [
        {
          name: "Kindergarten",
          title: "Big letters. Bright stickers. One lion.",
          body: "Little ones match, count, sort and meet their first letters, with a lion cub cheering them on. Every lesson is short enough for a small person’s patience.",
        },
        {
          name: "Lessons",
          title: "See it. Get it. Try it.",
          body: "Every section moves in three parts: watch, key points, check. One screen at a time, so nobody gets lost. Stuck? Ask Solomon, the AI tutor. He looks for the piece you’re missing and starts there.",
        },
        {
          name: "Labs",
          title: "Go on. Switch on the dam.",
          body: "Spin a turbine. Balance a reaction. Bend a curve into place. Not every school has a lab, so we put one in your pocket. And if it all goes wrong, nothing explodes.",
        },
        {
          name: "Games",
          title: "Challenge a friend. Learn by accident.",
          body: "Quick matches, friendly duels, and puzzles made from real lessons. It’s still studying. It just doesn’t feel like it.",
        },
        {
          name: "Exams",
          title: "Not just the answer. The reason.",
          body: "Practise with past Grade 6, 8 and 12 exam papers. See why the right answer is right, and why the others aren’t.",
        },
      ],
      explore: { label: "Explore ET Learning Hub", href: "/learning-hub" },
      openApp: { label: "Open the app", href: company.product.web, external: true },
      lab: {
        title: "Move the curve onto the dashed one",
        curveLabel: "Your curve and the target curve",
        widthLabel: "Move left or right",
        shiftLabel: "Move up or down",
        fits: "It fits.",
      },
      exam: {
        pickLabel: "Pick an answer",
        options: [
          { letter: "A", value: "4" },
          { letter: "B", value: "3.5" },
          { letter: "C", value: "4.5" },
          { letter: "D", value: "3" },
        ],
        correct: 3,
        right: "Yes. The answer is 3.",
        wrong: "Not yet. The answer is 3.",
      },
    },

    build: {
      headline: "We don’t stop at school.",
      body: "Some hard things aren’t homework. We also build websites, apps, school and business systems, and AI that saves time. Different problems, same trick: cut it small, then build it up.",
      cta: { label: "See what we build", href: "/services" },
    },
    company: {
      headline: "Three siblings. One stubborn idea.",
      body: "MDH Technologies is Mhreteabe, Dawit and Hemen Tesfaye. We believe nothing is too hard once you cut it small enough, and that where you live shouldn’t decide how far you get. So we make the steps.",
      cta: { label: "Meet us", href: "/about" },
    },
    closing: {
      headline: "What feels hard right now?",
      body: "Tell us. That’s our favourite kind of message.",
      cta: { label: "Say hello", href: "/contact" },
    },
  },

  /* ── ET Learning Hub ──────────────────────────────────────────────────── */
  learningHub: {
    opening: {
      headline: "Learning was always meant to be fun.",
      body: "ET Learning Hub turns Ethiopian school subjects into lessons, labs and games, with an AI tutor beside you. From Kindergarten to Grade 12, on the phone you already have.",
      start: learn,
      telegram,
      note: "Free to start. Nothing to install.",
    },
    whatItIs: {
      headline: "A whole school day, made of small steps.",
      paragraphs: [
        "A textbook gives you a page and hopes for the best. ET Learning Hub takes that same page and breaks it into ideas you can see, touch and try.",
        "It follows the units of the Ethiopian textbooks, so what you learn at night is what you need in the morning. But it doesn’t feel like a textbook. There are pictures instead of paragraphs, questions instead of lectures, and a tutor who never gets tired of “why?”",
        "Get something wrong, and you won’t see a big red cross and silence. You’ll see “Not yet”, a hint, and a smaller step to stand on.",
      ],
    },
    day: {
      headline: "Open. Learn. Done.",
      steps: [
        { title: "Open it.", body: "Today’s plan is already waiting. No wondering where to begin." },
        { title: "Take one small step.", body: "One idea, a few questions, and a clear yes or not yet." },
        { title: "Come back tomorrow.", body: "We’ll remember where you stopped, and what you found hard." },
      ],
    },
    who: {
      question: "Who are you?",
      people: [
        {
          choice: "I’m a student",
          headline: "Your next good mark starts small.",
          body: "Learn the idea, try it, then beat a friend at it. Run experiments. Solve puzzles. Practise with exam papers from past years. And ask Solomon the question you’re too shy to ask in class. He won’t laugh.",
          cta: learn,
          picture: "today",
        },
        {
          choice: "I’m a parent",
          headline: "Know how the week really went.",
          body: "“How was school?” “Fine.” We can do better than that. See how many days your child studied, how many questions they answered, and which topics need more practice. Your child taps Allow first, so nobody feels spied on. Then a short report reaches your Telegram every Friday.",
          cta: { label: "See your child’s week", href: `${company.product.web}/login/`, external: true },
          picture: "kgHome",
        },
        {
          choice: "I’m from a school",
          headline: "See what your classes find hard.",
          body: "Give every student a code. Teachers and directors see how their classes are doing, so the next lesson can start where it’s needed. We’ll set it up with you and stay close while you begin.",
          cta: { label: "Talk to us", href: "/contact" },
          picture: "units",
        },
      ],
    },
    grades: {
      headline: "Choose your grade",
      steps: [
        {
          name: "Kindergarten",
          short: "KG",
          body: "Six playful paths: fidel and stories, ABC and first words, numbers and shapes, puzzles and memory, nature and kindness, drawing and music. 72 short lessons, 96 stickers to collect, and one lion cub who thinks you’re doing great.",
          pictures: ["kgMatch", "kgQuestion", "kgStickers"],
        },
        {
          name: "Grades 1 to 4",
          short: "1–4",
          body: "First lessons in Amharic, full of pictures and things to tap. This part is young and growing: the first units are here, and more are on the way.",
          pictures: ["todayAmharic", "fidel"],
        },
        {
          name: "Grades 5 and 6",
          short: "5–6",
          body: "Lessons in Amharic, first labs and games. Grade 6 students can practise with past regional exam papers and full mock exams.",
          pictures: ["labDam", "games"],
        },
        {
          name: "Grades 7 and 8",
          short: "7–8",
          body: "Lessons in English, so the new language of school feels normal sooner. Labs, duels and puzzles. Grade 8 gets past papers, mock exams and a countdown to the big day.",
          pictures: ["lessons", "examCountdown"],
        },
        {
          name: "Grades 9 to 12",
          short: "9–12",
          body: "Maths, science and more, unit by unit, with labs you can run and puzzles that bite back. For Grade 12, years of national exam papers with a reason for every answer.",
          pictures: ["units", "examPapers", "puzzleGrid"],
        },
      ],
    },
    solomon: {
      headline: "Meet Solomon. He has all day.",
      paragraphs: [
        "Most of us have nodded in class and understood nothing. Solomon is for that moment.",
        "He doesn’t just hand you the answer. He asks a question. If that’s too hard, he asks a smaller one, until he finds the one idea that’s missing. Then he helps you build back up to the question you started with.",
        "He works in writing, inside the lesson, and he has never once sighed.",
      ],
      cta: { label: "Ask Solomon something", href: company.product.web, external: true },
    },
    labsAndGames: {
      headline: "Some things you have to poke.",
      paragraphs: [
        "You can read about a turbine, or you can turn one. In our labs, students from Grade 5 up change the water, the coils and the magnets, and watch the lights come on. They balance reactions until the scales sit level. They drag a curve until it fits.",
        "Then there are games: quick matches, duels with a friend, class challenges and puzzles for every mood. We don’t rank students against each other for life. We’d rather they beat yesterday.",
      ],
    },
    exams: {
      headline: "Exam day shouldn’t be a surprise.",
      body: "Past papers, mock exams, and the reason behind every answer. Pick wrong, and we’ll show you why it looked right.",
      numbers: [
        { value: "123", label: "past papers" },
        { value: "7,500+", label: "practice questions" },
        { value: "3", label: "exam grades: 6, 8 and 12" },
      ],
      cta: { label: "Try a question", href: company.product.web, external: true },
    },
    madeForHere: {
      headline: "Built for the phone in your pocket.",
      paragraphs: [
        "ET Learning Hub opens in a browser or inside Telegram, with nothing to install. It’s designed for small screens and slow data, because that’s what most of us have.",
        "Lessons come in Amharic and English. Menus speak Afaan Oromoo too.",
      ],
    },
    questions: {
      headline: "Questions",
      items: [
        { q: "Is it free?", a: "It’s free to start. Some lessons are open to everyone. To open the rest, choose a pass for your grade. Prices are in the app." },
        { q: "Do I need to install anything?", a: "No. Open it in your browser, or inside Telegram." },
        { q: "Does it follow the school curriculum?", a: "Yes. Lessons follow the units of the Ethiopian textbooks. ET Learning Hub is made by MDH Technologies. It isn’t a Ministry of Education app." },
        { q: "Will Solomon do my homework?", a: "Nice try. He’ll help you do it." },
        { q: "Does it promise a better exam result?", a: "No honest app can. What it gives you is good practice and clear reasons." },
      ],
    },
    closing: { headline: "One small step. Today.", start: learn, telegram },
  },

  /* ── Build with us ────────────────────────────────────────────────────── */
  build: {
    opening: {
      headline: "Bring us the hard part.",
      body: "Slow website? Messy records? An idea stuck in a notebook? We’ll break it down and build it up.",
    },
    sentence: {
      // "a"/"an" sits inside each choice, so "an app" reads right even without JavaScript
      before: "I need",
      middle: "for my",
      after: ".",
      needLabel: "What you need",
      forLabel: "Who it is for",
      needs: [
        { value: "website", label: "a website", shape: "window" },
        { value: "app", label: "an app", shape: "phone" },
        { value: "system", label: "a system", shape: "table" },
        { value: "smart helper", label: "a smart helper", shape: "bubble" },
        { value: "something", label: "something I can’t describe yet", shape: "stairs" },
      ],
      fors: [
        { value: "school", label: "school" },
        { value: "business", label: "business" },
        { value: "organisation", label: "organisation" },
        { value: "idea", label: "idea" },
      ],
      cta: "Let’s talk about it",
    },
    ourProduct: {
      headline: "Our best reference is our own product.",
      body: "Plenty of companies can build you something. Fewer have to live with it. We design, build and look after ET Learning Hub every day: the lessons, the app, the payments, the reports, the 11 p.m. surprises. So when we build for you, we already know what happens after launch.",
      cta: { label: "See ET Learning Hub", href: "/learning-hub" },
    },
    whatWeMake: {
      headline: "What we make",
      items: [
        { title: "Websites.", body: "A site people understand in five seconds, on any phone. It says what you do, looks like you, and loads before they give up. For schools, shops, offices and new ideas." },
        { title: "Apps.", body: "Web apps, phone apps and Telegram mini apps. We start with the one thing your users need most, and make it work beautifully. Then we add the second thing." },
        { title: "School and business systems.", body: "Students, staff, fees, stock and reports in one place. Goodbye, spreadsheet named “final final 2”." },
        { title: "AI that saves time.", body: "Reading documents, in Amharic too. Answering common questions. Sorting, checking and filling in. The boring part, done, so people can do the human part." },
        { title: "Care after launch.", body: "Software needs looking after. We fix what breaks, improve what people trip on, and tell you plainly when something isn’t worth doing." },
      ],
    },
    howItGoes: {
      headline: "Four steps. You’ll always know which one we’re on.",
      steps: [
        { title: "We talk.", body: "You tell us what’s hard. You don’t need a plan, and we won’t use words that need a dictionary." },
        { title: "We cut it small.", body: "We pick the first useful piece and agree on what it does, when it’s ready and what it costs." },
        { title: "You try it.", body: "Real people use it early. We watch where they trip, and fix that first." },
        { title: "We keep climbing.", body: "One piece at a time, until the job is done." },
      ],
    },
    questions: {
      headline: "Questions",
      items: [
        { q: "What will it cost?", a: "It depends on the size of the job. After we talk, you’ll get a clear estimate before we start." },
        { q: "I only have an idea. Is that enough?", a: "That’s plenty. Bring the problem. We’ll find the first step together." },
        { q: "I already have a website. Can you fix it?", a: "Often, yes. If starting again is better, we’ll say so and tell you why." },
        { q: "Where are you?", a: "Bole, Addis Ababa. Come by, or call us from anywhere." },
      ],
    },
    closing: { headline: "You don’t need a plan. Just a problem.", cta: sayHello },
  },

  /* ── Company ──────────────────────────────────────────────────────────── */
  company: {
    opening: {
      headline: "We make hard things climbable.",
      body: "MDH Technologies is a young tech company in Addis Ababa, started by three siblings who like a difficult problem.",
    },
    story: {
      headline: "It starts with a question.",
      question: "Why does learning feel so hard?",
      paragraphs: [
        "Often, it isn’t the student. It’s the size of the step. One idea goes missing in Grade 7, and by Grade 10 everything built on top of it wobbles. The student thinks, “I’m just not good at this.” They are. They’re standing on a gap.",
        "So we set out to find the gaps and fill them. We took big lessons and cut them into small ones. We added pictures, play, labs, and a patient tutor. We put it all on the phone people already carry. That became ET Learning Hub.",
        "Then we noticed something. The trick that works on algebra works on almost everything. A confusing website. A school drowning in paper. A business run from six notebooks. Cut it small, and it moves.",
        "That’s what we do now. Learning first, and everything else that’s harder than it should be.",
      ],
    },
    hereFor: [
      { label: "Our purpose.", text: "To make hard things simple enough for anyone to start." },
      { label: "Our vision.", text: "An Ethiopia where knowledge doesn’t depend on where you live or what you earn." },
      { label: "Our promise.", text: "We’ll leave it a little less hard than we found it." },
    ],
    beliefs: {
      headline: "Five blocks. Five beliefs.",
      items: [
        { word: "Hope.", line: "Hard today doesn’t mean hard forever. The next step is always there, even when you can’t see the top." },
        { word: "Second chances.", line: "One bad result isn’t the end of the story. In our lessons, “wrong” is spelled “not yet”." },
        { word: "Open doors.", line: "Where you live shouldn’t decide what you learn. A good lesson should fit on any phone." },
        { word: "Small steps.", line: "Big things are only small things, stacked." },
        { word: "Together.", line: "Nobody climbs alone. Not students, not teachers, not us." },
      ],
    },
    howWeWork: {
      headline: "How we work",
      items: [
        { title: "Simple first.", body: "If it needs a manual, we’re not finished." },
        { title: "Small pieces.", body: "We build in parts that fit together, so one can change without breaking the rest." },
        { title: "Real hands, early.", body: "We share it before it’s perfect. People tell us what perfect is." },
        { title: "Made for here.", body: "Small phones, slow data, our own languages. That’s not a limit. It’s the brief." },
      ],
    },
    mark: {
      headline: "Why blocks and a ball?",
      body: "The blocks are what we do: break hard things into small pieces. The stairs are what we hope: that anyone can climb, wherever they live. And the ball is you, almost at the top.",
    },
    team: {
      headline: "Small team. Tall stairs.",
      lead: "Three siblings, two countries, one big idea.",
      profileCta: "Read more",
    },
    inShort: {
      headline: "In short",
      rows: [
        { label: "Company", value: "MDH Technologies PLC" },
        { label: "Home", value: "Addis Ababa, Ethiopia" },
        { label: "Our product", value: "ET Learning Hub, for Kindergarten to Grade 12" },
        { label: "We also build", value: "Websites, apps, school and business systems, AI" },
        { label: "Founders", value: "Mhreteabe, Dawit and Hemen Tesfaye" },
      ],
      aboutTitle: "About MDH Technologies, in one paragraph",
      about:
        "MDH Technologies is a tech company in Addis Ababa that turns hard things into small steps. Its main product, ET Learning Hub, brings lessons, labs, games, exam practice and an AI tutor to Ethiopian students from Kindergarten to Grade 12, in the browser or inside Telegram. The company also builds websites, apps and systems. It was founded by three siblings: Mhreteabe, Dawit and Hemen Tesfaye.",
    },
    /** Founder pages: the CV details, under the introduction above */
    profile: {
      back: "The team",
      experience: "Experience",
      work: "Selected work",
      education: "Education",
      skills: "Skills",
      recognition: "Recognition",
      languages: "Languages",
      next: "Next founder",
    },
    members: [
        {
          slug: "mhreteabe",
          name: "Mhreteabe Tesfaye",
          initials: "MT",
          role: "Co-founder and CEO",
          location: "Addis Ababa",
          bio: "Mhreteabe builds the engine: the AI, the data and the parts of an app nobody sees. He studied in Finland, Italy and the Netherlands as an Erasmus Mundus scholar, and interned at Uber in Amsterdam. Then he came home to fix something harder. He asks “can it be simpler?” until it is.",
          links: [
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/mhreteabe-dula-4b0199216/",
              external: true,
            },
          ],
          profile: {
            headline: "Software Engineer · Data Analytics & AI",
            summary:
              "Software engineer working across backend development, applied AI and data analytics, with a focus on education technology. Focused on transparent, scalable systems for social impact.",
            highlights: ["Erasmus Mundus scholar", "Software engineer intern at Uber", "EdTech specialist"],
            experience: [
              {
                title: "Educational Technology Specialist",
                org: "Abenet Community School",
                place: "Addis Ababa · Hybrid",
                period: "Oct 2025 – Aug 2026",
                points: [
                  "Led the rollout of digital learning tools and learning-management workflows across school programmes.",
                  "Used learning analytics to improve engagement and track foundational skills.",
                ],
              },
              {
                title: "Software Engineer Intern",
                org: "Uber",
                place: "Amsterdam, Netherlands",
                period: "Feb 2025 – Aug 2025",
                points: [
                  "Built a generative-AI platform that automates incident postmortems and standardises reporting across teams.",
                  "Turned unstructured incident logs into actionable data.",
                ],
              },
              {
                title: "Python Developer (Capstone)",
                org: "Solita",
                place: "Lappeenranta, Finland",
                period: "Feb 2024 – Jun 2024",
                points: [
                  "Built a traceable ledger to monitor material flows and audit carbon emissions for CSRD compliance.",
                  "Secure REST APIs with Django REST Framework, containerised with Docker.",
                ],
              },
              {
                title: "Data Analyst",
                org: "ViVieb",
                place: "L'Aquila, Italy",
                period: "Oct 2023 – Jan 2024",
                points: ["Dashboards and automated pipelines for API health, performance and traffic."],
              },
            ],
            projects: [
              {
                name: "AI incident postmortems",
                summary: "Generative-AI documentation platform built during an internship at Uber.",
                tags: ["Generative AI", "Data"],
              },
              {
                name: "Carbon-tracking ledger",
                summary: "A traceable ledger for material flows and emissions, supporting CSRD reporting.",
                tags: ["Django REST", "Docker"],
              },
            ],
            education: [
              {
                degree: "MSc, Computer Science & Sustainable Software Engineering",
                school: "Erasmus Mundus Joint Master's",
                period: "2024 – present",
                note: "VU Amsterdam · LUT University · Università dell'Aquila",
              },
              {
                degree: "BSc, Computer Science",
                school: "HiLCoE School of Computer Science & Technology",
                period: "2018 – 2023",
                note: "Addis Ababa",
              },
            ],
            skills: [
              { group: "Engineering", items: ["Python", "Django REST Framework", "Node.js", "SQL", "REST APIs"] },
              { group: "Data & AI", items: ["Machine learning", "Generative AI", "TensorFlow", "Pandas", "Matplotlib"] },
              { group: "Infrastructure", items: ["Docker", "Git", "Google Cloud", "System architecture"] },
            ],
            recognition: [
              { title: "Deep Learning Specialization", detail: "DeepLearning.AI" },
              { title: "TensorFlow Developer Specialization", detail: "DeepLearning.AI" },
            ],
            languages: ["Amharic — native", "English — full professional"],
          },
        },
        {
          slug: "dawit",
          name: "Dawit Tesfaye",
          initials: "DT",
          role: "Co-founder, Engineering and Product",
          location: "Addis Ababa",
          bio: "Dawit builds what you see and tap. Before this he helped people beat stage fright in virtual reality, with an app that won first prize at the AR/VR Africa Hackathon in 2022. If a lesson feels like a game, that’s his fault.",
          links: [
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/dawit-tesfaye-a11471213/",
              external: true,
            },
          ],
          profile: {
            headline: "Full-Stack Developer · Django & React",
            summary:
              "Full-stack developer building secure, scalable web apps with Django, React and Tailwind CSS. Also brings VR development and web work for the education sector.",
            highlights: ["1st prize, AR/VR Africa Hackathon", "Shipped on Meta Quest", "Django + React"],
            experience: [
              {
                      title: "Full-Stack Developer",
                org: "Droongo System Solutions",
                period: "3 months",
                points: [],
              },
              {
                title: "Full-Stack Python Developer",
                org: "Self-employed",
                place: "Addis Ababa",
                period: "Feb 2022 – present",
                points: [
                  "REST APIs with Django REST Framework, feeding React and Tailwind CSS front ends.",
                  "Containerised back ends with Docker for consistent, deployment-ready environments.",
                ],
              },
              {
                title: "WordPress Developer & SEO",
                org: "Self-employed",
                place: "Addis Ababa",
                period: "Nov 2024 – present",
                points: [
                  "Websites for the education sector, designed around parents, students and staff.",
                  "Speed and search work that put local clients in Google's top five for local searches.",
                ],
              },
              {
                title: "Unity C# & VR Developer",
                org: "AWRA",
                place: "Addis Ababa",
                period: "Dec 2022 – Feb 2024",
                points: [
                  "VR exposure therapy for the fear of public speaking, released on the Meta Quest store and SideQuest.",
                  "Speech-to-text feedback, spatial audio and performance tuning for standalone headsets.",
                ],
              },
            ],
            projects: [
              {
                name: "AWRA",
                summary: "VR practice for people afraid of public speaking. Won first prize at the 2022 AR/VR Africa Hackathon.",
                tags: ["Unity", "C#", "VR"],
                link: { label: "Visit", href: "https://awra-web.vercel.app/", external: true },
              },
              {
                name: "EthioGig",
                summary: "Freelancer marketplace with identity checks, liveness detection, recommendations and disputes.",
                tags: ["Django", "React", "OpenCV"],
              },
              {
                name: "Instructor Evaluation",
                summary: "Final-year project at HiLCoE: structured feedback and exportable reports for faculty.",
                tags: ["Django", "MySQL"],
                link: { label: "Visit", href: "https://hilcoe.pythonanywhere.com/", external: true },
              },
              {
                name: "Blood Donation Manager",
                summary: "Donor screening, blood stock by type and hospital requests in one system.",
                tags: ["Django", "Bootstrap"],
              },
            ],
            education: [
              {
                degree: "BSc, Computer Science",
                school: "HiLCoE School of Computer Science & Technology",
                period: "2019 – 2024",
                note: "Addis Ababa",
              },
            ],
            skills: [
              { group: "Languages", items: ["Python", "JavaScript", "C#", "Java"] },
              { group: "Web", items: ["Django", "React", "Tailwind CSS", "Bootstrap", "WordPress"] },
              { group: "Data & tools", items: ["PostgreSQL", "MySQL", "Docker", "Git", "SEO"] },
            ],
            recognition: [
              { title: "1st prize — AR/VR Africa Hackathon 2022", detail: "Ethiopia" },
              { title: "AR/VR Africa Bootcamp 2023", detail: "Completed" },
              { title: "Programming in Python", detail: "Meta · 2024" },
              { title: "Back-End & Front-End Development", detail: "Meta · 2022–2023" },
            ],
            languages: ["Amharic — native", "English"],
          },
        },
        {
          slug: "hemen",
          name: "Hemen Tesfaye",
          initials: "HT",
          role: "Co-founder, Data and AI",
          location: "Messina, Italy",
          bio: "Hemen studies computer science and data analysis at the University of Messina. She asks our AI the awkward questions before you do, finds where it slips, and helps us make it better.",
          links: [],
          profile: {
            headline: "Computer Science & Data Analysis · AI Evaluation",
            summary:
              "Computer Science and Data Analysis student with a strong mathematical foundation and a knack for pattern recognition. Works closely with large language models — designing prompts, checking answers for accuracy and logic, and turning unstructured research into structured knowledge.",
            highlights: ["LLM evaluation", "Prompt engineering", "Data annotation"],
            experience: [
              {
                title: "Conversational AI & Prompt Engineering",
                org: "Self-directed",
                period: "2023 – present",
                points: [
                  "Designs and iterates multi-turn prompts to get specific, structured output from AI models across technical and creative domains.",
                  "Evaluates AI responses for factual accuracy, logical consistency and fit to the brief — independent model quality assurance.",
                ],
              },
              {
                title: "System Architecture & Workflow Design",
                org: "Self-directed project · Notion",
                period: "2025 – present",
                points: [
                  "Built an interconnected personal operating system in Notion to track deadlines, task hierarchies and behavioural data.",
                  "Designed relational databases that organise unstructured schedule data and reduce cognitive load.",
                ],
              },
              {
                title: "Independent Researcher & Data Synthesiser",
                org: "Self-directed",
                period: "2021 – present",
                points: [
                  "Multi-year deep dives into health, trichology and psychology, built into structured knowledge bases.",
                  "Cross-references multiple sources for factual accuracy, using tools such as NotebookLM.",
                ],
              },
            ],
            projects: [],
            education: [
              {
                degree: "BSc, Computer Science & Data Analysis",
                school: "University of Messina",
                period: "Expected 2028",
                note: "Messina, Italy",
              },
            ],
            skills: [
              { group: "AI & data", items: ["Prompt engineering", "LLM evaluation", "Data annotation", "Fact-checking"] },
              { group: "Maths & logic", items: ["Calculus", "Discrete mathematics", "Computational logic", "Data structures & algorithms"] },
              { group: "Tools", items: ["Notion", "NotebookLM"] },
            ],
            recognition: [],
            languages: ["Amharic — native", "English"],
          },
        },
      ] as TeamMemberData[],
  },

  /* ── Say hello ────────────────────────────────────────────────────────── */
  hello: {
    opening: { headline: "Say hello.", body: "Big idea, small question, or just curious. All welcome." },
    questions: {
      reason: {
        label: "What brings you here?",
        options: ["I’m a student or parent", "I’m from a school", "I have a project", "Something else"],
      },
      name: { label: "What should we call you?" },
      reply: { label: "Where can we reply?", hint: "Your email, or your phone if you prefer." },
      message: { label: "What feels hard right now?" },
    },
    back: "Back",
    next: "Next",
    send: "Send it",
    // Not in the content doc: the switch between the conversation and a plain form
    asForm: "Prefer a form? Show all the questions",
    asSteps: "One question at a time instead",
    sending: "Sending…",
    privacy: "We only use this to reply to you.",
    sent: "Got it, thank you. One of the founders will read this and write back.",
    failed: "That didn’t send. Your message is still here, so please try again, or email info@mdhtechnologies.com.",
    missing: "We need this one to write back to you.",
    badEmail: "That email doesn’t look right. Mind checking it?",
    // Not in the content doc: the same line, for a phone number
    badPhone: "That number doesn’t look right. Mind checking it?",
    progress: "Question {n} of {total}",
    findUs: {
      headline: "Or find us",
      call: "Call",
      email: "Email",
      visit: "Visit",
      visitText: "TM5 Tower, 2nd floor, Airport Road, Bole, near Dembel City Center, Addis Ababa",
      help: "Help with the app",
      helpText: "@etlearninghub_bot on Telegram",
      map: { label: "Find us on the map", href: company.map.link, external: true },
    },
  },

  /* ── Small words ──────────────────────────────────────────────────────── */
  footer: {
    line: "Hard things, in small steps.",
    contact: "TM5 Tower, Bole, Addis Ababa · +251 911 472 074 · info@mdhtechnologies.com",
    copyright: "© 2026 MDH Technologies PLC. Made in Addis Ababa.",
  },
  notFound: {
    headline: "Oops. Missed a step.",
    body: "This page isn’t here. Luckily, the stairs still are.",
    cta: { label: "Back to the start", href: "/" },
  },
};

export type Site = typeof site;
export type TeamMember = TeamMemberData;
export type PictureName = keyof typeof pictures;
