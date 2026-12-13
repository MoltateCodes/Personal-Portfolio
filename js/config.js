/* ==========================================================================
   MOLTATE — central site configuration
   Edit this ONE file to change personal info, socials, email, projects,
   skills, images, timeline and interests. No other file needs touching.
   ========================================================================== */

window.SITE = {
  /* ---------- Personal ---------- */
  person: {
    name: "Mrinmoy Rajbongshi",
    brand: "MOLTATE",
    handle: "@moltate_studio",
    role: "Software Developer",
    identities: [
      "Software Developer",
      "Game Developer",
      "3D Animator",
      "Creative Technologist",
      "Full-Stack Web Developer",
    ],
    degree: "B.Tech — Computer Science and Engineering",
    heroIntro:
      "I'm a Computer Science Engineering student and creative developer who loves building software, games, 3D experiences and interactive digital products.",
    traits: [
      "Creative",
      "Curious",
      "Experimental",
      "Technology-driven",
      "Independent learner",
      "Problem solver",
    ],
    availability: "Open to collaborations, internships and opportunities.",
  },

  /* ---------- SEO ---------- */
  seo: {
    title:
      "MOLTATE — Mrinmoy Rajbongshi | Software Developer & Creative Technologist",
    description:
      "Portfolio of Mrinmoy Rajbongshi (@moltate_studio): software developer, game developer, 3D animator and creative technologist.",
  },

  /* ---------- Contact / email ----------
     The form cannot send mail from the browser alone. It uses EmailJS
     (https://www.emailjs.com). Create a free account, add an email service and
     a template using these variables: {{from_name}}, {{from_email}},
     {{subject}}, {{message}}, then paste the three IDs below.
     Until then, the form validates and shows a clear "not configured" notice
     and offers a mailto fallback. */
  contact: {
    email: "mrinmoyrbo@gmail.com", // <- replace with your real email
    emailjs: {
      publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
      serviceId: "YOUR_EMAILJS_SERVICE_ID",
      templateId: "YOUR_EMAILJS_TEMPLATE_ID",
    },
  },

  /* ---------- Socials ---------- */
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/MoltateCodes",
      handle: "@MoltateCodes",
    },
    {
      label: "Instagram",
      url: "https://www.instagram.com/moltate_dev",
      handle: "@moltate_dev",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/mrinmoy-moltate/",
      handle: "Mrinmoy Rajbongshi",
    },
    {
      label: "YouTube",
      url: "https://www.youtube.com/@mrmoltate7415",
      handle: "@mrmoltate7415",
    },
    {
      label: "Email",
      url: "mailto:mrinmoyrbo@gmail.com",
      handle: "mrinmoyrbo@gmail.com",
    },
  ],

  /* ---------- Images (swap files in /assets/images, or change paths) ---------- */
  images: {
    logoMark: "assets/images/logo-mark.svg",
    interests: [
      "assets/images/gamepic.png",
      "assets/images/violet car.png",
      "assets/images/davincipic.png",
    ],
  },

  /* ---------- Hero floating preview cards (project ids from `projects`) ---------- */
  heroCards: ["lostsignal", "portfolio-site", "ai-chatbot"],

  /* ---------- About ---------- */
  about: {
    heading: "Beyond the Code.",
    paragraphs: [
      "I'm interested in the intersection of technology and creativity. From writing code and developing applications to building virtual environments and animating 3D characters, I enjoy exploring different ways to bring ideas to life.",
      "I continuously experiment with new tools, technologies and workflows to expand my creative and technical abilities.",
    ],
    categories: [
      {
        n: "01",
        title: "Engineering",
        text: "Software development, programming, web development and AI.",
      },
      {
        n: "02",
        title: "Interactive Worlds",
        text: "Game development, Unity, Unreal Engine and interactive environments.",
      },
      {
        n: "03",
        title: "Digital Creativity",
        text: "Blender, 3D modelling, animation, visual storytelling and video editing.",
      },
    ],
  },

  /* ---------- Skills (no proficiency levels on purpose) ---------- */
  skills: [
    {
      group: "Programming Languages",
      items: ["C++", "Python", "Java", "C#", "JavaScript"],
    },
    {
      group: "Web Development",
      items: ["HTML", "CSS", "JavaScript", "Node.js", "Full-Stack Development"],
    },
    {
      group: "Game Development",
      items: [
        "Unity",
        "Unreal Engine",
        "C++",
        "C#",
        "Game Mechanics",
        "Character Controllers",
        "Animation Integration",
      ],
    },
    {
      group: "3D & Creative Software",
      items: [
        "Blender",
        "3D Modelling",
        "3D Animation",
        "Character Animation",
        "DaVinci Resolve",
        "Adobe After Effects",
      ],
    },
    {
      group: "AI & Software Development",
      items: [
        "Machine Learning fundamentals",
        "Local AI development",
        "Ollama",
        "WPF",
        "C#",
        "REST API integration",
      ],
    },
    {
      group: "Database & Networking",
      items: [
        "MySQL",
        "SQL",
        "MySQL Workbench",
        "Cisco Packet Tracer",
        "Computer Networking",
      ],
    },
  ],

  /* ---------- Projects ----------
     To add work: copy one object, give it a unique `id`, choose a `section`
     ("completed" | "development" | "experiments"), and drop images/videos in
     /assets. `gallery` accepts { type: "image" | "video", src, alt }.        */
  projectSections: [
    { id: "completed", label: "Completed Projects" },
    { id: "development", label: "Currently Under Development" },
    { id: "experiments", label: "Experiments" },
  ],

  projects: [
    {
      id: "lostsignal",
      section: "development",
      title: "LostSignal",
      category: "Game Development",
      status: "Under Development",
      tech: ["Unity", "C#", "Blender"],

      image: "images/lostsignal.png",

      description:
        "LostSignal is a story-driven first-person survival shooter set in an abandoned rainforest. The player takes the role of a soldier separated from his team, navigating dangerous environments while trying to survive and find a way to escape.",

      features: [
        "First-person shooting mechanics",
        "Character movement and animation",
        "Weapon handling",
        "Rainforest environments",
        "Cinematic storytelling",
        "Immersive atmosphere",
      ],

      links: [],

      gallery: [
        {
          type: "image",
          src: "images/lostsignal01.png",
          alt: "LostSignal additional screenshot",
        },
      ],
    },

    {
      id: "ai-chatbot",
      section: "completed",
      title: "AI Character Chatbot",
      category: "Software Development / Artificial Intelligence",
      status: "Developed Project",
      kind: "desktop", // renders inside a desktop-window frame
      tech: ["C#", "WPF", "XAML", "Node.js", "Ollama", "JSON"],
      image: "images/ai-chat.png",
      gallery: [], // replace with an app screenshot
      description:
        "A locally powered AI chatbot application featuring multiple AI characters with distinct personalities and conversational behaviour.",
      features: [
        "Multiple AI characters",
        "Individual character personalities",
        "Local AI model integration",
        "Conversation history",
        "Character-specific memory",
        "Interactive desktop interface",
        "Sticker system",
      ],
      characters: [
        { name: "MIRA", note: "Cute maintenance robot" },
        { name: "BYTE", note: "Weapon builder robot" },
        { name: "NIX", note: "Hacker robot" },
        { name: "R-01", note: "Main robot with a glowing blue eye" },
      ],
      links: [],
    },
    {
      id: "portfolio-site",
      section: "completed",
      title: "Personal Portfolio Website",
      category: "Web Development / Creative Development",
      status: "Developed Project",
      tech: ["HTML", "CSS", "JavaScript", "3D Web Technologies"],
      image: "images/websites.png",
      gallery: [], // replace with website screenshots
      description:
        "A personal portfolio website exploring modern web design through 3D morphing transitions, gradients, interactive elements, scroll-based animations and immersive visual effects.",
      features: [
        "3D morphic transitions",
        "Interactive elements",
        "Gradient backgrounds",
        "Scroll effects",
        "Modern responsive design",
      ],
      links: [],
    },
    {
      id: "3d-animation",
      section: "experiments",
      title: "3D Animation & Environment Design",
      category: "3D Art / Animation",
      status: "Ongoing Experiments",
      tech: ["Blender", "3D Modelling", "Animation", "Rendering"],
      image: "images/blender.png",

      gallery: [
        {
          type: "image",
          src: "images/blender.png",
          alt: "Blender 3D artwork",
        },
      ],
    },

    {
      id: "ai-drone-runway",
      section: "development",
      title: "AI Drone Runway",
      category: "Artificial Intelligence / Computer Vision",
      status: "Under Development",

      tech: [
        "Python",
        "YOLO",
        "OpenCV",
        "Roboflow",
        "TensorFlow",
        "Computer Vision",
      ],

      image: "images/ai-detection.png",

      description:
        "An AI-powered runway surface inspection system designed to detect surface defects such as cracks, water accumulation, rutting and potholes using computer vision and deep learning.",

      features: [
        "Runway surface defect detection",
        "Crack detection",
        "Water accumulation detection",
        "Rutting and pothole detection",
        "YOLO-based object detection",
        "Image processing using OpenCV",
        "Visual defect identification",
      ],

      links: [],
    },

    {
      id: "codearena",
      section: "completed",
      title: "CodeArena",
      category: "Web Development",
      status: "Completed",

      tech: ["HTML", "CSS", "JavaScript"],

      image: "images/codearena.jpg",

      description:
        "A web development project focused on creating a coding-related website with a clean interface and interactive web elements.",

      features: [
        "Responsive web interface",
        "Modern website layout",
        "Interactive user interface",
        "Frontend development",
      ],

      links: [],
    },
  ],

  /* ---------- Services ---------- */
  services: {
    heading: "What I Can Build.",
    items: [
      {
        n: "01",
        title: "Software Development",
        text: "Custom desktop applications and software solutions.",
      },
      {
        n: "02",
        title: "Web Development",
        text: "Modern, responsive and interactive websites.",
      },
      {
        n: "03",
        title: "Game Development",
        text: "Interactive gameplay systems and 3D game environments.",
      },
      {
        n: "04",
        title: "3D Modelling & Animation",
        text: "3D assets, character animation and digital environments.",
      },
      {
        n: "05",
        title: "AI Integration",
        text: "AI-powered applications and local AI experiments.",
      },
      {
        n: "06",
        title: "Creative Development",
        text: "Interactive experiences combining programming, visuals and technology.",
      },
    ],
  },

  /* ---------- Timeline (add entries at the top or bottom; they just render) ---------- */
  timeline: [
    {
      type: "Education",
      title: "B.Tech — Computer Science and Engineering",
      org: "",
      period: "In progress",
      points: [],
    },
    {
      type: "Internship",
      title: "Computer Networking Internship",
      org: "AMTRON — Assam Electronics Development Corporation Limited, Guwahati, Assam",
      period: "30 days",
      points: [
        "Cisco Packet Tracer",
        "Network topology design",
        "IP addressing",
        "Subnetting",
        "Switching and routing",
        "VLAN configuration",
        "Network fundamentals",
      ],
    },
    // { type: "Certification", title: "...", org: "...", period: "...", points: ["..."] },
  ],

  /* ---------- Interests ---------- */
  interests: {
    heading: "Things I Love Exploring.",
    items: [
      "Game Development",
      "3D Animation",
      "Blender",
      "Unreal Engine",
      "Unity",
      "Cinematic Filmmaking",
      "Video Editing",
      "Artificial Intelligence",
      "Interactive Web Experiences",
    ],
  },
};
