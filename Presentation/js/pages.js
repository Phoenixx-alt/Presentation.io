// Page templates. Each entry in `pages` returns the HTML for one route.
var paragraphs = function (a) {
  return a
    .map(function (x) {
      return "<p>" + x + "</p>";
    })
    .join("");
};
var card = function (t, b, c, d) {
  return (
    '<div class="b r" style="--c:' +
    c +
    ";--d:" +
    (d || 0) +
    's"><h3>' +
    t +
    "</h3>" +
    b +
    "</div>"
  );
};
var pageHeading = function (t) {
  var i = Math.max(
    0,
    PAGES.findIndex(function (p) {
      return p[0] == currentPage;
    }),
  );
  return '<div class="hd r" style="--hc:' + PAGE_COLORS[i] + '"><h2>' + t + "</h2></div>";
};
function skillsPage() {
  var h = pageHeading("Skills");
  h +=
    '<p class="r">Hover over a card, or tab to it, for details. Dots show my level from Beginner to Advanced.</p>';
  var n = 0;
  SKILL_GROUPS.forEach(function (g) {
    h += '<h3 class="skg r">' + g[0] + '</h3><div class="sgrid">';
    g[2].forEach(function (s) {
      var d = "";
      for (var i = 1; i <= 4; i++) d += "<b" + (i <= s[1] ? ' class="f"' : "") + "></b>";
      h +=
        '<div class="slot r" style="--d:' +
        n++ * 0.03 +
        's"><div class="sk" tabindex="0" style="--c:' +
        g[1] +
        '"><div class="logo" style="background:#F4EFE6"><img src="' +
        LOGOS[s[0]] +
        '" alt="" width="36" height="36"></div><h4>' +
        s[0] +
        '</h4><div class="dots">' +
        d +
        "<span>&nbsp;" +
        (s[1] ? LEVELS[s[1] - 1] : "On my CV") +
        '</span></div><div class="more"><p>' +
        s[2] +
        "</p></div></div></div>";
    });
    h += "</div>";
  });
  return h;
}
function sunSvg(c) {
  var o = "";
  for (var i = 0; i < 16; i++)
    o += '<path d="M-4 -16L0 -46L4 -16Z" transform="rotate(' + i * 22.5 + ')"/>';
  return (
    '<svg viewBox="-50 -50 100 100" fill="' + c + '"><circle r="18"/>' + o + "</svg>"
  );
}
var SHAPES = {
  sun: sunSvg("#FF7436"),
  ast: '<svg viewBox="-50 -50 100 100" stroke="#5555FF" stroke-width="9" stroke-linecap="round"><path d="M0-42V42M-42 0H42M-30-30L30 30M-30 30L30-30"/></svg>',
  flo:
    '<svg viewBox="-50 -50 100 100" fill="#5555FF"><circle r="14"/><g>' +
    [0, 1, 2, 3, 4, 5, 6, 7]
      .map(function (i) {
        return '<circle cx="0" cy="-27" r="14" transform="rotate(' + i * 45 + ')"/>';
      })
      .join("") +
    "</g></svg>",
  star: '<svg viewBox="-50 -50 100 100"><path d="M0-44Q6-6 44 0Q6 6 0 44Q-6 6-44 0Q-6-6 0-44Z" fill="#C7B9FF"/><circle r="4" fill="#1A1424"/></svg>',
};
var pages = {
  home: function () {
    return (
      '<div class="hero"><div class="b r" style="--c:#FF7436"><p>Individual Development Plan</p><h1>My four-year academic and career roadmap</h1><p>Dipanshu Singh Pal, B.Tech CSE, Lovely Professional University. Semester 1, 2026–27.</p><a class="btn" href="#about">Start the tour</a></div><div class="sh r" style="--d:.15s"><div style="background:#C7B9FF">' +
      SHAPES.flo +
      '</div><div style="background:#2ECC71">' +
      SHAPES.ast +
      '</div><div style="background:#E4FF93">' +
      SHAPES.sun +
      '</div><div style="background:#1A1424">' +
      SHAPES.star +
      '</div></div></div><div class="row">' +
      card(
        "Student",
        "<p>Dipanshu Singh Pal</p><p>Reg. 12607445 · Section K3P26GJ</p>",
        "#E4FF93",
        0.2,
      ) +
      card(
        "Programme",
        "<p>B.Tech, Computer Science and Engineering</p>",
        "#C7B9FF",
        0.3,
      ) +
      card(
        "Aiming for",
        "<p>Cyber security: Security Analyst or Penetration Tester</p>",
        "#2ECC71",
        0.4,
      ) +
      "</div>"
    );
  },
  about: function () {
    return (
      pageHeading("About me and career aspiration") +
      '<div class="row">' +
      card(
        "Areas of interest",
        paragraphs([
          "Cyber security",
          "Web applications",
          "3D and graphic design",
          "Basketball",
        ]),
        "#E4FF93",
      ) +
      card(
        "My strengths",
        paragraphs(["Curious", "Persistent", "Agreeable", "Willing to learn"]),
        "#FF7436",
        0.1,
      ) +
      card(
        "Why I chose CSE",
        paragraphs([
          "Cyber security builds on programming, operating systems, networks and databases, and I want to help protect people from digital threats.",
        ]),
        "#C7B9FF",
        0.2,
      ) +
      card(
        "Short-term ambition",
        paragraphs([
          "Build technical fundamentals and hands-on practice in Semester 1–2.",
        ]),
        "#2ECC71",
        0.3,
      ) +
      card(
        "Long-term aspiration",
        paragraphs([
          "Work as a cyber security professional in security operations, penetration testing or application security.",
        ]),
        "#E4FF93",
        0.4,
      ) +
      card(
        "Current status",
        paragraphs([
          "Semester 1, 2026–27. Learning Python, with freelance 3D and design work on the side.",
        ]),
        "#FF7436",
        0.5,
      ) +
      "</div>"
    );
  },
  cv: function () {
    return (
      pageHeading("My dream CV") +
      '<div class="row">' +
      card(
        "Contact",
        paragraphs([
          "linkedin.com/in/dipanshu-pal-171421450",
          "github.com/Phoenixx-alt",
          "mbotpbt951@gmail.com",
          "Phagwara, Punjab",
        ]),
        "#E4FF93",
      ) +
      card(
        "Skills",
        paragraphs([
          "Python, C++, JavaScript, SQL, HTML, CSS",
          "TCP/IP, DNS, Linux, network security",
          "Git, GitHub, VS Code, MySQL, Wireshark, Nmap",
          "Blender, Photoshop, Figma, Premiere Pro",
        ]),
        "#FF7436",
        0.1,
      ) +
      card(
        "Projects",
        paragraphs([
          "Faculty Workload Manager · Oct 2026",
          "Ritu Weather · Nov 2026",
          "BoJack · ongoing",
          "SentinelLog · planned",
        ]),
        "#C7B9FF",
        0.2,
      ) +
      card(
        "Education",
        paragraphs([
          "B.Tech CSE, Lovely Professional University, Aug 2026 – present",
          "Little Angels School: Class XII 73%, Class X 84%",
        ]),
        "#2ECC71",
        0.3,
      ) +
      card(
        "Certifications and achievements",
        paragraphs([
          "None earned yet. Certifications are planned and listed on the roadmap page.",
        ]),
        "#E4FF93",
        0.4,
      ) +
      "</div>"
    );
  },
  goals: function () {
    return (
      pageHeading("My career goals") +
      '<div class="row">' +
      card(
        "Short-term · Semester 1–2",
        paragraphs([
          "Strengthen Python",
          "Set up a Linux VM",
          "Start a beginner security path",
          "Keep a learning log",
        ]),
        "#E4FF93",
      ) +
      card(
        "Medium-term · Semester 3–6",
        paragraphs([
          "Practise networking and web basics",
          "Try beginner CTFs",
          "Write lab reports",
          "Work toward an entry-level certification",
        ]),
        "#FF7436",
        0.15,
      ) +
      card(
        "Long-term · Semester 7–8 and beyond",
        paragraphs([
          "Internship in security",
          "Job-ready portfolio",
          "Apply for Security Analyst or Penetration Tester roles",
        ]),
        "#C7B9FF",
        0.3,
      ) +
      "</div>"
    );
  },
  skills: skillsPage,
  gaps: function () {
    var t =
      "<tr><th>Competency</th><th>Now to target</th><th>Target</th><th>How I will improve</th></tr>";
    GAPS.forEach(function (g) {
      t +=
        "<tr><td>" +
        g[0] +
        '</td><td><div class="bar"><u style="width:' +
        percent(g[1]) +
        '%"></u><s style="left:calc(' +
        percent(g[2]) +
        '% - 2px)"></s></div><small style="opacity:.7">' +
        LEVELS[g[1] - 1] +
        " to " +
        LEVELS[g[2] - 1] +
        "</small></td><td>" +
        g[3] +
        "</td><td>" +
        g[4] +
        "</td></tr>";
    });
    return (
      pageHeading("Competency mapping and skill gaps") +
      '<p class="r">Scale: Beginner, Developing, Intermediate, Advanced. Coral is where I am now and the green marker is my target. Levels are my own estimates.</p><div class="b tw r" style="--c:#fff">' +
      "<table>" +
      t +
      "</table></div>"
    );
  },
  roadmap: function () {
    var y = [
        [
          "Year 1 · Foundation",
          "Python, Linux VM, beginner labs, learning log",
          "#E4FF93",
        ],
        [
          "Year 2 · Core CSE",
          "Networking, operating systems, databases, a cyber club and CTFs",
          "#FF7436",
        ],
        [
          "Year 3 · Certify",
          "Entry-level certification and internship search",
          "#C7B9FF",
        ],
        [
          "Year 4 · Career ready",
          "Portfolio, interview practice and applications",
          "#2ECC71",
        ],
      ],
      h = pageHeading("Four-year roadmap") + '<div class="row">';
    y.forEach(function (a, i) {
      h += card(a[0], paragraphs([a[1]]), a[2], i * 0.12);
    });
    h +=
      '</div><h2 class="r" style="margin-top:56px">Certification and learning roadmap</h2><div class="b tw r" style="--c:#fff"><table><tr><th>Area</th><th>Course or platform</th><th>Status</th></tr><tr><td>Cyber security</td><td>Google Cybersecurity Certificate</td><td>Planned</td></tr><tr><td>Cyber security</td><td>(ISC)² Certified in Cybersecurity</td><td>Planned</td></tr><tr><td>Cyber security</td><td>CompTIA Security+</td><td>Planned, Semester 3–6</td></tr><tr><td>Hands-on practice</td><td>TryHackMe, OverTheWire, picoCTF</td><td>Planned, legal labs only</td></tr></table></div><p class="r" style="margin-top:12px">I check each provider\'s current requirements before I start.</p>';
    return h;
  },
  projects: function () {
    return (
      pageHeading("Project and internship plan") +
      '<div class="row">' +
      card(
        "Built so far",
        paragraphs(["Faculty Workload Manager", "Ritu Weather", "BoJack, ongoing"]),
        "#E4FF93",
      ) +
      card(
        "Next project",
        paragraphs([
          "SentinelLog: parse logs, flag repeated failed logins, show alerts in a dashboard",
        ]),
        "#FF7436",
        0.1,
      ) +
      card(
        "Year 2 to 3",
        paragraphs([
          "Join hackathons and CTFs",
          "Apply for internships",
          "Keep a GitHub portfolio",
        ]),
        "#C7B9FF",
        0.2,
      ) +
      card(
        "Year 4",
        paragraphs([
          "Job-ready portfolio",
          "Final-year project",
          "Apply for entry-level security roles",
        ]),
        "#2ECC71",
        0.3,
      ) +
      '</div><div class="row" style="margin-top:28px">' +
      card(
        "Why GitHub matters",
        paragraphs(["Recruiters can see my real code and how I improve."]),
        "#E4FF93",
      ) +
      card(
        "Why projects matter",
        paragraphs(["They turn classroom theory into skills I can show."]),
        "#FF7436",
        0.1,
      ) +
      card(
        "How hackathons help",
        paragraphs(["Teamwork, deadlines and new ideas under pressure."]),
        "#C7B9FF",
        0.2,
      ) +
      "</div>"
    );
  },
  plan: function () {
    return (
      pageHeading("Action plan and conclusion") +
      '<div class="row">' +
      card(
        "Weekly",
        paragraphs([
          "Practise in a Linux VM or beginner lab",
          "Update my learning log",
          "Write one short lab note",
        ]),
        "#E4FF93",
      ) +
      card(
        "Monthly",
        paragraphs(["Review my goals and this plan", "Choose next month\'s priorities"]),
        "#FF7436",
        0.1,
      ) +
      card(
        "Semester 1 checklist",
        paragraphs([
          "Set up a Linux VM",
          "Start a beginner security path",
          "Strengthen Python",
          "Upload each project to GitHub",
        ]),
        "#C7B9FF",
        0.2,
      ) +
      '</div><h2 class="r" style="margin-top:56px;max-width:800px">Foundations first, specialisation later.</h2><p class="r">I will keep this plan honest and review it every month.</p>'
    );
  },
};
