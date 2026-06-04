const { achievements, certifications, highlights, navItems, profile, projects, skillGroups, timeline } =
  window.portfolioData;

const icon = {
  arrow:
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h13"/><path d="m12 5 7 7-7 7"/></svg>',
  download:
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  mail:
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/></svg>',
  phone:
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.74a16 16 0 0 0 6.26 6.26l1.28-1.28a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z"/></svg>',
  chip:
    '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M4 9h3M4 15h3M17 9h3M17 15h3M9 4v3M15 4v3M9 17v3M15 17v3"/></svg>',
};

const app = document.querySelector("#app");

function sectionHeading(label, title, text = "") {
  return `
    <div class="section-heading reveal">
      <span>${label}</span>
      <h2>${title}</h2>
      ${text ? `<p>${text}</p>` : ""}
    </div>
  `;
}

function renderNav() {
  const sectionVoice = {
    Home: "Opening home section. Highlighting Anusree's profile, greeting, resume, and main contact actions.",
    Projects: "Opening projects section. Highlighting AIoT, embedded systems, solar robotics, and LiFi projects.",
    Skills: "Opening skills section. Highlighting programming, communication systems, embedded AIoT, and professional strengths.",
    Experience: "Opening experience section. Highlighting education and the Airports Authority of India internship.",
    Certifications: "Opening certifications section. Highlighting technical courses and learning credentials.",
    Achievements: "Opening achievements section. Highlighting leadership and hackathon recognition.",
    Contact: "Opening contact section. Highlighting email, phone, LinkedIn, and GitHub options.",
  };

  return `
    <header class="site-header" aria-label="Primary navigation">
      <a class="brand-mark" href="#home" aria-label="Go to home">
        <span class="brand-chip"></span>
        <span>${profile.initials}</span>
      </a>
      <nav>
        ${navItems
          .map((item) => `<a data-voice="${sectionVoice[item.label]}" href="${item.href}">${item.label}</a>`)
          .join("")}
      </nav>
      <a class="header-link" data-voice="Opening email to contact Anusree" href="mailto:${profile.email}">Email</a>
    </header>
  `;
}

function renderHero() {
  return `
    <section class="hero scene-section" id="home">
      <div class="hero-copy reveal">
        <p class="hello-tag">Hello there</p>
        <h1>${profile.name}</h1>
        <p class="role">Electronics & Communication Engineer in the making</p>
        <p class="summary">${profile.summary}</p>
        <div class="hero-actions" aria-label="Primary actions">
          <a class="button primary" data-voice="Opening projects section. Highlighting Anusree's academic engineering builds." href="#projects">Explore Work ${icon.arrow}</a>
          <a class="button secondary" data-voice="Downloading Anusree's resume with education, skills, projects, and internship details." href="${profile.resumeUrl}" download>Resume ${icon.download}</a>
        </div>
      </div>
      <figure class="hero-portrait reveal" style="--delay:120ms" aria-label="Anusree S portrait">
        <img src="${profile.profileImage}" alt="Anusree S smiling mirror selfie" />
        <figcaption>
          <span>Portfolio profile</span>
          <strong>Warm, focused, and ready to build.</strong>
        </figcaption>
      </figure>
      <a class="scroll-cue" data-voice="Scrolling to projects" href="#projects" aria-label="Scroll to projects">
        <span></span>
      </a>
    </section>
  `;
}

function renderProjects() {
  return `
    <section class="projects scene-section" id="projects">
      ${sectionHeading("Project rooms", "Four builds from the lab", "Each door opens into a resume-backed engineering project with implementation details and tools.")}
      <div class="door-grid">
        ${projects
          .map(
            (project, index) => `
            <article class="project-door reveal accent-${project.accent}" tabindex="0" style="--delay:${index * 90}ms">
              <div class="door-face">
                <span class="door-year">${project.year}</span>
                <h3>${project.title}</h3>
                <p>${project.tag}</p>
              </div>
              <div class="door-inside">
                <p>${project.details}</p>
                <div class="tool-row">${project.tools.map((tool) => `<span>${tool}</span>`).join("")}</div>
              </div>
            </article>
          `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderSkills() {
  return `
    <section class="skills scene-section" id="skills">
      ${sectionHeading("Skills wall", "Signals, tools, and engineering strengths", "A compact wall of chips and labels grouped around ECE readiness.")}
      <div class="skill-wall">
        ${skillGroups
          .map(
            (group, index) => `
            <article class="skill-chip reveal" style="--delay:${index * 70}ms">
              <div class="chip-icon">${icon.chip}</div>
              <h3>${group.title}</h3>
              <ul>${group.items.map((item) => `<li>${item}</li>`).join("")}</ul>
            </article>
          `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderTimeline() {
  return `
    <section class="timeline-section scene-section" id="experience">
      ${sectionHeading("Timeline corridor", "Education, internship, and academic foundation", "A guided path through the milestones that shaped the portfolio.")}
      <div class="experience-layout">
        <div class="timeline">
          ${timeline
            .map(
              (item, index) => `
              <article class="timeline-item reveal" style="--delay:${index * 80}ms">
                <time>${item.date}</time>
                <div>
                  <span>${item.type}</span>
                  <h3>${item.title}</h3>
                  <p>${item.detail}</p>
                </div>
              </article>
            `,
            )
            .join("")}
        </div>
        <figure class="feature-photo internship-photo reveal" style="--delay:220ms">
          <img src="${highlights.internship.image}" alt="Anusree and peers at Airports Authority of India internship location" />
          <figcaption>
            <span>${highlights.internship.label}</span>
            <strong>${highlights.internship.title}</strong>
            ${highlights.internship.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  `;
}

function renderCertifications() {
  return `
    <section class="courses scene-section" id="certifications">
      ${sectionHeading("Course notes", "Certifications", "Learning paths that support Anusree's engineering and programming foundation.")}
      <div class="course-board reveal">
        ${certifications.map((course) => `<p>${course}</p>`).join("")}
      </div>
    </section>
  `;
}

function renderAchievements() {
  return `
    <section class="achievements scene-section" id="achievements">
      ${sectionHeading("Achievement frame", "Recognition and leadership", "A visible spotlight for event leadership and hackathon recognition.")}
      <div class="achievement-layout">
        <figure class="feature-photo achievement-photo reveal">
          <img src="${highlights.achievement.image}" alt="Anusree's hackathon team holding the winner cash prize cheque" />
          <figcaption>
            <span>${highlights.achievement.label}</span>
            <strong>${highlights.achievement.title}</strong>
            ${highlights.achievement.caption}
          </figcaption>
        </figure>
        <div class="course-board achievement-board reveal" style="--delay:160ms">
          ${achievements.map((achievement) => `<p>${achievement}</p>`).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderContact() {
  return `
    <section class="contact scene-section" id="contact">
      <div class="contact-terminal reveal">
        <span class="terminal-label">CONTACT TERMINAL</span>
        <h2>Ready to discuss fresher engineering opportunities.</h2>
        <p>${profile.location}. Reach out for entry-level ECE, embedded systems, AIoT, networking, or technology-driven roles.</p>
        <div class="contact-actions">
          <a class="button primary" data-voice="Opening email to contact Anusree" href="mailto:${profile.email}">${icon.mail} Email</a>
          <a class="button secondary" data-voice="Calling Anusree" href="tel:${profile.phone}">${icon.phone} ${profile.phoneDisplay}</a>
          <a class="button secondary" data-voice="Directing to LinkedIn" href="${profile.links.linkedIn}" target="_blank" rel="noreferrer">LinkedIn</a>
          <a class="button secondary" data-voice="Directing to GitHub" href="${profile.links.github}" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </section>
  `;
}

function boot() {
  app.innerHTML = `
    ${renderNav()}
    <main>
      ${renderHero()}
      ${renderProjects()}
      ${renderSkills()}
      ${renderTimeline()}
      ${renderCertifications()}
      ${renderAchievements()}
      ${renderContact()}
    </main>
  `;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.16 },
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

  document.querySelectorAll(".project-door").forEach((door) => {
    door.addEventListener("click", () => door.classList.toggle("is-open"));
    door.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        door.classList.toggle("is-open");
      }
    });
  });

  setupButtonAudio();
}

boot();

function setupButtonAudio() {
  let audioContext;

  function clickTone() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    audioContext ||= new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(740, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(430, audioContext.currentTime + 0.12);
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.14);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.15);
  }

  function speak(message) {
    if (!("speechSynthesis" in window) || !message) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  document.querySelectorAll("a[data-voice], .button").forEach((element) => {
    element.addEventListener("click", () => {
      clickTone();
      speak(element.dataset.voice || element.textContent.trim());
      if (element.hash) {
        const target = document.querySelector(element.hash);
        if (target) {
          target.classList.remove("section-flash");
          window.requestAnimationFrame(() => target.classList.add("section-flash"));
          window.setTimeout(() => target.classList.remove("section-flash"), 1400);
        }
      }
    });
  });
}
