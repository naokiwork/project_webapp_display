/**
 * PROJECT DATA CONFIGURATION
 * 
 * This file contains all your project information.
 * Simply edit the projects array below to add, remove, or modify your projects.
 * 
 * INSTRUCTIONS:
 * 1. Replace the example projects with your own
 * 2. For each project, fill in the required fields (id, title, description, image, technologies)
 * 3. Optional fields can be omitted (githubUrl, liveUrl, featured, longDescription)
 * 4. Save the file and the changes will appear on your portfolio
 * 
 * IMAGE SETUP:
 * - Add your project images to the /public folder
 * - Reference them as "/your-image-name.jpg" in the image field
 * - Supported formats: .jpg, .jpeg, .png, .webp
 * - Recommended size: 800x600px or similar aspect ratio
 */

export interface Project {
  /** Unique identifier for the project (e.g., "1", "2", "project-name") */
  id: string;
  
  /** Project title displayed on the card */
  title: string;
  
  /** Short description (2-3 sentences) shown on the project card */
  description: string;
  
  /** Optional: Longer detailed description (currently not displayed, reserved for future use) */
  longDescription?: string;
  
  /** Image path relative to /public folder (e.g., "/my-project.jpg") */
  image: string;
  
  /** Array of technology names/tags (e.g., ["React", "TypeScript", "Node.js"]) */
  technologies: string[];
  
  /** Optional: GitHub repository URL */
  githubUrl?: string;
  
  /** Optional: Live demo/production URL */
  liveUrl?: string;
  
  /** Optional: Set to true to highlight as featured (currently all projects are shown) */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "xmas-hub",
    title: "Christmas Toy Box (App Hub)",
    description: "A portal that gathers all ten Christmas web apps in one place: decorate a tree, send an animated card, draw Secret Santa pairs, roll a snowman, solve a daily delivery puzzle, decorate a shared tree together, open an advent calendar, drop presents down chimneys, play handbells, and cut paper snowflakes. Filter by solo, group or daily play, and get a pick of the day.",
    longDescription: "Christmas Toy Box is a lightweight static hub for the ten Christmas apps. The app list lives in a single JavaScript array, so adding an app is one entry. Cards can be filtered by play style (solo, group, daily), a recommended app rotates by the Japan-time date, and a countdown switches to Christmas Eve and Christmas Day messages. On devices with a mouse, each card is wrapped in a gift ribbon that unties on hover; touch devices skip the ribbon so screenshots stay visible. Canvas snowfall respects prefers-reduced-motion, and card thumbnails are compressed JPEGs generated from each app's Open Graph image. Across all ten apps, every page links back to the hub, can be added to the home screen with its own icon and web app manifest, shares with absolute Open Graph and Twitter Card tags so LINE and X show previews, and tones down animation for reduced-motion users. A small shell script (tools/check.sh) checks all eleven live sites at once.",
    image: "/xmas-hub.png",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Canvas API",
      "Responsive Design",
      "Web App Manifest",
      "Open Graph",
      "Cloudflare Workers"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-hub",
    liveUrl: "https://xmas-hub.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-advent",
    title: "Christmas Advent Calendar",
    description: "Open one door a day from December 1 to 25. Each door holds a Christmas fact and a small mission for the day, and door 25 is a big double-size door. Opened doors are remembered on your device.",
    longDescription: "The advent calendar unlocks doors by the Japan-time date: during December only doors up to today can be opened, and tapping a locked door shakes it and shows how many days are left; outside December every door is open. The doors sit in a house-shaped CSS grid with dense packing so the big door 25 fits without gaps, and they swing open with a 3D rotateY transition. Opened days are saved in localStorage with a progress bar. A modal shows the day's emoji, fact and mission with a Web Audio chime and emoji confetti, and facts can be shared with the Web Share API or copied to the clipboard.",
    image: "/xmas-advent.png",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "CSS 3D Transforms",
      "Web Audio API",
      "localStorage",
      "Cloudflare Workers"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-advent",
    liveUrl: "https://xmas-advent.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-present-drop",
    title: "Present Drop",
    description: "Santa's sleigh flies over a snowy town. Tap at the right moment to drop a present into each chimney. A dead-center landing is a Perfect, and landing several in a row builds a combo. You have 20 presents per round.",
    longDescription: "Present Drop is a Canvas timing game. Houses are generated procedurally with chimneys on either side of the roof, and the town scrolls faster as you use up presents. Each present falls under gravity and is checked against the chimney mouth by tracking its previous position, so it cannot pass through at high speed; it can bounce off the rim, land on a roof or land in the snow. Delivered houses light their windows and puff smoke. Scores multiply with the combo, the best score is saved in localStorage, and results can be shared. All sounds are synthesized with the Web Audio API.",
    image: "/xmas-present-drop.png",
    technologies: [
      "HTML5 Canvas",
      "JavaScript",
      "Web Audio API",
      "localStorage",
      "Responsive Design",
      "Cloudflare Workers"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-present-drop",
    liveUrl: "https://xmas-present-drop.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-handbell",
    title: "Christmas Handbell Ensemble",
    description: "Tap nine colorful handbells to make music. Pick a carol and the next bell to ring lights up, so anyone can play Jingle Bells, Joy to the World or Silent Night. There is a demo mode that plays the song for you, and the bells also respond to the A–L keys.",
    longDescription: "Handbell Ensemble synthesizes every bell in real time with the Web Audio API, using slightly inharmonic partials with separate decay times and a compressor so chords stay clean. Bells are inline SVG that swing on tap and send out sparkles. Practice mode walks through each public-domain carol note by note: the target bell glows with a pulsing halo, wrong bells shake without advancing, and a scrolling strip shows past and upcoming notes. Finishing a song shows the time and number of mistakes. Demo mode plays the melody at the song's tempo, and the layout wraps the bells five and four on phones.",
    image: "/xmas-handbell.png",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "SVG",
      "Web Audio API",
      "Responsive Design",
      "Cloudflare Workers"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-handbell",
    liveUrl: "https://xmas-handbell.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-snowflake",
    title: "Paper Snowflake Maker",
    description: "Cut a folded wedge of paper with your finger, and the unfolded snowflake updates instantly. Use scissors to cut out shapes, punch round holes, undo, or let it make random cuts. Pick a background color and save your one-of-a-kind snowflake as a PNG.",
    longDescription: "The snowflake maker stores cuts in wedge coordinates and renders them with destination-out compositing onto a single 30-degree paper wedge. The finished snowflake is that wedge drawn twelve times, rotated six ways and mirrored, so every cut is reflected exactly as a real folded paper snowflake would be. Freehand loops become polygon cuts and taps become round holes; cuts across the fold lines join up when unfolded. A slowly spinning live preview sits beside the paper, and the result is rendered at 900x900 for PNG download or Web Share with an image file. Snipping and sparkle sounds are synthesized with the Web Audio API.",
    image: "/xmas-snowflake.png",
    technologies: [
      "HTML5 Canvas",
      "JavaScript",
      "Web Audio API",
      "Web Share API",
      "Responsive Design",
      "Cloudflare Workers"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-snowflake",
    liveUrl: "https://xmas-snowflake.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-secret-santa",
    title: "Secret Santa Gift Exchange Draw",
    description: "Enter everyone's names and get a private link for each participant. Opening it plays a shaking-gift and name-roulette animation, then reveals only who you are buying for. The organizer sees who has opened their link without ever seeing the pairings.",
    longDescription: "The Secret Santa draw runs on a Cloudflare Worker with Workers KV storage. Pairings are generated as a single shuffled cycle (Fisher-Yates), so nobody draws themselves and no two people simply swap. Each participant gets an unguessable token link, and the organizer gets a separate admin link with copy and LINE share buttons plus open-status tracking; admin keys are compared in constant time. HTMLRewriter personalizes the Open Graph tags so a LINE preview reads like a private invitation. Events expire automatically after 60 days. The reveal uses CSS animation, synthesized Web Audio sounds, and confetti.",
    image: "/xmas-secret-santa.png",
    technologies: [
      "Cloudflare Workers",
      "Workers KV",
      "HTMLRewriter",
      "JavaScript (ES Modules)",
      "CSS Animation",
      "Web Audio API",
      "Open Graph"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-secret-santa",
    liveUrl: "https://xmas-secret-santa.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-snowman",
    title: "Snowman Roller",
    description: "Drag a snowball across a snowy field to pick up snow and make it grow, leaving bare ground behind. Roll a body and a head, watch the head drop on with a wobbly bounce, then dress it up with hats, scarves and faces and save it as an image.",
    longDescription: "Snowman Roller is a Canvas game with no dependencies. The snow field is a depth grid that the ball consumes as it rolls, with an erase layer revealing the ground beneath and slowly refilling from falling snow. The ball's surface pattern rotates in 3D with Rodrigues' rotation formula so rolling looks real, and a spring-damper model drives the head drop and wobble. Rolling crunch sounds come from filtered noise in the Web Audio API. Finished snowmen are rendered to a high-resolution image for saving or sharing with the Web Share API.",
    image: "/xmas-snowman.png",
    technologies: [
      "HTML5",
      "Canvas API",
      "JavaScript",
      "Web Audio API",
      "Web Share API",
      "Pointer Events",
      "Cloudflare Workers"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-snowman",
    liveUrl: "https://xmas-snowman.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-santa-route",
    title: "Santa's Night Route",
    description: "A daily one-stroke puzzle: trace a path from Santa's sleigh through every house before dawn, without revisiting a roof or crossing the trees. The sky brightens as time runs out, and results are shared as spoiler-free emoji with a daily streak.",
    longDescription: "Santa's Night Route generates the same puzzle for everyone each day from a date-seeded PRNG (mulberry32). It builds a random self-avoiding path first, using Warnsdorff's heuristic with jitter, and turns every unvisited cell into a tree, so every board is guaranteed to be solvable. The board is SVG, with drag-to-draw input that supports backtracking, a dawn timer that blends the night sky into sunrise with CSS custom properties, a pentatonic note for each delivery, star ratings, streaks saved in localStorage, and a practice mode in three board sizes.",
    image: "/xmas-santa-route.png",
    technologies: [
      "SVG",
      "JavaScript",
      "Procedural Generation",
      "Seeded PRNG",
      "CSS Custom Properties",
      "Web Audio API",
      "Cloudflare Workers"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-santa-route",
    liveUrl: "https://xmas-santa-route.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-shared-tree",
    title: "Shared Christmas Tree",
    description: "Everyone viewing the page decorates the same tree in real time. Pick an ornament and color, tap the tree, and it appears on every visitor's screen instantly. Tap an ornament to see who hung it; the star glows brighter as the tree fills up.",
    longDescription: "The Shared Christmas Tree uses a single Cloudflare Durable Object with SQLite storage as the room, and clients connect over the WebSocket Hibernation API so idle connections cost almost nothing. The server validates ornament type, color and position against the tree's shape, rate-limits each visitor, keeps only the newest 300 ornaments, tracks the all-time total, and broadcasts additions, removals, online counts and milestone celebrations. The tree, ornaments and lights are drawn in SVG, with Canvas snowfall and pitch-by-height chimes from the Web Audio API.",
    image: "/xmas-shared-tree.png",
    technologies: [
      "Cloudflare Workers",
      "Durable Objects",
      "SQLite",
      "WebSockets",
      "SVG",
      "Canvas API",
      "Web Audio API"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-shared-tree",
    liveUrl: "https://xmas-shared-tree.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "xmas-card-maker",
    title: "Animated Christmas Card Maker",
    description: "Create an animated Christmas card in a few taps and send it over LINE. Recipients tap a sealed envelope, the flap opens, the card slides out, and the message types itself out to an original synthesized tune. Link previews show the recipient's name and the chosen design.",
    longDescription: "The Animated Christmas Card Maker lets users pick one of four animated SVG scenes (snowy town, fireplace room, starry tree, snowman), write a message, choose an envelope color, and share a link. All card data is encoded into the URL, so nothing is stored on a server. A Cloudflare Worker intercepts card links and rewrites the Open Graph tags with HTMLRewriter, so LINE and social apps show a personalized title and a design-specific preview image. The viewer features a staged envelope-opening animation in CSS, a typewriter message reveal, Canvas snowfall, and background music synthesized live with the Web Audio API. Preview images are generated automatically with headless Chrome.",
    image: "/xmas-card-maker.png",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript (ES Modules)",
      "SVG Animation",
      "Web Audio API",
      "Canvas API",
      "Cloudflare Workers",
      "HTMLRewriter",
      "Open Graph"
    ],
    liveUrl: "https://xmas-card.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "christmas-tree",
    title: "My Christmas Tree",
    description: "A playful, interactive Christmas web app where you decorate a tree, light the star and string lights, open presents for a holiday fortune, and share your creation via a URL. Features falling snow that piles up, synthesized bell sounds, and a mobile-first one-screen layout.",
    longDescription: "My Christmas Tree is a dependency-free static web app built with plain HTML, CSS, and JavaScript. The tree is drawn in SVG with drag-and-drop ornaments, the snowfall runs on Canvas with wind that follows the pointer and snow that accumulates on the ground, and all sounds are synthesized in real time with the Web Audio API. Decorations are saved to localStorage and can be shared as a compact URL hash, so friends open exactly the same tree. The layout adapts to phones in portrait and landscape with safe-area support, larger touch targets, and haptic feedback. It is deployed on Cloudflare Workers static assets with automatic builds from GitHub.",
    image: "/christmas-tree.png",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "SVG",
      "Canvas API",
      "Web Audio API",
      "Local Storage",
      "Cloudflare Workers"
    ],
    githubUrl: "https://github.com/naokiwork/xmas-tree",
    liveUrl: "https://xmas-tree.naokiondawork.workers.dev/",
    featured: true,
  },
  {
    id: "training-app",
    title: "Training App",
    description: "A progressive web app for tracking daily workouts and building consistency, featuring offline support, data persistence on device, and an intuitive UI.",
    longDescription: "The Training App is a client-side progressive web application designed for seamless workout tracking. It offers full offline capabilities, ensuring data remains persistent on the user's device without server interaction. The app focuses on a clear, intuitive user interface for logging exercises, tracking progress, and visualizing training contributions over time. Built with modern web technologies, it emphasizes performance, privacy, and user control over data.",
    image: "/training-app.png",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "PWA",
      "Offline-first",
      "Local Storage"
    ],
    liveUrl: "https://main-training-app.naokiondawork.workers.dev/?utm_source=ig&utm_medium=social&utm_content=link_in_bio",
    featured: true,
  },
  {
    id: "study-hour-calendar",
    title: "Study Hour Calendar",
    description: "A refined tool designed to help scholars visually track and manage their study time and learning progress. Features calendar view, achievement statistics, progress trends, CSV export, and bulk record management.",
    longDescription: "The Study Hour Calendar is a modern, practical full-stack project designed to visualize and analyze study time with a strong emphasis on performance, maintainability, and future scalability. It operates primarily as a client-side application using localStorage for simplicity and speed, while remaining backend-ready for future expansion. The application delivers a fast, intuitive calendar interface with robust data visualization and long-term maintainability.",
    image: "/study-hour-calendar.png",
    technologies: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Vitest",
      "ESLint"
    ],
    githubUrl: "https://github.com/naokiwork/idea7-school-tracker",
    liveUrl: "https://idea7-tau.vercel.app/",
    featured: true,
  },
  
  {
    id: "category-search",
    title: "Category Search",
    description: "A fully static, client-side quiz web app built for speed, privacy, and long-term maintainability. Features static site generation, modern UI with smooth animations, data visualization with Recharts, and elegant Japanese typography.",
    longDescription: "This application is a fully static, client-side quiz web app built with Next.js 14, React 18, and TypeScript. It uses Static Site Generation (SSG) for instant load speed, SEO friendliness, and CDN compatibility. All logic runs in the browser, ensuring complete user privacy and zero backend costs. The UI features Tailwind CSS for clean, responsive design and Framer Motion for smooth animations, with optimized Japanese serif font (Noto Serif JP) for a refined aesthetic.",
    image: "/category-search.png",
    technologies: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Recharts",
      "Noto Serif JP",
      "Cloudflare Pages"
    ],
    githubUrl: "https://github.com/naokiwork",
    liveUrl: "https://9e55ea38.my-category.pages.dev",
    featured: true,
  },
  
  {
    id: "habit-grid",
    title: "Habit Grid",
    description: "A modern, client-side habit tracking application designed with a strong emphasis on performance, type safety, UI quality, and long-term maintainability. Features React 18, Vite, Tailwind CSS, Radix UI, and shadcn/ui components.",
    longDescription: "HabitGrid is a modern, client-side habit tracking application built with React 18 + TypeScript for scalable, type-safe component architecture. It uses Vite for exceptionally fast development experience, Tailwind CSS + Radix UI + shadcn/ui for fully customizable and accessible UI, React Hook Form + Zod for performant form handling with strong validation, and date-fns/Recharts for lightweight date calculations and clear visualizations. The application emphasizes performance with tree-shakable dependencies, optimized builds, and fast global delivery via Cloudflare Pages.",
    image: "/habit-grid.png",
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Radix UI",
      "shadcn/ui",
      "React Hook Form",
      "Zod",
      "date-fns",
      "Recharts",
      "ESLint",
      "TypeScript ESLint"
    ],
    githubUrl: "https://github.com/naokiwork/habit-tracker-101",
    liveUrl: "https://bb6088ac.habitgrid-7h8.pages.dev",
    featured: true,
  },
  
  {
    id: "stock-prediction-app",
    title: "Stock Prediction App",
    description: "A web-based application that leverages AI to forecast future prices of stocks, indices, and commodities. Combines historical market data with real-time news analysis to provide price predictions up to six months ahead with clear reasoning and visual explanations.",
    longDescription: "Stock Prediction App is a full-stack AI application that demonstrates full-stack AI application design, integration of financial data APIs, and explainable AI in a real-world domain. The frontend (Next.js) runs on Cloudflare Pages and communicates via HTTPS with a FastAPI backend deployed on Google Cloud Run. The backend aggregates market price data from yfinance, news data from NewsAPI, and AI-driven analysis and forecasting via OpenAI. The processed results are returned to the frontend and displayed through interactive charts and explanatory cards. Key features include AI-based price prediction using historical trends and news sentiment, interactive data visualization, explainable AI output with natural-language reasoning, real-time data integration, responsive UI, and browser notifications for significant price movements.",
    image: "/stock-prediction-app.png",
    technologies: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Radix UI",
      "Python 3.11+",
      "FastAPI",
      "OpenAI API",
      "yfinance",
      "NewsAPI",
      "Docker",
      "Google Cloud Run",
      "Cloudflare Pages"
    ],
    githubUrl: "https://github.com/naokiwork",
    liveUrl: "https://f8db7d78.stock-prediction-frontend.pages.dev/",
    featured: true,
  },
];
