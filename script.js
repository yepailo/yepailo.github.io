// ---------- Data (edit here to update the site) ----------
const jobs = [
  {
    role: "Master Thesis · Generative AI for Requirements Validation",
    org: "Mercedes-Benz AG",
    date: "03/2025 – 09/2025",
    points: [
      "Designed and implemented an end-to-end Python pipeline that derives test cases from natural-language system and functional requirements using LLMs, following the V-Model.",
      "Implemented retrieval-based knowledge support using knowledge graphs (LangChain, vector database) for consistent requirement interpretation.",
      "Developed LangChain agents with prompt engineering and MCP-based tools for retrieval and knowledge-graph access.",
      "Exposed Simulink test execution as an MCP tool so agents run generated test cases and return results automatically.",
      "Deployed an internal QA assistant (RAG + Open WebUI) on Azure Databricks to improve knowledge retrieval for engineering teams.",
      "Evaluated generated artifacts with RAGAS plus conformance and reproducibility metrics.",
      "Led a workshop on applying generative AI for the Thermal Comfort team."
    ]
  },
  {
    role: "Internship · System Verification & Validation",
    org: "Mercedes-Benz AG",
    date: "04/2024 – 09/2024",
    points: [
      "Created and maintained test specifications from system and software requirements with full requirement-to-test traceability.",
      "Executed HiL/MiL verification using Vector VT System, CANoe and Simulink/TargetLink, with closed-loop validation via restbus simulation.",
      "Performed ECU diagnostics, fault injection, flashing and parameterisation (Softing DTS9, DoIP/XCP) and validated software updates.",
      "Built a Python tool to automate Diagnostic Trouble Code (DTC) testing for embedded software.",
      "Automated sensor data processing and visualisation with CAPL/CASL scripting in CANoe and CANape."
    ]
  },
  {
    role: "Working Student · Software Engineering Automated Driving",
    org: "Mercedes-Benz AG",
    date: "11/2023 – 03/2024",
    points: [
      "Supported software integration and release validation for 6th-generation ADAS using GitLab CI/CD.",
      "Performed low-level microcontroller debugging with Trace32.",
      "Built and maintained a flash environment for ECU software updates over Linux and SSH.",
      "Automated Jira ticket creation for flash requests via the Jira REST API, cutting manual effort and improving traceability."
    ]
  },
  {
    role: "Student Assistant · Measurement Automation",
    org: "University of Stuttgart",
    date: "06/2023 – 10/2023",
    points: [
      "Automated measurement data acquisition with a Keithley 2450 SourceMeter in Python.",
      "Designed and validated a closed-loop MPPT control algorithm (C++) on an Arduino-based boost converter."
    ]
  },
  {
    role: "Systems Engineer · DevOps & Reliability",
    org: "Infosys",
    date: "11/2020 – 04/2022",
    points: [
      "Built CI/CD pipelines and supported containerised deployments (Docker, Kubernetes) on Linux servers.",
      "Created monitoring dashboards with Splunk, Grafana, AppDynamics and Prometheus and improved incident response.",
      "Analysed application logs and troubleshot deployment and production issues."
    ]
  }
];

const skills = {
  "Embedded & Automotive": ["HiL / MiL", "Simulink / TargetLink", "Vector CANoe", "Vector CANape", "VT System", "ECU Diagnostics", "DoIP / XCP", "Fault Injection", "Trace32", "V-Model", "Requirements Engineering", "Restbus Simulation"],
  "LLM & AI": ["RAG", "Knowledge Graphs", "LangChain Agents", "LlamaIndex", "Prompt Engineering", "Text Embeddings", "Vector DBs (FAISS)", "MCP", "Azure OpenAI", "RAGAS", "Open WebUI"],
  "Programming": ["Python", "C", "C++", "Bash", "CAPL", "FastAPI", "Flask"],
  "Cloud & DevOps": ["AWS", "GCP", "Azure Databricks", "Git", "GitLab CI/CD", "Docker", "Kubernetes", "Linux", "Grafana", "Prometheus", "Splunk", "AppDynamics", "Jira REST API"]
};

// ---------- Typing effect ----------
const phrases = ["HiL/MiL test setups.", "LLM pipelines with RAG.", "ECU diagnostics & flashing tools.", "LangChain agents with MCP tools.", "reliable automotive software."];
const typed = document.getElementById("typed");
let pi = 0, ci = 0, deleting = false;
function type() {
  const word = phrases[pi];
  typed.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) ci++;
  else if (deleting && ci > 0) ci--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1600); }
  else { deleting = false; pi = (pi + 1) % phrases.length; }
  setTimeout(type, deleting ? 35 : 70);
}
type();

// ---------- Timeline ----------
const timeline = document.getElementById("timeline");
jobs.forEach((j, i) => {
  const el = document.createElement("div");
  el.className = "card job" + (i === 0 ? " open" : "");
  el.innerHTML = `
    <div class="job-head">
      <h4>${j.role} <span class="org">@ ${j.org}</span></h4>
      <span class="date">${j.date}</span>
    </div>
    <p class="toggle">${i === 0 ? "▾ Hide details" : "▸ Show details"}</p>
    <ul>${j.points.map(p => `<li>${p}</li>`).join("")}</ul>`;
  el.addEventListener("click", () => {
    el.classList.toggle("open");
    el.querySelector(".toggle").textContent = el.classList.contains("open") ? "▾ Hide details" : "▸ Show details";
  });
  timeline.appendChild(el);
});

// ---------- Skills filter ----------
const filters = document.getElementById("skillFilters");
const chips = document.getElementById("skillChips");
["All", ...Object.keys(skills)].forEach((cat, i) => {
  const b = document.createElement("button");
  b.textContent = cat;
  if (i === 0) b.classList.add("active");
  b.onclick = () => {
    filters.querySelectorAll("button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    chips.querySelectorAll(".chip").forEach(c => c.classList.toggle("hide", cat !== "All" && c.dataset.cat !== cat));
  };
  filters.appendChild(b);
});
Object.entries(skills).forEach(([cat, list]) => list.forEach(s => {
  const c = document.createElement("span");
  c.className = "chip"; c.dataset.cat = cat; c.textContent = s;
  chips.appendChild(c);
}));

// ---------- Thesis architecture (interactive) ----------
const archInfo = document.getElementById("archInfo");
const nodes = document.querySelectorAll("#arch .node");
const select = (els, text) => {
  nodes.forEach(n => n.classList.remove("active"));
  els.forEach(n => n.classList.add("active"));
  archInfo.textContent = text;
};
nodes.forEach(n => n.addEventListener("click", () => { stopFlow(); select([n], n.dataset.info); }));

const flow = [
  [0, "1 · A functional requirement comes in."],
  [1, "2 · The LLM enhances it so it is clear and testable."],
  [2, "3 · The agent retrieves context through the MCP knowledge tools (system requirements, groups, signal meanings)."],
  [6, "…backed by system requirements, the FAISS vector DB and A2L/MF4 signal details."],
  [3, "4 · Use cases are generated from the enriched requirement."],
  [4, "5 · Use cases become executable test cases."],
  [5, "6 · The MCP execution tools load test data and run the Simulink model under test."],
  [7, "7 · Logs and scope views come back as test results. Done, with no manual step in between."]
];
let flowTimer = null;
const playBtn = document.getElementById("playFlow");
function stopFlow() { clearTimeout(flowTimer); flowTimer = null; playBtn.textContent = "▶ Play the flow"; }
playBtn.onclick = () => {
  if (flowTimer) return stopFlow();
  playBtn.textContent = "■ Stop";
  let i = 0;
  const tick = () => {
    const [step, text] = flow[i];
    select([...nodes].filter(n => +n.dataset.step === step), text);
    i++;
    flowTimer = i < flow.length ? setTimeout(tick, 2200) : (setTimeout(stopFlow, 2200), null);
    if (!flowTimer) playBtn.textContent = "▶ Play again";
  };
  tick();
};

// ---------- Scroll reveal, counters, active nav ----------
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.querySelectorAll("[data-count]").forEach(el => {
  const target = +el.dataset.count; let n = 0;
  const step = () => { n++; el.textContent = n; if (n < target) setTimeout(step, 1200 / target); };
  setTimeout(step, 400);
});

const navLinks = document.querySelectorAll(".nav nav a");
const navIO = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach(s => navIO.observe(s));

// ---------- 3D tilt on project cards ----------
document.querySelectorAll(".tilt").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  card.addEventListener("mouseleave", () => card.style.transform = "");
});

// ---------- Theme toggle ----------
const root = document.documentElement, toggle = document.getElementById("themeToggle");
const setTheme = t => { root.dataset.theme = t; toggle.textContent = t === "dark" ? "☀" : "☾"; localStorage.setItem("theme", t); };
setTheme(localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
toggle.onclick = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");

// ---------- Copy email ----------
document.getElementById("copyEmail").onclick = async e => {
  await navigator.clipboard.writeText("yeldopailogigy@gmail.com");
  e.target.textContent = "Copied ✓";
  setTimeout(() => e.target.textContent = "Copy email", 1800);
};
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Background: connected "neural network" particles ----------
const cv = document.getElementById("bg"), ctx = cv.getContext("2d");
let pts = [], mouse = { x: -999, y: -999 };
function resize() {
  cv.width = innerWidth; cv.height = innerHeight;
  pts = Array.from({ length: Math.min(80, Math.floor(innerWidth / 18)) }, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
  }));
}
addEventListener("resize", resize);
addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
resize();
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  const color = getComputedStyle(root).getPropertyValue("--accent").trim();
  ctx.fillStyle = ctx.strokeStyle = color;
  pts.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > cv.width) p.vx *= -1;
    if (p.y < 0 || p.y > cv.height) p.vy *= -1;
    ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
  });
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (d < 120) { ctx.globalAlpha = (1 - d / 120) * 0.25; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
    }
    const dm = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y);
    if (dm < 160) { ctx.globalAlpha = (1 - dm / 160) * 0.5; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
  }
  ctx.globalAlpha = 1;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(draw);
}
draw();
