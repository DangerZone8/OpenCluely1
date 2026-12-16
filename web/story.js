(function () {
  "use strict";
  if (document.getElementById("slickly-story")) return;
  var section = document.createElement("section");
  section.className = "story-section";
  section.id = "the-story";
  section.setAttribute("aria-labelledby", "story-title");
  section.innerHTML = `
    <div class="story-wrap">
      <header class="story-heading">
        <div><p class="story-kicker">A little story about big possibilities</p><h2 id="story-title">One open laptop.<br><em>A whole new chapter.</em></h2></div>
        <p class="story-heading-copy">From the quiet before a big moment to the confidence after it. See how a little preparation and the right tools can help you move forward.</p>
      </header>
      <div class="story-layout">
        <nav class="story-steps" aria-label="Story chapters">
          <button class="story-step" type="button" data-story-step="0" aria-current="step"><span class="story-step-index">01</span><span><strong>The beginning</strong><small>A goal, a desk, and a little courage.</small></span></button>
          <button class="story-step" type="button" data-story-step="1"><span class="story-step-index">02</span><span><strong>Power on</strong><small>Open Slickly. Get in your flow.</small></span></button>
          <button class="story-step" type="button" data-story-step="2"><span class="story-step-index">03</span><span><strong>The interview</strong><small>Show up ready for the conversation.</small></span></button>
          <button class="story-step" type="button" data-story-step="3"><span class="story-step-index">04</span><span><strong>In your corner</strong><small>Keep notes, context and ideas close.</small></span></button>
          <button class="story-step" type="button" data-story-step="4"><span class="story-step-index">05</span><span><strong>That feeling</strong><small>A new opportunity. A new chapter.</small></span></button>
        </nav>
        <div class="story-stage" aria-label="Animated Slickly story">
          <div class="story-stage-top"><span>THE SLICKLY STORY / 2026</span><span class="story-live">A MOMENT IN MOTION</span></div>
          <div class="story-scene is-active" data-story-scene="0">
            <div class="story-scene-inner"><div class="story-room">
              <div class="story-glow"></div><div class="story-window"><div class="story-moon"></div></div>
              <div class="story-person"><i class="hair"></i><i class="head"></i><i class="body"></i><i class="arm"></i></div>
              <div class="story-desk"></div><div class="story-laptop"><div class="story-laptop-screen"></div><div class="story-laptop-base"></div></div>
            </div></div><p class="story-caption"><b>Every big thing starts somewhere.</b>A curious mind. A late-night idea. A goal worth showing up for.</p>
          </div>
          <div class="story-scene" data-story-scene="1">
            <div class="story-scene-inner"><div class="story-room open">
              <div class="story-glow"></div><div class="story-window"><div class="story-moon"></div></div>
              <div class="story-person"><i class="hair"></i><i class="head"></i><i class="body"></i><i class="arm"></i></div>
              <div class="story-desk"></div><div class="story-laptop"><div class="story-laptop-screen"></div><div class="story-laptop-base"></div></div>
            </div></div><p class="story-caption"><b>And then, the glow.</b>Open Slickly. Bring your thoughts, questions and prep into one focused space.</p>
          </div>
          <div class="story-scene" data-story-scene="2">
            <div class="story-scene-inner"><div class="story-interview">
              <div class="story-callbar"><span>INTERVIEW ROOM / CONNECTED</span><span>● LIVE SESSION</span></div>
              <div class="story-people"><div class="story-person-tile"><i class="story-avatar"></i><small>YOU · READY</small></div><div class="story-person-tile"><i class="story-avatar"></i><small>INTERVIEWER</small></div></div>
              <div class="story-call-footer"><i></i><i></i><i></i><i></i></div>
            </div></div><p class="story-caption"><b>The moment is yours.</b>Take a breath, listen closely, and let your own thinking lead the conversation.</p>
          </div>
          <div class="story-scene" data-story-scene="3">
            <div class="story-scene-inner"><div class="story-slickly-card">
              <div class="story-app-window"><div class="story-app-head">✳ SLICKLY / YOUR WORKSPACE</div><div class="story-app-body"><small>SESSION NOTES · CONTEXT READY</small><h4>Think clearly. Stay present.</h4><p>Keep useful notes, revisit your prep and organise follow-up thoughts without losing the thread.</p><div class="story-app-answer">A good answer starts with understanding the question. Take your time, structure your thoughts, and make it yours.</div></div></div>
              <div class="story-context-pill"><b>✳ YOUR CONTEXT</b>Prep notes<br>Key ideas<br>Questions to ask<br>Next steps</div>
            </div></div><p class="story-caption"><b>A little more in your corner.</b>Slickly keeps your workflow organised. Use assistance only where the interview rules allow it.</p>
          </div>
          <div class="story-scene" data-story-scene="4">
            <div class="story-scene-inner"><span class="story-spark s1">✳</span><span class="story-spark s2">✦</span><span class="story-spark s3">✧</span>
              <div class="story-offer"><div class="story-offer-icon">✓</div><small>INCOMING GOOD NEWS</small><h3>We'd love to have you.</h3><p>All that preparation. One more door opening.<br>Here's to what comes next.</p></div>
            </div><p class="story-caption"><b>And then, the message.</b>Celebrate the progress. The next chapter is waiting.</p>
          </div>
          <div class="story-controls"><button class="story-control" type="button" data-story-prev aria-label="Previous chapter">←</button><button class="story-control" type="button" data-story-next aria-label="Next chapter">→</button></div>
          <div class="story-progress" aria-hidden="true"><span></span></div>
        </div>
      </div>
    </div>`;
  var hero = document.querySelector(".hero");
  if (hero && hero.parentNode) hero.parentNode.insertBefore(section, hero.nextSibling);
  else document.querySelector("main")?.prepend(section);
  var steps = Array.prototype.slice.call(section.querySelectorAll("[data-story-step]"));
  var scenes = Array.prototype.slice.call(section.querySelectorAll("[data-story-scene]"));
  var progress = section.querySelector(".story-progress span");
  var current = 0;
  function show(index) {
    current = (index + scenes.length) % scenes.length;
    steps.forEach(function (step, i) {
      if (i === current) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    scenes.forEach(function (scene, i) { scene.classList.toggle("is-active", i === current); });
    progress.style.width = ((current + 1) / scenes.length * 100) + "%";
  }
  steps.forEach(function (step) { step.addEventListener("click", function () { show(Number(step.getAttribute("data-story-step"))); }); });
  section.querySelector("[data-story-prev]").addEventListener("click", function () { show(current - 1); });
  section.querySelector("[data-story-next]").addEventListener("click", function () { show(current + 1); });
  section.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") { show(current + 1); }
    if (event.key === "ArrowLeft") { show(current - 1); }
  });
  show(0);
})();