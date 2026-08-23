/**
 * Centralized Portfolio Data Configuration for Sainath Chirandas
 * Single Source of Truth for all personal information, projects, skills, education, and links.
 */

const portfolioData = {
  personal: {
    name: "Sainath Chirandas",
    firstName: "Sainath",
    lastName: "Chirandas",
    initials: "SC",
    title: "Electronics & Telecommunication Engineering Student",
    tagline: "Electronics | Embedded Systems | Python | Robotics",
    heroDescription: "Passionate about electronics, embedded systems, robotics and programming, with a focus on transforming ideas into practical engineering solutions.",
    aboutHeading: "About Me",
    aboutDescription: [
      "I am an Electronics & Telecommunication Engineering (E&TC) student with a passion for bridging the gap between physical hardware and intelligent software. My core technical interests center on embedded systems, microcontrollers, robotics, IoT devices, and automation.",
      "I enjoy working with electronic circuits, sensor interfacing, motor controllers, and writing clean Python and C/C++ firmware to solve real-world problems. Whether building autonomous navigation bots or experimenting with IoT telemetry, I thrive on hands-on prototyping and continuous technical learning."
    ],
    infoPanel: {
      education: "B.Tech – Electronics & Telecommunication Engineering",
      institute: "A. G. Patil Institute of Technology, Solapur",
      university: "Dr. Babasaheb Ambedkar Technological University (DBATU)",
      currentStatus: "B.Tech Final Year Student",
      interests: "Embedded Systems, Robotics, Python, IoT, Automation, Hardware-Software Integration"
    },
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/sainath-chirandas",
      github: "https://github.com/sainathchirandas-hash",
      email: "mailto:sainathchirandas@gmail.com",
      emailDisplay: "sainathchirandas@gmail.com"
    }
  },

  navigation: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Publications", href: "#publications" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" }
  ],

  skillCategories: [
    { id: "all", label: "All Skills" },
    { id: "embedded", label: "Electronics & Embedded" },
    { id: "programming", label: "Programming" },
    { id: "robotics", label: "IoT & Robotics" },
    { id: "tools", label: "Tools & Technologies" }
  ],

  skills: [
    // Electronics & Embedded
    { name: "Arduino", category: "embedded", level: "Intermediate", icon: "cpu" },
    { name: "Embedded Systems", category: "embedded", level: "Intermediate", icon: "chip" },
    { name: "Microcontrollers", category: "embedded", level: "Intermediate", icon: "microchip" },
    { name: "Sensors & Actuators", category: "embedded", level: "Intermediate", icon: "radar" },
    { name: "Motor Control (L298N/PWM)", category: "embedded", level: "Intermediate", icon: "cog" },
    { name: "PWM Signal Generation", category: "embedded", level: "Intermediate", icon: "activity" },
    { name: "Electronic Circuits & Building", category: "embedded", level: "Intermediate", icon: "zap" },
    { name: "Calculation & Analysis", category: "embedded", level: "Intermediate", icon: "activity" },
    { name: "Basic PCB / Circuit Design", category: "embedded", level: "Beginner", icon: "layout" },

    // Programming
    { name: "Python", category: "programming", level: "Intermediate", icon: "code" },
    { name: "C / C++ (Embedded)", category: "programming", level: "Intermediate", icon: "terminal" },
    { name: "HTML5", category: "programming", level: "Familiar", icon: "globe" },
    { name: "CSS3", category: "programming", level: "Familiar", icon: "feather" },
    { name: "JavaScript", category: "programming", level: "Familiar", icon: "code-2" },

    // IoT & Robotics
    { name: "IoT Concepts", category: "robotics", level: "Intermediate", icon: "wifi" },
    { name: "Robotics Architecture", category: "robotics", level: "Intermediate", icon: "bot" },
    { name: "Obstacle Avoidance Logic", category: "robotics", level: "Intermediate", icon: "navigation" },
    { name: "Automation Systems", category: "robotics", level: "Familiar", icon: "repeat" },
    { name: "Sensor Integration", category: "robotics", level: "Intermediate", icon: "sliders" },

    // Tools & Technologies
    { name: "Arduino IDE", category: "tools", level: "Intermediate", icon: "tool" },
    { name: "Wokwi Simulator", category: "tools", level: "Intermediate", icon: "play-circle" },
    { name: "Git & GitHub", category: "tools", level: "Familiar", icon: "git-branch" },
    { name: "VS Code", category: "tools", level: "Intermediate", icon: "edit-3" }
  ],

  currentlyLearning: [
    {
      title: "Python Programming",
      badge: "Core Language",
      description: "Deepening algorithmic problem solving, scripting, and data handling libraries.",
      icon: "python"
    },
    {
      title: "Advanced Embedded Systems",
      badge: "Firmware & RTOS",
      description: "Exploring RTOS fundamentals, memory optimization, and bare-metal microcontroller control.",
      icon: "chip"
    },
    {
      title: "Internet of Things (IoT)",
      badge: "Cloud & Telemetry",
      description: "Integrating wireless modules (ESP32/ESP8266) with cloud dashboards and MQTT/HTTP protocols.",
      icon: "wifi"
    },
    {
      title: "Robotics Kinematics",
      badge: "Autonomous Systems",
      description: "Studying advanced path planning, multi-sensor fusion, and autonomous navigation algorithms.",
      icon: "bot"
    },
    {
      title: "Problem Solving",
      badge: "Logic & Algorithms",
      description: "Refining analytical thinking and structured problem decomposition for engineering challenges.",
      icon: "target"
    },
    {
      title: "Software Development",
      badge: "Practices & Tooling",
      description: "Understanding modular code architecture, version control workflows, and debugging methodologies.",
      icon: "terminal"
    }
  ],

  featuredProjects: [
    {
      id: "auto-clean-bot",
      isFeatured: true,
      title: "Auto Clean Bot With Obstacle Avoidance",
      shortDescription: "An autonomous cleaning robot designed to detect obstacles and navigate intelligently using ultrasonic sensors. The system integrates motor control, suction, rotating brushes and obstacle-avoidance logic to perform automated floor cleaning.",
      badges: ["Robotics", "Arduino", "Embedded Systems", "Obstacle Avoidance"],
      image: "Actual model design.jpeg",
      components: [
        "Arduino Uno",
        "3 Ultrasonic Sensors (HC-SR04)",
        "Infrared (IR) Cliff / Edge Sensor",
        "L298N Dual H-Bridge Motor Driver",
        "N20 Micro Gear Motors",
        "BLDC Motor (High-RPM)",
        "BLDC Electronic Speed Controller (ESC)",
        "PWM Controller Module",
        "LM2596 Step-Down Buck Converter",
        "Rechargeable Battery Pack"
      ],
      details: {
        problemStatement: "Manual floor cleaning in residential and commercial spaces requires significant labor, time, and physical effort. Traditional autonomous vacuum cleaners are often expensive, closed-source, or rely on randomized bump navigation that risks damaging furniture and fragile home decor.",
        objective: "Develop a robust, low-cost autonomous cleaning robot capable of detecting obstacles in real time across multiple angles, navigating smoothly through cluttered environments, and performing concurrent dual-action cleaning (rotating sweep brushes and high-RPM BLDC suction vacuuming) with downward cliff detection.",
        modelDesign: {
          title: "Actual Model Design & Fabricated Prototype",
          image: "Actual model design.jpeg",
          description: "Physical hardware assembly showing the integrated circular chassis, multi-directional ultrasonic sensor array, side-spinning sweep brushes, and high-velocity suction intake chamber."
        },
        workingPrinciple: {
          navigationFlow: [
            { stage: "Sensing Array", description: "3 Ultrasonic Sensors (Left: Pins 3/5, Front: Pins 6/9, Right: Pins 10/11) + Downward IR Cliff Sensor (Pin 2)" },
            { stage: "Processing Core", description: "Arduino Uno samples acoustic echo return time (D = t*0.034 / 2) with 20 cm threshold" },
            { stage: "State Machine", description: "Priority Decision Tree: 1. Cliff Avoidance (Reverse 1000ms), 2. Forward Travel, 3. Right Turn, 4. Left Turn" },
            { stage: "Motor Driver", description: "L298N Dual H-Bridge receives logic signals (Pins 4, 7, 8, 12) for differential wheel drive" },
            { stage: "Actuation", description: "N20 Micro Gear Motors deliver high-torque maneuverability across surface terrains" }
          ],
          brushControlFlow: "Independent PWM Module → Calibrated Speed Regulation → Dual Side Sweepers & Central Roller Brush",
          suctionFlow: "External Servo Test Interface → Electronic Speed Controller (ESC) → High-RPM Brushless DC (BLDC) Suction Turbofan (88% particulate clearance)"
        },
        keyFeatures: [
          "Autonomous Navigation with real-time multi-directional collision and drop prevention (92% navigation success rate)",
          "Tri-sensor ultrasonic cross-array (Left, Front, Right distance monitoring) + downward IR cliff sensor",
          "Dual-action cleaning system: active rotating sweepers + high-negative-pressure BLDC suction impeller",
          "Regulated dual-rail power distribution using high-efficiency LM2596 step-down buck converter",
          "Isolated electronic commutation: ESC calibrated via dedicated interface to isolate MCU from EMI",
          "Continuous 45-minute autonomous cleaning operation across residential floor spaces"
        ]
      }
    },
    {
      id: "iot-embedded-system",
      isFeatured: false,
      isComingSoon: true,
      title: "IoT / Embedded Systems Project",
      shortDescription: "An embedded and IoT-based project focused on sensor integration, automation and real-time telemetry monitoring over wireless networks.",
      badges: ["IoT", "Microcontrollers", "Automation", "Telemetry"],
      components: [
        "Microcontroller / ESP Board",
        "Environmental Sensors",
        "Wireless Communication Module",
        "Cloud Telemetry Dashboard"
      ],
      details: {
        problemStatement: "Real-time remote environmental sensing and automated feedback systems.",
        objective: "Designing an energy-efficient telemetry node with edge data acquisition.",
        keyFeatures: ["Sensor telemetry", "Wireless communication", "Automation triggers", "Real-time dashboard integration"]
      }
    },
    {
      id: "python-automation-project",
      isFeatured: false,
      isComingSoon: true,
      title: "Python Programming Project",
      shortDescription: "A practical Python-based project demonstrating programming fundamentals, problem solving, data processing, and workflow automation concepts.",
      badges: ["Python", "Automation", "Data Processing", "Algorithms"],
      components: [
        "Python 3.x",
        "Data Automation Scripts",
        "Algorithmic Problem Solving",
        "Command-Line / GUI Interface"
      ],
      details: {
        problemStatement: "Automating repetitive computational tasks and streamlining data analysis workflows.",
        objective: "Build a structured Python utility focusing on clean code architecture and modular execution.",
        keyFeatures: ["Automated task processing", "Clean CLI interface", "Robust error handling", "Structured modular design"]
      }
    }
  ],

  experience: [
    {
      id: "shams-energy-internship",
      title: "Shams Energy",
      role: "Solar Requirement Analysis and Calculation",
      domain: "Solar Energy / Renewable Energy",
      timeline: "6 Months",
      skills: ["Circuit Building", "Calculation and Analysis", "Solar Requirement Analysis", "PV Systems"],
      description: "Conducted solar energy requirement calculations, photovoltaic load analysis, and electrical circuit assembly for solar power distribution systems.",
      highlights: [
        "Performed detailed load calculations, irradiation assessment, and capacity sizing for solar energy requirements",
        "Hands-on building, wiring, and testing of electrical power circuits and balance-of-system components",
        "Analyzed operational parameters to optimize photovoltaic efficiency and power conversion reliability"
      ],
      badge: "Solar & Renewable Energy"
    }
  ],

  education: [
    {
      degree: "B.Tech in Electronics & Telecommunication Engineering",
      institution: "A. G. Patil Institute of Technology, Solapur",
      university: "Dr. Babasaheb Ambedkar Technological University (DBATU)",
      status: "Final Year Student",
      period: "Current",
      focusAreas: "Embedded Systems, Microcontrollers, Digital Signal Processing, Communication Systems, Robotics, Control Systems",
      isCurrent: true
    },
    {
      degree: "Diploma in Electronics & Telecommunication Engineering",
      institution: "[Institution / Polytechnic Name]",
      university: "MSBTE / State Board",
      status: "Completed",
      period: "Prior Education",
      focusAreas: "Electronic Devices & Circuits, Digital Electronics, Microprocessor Basics, Linear Integrated Circuits",
      isCurrent: false,
      isEditable: true
    }
  ],

  publications: [
    {
      id: "auto-clean-paper",
      title: "AUTO CLEAN BOT WITH OBSTACLE AVOIDANCE",
      type: "Peer-Reviewed International Research Publication",
      journal: "International Research Journal of Modernization in Engineering Technology and Science (IRJMETS)",
      authors: "Prof. R.B. Birajdar, Mr. Sainath Chirandas, Mr. Sunil Mise, Mr. Virbhadra Sutar, Mr. Vishal Vasturge",
      affiliation: "Department of Electronics & Telecommunication Engineering, AGPIT, Solapur, India",
      domain: "Robotics, Embedded Systems & Automation",
      description: "Published research presenting the architectural design, power management, sensor fusion, and experimental evaluation of an autonomous obstacle-avoiding floor cleaning robot.",
      metadata: {
        journalConference: "IRJMETS (Peer-Reviewed, Open Access, Impact Factor: 8.187, e-ISSN: 2582-5208)",
        volumeIssue: "Volume:08 / Issue:05",
        publicationDate: "5 May 2025",
        paperStatus: "Published",
        doi: "https://www.doi.org/10.56726/IRJMETS99637",
        paperLink: "https://www.doi.org/10.56726/IRJMETS99637"
      },
      abstract: "Domestic and commercial floor maintenance has seen a definitive shift toward automation due to the rising demand for time-saving and hygienic environments. However, many existing consumer cleaning platforms rely on random navigation pathways, leading to redundant coverage, high power consumption, and frequent structural collisions. This paper presents the design, architectural implementation, and performance evaluation of an autonomous, cost-effective floor-cleaning robot equipped with an intelligent obstacle-avoidance system. The developed prototype integrates a dual-mode cleaning mechanism combining mechanical dry sweeping and wet mopping modules managed by a central processing microcontroller. To navigate unfamiliar, dynamic indoor environments without human intervention, the robot employs an array of ultrasonic proximity sensors and infrared edge-detection sensors configured to execute real-time collision avoidance. The integrated navigation algorithm continually samples sensor data, allowing the vehicle to detect obstacles within a predefined threshold and dynamically recalculate its path. Experimental results show that the robot achieves high spatial coverage efficiency while significantly lowering collision frequency compared to conventional randomized mobile platforms. This design presents a viable blueprint for scalable, low-cost utility robotics in everyday environments."
    }
  ],

  certifications: [
    {
      title: "Research Publication: Auto Clean Bot (IRJMETS)",
      category: "Research",
      issuer: "IRJMETS (DOI: 10.56726/IRJMETS99637)",
      description: "Published paper on the design, sensor fusion, and embedded control of an autonomous cleaning robot.",
      badge: "Published Research"
    },
    {
      title: "Solar Requirement Analysis & Circuit Building",
      category: "Industry Experience",
      issuer: "Shams Energy (6 Months)",
      description: "Practical engineering training in solar load calculation, photovoltaic system sizing, and electrical circuit assembly.",
      badge: "Renewable Energy"
    },
    {
      title: "Embedded Systems & Microcontrollers",
      category: "Technical Certification",
      issuer: "Technical Workshop / Institute",
      description: "Practical training in microcontroller architecture, GPIO manipulation, PWM generation, and sensor interfacing.",
      badge: "Electronics"
    },
    {
      title: "Python Programming & Logic",
      category: "Programming",
      issuer: "Technical Coursework",
      description: "Hands-on foundation in Python syntax, data structures, modular programming, and algorithmic problem solving.",
      badge: "Software"
    }
  ],

  interests: [
    { name: "Embedded Systems", icon: "chip", desc: "Firmware development, microcontroller interfacing, and RTOS concepts." },
    { name: "Electronics", icon: "zap", desc: "Circuit building, power regulation, sensor circuits, and hardware analysis." },
    { name: "Robotics", icon: "bot", desc: "Kinematics, autonomous navigation, obstacle avoidance, and actuator control." },
    { name: "Python Programming", icon: "code", desc: "Algorithmic logic, scripting, automation utilities, and data handling." },
    { name: "Internet of Things (IoT)", icon: "wifi", desc: "Connected devices, wireless telemetry, MQTT, and cloud monitoring." },
    { name: "Solar & Renewable Energy", icon: "sun", desc: "Photovoltaic calculation, energy analysis, and sustainable power systems." },
    { name: "Automation", icon: "repeat", desc: "Smart electro-mechanical systems, sensor-driven triggers, and industrial logic." },
    { name: "Emerging Technologies", icon: "layers", desc: "Edge AI, micro-robotics, smart sensors, and advanced engineering." }
  ],

  contact: {
    heading: "Let's Build Something Together",
    subheading: "I am open to internship opportunities, technical projects, engineering collaborations, and opportunities to learn and contribute.",
    cards: [
      {
        type: "Email",
        value: "sainathchirandas@gmail.com",
        displayValue: "sainathchirandas@gmail.com",
        actionUrl: "mailto:sainathchirandas@gmail.com",
        icon: "mail",
        actionLabel: "Send an Email"
      },
      {
        type: "LinkedIn",
        value: "linkedin.com/in/sainath-chirandas",
        displayValue: "in/sainath-chirandas",
        actionUrl: "https://www.linkedin.com/in/sainath-chirandas",
        icon: "linkedin",
        actionLabel: "Connect on LinkedIn"
      },
      {
        type: "GitHub",
        value: "github.com/sainathchirandas-hash",
        displayValue: "github.com/sainathchirandas-hash",
        actionUrl: "https://github.com/sainathchirandas-hash",
        icon: "github",
        actionLabel: "Explore Repositories"
      }
    ]
  }
};

// Freeze the configuration to prevent accidental mutations
Object.freeze(portfolioData);
