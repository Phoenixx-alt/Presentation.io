// Site data: page list, colours, skill groups, skill levels and gap rows.
var PAGES = [
  ["home", "Home"],
  ["about", "About me"],
  ["cv", "Dream CV"],
  ["goals", "Goals"],
  ["skills", "Skills"],
  ["gaps", "Skill gaps"],
  ["roadmap", "Roadmap"],
  ["projects", "Projects"],
  ["plan", "Action plan"],
];
var PAGE_COLORS = [
  "#FF7436",
  "#C7B9FF",
  "#E4FF93",
  "#2ECC71",
  "#FF00E5",
  "#FF7436",
  "#C7B9FF",
  "#E4FF93",
  "#2ECC71",
];
var LEVELS = ["Beginner", "Developing", "Intermediate", "Advanced"];
var LOGOS = {
  Python: "assets/logos/python.svg",
  "C++": "assets/logos/cpp.svg",
  JavaScript: "assets/logos/javascript.svg",
  HTML: "assets/logos/html.svg",
  CSS: "assets/logos/css.svg",
  Git: "assets/logos/git.svg",
  GitHub: "assets/logos/github.svg",
  MySQL: "assets/logos/mysql.svg",
  Blender: "assets/logos/blender.svg",
  Figma: "assets/logos/figma.svg",
  Photoshop: "assets/logos/photoshop.svg",
  "Premiere Pro": "assets/logos/premiere-pro.svg",
  "After Effects": "assets/logos/after-effects.svg",
  "VS Code": "assets/logos/vs-code.svg",
  Linux: "assets/logos/linux.svg",
  Wireshark: "assets/logos/wireshark.svg",
  "Roblox Studio": "assets/logos/roblox-studio.svg",
  SQL: "assets/logos/sql.svg",
  "TCP/IP and DNS": "assets/logos/tcp-ip-and-dns.svg",
  "Network security": "assets/logos/network-security.svg",
  "Vulnerability assessment": "assets/logos/vulnerability-assessment.svg",
  Nmap: "assets/logos/nmap.svg",
  "Substance Painter": "assets/logos/substance-painter.svg",
};
var SKILL_GROUPS = [
  [
    "Programming",
    "#E4FF93",
    [
      [
        "Python",
        1,
        "Semester 1 coursework. Goal: scripts that automate tasks, and the SentinelLog log monitor.",
        ["#3776AB", "#FFD43B", "Py"],
      ],
      ["C++", 0, "Core language on my CV, alongside Python.", ["#00599C", "#fff", "C++"]],
      [
        "JavaScript",
        2,
        "Behind my frontend work, such as BoJack's hover and reveal effects.",
        ["#F7DF1E", "#111", "JS"],
      ],
      [
        "SQL",
        0,
        "Database fundamentals. SentinelLog is planned to store alerts in SQLite.",
        ["#336791", "#fff", "SQL"],
      ],
      [
        "HTML",
        2,
        "Foundation of Faculty Workload Manager, Ritu Weather and BoJack.",
        ["#E34F26", "#fff", "&lt;/&gt;"],
      ],
      [
        "CSS",
        2,
        "Layout, motion and the clean look of my web projects.",
        ["#1572B8", "#fff", "{ }"],
      ],
    ],
  ],
  [
    "Cyber security",
    "#FF7436",
    [
      [
        "TCP/IP and DNS",
        0,
        "Introductory knowledge. Target: TCP/IP, DNS and HTTP.",
        ["#5B6B8C", "#fff", "IP"],
      ],
      [
        "Linux",
        0,
        "Next: set up a Linux VM and practise the command line weekly.",
        ["#FCC624", "#111", "🐧"],
      ],
      [
        "Network security",
        0,
        "The base for Security Analyst and Penetration Tester roles.",
        ["#7A3E9D", "#fff", "NS"],
      ],
      [
        "Vulnerability assessment",
        0,
        "Concepts so far. Hands-on practice planned in legal labs.",
        ["#C0392B", "#fff", "VA"],
      ],
    ],
  ],
  [
    "Tools and platforms",
    "#C7B9FF",
    [
      [
        "Git",
        0,
        "Version control for every project I build.",
        ["#F05032", "#fff", "git"],
      ],
      [
        "GitHub",
        2,
        "Hosts my projects. Goal: small, tested projects with clear READMEs.",
        ["#24292E", "#fff", "GH"],
      ],
      ["VS Code", 2, "Code editor listed on my CV.", ["#007ACC", "#fff", "VS"]],
      ["MySQL", 0, "Relational database tool from my CV.", ["#00758F", "#fff", "My"]],
      [
        "Wireshark",
        0,
        "Packet analysis, for understanding how networks behave.",
        ["#1679A7", "#fff", "WS"],
      ],
      [
        "Nmap",
        0,
        "Network scanning, used only on systems I own or may test.",
        ["#4B7BEC", "#fff", "Nm"],
      ],
    ],
  ],
  [
    "Creative tools",
    "#2ECC71",
    [
      [
        "Blender",
        3,
        "Environment and general 3D models for freelance game development.",
        ["#EA7600", "#fff", "Bl"],
      ],
      ["Substance Painter", 3, "Texturing for my 3D models.", ["#FF3366", "#fff", "Sp"]],
      ["Roblox Studio", 3, "Game development freelance work.", ["#E2231A", "#fff", "Rb"]],
      ["Photoshop", 3, "Poster and graphic design work.", ["#001E36", "#31A8FF", "Ps"]],
      ["Figma", 1, "Interface design.", ["#1E1E1E", "#F24E1E", "Fg"]],
      [
        "Premiere Pro",
        1,
        "Video editing. A short security awareness video is planned.",
        ["#00005B", "#9999FF", "Pr"],
      ],
      ["After Effects", 3, "Motion graphics.", ["#00005B", "#D291FF", "Ae"]],
    ],
  ],
];
var GAPS = [
  ["Programming", 1, 3, "Python scripts that automate tasks", "Small tested programs"],
  [
    "Networking and OS",
    1,
    3,
    "TCP/IP, DNS, HTTP, Linux command line",
    "Weekly Linux VM practice",
  ],
  ["Security knowledge", 1, 3, "CIA triad, OWASP Top 10", "Guided labs"],
  ["Communication", 2, 3, "Clear technical writing", "Short lab write-ups"],
  ["Practical experience", 1, 3, "CTFs, home lab, internship", "Join a cyber club"],
  ["Creative tools", 3, 4, "Awareness posters and videos", "One security poster"],
];
var percent = function (n) {
  return ((n - 1) / 3) * 100;
};
