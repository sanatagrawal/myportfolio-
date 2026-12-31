  // ===== YOUR ACHIEVEMENTS =====
  // Long text uses backticks (`) so line-wrapping can't break the file.
// Entries show up in this order, grouped by "category".
//
// Optional fields (leave them out until you have them; nothing shows if they're missing):
//   story:   `A short anecdote in your own words.`       -> shown under the main text
//   oops:    `What went wrong / what took 5 tries.`      -> shown as a handwritten note
//   mistakes: [{ title, text: [...] }]  -> collapsible "Mistakes" section, only on the full story page
//   more:    [`Extra paragraph`, ...]                    -> only on the "Full story" page
//   process: ["images/process/camper-1.jpg", ...]       -> an "in progress" photo strip
//            a video goes in the same list as { video: "videos/clip.mp4", poster: "videos/clip-poster.jpg" }
//   links:   [{ label: "Text", href: "page.html" }]   -> links under the text
//   galleryMix: [{ at: 7, src: "photo.jpg" }, { at: 16, video: "clip.mp4", poster: "clip-poster.jpg" }]
//            -> extra photos or videos mixed into the full story gallery. "at" is the spot (1 = first).
//   buildLog: [{ title: "Name", text: [`Paragraph`, ...], images: [same kinds of items as process] }, ...]
//            -> numbered entries, only on the "Full story" page. "title" can be left out. Add a paragraph by adding it to "text".
//            buildLogTitle: "..." sets the heading. The log and each entry open and close when clicked.
//   clips:   [{ label: "teentaal theka", src: "sounds/tabla/teentaal-theka.mp3" }, ...]
//            src can also be a list of files: each click plays the next one.
//            -> play buttons under the text. Until the audio file exists, the button says "recording coming soon".
  const achievements = [
    {
      id: "miniature-design",
      category: "Things I build",
      title: "Miniature Design",
      role: "Builder & Artist",
      dates: "7+ years",
      image: "images/achievements/miniatures.jpg",
      effect: "parts",
      hint: "click for a surprise",
      photos: ["images/thumbs/miniatures-20.jpg", "images/thumbs/miniatures-11.jpg", "images/thumbs/miniatures-9.jpg", "images/thumbs/miniatures-airport.jpg", "images/thumbs/miniatures-19.jpg", "images/thumbs/miniatures-15.jpg"],
      stripMax: 6,
      galleryMix: [
        { at: 7, src: "images/achievements/miniatures-airport.jpg" },
        { at: 16, video: "videos/miniatures-jetbridges.mp4", poster: "videos/miniatures-jetbridges-poster.jpg" },
      ],
      summary: `7+ years building intricate, functional miniatures from household materials.`,
      long: `For over seven years I have designed and built miniatures entirely from household materials, such as cardboard, cardstock, recycled bottle caps, acrylic paint, tinfoil, q-tips, and some ingenuity. Some of my projects include:`,
      details: [
        `A working camper van (moves, extending staircase, storage compartments).`,
        `Two large, detailed houses and a stand-alone home-office diorama.`,
        `Functional miniature reclining sofas.`,
        `Clay religious pieces (Ganesha, Meerabai).`,
        `A miniature airport complete with jetbridges.`,
      ],
      story: `The build I’m proudest of is probably my second, modern miniature house. Sure, it’s a little rough and ready in some places and needs renovations, but some parts of it turned out so good that I’m honestly shocked. My favorite is the two balconies on the back of the house. They took a lot of effort, but they were worth it!`,
      more: [
        `A lot of household objects have turned out to be the perfect part for something. Clear bottle caps and beads make great lamp shades and lamp bodies. An old bedsheet was perfect for upholstering mini cushions. Q-tips twist into curved sink faucets without snapping. And my favorite: half of a Kinder Joy egg, painted white, became an ornate bathtub.`,
        `Plenty of stuff has had to be rebuilt, too. On one house I ripped out all the flooring, furniture, and even the kitchen and stairs on the main level to do a complete renovation.`,
      ],
      process: ["images/process/miniatures-house2-1.jpg", "images/process/miniatures-house2-2.jpg", "images/process/miniatures-house2-3.jpg", "images/process/miniatures-chessboard.jpg", { video: "videos/miniatures-3d-model.mp4", poster: "videos/miniatures-3d-model-poster.jpg" }, "images/process/miniatures-plywood-1.jpg", "images/process/miniatures-plywood-2.jpg", { video: "videos/miniatures-sliding-doors.mp4", poster: "videos/miniatures-sliding-doors-poster.jpg" }],
      links: [{ label: "See renders of the Sustainable Tiny Home", href: "renders/index.html" }],
      mistakes: [
        {
          title: "Miniature House 2",
          text: [
            `I tried to build a garage door on a rail that would slide up into the ceiling like a real one. It ended up janky and completely ineffective. I think it was because it was made out of some really flimsy balsawood, and the door wasn’t even really connected to the mechanism.`,
          ],
        },
        {
          title: "Sustainable Tiny House",
          text: [
            `When installing the external wall of the house, I glued some of them backwards by accident (because I wasn’t paying enough attention). This was an issue because the whole roof system of the house has a tilt (the back is 4 inches tall, the front is <span class="num">4 1/8</span> inches tall) to account for hypothetical water drainage. So, I had to pry the wrong walls off, scrape off the glue, and retry. It took a long time.`,
            `When I was gluing down the floors in the house and leveling them, I tried using Elmer’s School Glue because I figured using hot glue would leave uneven ridges and add height (this has happened to me in the past). So, I glued all the floors down with that glue. After about 10 minutes, the glue started to fail and the tiles and wood began to peel up. This was SO annoying because everything was wedged in super tight, so I had to pry everything out and use hot glue.`,
            `I installed the back door of the house before I installed the floor. The door touches the bare plywood subfloor. However, the floor tiles are <span class="num">1/32</span> inches thick, so they would block the door completely from swinging. To fix this, I simply didn’t put any floor down in the door's swing path; I instead painted the subfloor grey to make it look like bare concrete. This works not only because I imagined that someone wouldn’t want to tramp mud and dirt onto their beautiful checkered tiles, but also because raw concrete is super trendy right now in sleek, modern homes.`,
            `When I was installing the first bathroom sliding door (the one that goes from the bathroom to the bedroom), I had already installed two other sliding doors, so I really thought that I had it down. I created the cavity and tested the sliding door before installing it. After I put it down, I went to push the door open gently and it didn’t budge. Turns out, I had accidentally left way too much glue residue in the door’s path, and now it wasn’t moving super smooth. I had to move it in and out several times and use my knife to get rid of some of that glue to improve its function.`,
          ],
        },
      ],
      buildLogTitle: "Build log: Sustainable Tiny Home",
      buildLog: [
        {
          title: "The Beginning",
          text: [`Today I had the idea to make a miniature tiny house as a small personal project. I was renovating my second miniature house, but looking at how much had to be fixed made me feel pretty overwhelmed. So, I decided to start a small new project first to get myself in the zone. I found a floor plan online to base my house off of, and then I used a 12x12 inch <span class="num">1/36</span> inch thickness sheet of basswood for the base. I scaled down the whole house to fit these exact dimensions; it made for some fractions, but luckily my ruler had the adequate markings. I decided to make the walls <span class="num">1/4</span> of an inch thick and I used a stud-like technique. By the end of the day (2 AM), I had framed and put up three out of the four walls. I added a slight ramp; the back of the house is 4 inches tall while the front is <span class="num">4 1/8</span> inches tall; this is to allow rainwater to hypothetically drain off of a flat roof. At this scale, the tilt wouldn’t be visible from the ground level.`],
          images: ["images/process/tiny-home-start-1.jpg", "images/process/tiny-home-start-2.jpg", "images/process/tiny-home-start-3.jpg", "images/process/tiny-home-start-4.jpg", "images/process/tiny-home-start-5.jpg"],
        },
        {
          title: "Renders and Doors",
          text: [`Today, I finished framing and putting up the last and fourth external wall, which happens to be the facade of the home. I then got into creating the internal walls, dividing the kitchen, bedroom, bathroom, and mudroom. I also installed the back door and ensured that it swung properly. I also designed a system where the rest of the doors in the house slide into the walls. This was a pretty simple mechanism; I just had to leave a cavity in the wall around the doors without studs or glue residue. Most of the doors were designed this way, which not only saves space but also makes this home hypothetically wheelchair accessible. I also created some <span class="num">3D</span> renders of the house today and iterated on them; <a href="renders/index.html">they’re linked here too</a>.`],
          images: [{ video: "videos/miniatures-3d-model.mp4", poster: "videos/miniatures-3d-model-poster.jpg" }, "images/process/miniatures-plywood-1.jpg", "images/process/miniatures-plywood-2.jpg", { video: "videos/miniatures-sliding-doors.mp4", poster: "videos/miniatures-sliding-doors-poster.jpg" }, "images/process/tiny-home-doors-1.jpg", "images/process/tiny-home-doors-2.jpg"],
        },
        {
          title: "Flooring Day",
          text: [`Today I finished installing all of the flooring in the house. It consists of two types: the classic black and white checkerboard tiles and regular dark-stain hardwood. They’re both made of basswood. I had a slight hiccup with the tile in the mudroom; I accidentally cut it about <span class="num">1/4</span> inch too short, which led to it not being aligned. That was pretty annoying, but I found a solution that only involved a few extra measurements and a few extra cuts; it was adding a thin strip of tile to fill the gap. I had these floors in ginormous sheets that I had made for an earlier project (I decided to sacrifice that project and use the floors for this one instead). When I finished the floors, I was able to finish the shower in the bathroom as well, using green subway tiles (I love the way it turned out). Finally, I had another hiccup where the tiles, being <span class="num">1/32</span> inches thick, were blocking the back door from swinging fully. So, I simply didn’t tile the floor in its swing radius and painted it grey to simulate concrete.`],
          images: ["images/process/tiny-home-floors-1.jpg", "images/process/tiny-home-floors-2.jpg", "images/process/tiny-home-floors-3.jpg", "images/process/tiny-home-floors-4.jpg"],
        },
      ],
      gallery: ["images/achievements/miniatures-1.jpg", "images/achievements/miniatures-2.jpg", "images/achievements/miniatures-3.jpg"],
    },
    {
      id: "teachme-ai",
      category: "Things I build",
      title: "TeachMe.AI",
      role: "Co-creator & Co-developer",
      dates: "2026",
      image: "images/achievements/teachme.jpg",
      summary: `A browser-based 'learn by teaching' app with an in-browser AI.`,
      long: `TeachMe.AI is a browser-based learn-by-teaching app that I and a few friends built; you teach an AI student that asks questions and grades your explanations. It runs a large language model entirely in the browser 
  using WebLLM and WebGPU.`,
      details: [
        `Browser-based learn-by-teaching app with an in-browser AI student ( via WebLLM and WebGPU).`,
        `Runs fully client-side (no backend or API keys).`,
        `Submitted to the Congressional App Challenge (awaiting scoring), with a public GitHub repo and demo video.`,
      ],
      story: `I laughed out loud at some of the things the AI student did. I was at my dining room table with my friend, coding and testing, when the student suddenly started speaking Portuguese. I’d been asking it about Portuguese trade routes as a practice question for the AP World History student. That’s how we found out the model could speak different languages.`,
      oops: `Every time we upgraded the AI model, the UI did something weird, and every time we changed the UI too much, the AI got less intuitive.`,
      more: [
        `We came up with the idea in a library brainstorming session. Apps that teach you already exist, but there aren’t many where you’re the one doing the teaching. And teaching is the best way to learn something, so the idea came together.`,
        `The hardest technical problem was getting the UI and the AI model to work together without restricting each other. Getting everything to cooperate was hard.`,
      ],
      gallery: ["images/achievements/teachme-1.jpg", "images/achievements/teachme-2.jpg"],
      video: { src: "videos/teachme-demo.mp4", poster: "videos/teachme-demo-poster.jpg" },
    },
    {
      id: "hindustani-music",
      category: "Things I play",
      title: "Hindustani Classical Instrumentalist",
      role: "Tabla player",
      dates: "Sep 2019 – Present",
      image: "images/achievements/music.jpg",
      effect: "tabla",
      hint: "click to hear my instrument",
      photos: ["images/thumbs/music.jpg", "images/thumbs/music-5.jpg", "images/thumbs/music-1.jpg", "images/thumbs/music-6.jpg", "images/thumbs/music-4.jpg", "images/thumbs/music-7.jpg", "images/thumbs/music-8.jpg"],
      stripMax: 8,
      video: { src: "videos/tabla-session.mp4", poster: "videos/tabla-session-poster.jpg" },
      summary: `12+ concerts across Chicagoland; 1st-4th year Prayag Sangeet Samiti diplomas, all with distinction.`,
      long: `I have trained in Hindustani classical instrumental music for years and perform regularly across the Chicagoland area, including at charity concerts, Guru Poornima and holiday events, temple bhajan sessions, and 
  baithaks alongside Kathak dance. Our charity concerts raised funds for Ashavari (Pandit Swapan Chaudhuri's digital tabla library) and for a new temple for the Odisa Association. Additionally, I hold 1st through 4th year diplomas from the Prayag Sangeet Samiti syllabus.`,
      details: [
        `Performed at 12+ concerts around Chicagoland, including 2+ charity concerts.`,
        `Guru Poornima + holiday events, temple bhajan sessions, and baithaks with Kathak dance.`,
        `1st-4th year Prayag Sangeet Samiti diploma holder (3rd & 4th year via I-RADHA Kathak School Chicago).`,
        `1st year (2022): first division with distinction, theory + practical (PSS).`,
        `2nd year (2023): first division with distinction, theory + practical (PSS).`,
        `3rd year (2025): first division with distinction, theory + practical (IRADHA).`,
        `4th year (2026): awaiting scoring (IRADHA).`,
      ],
      story: `One of my favorite performances was at the National India Hub in Schaumburg, Illinois. The audience was attentive, I had prepared a lot, and I played really well. I also loved the format: my tabla learning partner and I went back and forth between playing together as a duet and doing short solos.`,
      more: [
        `The compositions I love playing most are parans, kamalis, and farmaishis. Parans are powerful, and their bol patterns are super catchy and fun to play. Kamalis and farmaishis are mathematical compositions that build a lot of rhythmic tension toward landing on the sam, with loud, complex bols.`,
        `My guru has taught me the importance of preparation, both in ability and mentally. Being prepared is one of the best things you can do for yourself in anything. I’ve learned that through practical exams and performances.`,
      ],
      gallery: ["images/achievements/music-1.jpg", "images/achievements/music-2.jpg", "images/achievements/music-3.jpg"],
      clips: [
        { label: "hear a bol", src: [
          "sounds/tabla/bols/bol-01.mp3",
          "sounds/tabla/bols/bol-02.mp3",
          "sounds/tabla/bols/bol-03.mp3",
          "sounds/tabla/bols/bol-04.mp3",
          "sounds/tabla/bols/bol-05.mp3",
          "sounds/tabla/bols/bol-06.mp3",
          "sounds/tabla/bols/bol-07.mp3",
          "sounds/tabla/bols/bol-08.mp3",
          "sounds/tabla/bols/bol-09.mp3",
          "sounds/tabla/bols/bol-10.mp3",
          "sounds/tabla/bols/bol-11.mp3",
          "sounds/tabla/bols/bol-12.mp3",
          "sounds/tabla/bols/bol-13.mp3",
        ] },
        { label: "teentaal theka", src: "sounds/tabla/teentaal-theka.mp3?v=2" },
        { label: "pancham sawari theka", src: "sounds/tabla/pancham-sawari-theka.mp3?v=2" },
        { label: "a short paran", src: "sounds/tabla/short-paran.mp3?v=2" },
      ],
    },
    {
      id: "symphony-orchestra",
      category: "Things I play",
      title: "Symphony Orchestra",
      role: "Social Media Manager & 1st Violin",
      dates: "Aug 2026 – Present",
      image: "images/achievements/orchestra.jpg",
      photos: ["images/thumbs/orchestra.jpg"],
      summary: `Run the Instagram for VHHS's top orchestra: 230K+ views, 16K+ likes, and I play 1st violin.`,
      long: `I co-manage the Instagram presence for Symphony Orchestra, the highest-level ensemble at Vernon Hills High School, creating reels, posts, and flyers that promote concerts and build awareness. Our content 
  has reached over 230,000 views and 16,000 likes. I also currently play first violin in the ensemble.`,
      details: [
        `Manage Instagram for Symphony Orchestra, the highest-level orchestra at VHHS.`,
        `Create engaging reels, posts, and flyers to promote events and awareness.`,
        `1st violin / outside.`,
        `230,000+ views on Instagram.`,
        `16,000+ likes.`,
      ],
      story: `That one reel we posted took off, probably because it had a trending audio. But more than that, I think it was a pretty neat and hilarious concept too.`,
      gallery: ["images/achievements/orchestra-1.jpg", "images/achievements/orchestra-2.jpg"],
      clips: [
        { label: "a short etude", src: "sounds/orchestra/short-etude.mp3" },
        { label: "a short clip of a performance", src: "sounds/orchestra/performance-clip.mp3" },
      ],
    },
    {
      id: "science-olympiad",
      category: "Things I compete in",
      title: "Science Olympiad",
      role: "Division B & C Competitor",
      dates: "2022 – Present",
      image: "images/achievements/scioly.jpg",
      effect: "cipher",
      photos: ["images/thumbs/scioly.jpg", "images/thumbs/scioly-1.jpg", "images/thumbs/scioly-12.jpg", "images/thumbs/scioly-9.jpg", "images/thumbs/scioly-4.jpg", "images/thumbs/scioly-10.jpg"],
      summary: `State medalist division B (Codebusters); frequent invitational & regional medalist in Hovercraft and Experimental Design.`,
      long: `I compete in Science Olympiad in Division C in Hovercraft, Codebusters, and Experimental Design. I medal regularly at invitationals and regionals across the Chicagoland area and am a state 
  medalist, having placed 5th in Codebusters (Division B).`,
      details: [
        `Events: Hovercraft, Codebusters, Experimental Design.`,
        `Medal regularly at invitationals + regionals: Palatine HS, Libertyville HS, Northwestern University, McHenry County College, Crystal Lake Central HS.`,
        `State medalist (5th place) - Codebusters, Division B.`,
        `Palatine 2026: Hovercraft, 2nd place.`,
        `Palatine 2025: Experimental Design, 4th place.`,
        `Crystal Lake (Jan 2026): Experimental Design, 4th place.`,
        `Libertyville (Feb 2026): Experimental Design, 2nd place.`,
        `McHenry Regional: several medals.`,
      ],
      story: `At Palatine 2026, I was almost done solving an aristocrat that would’ve given us a few hundred extra points. I was literally four letters away from finishing when they called time. Kind of a bruh moment. Something similar happened at Neuqua Valley 2026 too.`,
      oops: `Last year our hovercraft was super janky and barely even moved, since it was a new event and we were completely inexperienced. After a whole bunch of experimentation and learning, (mainly from several failures) we came up with a drastically better design for this year. That combined with hours of testing and analysis has really upped our performance.`,
      more: [
        `One of our biggest issues during hovercraft data collection is that the track isn’t always level. We constantly have to get down, measure, and realign it with thin pieces of wood and levels, because even slight hills can really skew our data.`,
        `In Codebusters, my favorite cipher types are aristocrats and patristocrats, and those are the ones I focus on at competitions.`,
      ],
      gallery: ["images/achievements/scioly-1.jpg", "images/achievements/scioly-2.jpg"],
    },
    {
      id: "math-team",
      category: "Things I compete in",
      title: "Math Team",
      role: "Competitor",
      dates: "2022 – Present",
      image: "images/achievements/mathteam.jpg",
      summary: `State qualifier with regular top-3 team finishes at NSML competitions.`,
      long: `I am a member of the school math team and was a state team qualifier. I attend weekly practices and compete in NSML competitions, where our team regularly places in the top three.`,
      details: [
        `State qualifier.`,
        `Weekly practices and NSML competitions.`,
        `Regularly place in the top 3 as a team.`,
      ],
      gallery: ["images/achievements/mathteam-1.jpg"],
    },
    {
      // TODO: fill in role, dates, text, and photos
      id: "bpa",
      category: "Things I compete in",
      title: "BPA (Business Professionals of America)",
      role: "Competitor",
      dates: "",
      summary: `Details coming soon.`,
      long: `Details coming soon.`,
      details: [],
      gallery: [],
    },
    {
      id: "mit-zero-robotics",
      category: "Things I help run",
      title: "MIT Zero Robotics",
      role: "Mentor & Team Member",
      dates: "Jun – Aug 2026",
      effect: "rocket",
      hint: "click here!",
      image: "images/achievements/zerorobotics.jpg",
      photos: ["images/thumbs/zerorobotics.jpg", "images/thumbs/zerorobotics-1.jpg", "images/thumbs/zerorobotics-2.jpg", "images/thumbs/zerorobotics-3.jpg", "images/thumbs/zerorobotics-4.jpg", "images/thumbs/zerorobotics-5.jpg", "images/thumbs/zerorobotics-6.jpg"],
      stripMax: 8,
      summary: `Helped launch a VH chapter, taught 15 kids to code, and won Best Video nationally.`,
      long: `I was a part of a team that led the creation of an MIT Zero Robotics chapter in Vernon Hills. I helped teach 15 children block-coding basics and coding exploration in a local library along with ASTROBEE gameplay rules and strategy, plus a brief 
  introduction to C++. Our team won Best Video at the national MIT Zero Robotics competition.`,
      details: [
        `Helped bring a successful MIT Zero Robotics program to Vernon Hills during the summer of 2026.`,
        `Taught ~15 children block-coding basics, coding exploration, and ASTROBEE strategy in a local library.`,
        `Promoted individual exploration and code development.`,
        `Won Best Video at the national MIT Zero Robotics competition (my editing).`,
      ],
      story: `Teaching 15 kids to code honestly wasn’t that bad. I made our first lessons as step-by-step slide decks, with lots of pauses for questions and walking around to check on everyone. My favorite part: after a few sessions, some of the kids got up in front of the class to present their Astrobee code and explain it fully.`,
      more: [
        `The Best Video idea was a mix of the mentors’ and the kids’. The kids were probably more creative, but we mentors helped bring the vision to life with suggestions and iteration. We recorded during one of our routine meetings, and I got a lot of advice while editing too.`,
      ],
      gallery: ["images/achievements/zerorobotics-1.jpg", "images/achievements/zerorobotics-2.jpg"],
    },
    {
      id: "ramayan-volunteer",
      category: "Things I help run",
      title: "Ramayan Youth Volunteer",
      role: "Volunteer & Choreographer",
      dates: "Aug 2023 – Present (yearly)",
      image: "images/achievements/ramayan.jpg",
      photos: ["images/thumbs/ramayan.jpg", "images/thumbs/ramayan-2.jpg", "images/thumbs/ramayan-1.jpg", "images/thumbs/ramayan-4.jpg"],
      summary: `Choreograph and teach Ramayan dances to 10-15 kids each year at the Hindu Mandir of Lake County.`,
      long: `Each year at the Hindu Mandir of Lake County, I volunteer with the Ramayan youth program; it's usually around eight weeks a year, four hours a week. I help to choreograph and teach dances to several children depicting scenes from 
  the Hindu Epic Ramayan, including Sita Swayamvara, Sita Haran, and Kumbhakaran. I also handle backstage work, setup, costumes, props, logistics, and stage management.`,
      details: [
        `Annually, 8 weeks a year, 4 hours/week.`,
        `Choreographed and taught dances to several children (Sita Swayamvara, Sita Haran, Kumbhakaran).`,
        `Backstage work, setup, snack distribution, costume + prop management, logistics, and stage management.`,
        `Narration + logistics for show day.`,
      ],
      story: `We volunteers were in the Ramayan play as kids ourselves, so we know the dances and songs by heart. The hard part is getting little kids to cooperate and understand what a scene is supposed to be. The hardest was definitely scene 14, Kumbhakaran, because the kids were so tiny that teaching them to dance was a constant struggle.`,
      oops: `We had to search the whole temple for a missing actor playing one of the Queens, and then her costume fell off 30 seconds before she went on.`,
      more: [
        `There have been a lot of show-day disasters. This year the forest backdrop kept falling while we were running super short on time.`,
      ],
      gallery: ["images/achievements/ramayan-1.jpg", "images/achievements/ramayan-2.jpg"],
    },
    {
      id: "uchicago-scioly",
      category: "Things I help run",
      title: "Science Olympiad Div. B Volunteer",
      role: "Event Proctor",
      dates: "Jan 2026 – Present (yearly)",
      image: "images/achievements/uchicago.jpg",
      photos: ["images/thumbs/uchicago.jpg", "images/thumbs/uchicago-1.jpg", "images/thumbs/uchicago-2.jpg"],
      summary: `Proctor and grade events at UChicago's Division B tournament (20+ schools); 12+ service hours.`,
      long: `I volunteer each year at Division B Science Olympiad tournaments, which often host 20+ schools. Last year, I volunteered at UChicago's tournament, where I served as the event proctor for Hovercraft, scoring teams on times and design and calculating results. I also helped grade Circuit Lab tests, calculating final scores and standings, logging 12+ hours of service. Coming back to UChicago to be a proctor after having competed there for three years in middle school was an amazing experience.`,
      details: [
        `Volunteer yearly at UChicago's Division B tournament (20+ schools).`,
        `Event Proctor of Hovercraft: scored teams on times, design, etc., and calculated results.`,
        `Graded Circuit Lab tests, helped calculate final scores and standings.`,
        `12+ hours of volunteer work.`,
      ],
      story: `I really enjoyed proctoring. At Uchicago, it let me see the other side of a Science Olympiad tournament that I’d never seen before. After competing in Roller Coaster and Mission Possible in that very gym, it was really fun to be back as a proctor.`,
      gallery: ["images/achievements/uchicago-1.jpg"],
    },
    {
      id: "kit-outreach",
      category: "Things I help run",
      title: "The Kit Outreach",
      role: "Marketing Committee",
      dates: "Jun 2026 – Present",
      image: "images/achievements/kitoutreach.jpg",
      photos: ["images/thumbs/kitoutreach.jpg", "images/thumbs/kitoutreach-1.jpg", "images/thumbs/kitoutreach-2.jpg"],
      summary: `Marketing-committee member for a registered 501(c)(3); run social media and support bake sales and other community events.`,
      long: `I am a member of the marketing committee for The Kit Outreach, a registered 501(c)(3) nonprofit. I design, edit, and post engaging social media content on the organization's official Instagram, and I 
  have baked for and attended 4+ bake sales and community events.`,
      details: [
        `Member of the marketing committee for a registered 501(c)(3) nonprofit.`,
        `Attended / baked for / promoted 4+ bake sales and community events.`,
        `Design, edit, and post social media content on the official Instagram.`,
      ],
      gallery: ["images/achievements/kit-1.jpg", "images/achievements/kit-2.jpg"],
    },
    {
      id: "track-field",
      category: "Things that keep me moving",
      title: "Club + School Track & Field",
      role: "Athlete",
      dates: "Since 6th grade (club since 9th)",
      effect: "sprint",
      hint: "click here!",
      image: "images/achievements/track.jpg",
      photos: ["images/thumbs/track-4.jpg", "images/thumbs/track.jpg", "images/thumbs/track-2.jpg", "images/thumbs/track-3.jpg"],
      summary: `Train year-round with NFront Athletics - up to 4x a week over the summer. Additionally, JV member of VHHS track team.`,
      long: `I train year-round with NFront Athletics club track and field. I usually go three times a week for three hours in the off-season, ramping up to four times a week for six hours during the summer.`,
      details: [
        `Off-season: 3 times a week, 3 hours/week.`,
        `School: 5-6 times a week, 9 hours/week.`,
        `Summer: 4 times a week, 6 hours/week.`,
      ],
      story: `Last year I usually did long jump and the JV 4x4, which, despite being kinda painful, was something I came to enjoy and learn to push through.`,
      gallery: ["images/achievements/track-1.jpg"],
    },
  ];
