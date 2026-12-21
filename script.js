    /* =====================================================
       1. CONFIGURATION: edit contact details here
       ===================================================== */
    var CONFIG = {
      email: "calvinmtalabu@outlook.com",
      linkedin: "https://www.linkedin.com/in/kelvin-mtalabu/",
      github: "https://github.com/calvin-mtalabu",
      githubUser: "calvin-mtalabu"
    };

    /* =====================================================
       2. CONTENT DATA: edit text here, the page updates itself
       ===================================================== */
    var PROJECTS = [
      { n:"RESAF Field Research", c:"Research", d:"Part-time field research support involving survey-based data collection and geospatial tools. Project records, maps and participant information remain private; this portfolio describes the skills without reproducing restricted material.", s:["ArcGIS Field Maps","Surveys","Climate"] },
      { n:"BSL Implementation Surveys", c:"Research", d:"Surveys supporting World Vision’s Building Secure Livelihoods program, which helps rural families build resilient, profitable and sustainable livelihoods that protect children’s well-being.", s:["Surveys","Livelihoods","Malawi"] },
      { n:"CyberAware", c:"Code", d:"A cybersecurity awareness quiz platform built in Python as my Code in Place final project, with clean decomposition.", s:["Python","Security"] },
      { n:"Enterprise Network Capstone", c:"IT & Networks", d:"A multi-site enterprise network in Cisco Packet Tracer with OSPF, VLANs, DHCP, DNS, RADIUS and wireless, debugged through CLI diagnostics.", s:["Cisco","OSPF","VLAN"] },
      { n:"Active Directory for a Student Success Center", c:"IT & Networks", d:"Designed and deployed the ensignsuccess.corp domain on a Windows Server 2025 VM in AWS: OUs, groups, folder permissions and GPOs.", s:["AD","AWS","GPO"] },
      { n:"Cloud Server Administration Series", c:"IT & Networks", d:"A weekly video series on Windows Server: ports 445 and 53, DHCP Client and DNS services, firewall rules and scheduled tasks.", s:["Windows Server","Firewall"] },
      { n:"Computer Basics Training", c:"Community", d:"Taught about 13 professionals over roughly 15 hours. I rebuilt my lesson plan when I learned some had never used a mouse.", s:["Teaching","Digital skills"] },
      { n:"DMAP Meeting Report", c:"Research", d:"A report on the Digital Malawi Acceleration Project consultation in Machinga, covering school connectivity plans and community risks.", s:["Reporting","Policy"] },
      { n:"PathForge Youth", c:"Community", d:"A nonprofit concept for youth skill-building, mentorship and micro-enterprise, with planning materials developed.", s:["Nonprofit","Youth"] },
      { n:"Remote Access Technologies", c:"IT & Networks", d:"An executive summary on remote access with Chrome Remote Desktop, including a OneDrive workaround for moving files.", s:["Remote access","Docs"] },
      { n:"The Computer of My Dreams", c:"IT & Networks", d:"A no-budget spec for an i9-14900K and RTX 5090 build with full parts list, cooling and peripherals, written up as a report.", s:["PC build","Research"] }
    ];

    // Each entry: [organisation, role line, overview, bullet list, optional highlighted note]
    var EXPERIENCE = {
      pro: [
        ["World Vision Malawi", "Temporary Research Assistant · Contract · On-site · Dec 2025 – Present",
          "Restore Africa (RESAF) project: land restoration and climate resilience, plus livelihoods research.",
          ["Conducted field surveys to confirm successful tree establishment on smallholder farms",
           "Carried out BSL (Building Secure Livelihoods) implementation surveys",
           "Mapped and validated geospatial and environmental data with ArcGIS Field Maps to strengthen monitoring",
           "Worked with a team promoting sustainable agriculture and environmental stewardship"],
          "About BSL: World Vision’s Building Secure Livelihoods program is a livelihoods model designed to help rural families, especially smallholder farmers, build resilient, profitable and sustainable livelihoods that protect children’s well-being. In Malawi, where many households depend on agriculture and face climate and economic shocks, BSL aligns closely with local needs and World Vision’s ongoing livelihoods work."],
        ["Sustainability News Africa", "Research Intern · Internship · Remote · Dec 2025 – Jul 2026",
          "Played a pivotal role in sourcing and curating credible sustainability news for the organisation’s official website.",
          ["Verified content accuracy and organised news by topic, supporting high-quality reporting",
           "Monitored emerging trends in sustainability and climate action so content stayed relevant and impactful"]],
        ["StemX", "Research Mentor", "Helping young students produce strong research papers.", []],
        ["Aspire Institute", "Participant, ALP Fellow · Remote · May – Aug 2025",
          "Aspire Leaders Program: academic enrichment, mentorship and professional development for underserved youth, building leadership skills in a global setting.", []],
        ["United Nations Volunteers", "Online Volunteer · Graphic design & communications",
          "Recognised with a Certificate of Appreciation for the Kwimbo National Arts Festival 2025.", []],
        ["St Mary’s Community Hospital · Ministry of Gender", "Earlier roles",
          "Early experience of how institutions serve communities.", []]
      ],
      per: [
        ["Computer Basics Training", "Service project", "Teaching digital confidence, and learning that the skills gap is often hidden behind pride.", []],
        ["Learning in public", "Ongoing", "I share my learning journey on LinkedIn, including a series on Code in Place.", []],
        ["PathForge Youth", "Idea in progress", "Planning a way to help young people turn skills into income.", []],
        ["Daily learning routine", "Habit", "A structured schedule across IT, Excel, LinkedIn Learning and Python.", []],
        ["Community voice", "Machinga, Dec 2026", "Attended and reported on a district consultation about digital infrastructure.", []]
      ]
    };

    var SKILLS = {
      "IT & Systems": ["Networking (OSPF, VLAN, DHCP, DNS)", "Windows Server & Active Directory", "AWS basics", "Python", "WordPress & web design", "Troubleshooting"],
      "Research & GIS": ["Field surveys", "ArcGIS Field Maps", "Geospatial data validation", "Livelihoods research (BSL)", "Report writing", "Mentoring researchers"],
      "Design & People": ["Graphic design", "Digital content", "Communications", "Training & teaching", "Teamwork", "Youth empowerment"]
    };

    // Each entry: [issuer, title, note, verification link]
    var CREDENTIALS = [
      ["Cisco", "Networking Devices and Initial Configuration", "", "https://www.credly.com/badges/29d8ee5f-7171-4532-b14a-007661cd2a6a/linked_in_profile"],
      ["Cisco", "Networking Basics", "", "https://co-curricular-events.uopeople.edu/credentials/9ffe1d8b-0d6a-44fe-852f-26e1420b9abe"],
      ["LinkedIn Learning", "LinkedIn Learning certificate", "Skills: Tech Career Skills, Computer Networking", "https://www.linkedin.com/learning/certificates/dc4806b335c43e905d5be8819346d1afc6e48b715761e0b8aaa671c1de05d497"],
      ["Coursera · Apr 2025", "WordPress web development", "Skills: web design, web analytics", "https://www.coursera.org/account/accomplishments/verify/DC0ZO6VGYQR7"],
      ["United Nations Volunteers · Sep 2025", "Certificate of Appreciation, Online Volunteer", "Kwimbo National Arts Festival 2025", ""],
      ["United Latino Students Association · Aug 2025", "Webinar: Inclusive Communication for Careers in Healthcare", "Bridging differences through dialogue", "https://co-curricular-events.uopeople.edu/credentials/c22c3ced-8c64-4391-9c12-9efce7280f7e"],
      ["Aspire Institute · 2025", "Aspire Leaders Program Fellow", "May – Aug 2025", ""]
    ];

    // Add "u" (link to the full LinkedIn post) when you have it
    var BLOG = [
      { t:"The skills gap nobody admits to", g:"Teaching", r:"Computer Basics Training", u:"",
        x:"I planned to teach spreadsheets. Instead I met degree holders and senior professionals who never had formal training on everyday tools and hid it for fear of looking incompetent. Some had never used a mouse, so I rebuilt my lesson plan. Teaching everyone at one pace failed too, because people learn at very different speeds. Then something surprising happened: many became keen to learn more." },
      { t:"Learning Python in public", g:"Code", r:"Code in Place", u:"",
        x:"Stanford’s free Code in Place course began with Karel the Robot, while loops and if statements, and ended with CyberAware, a cybersecurity quiz platform I built myself. Sharing each step on LinkedIn kept me consistent and honest about what I did not yet understand." },
      { t:"What I heard in Machinga about Digital Malawi", g:"Research", r:"DMAP consultation", u:"",
        x:"On 1 December 2026 I joined a district consultation on the proposed Digital Malawi Acceleration Project, expected to reach about 50 primary and 27 secondary schools in Machinga. People were asked to shape the environmental and social plan. Concerns included radiation, noise, land degradation, waste, and making sure marginalised people are not left out." }
    ];

    // CV file: on GitHub Pages keep cv.pdf next to index.html
    var CV = { url: "cv.pdf", file: "Calvin_Mtalabu_CV.pdf", base64: "" };

    var TICKER = ["Cisco Packet Tracer", "Windows Server", "Active Directory", "AWS", "Python", "ArcGIS Field Maps", "WordPress", "Graphic design", "Field research", "Livelihoods surveys", "Mentoring", "Report writing"];
    var ROLES  = ["IT Specialist", "Research Assistant", "Web Developer", "Graphic Designer"];

    /* =====================================================
       3. RENDERING: builds each section from the data above
       ===================================================== */
    var $ = function (sel) { return document.querySelector(sel); };
    var tagList = function (items) { return items.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join(""); };
    var selectButton = function (group, btn) {
      group.querySelectorAll(".f").forEach(function (x) { x.classList.remove("on"); });
      btn.classList.add("on");
    };

    function renderProjects(filter) {
      var n = 0;
      $("#grid").innerHTML = PROJECTS
        .filter(function (p) { return filter === "All" || p.c === filter; })
        .map(function (p) {
          n++;
          return '<div class="card proj' + (p.c === "Research" ? ' r' : '') + '">' +
            '<div class="tag"><span>' + p.c.toUpperCase() + '</span><i>FIG. ' + n + '</i></div>' +
            '<h3>' + p.n + '</h3><p>' + p.d + '</p><div class="chips">' + tagList(p.s) + '</div></div>';
        }).join("");
    }

    function renderExperience(kind) {
      $("#tl").innerHTML = EXPERIENCE[kind].map(function (r) {
        var bullets = r[3].length ? '<ul>' + r[3].map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul>' : '';
        var note = r[4] ? '<p class="note">' + r[4] + '</p>' : '';
        return '<div class="ti"><h3>' + r[0] + '</h3><div class="w">' + r[1] + '</div><div class="o">' + r[2] + '</div>' + bullets + note + '</div>';
      }).join("");
    }

    function renderStaticSections() {
      var cats = ["All"].concat(PROJECTS.map(function (p) { return p.c; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
      $("#filters").innerHTML = cats.map(function (c, i) { return '<button class="f' + (i ? '' : ' on') + '" data-c="' + c + '">' + c + '</button>'; }).join("");

      $("#sk").innerHTML = Object.keys(SKILLS).map(function (k) {
        return '<div class="card"><h3>' + k.replace(/&/g, "&amp;").toUpperCase() + '</h3><div class="chips">' + tagList(SKILLS[k].map(function (s) { return s.replace(/&/g, "&amp;"); })) + '</div></div>';
      }).join("");

      $("#cc").innerHTML = CREDENTIALS.map(function (c) {
        var link = c[3] ? '<a class="cl" href="' + c[3] + '" target="_blank" rel="noopener">Verify credential ↗</a>' : '';
        return '<div class="card"><em>' + c[0] + '</em><b>' + c[1] + '</b><span>' + c[2] + '</span>' + link + '</div>';
      }).join("");

      $("#bl").innerHTML = BLOG.map(function (p) {
        var link = p.u ? '<a class="cl" href="' + p.u + '" target="_blank" rel="noopener">Read the full post ↗</a>' : '';
        return '<div class="card proj"><div class="tag"><span>' + p.g.toUpperCase() + '</span><i>' + p.r + '</i></div><h3>' + p.t + '</h3><p>' + p.x + '</p>' + link + '</div>';
      }).join("");

      $("#mq").innerHTML = TICKER.concat(TICKER).map(function (w) { return '<span>' + w + '</span>'; }).join("");

      var contact = "";
      if (CONFIG.email)    contact += '<a class="btn p" href="mailto:' + CONFIG.email + '">Email me</a>';
      if (CONFIG.linkedin) contact += '<a class="btn s" href="' + CONFIG.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>';
      if (CONFIG.github) contact += '<a class="btn s" href="' + CONFIG.github + '" target="_blank" rel="noopener">GitHub</a>';
      $("#ct").innerHTML = contact;

      if (CONFIG.linkedin) $("#blin").href = CONFIG.linkedin; else $("#blin").style.display = "none";
      $("#yr").textContent = new Date().getFullYear();
    }

    /* =====================================================
       4. INTERACTIONS: filters, tabs, theme, typing, effects
       ===================================================== */
    function setupControls() {
      $("#filters").onclick = function (e) {
        var b = e.target.closest("button"); if (!b) return;
        selectButton(this, b); renderProjects(b.dataset.c);
      };
      $("#tabs").onclick = function (e) {
        var b = e.target.closest("button"); if (!b) return;
        selectButton(this, b); renderExperience(b.dataset.t);
      };
      $("#theme").onclick = function () {
        var root = document.documentElement;
        var isDark = root.dataset.theme ? root.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
        root.dataset.theme = isDark ? "light" : "dark";
      };
    }

    function setupTyping() {
      var el = $("#type"), role = 0, chars = 0, deleting = false;
      (function tick() {
        var word = ROLES[role];
        chars += deleting ? -1 : 1;
        el.textContent = word.slice(0, chars);
        var delay = deleting ? 40 : 80;
        if (!deleting && chars === word.length) { deleting = true; delay = 1400; }
        else if (deleting && chars === 0) { deleting = false; role = (role + 1) % ROLES.length; delay = 300; }
        setTimeout(tick, delay);
      })();
    }

    function setupEffects() {
      // Count-up numbers
      document.querySelectorAll("[data-n]").forEach(function (el) {
        var target = +el.dataset.n, prefix = el.dataset.p || "", start = null;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = prefix + target; return; }
        (function step(t) {
          start = start || t;
          var k = Math.min((t - start) / 1200, 1);
          el.textContent = prefix + Math.round(target * k);
          if (k < 1) requestAnimationFrame(step);
        })(performance.now());
      });

      // Spotlight glow that follows the cursor on cards
      document.addEventListener("pointermove", function (e) {
        var card = e.target.closest && e.target.closest(".card");
        if (!card) return;
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });

      // Scroll progress bar
      addEventListener("scroll", function () {
        var d = document.documentElement;
        $("#prog").style.width = (d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight) * 100) + "%";
      }, { passive: true });

      // Fade sections in as they appear
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("in"); });
      }, { threshold: .08 });
      document.querySelectorAll(".rv").forEach(function (n) { io.observe(n); });
    }

    function setupTerminal() {
      var out = $("#so"), input = $("#si");
      var plain = function (s) { return String(s).replace(/&amp;/g, "&"); };
      var COMMANDS = {
        help:        function () { return "Commands: about, projects, skills, experience, credentials, blog, contact, theme, clear"; },
        whoami:      function () { return "calvin: IT specialist, research assistant, designer"; },
        about:       function () { return "Part-time field research support with World Vision Malawi. IT student at Ensign College. I build technical skills and learn in public."; },
        projects:    function () { return PROJECTS.map(function (p, i) { return (i + 1) + ". " + p.n + " [" + p.c + "]"; }).join("\n"); },
        skills:      function () { return Object.keys(SKILLS).map(function (k) { return k + ": " + SKILLS[k].join(", "); }).join("\n"); },
        experience:  function () { return EXPERIENCE.pro.map(function (r) { return plain(r[0]) + " — " + plain(r[1]); }).join("\n"); },
        credentials: function () { return CREDENTIALS.map(function (c) { return c[1] + " (" + c[0] + ")"; }).join("\n"); },
        blog:        function () { return BLOG.map(function (p) { return "• " + p.t; }).join("\n"); },
        contact:     function () { return CONFIG.email || CONFIG.linkedin || "Contact details coming soon."; },
        theme:       function () { $("#theme").click(); return "Theme switched."; }
      };
      function run(cmd) {
        cmd = cmd.trim().toLowerCase();
        if (!cmd) return;
        if (cmd === "clear") { out.textContent = ""; return; }
        out.textContent += "\n$ " + cmd + "\n" + (COMMANDS[cmd] ? COMMANDS[cmd]() : "command not found: " + cmd + ". Try help.");
        out.scrollTop = out.scrollHeight;
      }
      input.onkeydown = function (e) { if (e.key === "Enter") { run(input.value); input.value = ""; } };
      $("#qc").innerHTML = ["help", "about", "projects", "skills", "credentials", "blog", "theme"]
        .map(function (c) { return '<button data-c="' + c + '">' + c + '</button>'; }).join("");
      $("#qc").onclick = function (e) { var b = e.target.closest("button"); if (b) run(b.dataset.c); };
    }

    function setupCvViewer() {
      var url = CV.url, obj = $("#cvobj"), fallback = $("#cvfb");
      if (CV.base64) { // preview mode: PDF is embedded in the page
        var bin = atob(CV.base64), bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      }
      $("#cvdl").href = url;
      $("#cvdl").setAttribute("download", CV.file);
      $("#cvopen").href = url;
      var phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (!phone && navigator.pdfViewerEnabled !== false) {
        obj.data = url + "#toolbar=0&navpanes=0&view=FitH";
        obj.hidden = false;
      } else {
        obj.remove();
        fallback.hidden = false;
      }
    }


    function loadGitHub() {
      var host = $("#gh-repos");
      if (!host) return;
      fetch("https://api.github.com/users/" + CONFIG.githubUser + "/repos?sort=updated&per_page=6", { headers: { "Accept": "application/vnd.github+json" } })
        .then(function (r) { if (!r.ok) throw new Error("GitHub API unavailable"); return r.json(); })
        .then(function (repos) {
          if (!Array.isArray(repos) || !repos.length) { host.innerHTML = '<div class="card"><p>No public repositories are currently available to display.</p></div>'; return; }
          host.innerHTML = repos.map(function (repo) {
            var desc = repo.description || "Public repository and development work.";
            var lang = repo.language || "Code";
            return '<article class="card proj"><div class="tag">PUBLIC REPOSITORY <i>GITHUB</i></div><h3>' + repo.name.replace(/[&<>"']/g, "") + '</h3><p>' + desc.replace(/[&<>"']/g, "") + '</p><div class="chips"><span class="chip">' + lang.replace(/[&<>"']/g, "") + '</span><span class="chip">★ ' + repo.stargazers_count + '</span></div><a class="cl" href="' + repo.html_url + '" target="_blank" rel="noopener">View repository ↗</a></article>';
          }).join("");
        })
        .catch(function () { host.innerHTML = '<div class="card"><p>GitHub repository previews could not load right now. Visit the profile directly to see public work.</p><a class="cl" href="' + CONFIG.github + '" target="_blank" rel="noopener">Open GitHub profile ↗</a></div>'; });
    }

    /* =====================================================
       5. START
       ===================================================== */
    renderStaticSections();
    renderProjects("All");
    renderExperience("pro");
    setupControls();
    setupTyping();
    setupEffects();
    setupTerminal();
    setupCvViewer();
    loadGitHub();

/* =====================================================
   6. EXPERIENCE LAYER — motion, navigation and feedback
   These enhancements are additive; the Packet Tracer topology stays intact.
   ===================================================== */
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Remember the visitor's theme choice between page loads.
  try {
    var savedTheme = localStorage.getItem('calvin-portfolio-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') document.documentElement.dataset.theme = savedTheme;
    var themeButton = document.querySelector('#theme');
    if (themeButton) themeButton.addEventListener('click', function () {
      var current = document.documentElement.dataset.theme || 'dark';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('calvin-portfolio-theme', next); } catch (e) {}
    });
  } catch (e) {}

  // Stagger cards into view, rather than revealing every card at once.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var groups = document.querySelectorAll('.grid, .dash-grid, .skills, .certs, .now');
    groups.forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (card, index) {
        card.classList.add('motion-card');
        card.style.setProperty('--reveal-delay', Math.min(index * 75, 450) + 'ms');
      });
    });
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.motion-card').forEach(function (el) { revealObserver.observe(el); });
  }

  // Active section tracking gives the navigation a live location indicator.
  if ('IntersectionObserver' in window) {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav .links a[href^="#"]'));
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('nav-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (section) { sectionObserver.observe(section); });
  }

  // Give the Packet Tracer links moving data packets without changing its diagram.
  var networkSvg = document.querySelector('.fig svg');
  if (networkSvg && !reduceMotion) {
    var routes = [
      'M84 80 L186 62 L316 80',
      'M200 76 L200 127 L150 190',
      'M200 76 L200 127 L252 188',
      'M70 94 L70 142 L70 192',
      'M330 94 L330 142 L330 200'
    ];
    var ns = 'http://www.w3.org/2000/svg';
    routes.forEach(function (route, index) {
      var path = document.createElementNS(ns, 'path');
      path.setAttribute('d', route);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'none');
      path.setAttribute('id', 'packet-route-' + index);
      networkSvg.appendChild(path);
      var packet = document.createElementNS(ns, 'circle');
      packet.setAttribute('r', index % 2 ? '2.6' : '3.2');
      packet.setAttribute('class', 'network-packet');
      var motion = document.createElementNS(ns, 'animateMotion');
      motion.setAttribute('dur', (3.2 + index * 0.55) + 's');
      motion.setAttribute('begin', (index * 0.45) + 's');
      motion.setAttribute('repeatCount', 'indefinite');
      motion.setAttribute('rotate', 'auto');
      motion.setAttribute('path', route);
      packet.appendChild(motion);
      networkSvg.appendChild(packet);
    });
  }

  // Subtle 3D card response on fine-pointer devices only.
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.dash-card, .lab-grid .card, #gh-repos .card').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--tilt-x', (-y * 3.5).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', (x * 4).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }

  // Make project filtering feel intentional and provide a visible result count.
  var filterHost = document.querySelector('#filters');
  var projectHost = document.querySelector('#grid');
  if (filterHost && projectHost) {
    var count = document.createElement('span');
    count.className = 'filter-count';
    count.setAttribute('aria-live', 'polite');
    filterHost.appendChild(count);
    var updateCount = function () {
      count.textContent = projectHost.children.length + ' projects shown';
      Array.prototype.forEach.call(projectHost.children, function (card, i) {
        card.style.setProperty('--reveal-delay', Math.min(i * 55, 330) + 'ms');
        card.classList.add('motion-card', 'motion-in');
      });
    };
    updateCount();
    filterHost.addEventListener('click', function () { window.setTimeout(updateCount, 0); });
  }

  // Add a small live timestamp to the terminal header; no location is requested.
  var terminalBar = document.querySelector('.sh .bar');
  if (terminalBar) {
    var clock = document.createElement('span');
    clock.className = 'terminal-clock';
    terminalBar.appendChild(clock);
    var tickClock = function () {
      clock.textContent = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
    };
    tickClock();
    window.setInterval(tickClock, 1000);
  }

  // Keyboard shortcut: / focuses the portfolio terminal when not typing elsewhere.
  document.addEventListener('keydown', function (event) {
    var target = event.target;
    var typing = target && /INPUT|TEXTAREA|SELECT/.test(target.tagName);
    if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      var terminalInput = document.querySelector('#si');
      if (terminalInput) terminalInput.focus();
    }
  });
})();
