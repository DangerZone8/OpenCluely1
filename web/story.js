(function () {
  "use strict";
  if (document.getElementById("slickly-story")) return;

  var section = document.createElement("section");
  section.className = "story-section";
  section.id = "slickly-story";
  section.setAttribute("aria-labelledby", "story-title");
  section.innerHTML = `
    <div class="story-wrap">
      <header class="story-heading">
        <div><p class="story-kicker">A story in five scenes</p><h2 id="story-title">One big moment.<br><em>A whole new future.</em></h2></div>
        <p class="story-heading-copy">A late-night goal becomes a confident conversation, a new opportunity, and a reason to celebrate. This is the Slickly story.</p>
      </header>
      <div class="story-experience">
        <div class="story-stage" aria-label="Animated illustrated story about preparing for an interview with Slickly">
          <div class="story-stage-top"><span>THE SLICKLY STORY</span><span class="story-live"><i></i> CHAPTER <b data-story-number>01</b> / 05</span></div>
          <div class="story-art-wrap">
            <svg class="story-art" viewBox="0 0 1200 720" role="img" aria-labelledby="story-art-title story-art-desc">
              <title id="story-art-title">A journey from interview nerves to a new opportunity</title>
              <desc id="story-art-desc">A continuous illustrated story: a student prepares at night, opens Slickly, joins an interview, uses their notes and context, then celebrates a job offer.</desc>
              <defs>
                <linearGradient id="roomNight" x2="1" y2="1"><stop stop-color="#111c36"/><stop offset=".56" stop-color="#172b32"/><stop offset="1" stop-color="#101a19"/></linearGradient>
                <linearGradient id="roomDawn" x2="0" y2="1"><stop stop-color="#293e64"/><stop offset=".58" stop-color="#d58a65"/><stop offset="1" stop-color="#f2bf76"/></linearGradient>
                <linearGradient id="deskGrad" x2="0" y2="1"><stop stop-color="#927052"/><stop offset="1" stop-color="#3d2d2b"/></linearGradient>
                <linearGradient id="screenGrad" x2="1" y2="1"><stop stop-color="#152a27"/><stop offset="1" stop-color="#071310"/></linearGradient>
                <linearGradient id="limeGrad" x2="1" y2="1"><stop stop-color="#e1ff8a"/><stop offset=".5" stop-color="#9df34b"/><stop offset="1" stop-color="#36ce87"/></linearGradient>
                <linearGradient id="skinGrad" x2="1" y2="1"><stop stop-color="#f3c49a"/><stop offset="1" stop-color="#b8795d"/></linearGradient>
                <linearGradient id="hoodieGrad" x2="1" y2="1"><stop stop-color="#526b85"/><stop offset="1" stop-color="#26364f"/></linearGradient>
                <linearGradient id="glass" x2="1" y2="1"><stop stop-color="#eaffd9" stop-opacity=".25"/><stop offset="1" stop-color="#b8ffd9" stop-opacity=".035"/></linearGradient>
                <radialGradient id="greenAura"><stop stop-color="#aaff54" stop-opacity=".48"/><stop offset="1" stop-color="#4cff9a" stop-opacity="0"/></radialGradient>
                <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="18"/></filter>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
                <symbol id="student" viewBox="0 0 250 360">
                  <path d="M42 360Q35 255 64 190Q85 153 126 153Q178 154 195 205L225 360Z" fill="url(#hoodieGrad)"/>
                  <path d="M87 183Q125 213 167 180L184 220Q128 256 70 218Z" fill="#7189a0" opacity=".55"/>
                  <path d="M93 152Q83 121 89 91Q96 38 143 36Q191 39 194 96Q197 142 169 166Q127 185 93 152Z" fill="url(#skinGrad)"/>
                  <path d="M81 111Q70 54 119 22Q164 -1 201 46Q215 70 195 111L182 84Q160 57 125 69Q103 73 81 111Z" fill="#1d202b"/>
                  <path d="M94 95Q111 78 137 83" stroke="#302d32" stroke-width="8" stroke-linecap="round"/>
                  <ellipse cx="119" cy="111" rx="6" ry="8" fill="#222b36"/><ellipse cx="164" cy="108" rx="6" ry="8" fill="#222b36"/>
                  <path d="M126 143Q144 151 160 139" stroke="#965e52" stroke-width="4" fill="none" stroke-linecap="round"/>
                  <path d="M69 229Q35 232 24 276L13 311" stroke="url(#skinGrad)" stroke-width="24" stroke-linecap="round" fill="none"/>
                  <path d="M189 225Q217 234 230 268" stroke="url(#skinGrad)" stroke-width="23" stroke-linecap="round" fill="none"/>
                </symbol>
              </defs>
              <g class="story-bg">
                <rect width="1200" height="720" rx="22" fill="url(#roomNight)"/>
                <circle cx="920" cy="160" r="210" fill="url(#greenAura)" opacity=".4"/>
                <g opacity=".12" stroke="#c9f9d0"><path d="M0 570H1200M0 620H1200M160 0V720M320 0V720M480 0V720M640 0V720M800 0V720M960 0V720"/></g>
                <rect x="770" y="70" width="300" height="245" rx="12" fill="#0d1c29" stroke="#728a89" stroke-opacity=".65" stroke-width="8"/>
                <rect x="786" y="86" width="268" height="212" rx="5" fill="#233d50"/>
                <circle cx="965" cy="142" r="42" fill="#d5ecad" opacity=".86"/>
                <path d="M786 254L888 175L945 225L1002 167L1054 226V298H786Z" fill="#526b70" opacity=".75"/>
                <path d="M0 570Q300 530 600 566T1200 550V720H0Z" fill="#0d151b" opacity=".45"/>
              </g>

              <g class="story-scene-art is-active" data-story-scene="0">
                <g class="scene-floating"><rect x="90" y="82" width="255" height="112" rx="16" fill="#101b2c" stroke="#8092a8" stroke-opacity=".45"/><text x="118" y="126" fill="#d5e6f3" font-size="22" font-family="Arial">INTERVIEW TOMORROW</text><text x="118" y="165" fill="#a5b7c9" font-size="17" font-family="Arial">You’ve got this.</text></g>
                <g transform="translate(140 255) scale(1.18)"><use href="#student" width="250" height="360"/></g>
                <ellipse cx="610" cy="616" rx="520" ry="34" fill="#02070c" opacity=".5" filter="url(#shadow)"/>
                <path d="M0 550Q540 515 1200 548V720H0Z" fill="url(#deskGrad)"/>
                <g class="laptop-closed"><path d="M570 548L965 548L1032 590L525 590Z" fill="#a6b9b4"/><path d="M590 550L955 550L995 578L556 578Z" fill="#24383b"/><path d="M730 559h72" stroke="#b9d7c5" stroke-width="3" opacity=".6"/></g>
                <g transform="translate(95 515)"><rect width="95" height="55" rx="8" fill="#1b2930"/><text x="15" y="34" font-size="16" fill="#d8e5e4" font-family="Arial">DREAM</text></g>
                <text x="845" y="385" fill="#d9e7e4" font-size="19" font-family="Arial" opacity=".8">11:47 PM</text>
                <path d="M480 410Q515 385 542 407" stroke="#f3c49a" stroke-width="17" stroke-linecap="round" fill="none"/>
              </g>

              <g class="story-scene-art" data-story-scene="1">
                <circle cx="820" cy="330" r="280" fill="url(#greenAura)" filter="url(#softGlow)"/>
                <g transform="translate(80 255) scale(1.18)"><use href="#student" width="250" height="360"/></g>
                <path d="M0 550Q540 515 1200 548V720H0Z" fill="url(#deskGrad)"/>
                <g class="laptop-open">
                  <path d="M540 310Q540 292 558 292H958Q976 292 976 310V548H540Z" fill="#9bb3a9" stroke="#d9f2d6" stroke-width="5"/>
                  <rect x="555" y="307" width="406" height="223" rx="8" fill="url(#screenGrad)"/>
                  <circle cx="758" cy="420" r="85" fill="url(#greenAura)"/>
                  <path d="M743 365Q786 347 800 382Q813 412 773 434Q737 454 757 479Q779 501 815 473" fill="none" stroke="url(#limeGrad)" stroke-width="21" stroke-linecap="round"/>
                  <text x="758" y="510" fill="#efffe7" font-size="23" font-family="Arial" font-weight="700" text-anchor="middle">SLICKLY AI</text>
                  <path d="M500 550H1015L1062 588Q1066 599 1048 600H465Q448 598 454 585Z" fill="#c5d6c6"/>
                </g>
                <g class="scene-floating"><rect x="840" y="88" width="280" height="150" rx="18" fill="#10241e" stroke="#9efb67" stroke-opacity=".8" stroke-width="2"/><text x="875" y="132" fill="#b8ff7b" font-size="19" font-family="Arial">YOUR AI WORKSPACE</text><text x="875" y="176" fill="#f2f9ed" font-size="25" font-family="Arial" font-weight="700">Ready when you are.</text><text x="875" y="209" fill="#b1cbb2" font-size="16" font-family="Arial">Chat · Voice · Screen AI</text></g>
              </g>

              <g class="story-scene-art" data-story-scene="2">
                <path d="M0 550Q540 515 1200 548V720H0Z" fill="url(#deskGrad)"/>
                <g transform="translate(45 280) scale(1.05)"><use href="#student" width="250" height="360"/></g>
                <g class="interview-screen">
                  <rect x="410" y="100" width="690" height="430" rx="24" fill="#a8b9ae" stroke="#dff4d9" stroke-width="7"/>
                  <rect x="428" y="118" width="654" height="394" rx="14" fill="#101c27"/>
                  <rect x="450" y="140" width="610" height="38" rx="8" fill="#263b42"/>
                  <circle cx="472" cy="159" r="5" fill="#9df34b"/><text x="495" y="165" fill="#d9e9df" font-size="15" font-family="Arial">INTERVIEW ROOM · CONNECTED</text>
                  <rect x="455" y="195" width="288" height="235" rx="12" fill="#293d47"/>
                  <rect x="760" y="195" width="288" height="235" rx="12" fill="#314b4b"/>
                  <circle cx="600" cy="284" r="48" fill="#c68b6d"/><path d="M548 278Q553 213 608 221Q650 228 650 278Q613 248 548 278" fill="#302c35"/><path d="M530 412Q539 340 600 339Q667 341 680 412Z" fill="#657c90"/>
                  <circle cx="900" cy="284" r="48" fill="#e6bd98"/><path d="M851 273Q850 217 903 218Q952 218 951 276Q919 245 851 273" fill="#292c35"/><path d="M830 412Q839 340 900 339Q967 341 980 412Z" fill="#527b66"/>
                  <text x="485" y="460" fill="#f2f6eb" font-size="16" font-family="Arial">YOU</text><text x="790" y="460" fill="#f2f6eb" font-size="16" font-family="Arial">INTERVIEWER</text>
                  <g transform="translate(680 474)"><circle cx="0" cy="0" r="17" fill="#314b4d"/><circle cx="50" cy="0" r="17" fill="#314b4d"/><circle cx="100" cy="0" r="17" fill="#dc5c5c"/></g>
                </g>
                <g class="scene-floating"><rect x="800" y="48" width="310" height="55" rx="24" fill="#15382c" stroke="#a8f66e"/><circle cx="832" cy="75" r="9" fill="#a8f66e"/><text x="854" y="82" fill="#eaffdf" font-size="18" font-family="Arial">You’re ready. Be yourself.</text></g>
              </g>

              <g class="story-scene-art" data-story-scene="3">
                <circle cx="850" cy="330" r="300" fill="url(#greenAura)" filter="url(#softGlow)"/>
                <g transform="translate(20 290) scale(.92)"><use href="#student" width="250" height="360"/></g>
                <path d="M0 550Q540 515 1200 548V720H0Z" fill="url(#deskGrad)"/>
                <g class="app-window">
                  <rect x="330" y="78" width="770" height="475" rx="20" fill="#0e1d1b" stroke="#b7e5a7" stroke-opacity=".7" stroke-width="3"/>
                  <rect x="330" y="78" width="770" height="58" rx="20" fill="#1c3028"/>
                  <text x="365" y="115" fill="#d6ff8a" font-size="22" font-family="Arial" font-weight="700">✳ SLICKLY</text><text x="1005" y="114" fill="#a9bcae" font-size="14" font-family="Arial" text-anchor="end">YOUR WORKSPACE</text>
                  <rect x="365" y="160" width="435" height="345" rx="12" fill="#172824" stroke="#45624d"/>
                  <text x="395" y="202" fill="#9ff36b" font-size="15" font-family="Arial">INTERVIEW PREP · YOUR NOTES</text>
                  <text x="395" y="251" fill="#f1f8e9" font-size="26" font-family="Arial" font-weight="700">Make your thinking clear.</text>
                  <rect x="395" y="277" width="360" height="10" rx="5" fill="#506457"/><rect x="395" y="300" width="320" height="10" rx="5" fill="#40554a"/><rect x="395" y="323" width="340" height="10" rx="5" fill="#40554a"/>
                  <rect x="395" y="368" width="360" height="105" rx="10" fill="#233e2c" stroke="#83c75e" stroke-opacity=".7"/>
                  <text x="415" y="402" fill="#c9f9a3" font-size="15" font-family="Arial">YOUR CONTEXT</text><text x="415" y="435" fill="#f3f8e9" font-size="17" font-family="Arial">Prep notes · Key ideas · Next steps</text>
                  <rect x="820" y="160" width="245" height="145" rx="12" fill="#243b30" stroke="#a2e66c"/><text x="845" y="199" fill="#baff82" font-size="16" font-family="Arial">KEEP THE THREAD</text><text x="845" y="238" fill="#f1f7e9" font-size="19" font-family="Arial">Useful context</text><text x="845" y="269" fill="#c4d6c0" font-size="16" font-family="Arial">in one place.</text>
                  <rect x="820" y="325" width="245" height="180" rx="12" fill="#172c29" stroke="#456c53"/><circle cx="855" cy="365" r="12" fill="#a4ef68"/><text x="880" y="371" fill="#f2f8e9" font-size="16" font-family="Arial">Follow-up ideas</text><path d="M845 407H1035M845 438H1015M845 469H1025" stroke="#8cae91" stroke-width="7" stroke-linecap="round" opacity=".5"/>
                </g>
              </g>

              <g class="story-scene-art" data-story-scene="4">
                <rect width="1200" height="720" fill="url(#roomDawn)"/>
                <circle cx="940" cy="210" r="115" fill="#ffe2a2" opacity=".75"/>
                <path d="M0 500L160 330L280 470L420 285L570 480L740 320L880 470L1010 350L1200 510V720H0Z" fill="#41516a" opacity=".42"/>
                <path d="M0 570L160 460L300 565L450 420L620 560L780 450L930 555L1080 440L1200 535V720H0Z" fill="#273c4b" opacity=".5"/>
                <g class="celebrating-student" transform="translate(410 245) scale(1.4)">
                  <path d="M42 360Q35 255 64 190Q85 153 126 153Q178 154 195 205L225 360Z" fill="#263b55"/>
                  <path d="M93 152Q83 121 89 91Q96 38 143 36Q191 39 194 96Q197 142 169 166Q127 185 93 152Z" fill="url(#skinGrad)"/>
                  <path d="M81 111Q70 54 119 22Q164 -1 201 46Q215 70 195 111L182 84Q160 57 125 69Q103 73 81 111Z" fill="#1d202b"/>
                  <path d="M75 205L-12 115" stroke="#f3c49a" stroke-width="27" stroke-linecap="round"/><path d="M185 205L274 100" stroke="#f3c49a" stroke-width="27" stroke-linecap="round"/>
                  <path d="M-30 120L-42 85L-8 78L9 104Z" fill="#f3c49a"/><path d="M258 104L272 67L305 82L290 115Z" fill="#f3c49a"/>
                  <path d="M119 133Q145 166 174 131" stroke="#8f4e45" stroke-width="8" fill="none" stroke-linecap="round"/>
                </g>
                <g class="offer-card">
                  <rect x="730" y="170" width="350" height="340" rx="24" fill="#f0ffe5" stroke="#b6f879" stroke-width="5"/>
                  <circle cx="905" cy="258" r="55" fill="#c7f5a1"/><path d="M879 258L898 278L936 232" stroke="#236c3c" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                  <text x="905" y="365" text-anchor="middle" fill="#173624" font-size="36" font-family="Arial" font-weight="700">JOB OFFER!</text>
                  <text x="905" y="410" text-anchor="middle" fill="#3c6748" font-size="20" font-family="Arial">We’d love to have you.</text>
                  <text x="905" y="458" text-anchor="middle" fill="#527b5b" font-size="16" font-family="Arial">A new chapter starts here.</text>
                </g>
                <g class="confetti" fill="#c9ff77"><circle cx="180" cy="160" r="9"/><circle cx="330" cy="100" r="7"/><circle cx="620" cy="130" r="8"/><circle cx="1120" cy="150" r="10"/><circle cx="250" cy="380" r="8"/><circle cx="680" cy="570" r="7"/><circle cx="1080" cy="570" r="9"/></g>
              </g>
            </svg>
          </div>
          <div class="story-scene-copy" aria-live="polite"><div><span data-story-kicker>01 / THE LATE NIGHT</span><h3 data-story-title>One more thing to prepare for.</h3><p data-story-description>Tomorrow matters. The room is quiet, the laptop is closed, and the big question is on your mind.</p></div></div>
          <div class="story-footer"><div class="story-timeline" role="group" aria-label="Story chapters">
            <button type="button" data-story-step="0" aria-current="step"><span>01</span><b>The goal</b></button>
            <button type="button" data-story-step="1"><span>02</span><b>Discover Slickly</b></button>
            <button type="button" data-story-step="2"><span>03</span><b>The interview</b></button>
            <button type="button" data-story-step="3"><span>04</span><b>Stay in flow</b></button>
            <button type="button" data-story-step="4"><span>05</span><b>The offer</b></button>
          </div><div class="story-controls"><button type="button" data-story-prev aria-label="Previous scene">←</button><button type="button" data-story-pause aria-label="Pause animation">Ⅱ</button><button type="button" data-story-next aria-label="Next scene">→</button></div></div>
          <div class="story-progress"><span></span></div>
        </div>
      </div>
    </div>`;

  var hero = document.querySelector(".hero");
  if (hero && hero.parentNode) hero.parentNode.insertBefore(section, hero.nextSibling);
  else document.querySelector("main")?.prepend(section);

  // Subtle pointer parallax adds a sense of physical depth without hijacking scroll.
  var storyStage = section.querySelector(".story-stage");
  if (storyStage && window.matchMedia && window.matchMedia("(hover:hover) and (pointer:fine)").matches &&
      !(window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    storyStage.addEventListener("pointermove", function(event) {
      var rect = storyStage.getBoundingClientRect();
      var px = (event.clientX - rect.left) / rect.width;
      var py = (event.clientY - rect.top) / rect.height;
      storyStage.style.setProperty("--story-pointer-x", (px * 100) + "%");
      storyStage.style.setProperty("--story-pointer-y", (py * 100) + "%");
      storyStage.style.setProperty("--story-tilt-x", ((.5 - py) * 1.35) + "deg");
      storyStage.style.setProperty("--story-tilt-y", ((px - .5) * 1.8) + "deg");
    });
    storyStage.addEventListener("pointerleave", function() {
      storyStage.style.setProperty("--story-tilt-x", "0deg");
      storyStage.style.setProperty("--story-tilt-y", "0deg");
      storyStage.style.setProperty("--story-pointer-x", "50%");
      storyStage.style.setProperty("--story-pointer-y", "48%");
    });
  }

  var steps = Array.prototype.slice.call(section.querySelectorAll("[data-story-step]"));
  var scenes = Array.prototype.slice.call(section.querySelectorAll("[data-story-scene]"));
  var progress = section.querySelector(".story-progress span");
  var number = section.querySelector("[data-story-number]");
  var kicker = section.querySelector("[data-story-kicker]");
  var title = section.querySelector("[data-story-title]");
  var description = section.querySelector("[data-story-description]");
  var pause = section.querySelector("[data-story-pause]");
  var current = 0;
  var timer = null;
  var paused = false;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var copy = [
    ["01 / THE LATE NIGHT","One more thing to prepare for.","Tomorrow matters. The room is quiet, the laptop is closed, and the big question is on your mind."],
    ["02 / A NEW GLOW","Meet your new workspace.","You open Slickly. Chat, Voice AI and Screen AI bring your preparation tools into one focused workspace."],
    ["03 / SHOW UP","The interview begins.","The call connects. Take a breath, listen carefully and let your own knowledge lead the conversation."],
    ["04 / IN YOUR CORNER","Keep your thoughts together.","Slickly helps organise prep notes, context and follow-up ideas, so you can stay focused on the conversation."],
    ["05 / THE NEXT CHAPTER","You did it. Congratulations!","The message arrives. The work you put in brought you here. Take the win — and imagine what comes next."]
  ];
  function show(index) {
    current = (index + scenes.length) % scenes.length;
    steps.forEach(function (step) {
      var active = Number(step.getAttribute("data-story-step")) === current;
      if (active) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    scenes.forEach(function (scene) { scene.classList.toggle("is-active", Number(scene.getAttribute("data-story-scene")) === current); });
    if (section._story3d) section._story3d.applyScene(current);
    number.textContent = String(current + 1).padStart(2, "0");
    kicker.textContent = copy[current][0];
    title.textContent = copy[current][1];
    description.textContent = copy[current][2];
    progress.style.width = ((current + 1) / scenes.length * 100) + "%";
  }
  function stop() { if (timer) window.clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (paused || reduced || document.hidden) return;
    timer = window.setInterval(function () { show(current + 1); }, 6200);
  }
  steps.forEach(function (step) { step.addEventListener("click", function () { show(Number(step.getAttribute("data-story-step"))); start(); }); });
  section.querySelector("[data-story-prev]").addEventListener("click", function () { show(current - 1); start(); });
  section.querySelector("[data-story-next]").addEventListener("click", function () { show(current + 1); start(); });
  pause.addEventListener("click", function () {
    paused = !paused;
    pause.textContent = paused ? "▶" : "Ⅱ";
    pause.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    start();
  });
  section.addEventListener("mouseenter", stop);
  section.addEventListener("mouseleave", start);
  section.addEventListener("focusin", stop);
  section.addEventListener("focusout", function (event) { if (!section.contains(event.relatedTarget)) start(); });
  document.addEventListener("visibilitychange", start);
  section.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") { show(current + 1); start(); }
    if (event.key === "ArrowLeft") { show(current - 1); start(); }
  });

  // Progressive-enhancement 3D story. The illustrated story remains as a fallback
  // when WebGL or the remote Three.js module is unavailable.
  var story3dCanvas = document.createElement("canvas");
  story3dCanvas.className = "story-3d-canvas";
  story3dCanvas.setAttribute("aria-hidden", "true");
  section.querySelector(".story-art-wrap").appendChild(story3dCanvas);
  section.classList.add("story-3d-pending");

  function boot3DStory(THREE) {
    try {
      var renderer = new THREE.WebGLRenderer({ canvas: story3dCanvas, antialias: true, alpha: false, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.setSize(story3dCanvas.clientWidth || 1200, story3dCanvas.clientHeight || 720, false);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;

      var scene = new THREE.Scene();
      scene.background = new THREE.Color("#101916");
      scene.fog = new THREE.Fog("#101916", 12, 32);
      var camera = new THREE.PerspectiveCamera(36, 5 / 3, .1, 100);
      camera.position.set(0, 4.4, 13);
      var clock = new THREE.Clock();
      var mat = function(color, roughness, metalness) {
        return new THREE.MeshStandardMaterial({ color: color, roughness: roughness == null ? .72 : roughness, metalness: metalness || 0 });
      };
      var wood = mat("#684a36"), dark = mat("#17232a"), metal = mat("#aab8b2", .28, .78);
      var skin = mat("#bd8062"), hair = mat("#211e25"), hoodie = mat("#334c65");
      var lime = mat("#baff73", .35, .18), glass = new THREE.MeshStandardMaterial({color:"#172e36",roughness:.18,metalness:.35});
      var add = function(geometry, material, parent, x,y,z) {
        var mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x||0,y||0,z||0); mesh.castShadow=true; mesh.receiveShadow=true;
        (parent||scene).add(mesh); return mesh;
      };
      scene.add(new THREE.HemisphereLight("#dce9df", "#26302c", 2.0));
      var key = new THREE.DirectionalLight("#ffe0bd", 3.2); key.position.set(-5,9,7); key.castShadow=true; key.shadow.mapSize.set(2048,2048); scene.add(key);
      var rim = new THREE.PointLight("#a7ff72", 18, 18); rim.position.set(4,4,1); scene.add(rim);
      var floor = add(new THREE.PlaneGeometry(40,40), mat("#18211f"), scene, 0,-.08,0); floor.rotation.x=-Math.PI/2;
      var backWall = add(new THREE.BoxGeometry(18,9,.25), mat("#202d32"), scene, 0,4.4,-5);
      var windowFrame = add(new THREE.BoxGeometry(4.6,3.4,.18), metal, scene, 3.7,5,-4.78);
      var windowGlass = add(new THREE.PlaneGeometry(4.25,3.05), mat("#354f65",.2,.1), scene, 3.7,5,-4.65);
      var mullion = add(new THREE.BoxGeometry(.07,3.05,.06), metal, scene, 3.7,5,-4.57);
      var sill = add(new THREE.BoxGeometry(4.7,.12,.32), wood, scene, 3.7,3.28,-4.65);
      var desk = add(new THREE.BoxGeometry(9,.22,3.3), wood, scene, 0,1.05,-.15);
      for (var legX of [-3.9,3.9]) for (var legZ of [-1.25,1.25]) add(new THREE.BoxGeometry(.16,1.1,.16), dark, scene, legX,.48,legZ);
      var laptop = new THREE.Group(); scene.add(laptop); laptop.position.set(.45,1.2,-.25);
      var base = add(new THREE.BoxGeometry(3.5,.13,2.35), metal, laptop,0,0,0);
      var keyboard = add(new THREE.BoxGeometry(2.5,.025,1.25), dark, laptop,0,.08,.15);
      var screenPivot = new THREE.Group(); laptop.add(screenPivot); screenPivot.position.set(0,.08,-1.08);
      var screenBack = add(new THREE.BoxGeometry(3.5,2.25,.12), metal, screenPivot,0,1.1,0);
      var screen = add(new THREE.PlaneGeometry(3.25,1.98), glass, screenPivot,0,1.1,.071);
      var logoGlow = add(new THREE.TorusGeometry(.36,.09,12,48), lime, screenPivot,0,1.22,.09); 
      var screenText = add(new THREE.BoxGeometry(1.1,.035,.025), lime, screenPivot,0,.55,.1);
      screenPivot.rotation.x = -1.25;
      var person = new THREE.Group(); scene.add(person); person.position.set(-2.1,0,1.15);
      var torso = add(new THREE.CapsuleGeometry(.68,.9,8,16), hoodie, person,0,1.75,0);
      // Tailored hoodie silhouette: hood, shoulder seams, pocket and drawstrings.
      var hood = add(new THREE.TorusGeometry(.39,.13,12,32,Math.PI),mat("#263c53"),person,0,2.48,-.34); hood.rotation.x=Math.PI/2;
      var hoodPanel = add(new THREE.SphereGeometry(.48,24,16),mat("#2b4058"),person,0,2.72,-.28); hoodPanel.scale.set(.82,.72,.38);
      var pocket = add(new THREE.BoxGeometry(.78,.34,.09),mat("#293f57"),person,0,1.42,.59); pocket.rotation.x=-.08;
      var seamMat=mat("#71869a",.86);
      [-.34,.34].forEach(function(x){var seam=add(new THREE.CylinderGeometry(.012,.012,.72,8),seamMat,person,x,1.78,.61);seam.rotation.z=x<0?-.08:.08;});
      for(var cordX of [-.12,.12]){var cord=add(new THREE.CylinderGeometry(.018,.018,.35,8),mat("#d0d6cb"),person,cordX,2.18,.59);cord.rotation.z=cordX<0?-.08:.08;}
      // Seated legs and shoes complete the character silhouette beneath the desk edge.
      var trouser=mat("#202d3d"), shoeMat=mat("#182027",.52,.08);
      var legL=add(new THREE.CapsuleGeometry(.22,.88,8,12),trouser,person,-.34,.42,.18);legL.rotation.x=.72;legL.rotation.z=-.08;
      var legR=add(new THREE.CapsuleGeometry(.22,.88,8,12),trouser,person,.34,.42,.18);legR.rotation.x=.72;legR.rotation.z=.08;
      var shoeL=add(new THREE.BoxGeometry(.34,.17,.62),shoeMat,person,-.38,.1,.82);shoeL.rotation.y=-.08;
      var shoeR=add(new THREE.BoxGeometry(.34,.17,.62),shoeMat,person,.38,.1,.82);shoeR.rotation.y=.08;
      var neck = add(new THREE.CylinderGeometry(.19,.22,.32,16), skin, person,0,2.55,0);
      var head = add(new THREE.SphereGeometry(.56,32,24), skin, person,0,3.22,0); head.scale.set(.86,1.08,.9);
      var hairCap = add(new THREE.SphereGeometry(.57,32,20,0,Math.PI*2,0,Math.PI*.58), hair, person,0,3.48,-.03);
      var fringe = add(new THREE.BoxGeometry(.72,.2,.24), hair, person,0,3.55,.42);
      var earL = add(new THREE.SphereGeometry(.12,16,12), skin, person,-.49,3.2,0);
      var earR = add(new THREE.SphereGeometry(.12,16,12), skin, person,.49,3.2,0);
      var eyeWhite = mat("#f1e6d8",.42), irisMat = mat("#4b625d",.3), pupilMat = mat("#171d20",.25);
      var eyePairs = [];
      for (var eyeX of [-.19,.19]) {
        add(new THREE.SphereGeometry(.075,16,12),eyeWhite,person,eyeX,3.27,.475);
        var iris=add(new THREE.SphereGeometry(.039,14,10),irisMat,person,eyeX,3.27,.535);
        add(new THREE.SphereGeometry(.019,12,8),pupilMat,person,eyeX,3.27,.566);
        eyePairs.push(iris);
      }
      // Articulated arms and hands let the same protagonist visibly type, react and celebrate.
      var armL = new THREE.Group(); person.add(armL); armL.position.set(-.66,2.12,.08);
      var armR = new THREE.Group(); person.add(armR); armR.position.set(.66,2.12,.08);
      var sleeveL = add(new THREE.CapsuleGeometry(.16,.72,8,16),hoodie,armL,-.12,-.34,.02); sleeveL.rotation.z=-.42;
      var sleeveR = add(new THREE.CapsuleGeometry(.16,.72,8,16),hoodie,armR,.12,-.34,.02); sleeveR.rotation.z=.42;
      var forearmMat = mat("#bd8062");
      var forearmL = add(new THREE.CapsuleGeometry(.105,.48,8,12),forearmMat,armL,-.30,-.72,.12); forearmL.rotation.z=-.42;
      var forearmR = add(new THREE.CapsuleGeometry(.105,.48,8,12),forearmMat,armR,.30,-.72,.12); forearmR.rotation.z=.42;
      var handL = add(new THREE.SphereGeometry(.14,18,14),skin,armL,-.43,-.98,.18); handL.scale.set(1,.72,1.2);
      var handR = add(new THREE.SphereGeometry(.14,18,14),skin,armR,.43,-.98,.18); handR.scale.set(1,.72,1.2);
      // Individually modelled fingers add readable hand silhouettes during typing and celebration.
      var fingers = [];
      [-1,1].forEach(function(side) {
        var hand = side < 0 ? handL : handR;
        for (var fi=0;fi<4;fi++) {
          var finger = add(new THREE.CapsuleGeometry(.035,.13,5,8),skin,hand,(fi-1.5)*.065,-.09,.08);
          finger.rotation.z=(fi-1.5)*-.13;
          fingers.push(finger);
        }
        var thumb = add(new THREE.CapsuleGeometry(.04,.11,5,8),skin,hand,side<0?.1:-.1,-.015,.02);
        thumb.rotation.z=side<0?-.8:.8;
        fingers.push(thumb);
      });
      // Expressive face details are kept subtle and consistent across every chapter.
      var browMat = mat("#30252a");
      for (var browX of [-.2,.2]) { var brow=add(new THREE.BoxGeometry(.17,.035,.045),browMat,person,browX,3.39,.475); brow.rotation.z=browX<0?-.08:.08; }
      var nose = add(new THREE.SphereGeometry(.075,14,12),skin,person,0,3.12,.52); nose.scale.set(.72,1,1.05);
      var mouth = add(new THREE.BoxGeometry(.17,.025,.025),mat("#8c4d48"),person,0,2.99,.49);
      var hoodieZip = add(new THREE.CylinderGeometry(.012,.012,.9,8),mat("#a9bdba",.4,.45),person,0,1.73,.61);
      // Warm lived-in room dressing: lamp, books, plant, phone and a soft pool of light.
      var lampBase=add(new THREE.CylinderGeometry(.34,.4,.09,32),metal,scene,-4.05,1.2,-1.25);
      var lampStem=add(new THREE.CylinderGeometry(.045,.06,1.05,16),metal,scene,-4.05,1.72,-1.25);
      var lampShade=add(new THREE.ConeGeometry(.48,.62,32,1,true),mat("#d8c79e",.48),scene,-4.05,2.48,-1.25); lampShade.rotation.x=Math.PI;
      var lampLight=new THREE.PointLight("#ffd69a",22,8); lampLight.position.set(-4.05,2.2,-1.2); scene.add(lampLight);
      var bookMat=mat("#9b5948"); for(var bi=0;bi<3;bi++){var book=add(new THREE.BoxGeometry(.42,.09,.62),bi%2?dark:bookMat,scene,-3.55+bi*.08,1.22+bi*.1,-.72);}
      var phone=add(new THREE.BoxGeometry(.34,.055,.62),dark,scene,3.5,1.2,.55); phone.rotation.y=-.18;
      var phoneScreen=add(new THREE.PlaneGeometry(.28,.54),mat("#9bdc9b",.3),scene,3.5,1.232,.55); phoneScreen.rotation.x=-Math.PI/2; phoneScreen.rotation.z=-.18;
      var plantPot=add(new THREE.CylinderGeometry(.25,.19,.42,24),mat("#a86e4c"),scene,4.25,1.35,-2.9);
      for(var leafI=0;leafI<7;leafI++){var leaf=add(new THREE.SphereGeometry(.12,12,10),mat("#4b8b62"),scene,4.25+Math.cos(leafI)*.28,1.75+(leafI%3)*.18,-2.9+Math.sin(leafI)*.22);leaf.scale.set(.65,1.8,.55);leaf.rotation.z=Math.cos(leafI)*.5;}
      var chair = new THREE.Group(); scene.add(chair); chair.position.set(-2.1,0,2.05);
      add(new THREE.BoxGeometry(1.5,1.7,.22), dark, chair,0,1.2,-.3);
      add(new THREE.BoxGeometry(1.55,.22,1.3), dark, chair,0,.48,.1);
      var interviewer = new THREE.Group(); scene.add(interviewer); interviewer.position.set(3.6,2.3,-2.1);
      add(new THREE.BoxGeometry(2.25,2.25,.15), dark, interviewer,0,0,0);
      var interviewerFace = add(new THREE.SphereGeometry(.42,24,18), mat("#d9a27f"), interviewer,0,.35,.12);
      add(new THREE.SphereGeometry(.44,24,18,0,Math.PI*2,0,Math.PI*.6), hair, interviewer,0,.55,.1);
      var interviewerBody = add(new THREE.CapsuleGeometry(.48,.55,6,12), mat("#607c70"), interviewer,0,-.55,.1);
      // Full 3D interview and product windows, rather than a distant floating head.
      var callWindow = new THREE.Group(); scene.add(callWindow); callWindow.position.set(.7,3.35,-2.35);
      add(new THREE.BoxGeometry(6.5,3.75,.16),mat("#b7c8bd",.3,.55),callWindow,0,0,0);
      add(new THREE.BoxGeometry(6.25,3.5,.08),mat("#101d25",.4),callWindow,0,0,.12);
      add(new THREE.BoxGeometry(6.1,.36,.04),mat("#233a3c"),callWindow,0,1.48,.19);
      add(new THREE.SphereGeometry(.055,12,10),lime,callWindow,-2.85,1.48,.23);
      var callTileMat=mat("#2b4147");
      add(new THREE.BoxGeometry(2.75,2.25,.045),callTileMat,callWindow,-1.52,-.05,.2);
      add(new THREE.BoxGeometry(2.75,2.25,.045),mat("#314b42"),callWindow,1.52,-.05,.2);
      var candidateAvatar=add(new THREE.SphereGeometry(.48,24,18),skin,callWindow,-1.52,.18,.34);
      var candidateHair=add(new THREE.SphereGeometry(.49,24,18,0,Math.PI*2,0,Math.PI*.58),hair,callWindow,-1.52,.4,.32);
      add(new THREE.CapsuleGeometry(.48,.45,6,12),hoodie,callWindow,-1.52,-.75,.32);
      var interviewerAvatar=add(new THREE.SphereGeometry(.48,24,18),mat("#d9a27f"),callWindow,1.52,.18,.34);
      add(new THREE.SphereGeometry(.49,24,18,0,Math.PI*2,0,Math.PI*.58),hair,callWindow,1.52,.4,.32);
      add(new THREE.CapsuleGeometry(.48,.45,6,12),mat("#607c70"),callWindow,1.52,-.75,.32);
      // Slickly workspace is a floating layered glass dashboard with animated context cards.
      var workspace = new THREE.Group(); scene.add(workspace); workspace.position.set(.65,3.25,-2.25);
      add(new THREE.BoxGeometry(6.4,3.8,.14),mat("#9bb7a7",.25,.5),workspace,0,0,0);
      add(new THREE.BoxGeometry(6.16,3.56,.08),mat("#10211c",.32),workspace,0,0,.12);
      add(new THREE.BoxGeometry(6.1,.42,.05),mat("#1c3529"),workspace,0,1.52,.19);
      add(new THREE.BoxGeometry(3.55,2.55,.05),mat("#20362c"),workspace,-1.15,-.15,.2);
      add(new THREE.BoxGeometry(1.95,1.05,.05),mat("#294a34"),workspace,1.85,.72,.2);
      add(new THREE.BoxGeometry(1.95,1.12,.05),mat("#1c3d32"),workspace,1.85,-.72,.2);
      var noteBars=[]; for(var ni=0;ni<6;ni++){noteBars.push(add(new THREE.BoxGeometry(2.8-(ni%3)*.22,.045,.025),mat(ni===0?"#baff73":"#6b8d76"),workspace,-1.35,.65-ni*.25,.26));}
      var contextGlow=add(new THREE.TorusGeometry(.22,.055,10,32),lime,workspace,1.18,.72,.28);
      var floatingOffer = new THREE.Group(); scene.add(floatingOffer); floatingOffer.position.set(2.8,3.3,-1.5);
      var offer = add(new THREE.BoxGeometry(2.4,2.7,.12), mat("#efffe5",.4), floatingOffer,0,0,0);
      var offerCheck = add(new THREE.TorusGeometry(.34,.08,12,36), mat("#3e9c58"), floatingOffer,0,.55,.1);
      var confetti = [];
      for (var ci=0;ci<44;ci++) {
        var piece=add(new THREE.BoxGeometry(.08,.14,.035),mat(ci%2?"#caff78":"#8be6c1"),scene,(Math.random()-.5)*11,Math.random()*7-1,(Math.random()-.5)*5-1);
        piece.visible=false; confetti.push(piece);
      }
      var sceneTargets = [
        {cam:[0,4.15,13.4],look:[0,2.1,0],person:true,laptop:false,call:false,workspace:false,offer:false},
        {cam:[.35,3.8,10.1],look:[.1,2.2,-.1],person:true,laptop:true,call:false,workspace:false,offer:false},
        {cam:[.7,4.05,10.8],look:[.7,3.25,-1.8],person:false,laptop:false,call:true,workspace:false,offer:false},
        {cam:[.45,3.75,10.2],look:[.65,3.2,-1.8],person:true,laptop:false,call:false,workspace:true,offer:false},
        {cam:[1.4,4.65,11.6],look:[.4,2.7,-.1],person:true,laptop:false,call:false,workspace:false,offer:true}
      ];
      var target = sceneTargets[0], elapsed=0, disposed=false, renderFrame=null, inView=true;
      var reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      function applyScene(index) {
        target=sceneTargets[index]||sceneTargets[0];
        person.visible=index!==2;
        laptop.visible=index===1||index===3;
        interviewer.visible=index===2;
        callWindow.visible=index===2;
        workspace.visible=index===3;
        floatingOffer.visible=index===4;
        armL.rotation.z=index===4?-.95:(index===1||index===3?-.08:-.42);
        armR.rotation.z=index===4 ? .95 : (index===1 || index===3 ? .08 : .42);
        lampLight.intensity=index===4?5:22;
        confetti.forEach(function(p){p.visible=index===4;});
        scene.background=new THREE.Color(index===4?"#273c50":"#101916");
        scene.fog.color.copy(scene.background);
        if(index===1||index===3) rim.intensity=30; else rim.intensity=18;
        if(index===4) key.color.set("#ffd49c"); else key.color.set("#ffe0bd");
      }
      function resize() {
        var w=story3dCanvas.clientWidth||1200,h=story3dCanvas.clientHeight||720;
        renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
      }
      var resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
      if(resizeObserver) resizeObserver.observe(story3dCanvas.parentElement); else window.addEventListener("resize",resize);
      function render() {
        renderFrame=null;
        if(disposed||!inView||document.hidden) return;
        var dt=Math.min(clock.getDelta(),.05); elapsed+=dt;
        if(!reducedMotion) {
          camera.position.lerp(new THREE.Vector3(target.cam[0],target.cam[1],target.cam[2]),1-Math.pow(.001,dt));
          camera.lookAt(target.look[0],target.look[1],target.look[2]);
          person.position.y=Math.sin(elapsed*1.3)*.025;
          head.rotation.y=Math.sin(elapsed*.55)*.035;
          head.rotation.x=Math.sin(elapsed*.8)*.012;
          eyePairs.forEach(function(eye,i){eye.position.x=(i===0?-.19:.19)+Math.sin(elapsed*.35)*.006;});
          fingers.forEach(function(finger,i){finger.rotation.x=(laptop.visible?Math.sin(elapsed*5+i*.3)*.06:0);});
          if(laptop.visible) {
            screenPivot.rotation.x=THREE.MathUtils.damp(screenPivot.rotation.x,-.08,2.2,dt);
            logoGlow.rotation.z=elapsed*.3;
            armL.rotation.x=Math.sin(elapsed*5.2)*.035;
            armR.rotation.x=Math.cos(elapsed*5.2)*.035;
          }
          if(interviewer.visible) { interviewerFace.rotation.y=Math.sin(elapsed*1.4)*.04; candidateAvatar.rotation.y=Math.sin(elapsed*1.1)*.035; interviewerAvatar.rotation.y=Math.sin(elapsed*1.3)*.04; }
          if(workspace.visible) { workspace.rotation.y=Math.sin(elapsed*.45)*.018; contextGlow.rotation.z=elapsed*.5; noteBars.forEach(function(bar,i){bar.scale.x=.92+.08*Math.sin(elapsed*1.4+i*.5);}); }
          if(current===0) { armL.rotation.x=Math.sin(elapsed*1.1)*.025; armR.rotation.x=Math.cos(elapsed*1.1)*.025; }
          if(current===4) { armL.rotation.x=Math.sin(elapsed*2.8)*.18; armR.rotation.x=Math.cos(elapsed*2.8)*.18; }
          if(floatingOffer.visible) { floatingOffer.rotation.y=Math.sin(elapsed*.8)*.06; floatingOffer.position.y=3.3+Math.sin(elapsed*1.4)*.08; }
          confetti.forEach(function(p,i){ if(p.visible){p.position.y=1.5+((elapsed*1.8+i*.37)%5);p.rotation.z+=dt*(i%2?1:-1);} });
        }
        renderer.render(scene,camera);
        if(!reducedMotion) renderFrame=requestAnimationFrame(render);
      }
      function scheduleRender() {
        if(disposed||!inView||document.hidden||renderFrame!==null) return;
        renderFrame=requestAnimationFrame(render);
      }
      var storyObserver = "IntersectionObserver" in window ? new IntersectionObserver(function(entries) {
        inView=entries.some(function(entry){return entry.isIntersecting;});
        if(inView) scheduleRender();
        else if(renderFrame!==null){cancelAnimationFrame(renderFrame);renderFrame=null;}
      },{threshold:.01}) : null;
      if(storyObserver) storyObserver.observe(story3dCanvas);
      document.addEventListener("visibilitychange",function(){if(document.hidden&&renderFrame!==null){cancelAnimationFrame(renderFrame);renderFrame=null;}else scheduleRender();});
      applyScene(current); resize();
      if(reducedMotion){camera.position.set(target.cam[0],target.cam[1],target.cam[2]);camera.lookAt(target.look[0],target.look[1],target.look[2]);renderer.render(scene,camera);}
      else scheduleRender();
      section.classList.remove("story-3d-pending"); section.classList.add("story-3d-ready");
      section._story3d = { applyScene: function(index){applyScene(index);if(reducedMotion){camera.position.set(target.cam[0],target.cam[1],target.cam[2]);camera.lookAt(target.look[0],target.look[1],target.look[2]);renderer.render(scene,camera);}else scheduleRender();} };
    } catch (error) {
      section.classList.remove("story-3d-pending");
      section.classList.add("story-3d-fallback");
    }
  }
  import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js")
    .catch(function () { return import("https://unpkg.com/three@0.170.0/build/three.module.js"); })
    .then(function (THREE) { boot3DStory(THREE); })
    .catch(function () { section.classList.remove("story-3d-pending"); section.classList.add("story-3d-fallback"); });

  var wheelAccumulator = 0, wheelReset = null;
  section.addEventListener("wheel", function(event) {
    if (Math.abs(event.deltaY) < 12 || paused) return;
    var rect=section.getBoundingClientRect(), active=rect.top<window.innerHeight*.35 && rect.bottom>window.innerHeight*.65;
    if(!active) return;
    if((event.deltaY>0 && current===scenes.length-1) || (event.deltaY<0 && current===0)) return;
    event.preventDefault(); wheelAccumulator+=event.deltaY;
    if(Math.abs(wheelAccumulator)>48) { show(current+(wheelAccumulator>0?1:-1)); wheelAccumulator=0; start(); }
    window.clearTimeout(wheelReset); wheelReset=window.setTimeout(function(){wheelAccumulator=0;},220);
  }, {passive:false});
  var touchStartY=0;
  section.addEventListener("touchstart",function(event){if(event.touches.length===1)touchStartY=event.touches[0].clientY;},{passive:true});
  section.addEventListener("touchend",function(event){
    if(!touchStartY||!event.changedTouches.length)return;
    var delta=touchStartY-event.changedTouches[0].clientY; touchStartY=0;
    if(Math.abs(delta)<42)return;
    if((delta>0&&current<scenes.length-1)||(delta<0&&current>0)){show(current+(delta>0?1:-1));start();}
  },{passive:true});

  show(0);
  start();
  if (section._story3d) section._story3d.applyScene(0);
})();