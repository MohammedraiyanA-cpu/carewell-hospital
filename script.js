const buttons = document.querySelectorAll(".filter-btn");
const doctors = document.querySelectorAll(".doctor");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;

    buttons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    doctors.forEach(function (doctor) {
      const matches = chosen === "all" || doctor.dataset.speciality === chosen;
      doctor.classList.toggle("hidden", !matches);
    });
  });
});

const doctorInfo = {
  meera: {
    name: "Dr. Meera Nair",
    speciality: "Cardiology",
    role: "Senior Consultant Cardiologist",
    experience: "14 years",
    languages: "English, Malayalam, Hindi",
    timings: "Mon to Fri, 9 am to 1 pm",
    qualifications: ["MBBS", "MD, General Medicine", "DM, Cardiology"],
    expertise: ["Heart failure care", "Echocardiography", "Preventive cardiology"],
    achievements: ["Led the CareWell free heart-screening camps", "Published 12 clinical case studies"]
  },
  arjun: {
    name: "Dr. Arjun Rao",
    speciality: "Paediatrics",
    role: "Consultant Paediatrician",
    experience: "10 years",
    languages: "English, Telugu, Hindi",
    timings: "Mon to Sat, 10 am to 4 pm",
    qualifications: ["MBBS", "MD, Paediatrics"],
    expertise: ["Newborn care", "Childhood vaccination", "Growth and nutrition"],
    achievements: ["Started the CareWell child wellness clinic", "Trained 40 nurses in newborn care"]
  },
  salma: {
    name: "Dr. Salma Khan",
    speciality: "Orthopaedics",
    role: "Consultant Orthopaedic Surgeon",
    experience: "12 years",
    languages: "English, Urdu, Hindi",
    timings: "Tue to Sat, 11 am to 5 pm",
    qualifications: ["MBBS", "MS, Orthopaedics"],
    expertise: ["Joint replacement", "Sports injuries", "Fracture care"],
    achievements: ["Performed over 800 joint surgeries", "Team doctor for a local sports club"]
  },
  kiran: {
    name: "Dr. Kiran Sharma",
    speciality: "Neurology",
    role: "Consultant Neurologist",
    experience: "15 years",
    languages: "English, Hindi, Tamil",
    timings: "Mon to Fri, 9 am to 2 pm",
    qualifications: ["MBBS", "MD, Neurology"],
    expertise: ["Stroke management", "Epilepsy treatment", "Headache disorders"],
    achievements: ["Led the CareWell stroke rehabilitation program", "Published 15 research papers on neurological conditions"]
  },
  priya: {
    name: "Dr. Priya Patel",
    speciality: "Eye Care",
    role: "Consultant eye specialist",
    experience: "11 years",
    languages: "English, Gujarati, Hindi",
    timings: "Mon to Sat, 8 am to 2 pm",
    qualifications: ["MBBS", "MD, General Medicine"],
    expertise: ["Chronic disease management", "Preventive care", "Patient education"],
    achievements: ["Implemented the CareWell diabetes management program", "Received the Excellence in Patient Care award"]
  },

};

const modal = document.getElementById("doctorModal");

function fillList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

doctors.forEach(function (doctor) {
  doctor.addEventListener("click", function () {
    const info = doctorInfo[doctor.dataset.id];
    if (!info) return;

    const photo = document.getElementById("modalPhoto");
    photo.src = doctor.querySelector("img").src;
    photo.alt = info.name;

    document.getElementById("modalSpec").textContent = info.speciality;
    document.getElementById("modalName").textContent = info.name;
    document.getElementById("modalRole").textContent = info.role;
    document.getElementById("modalExp").textContent = info.experience;
    document.getElementById("modalLang").textContent = info.languages;
    document.getElementById("modalTime").textContent = info.timings;

    fillList("modalQuals", info.qualifications);
    fillList("modalExpertise", info.expertise);
    fillList("modalAch", info.achievements);

    modal.showModal();
  });
});

if (modal) {
  modal.querySelector(".modal-close").addEventListener("click", function () {
    modal.close();
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.close();
    }
  });
}

// Animated number counters on index.html
const counters = document.querySelectorAll(".stat-number");

if (counters.length > 0) {
  const runCounter = function (counter) {
    const target = Number(counter.dataset.target);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));

    const timer = setInterval(function () {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, 30);
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (counter) {
    observer.observe(counter);
  });
}

// Smooth scroll-reveal animations across all pages
const revealTargets = document.querySelectorAll(
  ".quick-item, .dept, .doctor, .review-card, .info-card, .about-grid, .booking-card, .cta"
);

if (revealTargets.length > 0) {
  revealTargets.forEach(function (el) {
    el.classList.add("reveal");

    // Stagger cards inside multi-column grids (0ms, 80ms, 160ms, 240ms)
    if (el.parentElement) {
      const indexInRow = Array.from(el.parentElement.children).indexOf(el);
      el.style.transitionDelay = (indexInRow % 4) * 80 + "ms";
    }
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);

          // Reset delay after entrance so hover lifts feel instant
          setTimeout(function () {
            entry.target.style.transitionDelay = "0ms";
          }, 600);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach(function (el) {
    revealObserver.observe(el);
  });
}

/* =========================================================
   PHASE 2: CAREWELL MEGA-MENU & MOBILE ACCORDION
   ========================================================= */
const cwHeader = document.getElementById("cwHeader");
const cwNav = document.getElementById("cwNav");
const cwHamburger = document.getElementById("cwHamburger");
const cwHamburgerIcon = document.getElementById("cwHamburgerIcon");

if (cwHeader && cwNav) {
  const cwItems = cwNav.querySelectorAll(".cw-nav-item");
  const mobileMedia = window.matchMedia("(max-width: 960px)");
  let closeTimer = null;

  function isMobileView() {
    return mobileMedia.matches;
  }

  function closeAllMenus() {
    cwItems.forEach(function (item) {
      item.classList.remove("is-open");
      const btn = item.querySelector(".cw-nav-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function openSingleMenu(targetItem) {
    cwItems.forEach(function (item) {
      const shouldOpen = item === targetItem;
      item.classList.toggle("is-open", shouldOpen);
      const btn = item.querySelector(".cw-nav-trigger");
      if (btn) btn.setAttribute("aria-expanded", String(shouldOpen));
    });
  }

  function setMobileDrawer(open) {
    cwNav.classList.toggle("is-mobile-open", open);
    document.body.classList.toggle("cw-menu-lock", open);

    if (cwHamburger) {
      cwHamburger.setAttribute("aria-expanded", String(open));
      cwHamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (cwHamburgerIcon) {
      cwHamburgerIcon.textContent = open ? "close" : "menu";
    }
    if (!open) {
      closeAllMenus();
    }
  }

  // Soft shadow on header once the user scrolls down
  window.addEventListener("scroll", function () {
    cwHeader.classList.toggle("is-scrolled", window.scrollY > 10);
  });

  // Wire every dropdown / mega-menu item
  cwItems.forEach(function (item) {
    const trigger = item.querySelector(".cw-nav-trigger");

    // Desktop hover: open right away, close after a short 120ms grace delay
    item.addEventListener("mouseenter", function () {
      if (isMobileView()) return;
      clearTimeout(closeTimer);
      openSingleMenu(item);
    });

    item.addEventListener("mouseleave", function () {
      if (isMobileView()) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () {
        closeAllMenus();
      }, 120);
    });

    // Click works for mobile accordions, touch laptops, and keyboard Enter/Space
    if (trigger) {
      trigger.addEventListener("click", function () {
        const alreadyOpen = item.classList.contains("is-open");
        if (alreadyOpen) {
          closeAllMenus();
        } else {
          openSingleMenu(item);
        }
      });
    }
  });

  // Mobile hamburger toggle
  if (cwHamburger) {
    cwHamburger.addEventListener("click", function () {
      const isOpen = cwNav.classList.contains("is-mobile-open");
      setMobileDrawer(!isOpen);
    });
  }

  // Close mobile drawer when user taps a destination link inside it
  cwNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (isMobileView()) {
        setMobileDrawer(false);
      } else {
        closeAllMenus();
      }
    });
  });

  // Clicking anywhere outside the header closes open menus
  document.addEventListener("click", function (event) {
    if (!cwHeader.contains(event.target)) {
      closeAllMenus();
      if (isMobileView() && cwNav.classList.contains("is-mobile-open")) {
        setMobileDrawer(false);
      }
    }
  });

  // Pressing Escape closes menus & drawer
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeAllMenus();
      if (cwNav.classList.contains("is-mobile-open")) {
        setMobileDrawer(false);
      }
    }
  });

  // Safety reset if browser window grows from mobile back to desktop
  window.addEventListener("resize", function () {
    if (!isMobileView() && cwNav.classList.contains("is-mobile-open")) {
      setMobileDrawer(false);
    }
  });
}

/* =========================================================
   PHASE 3 (PART 1): SERVICES PAGE — DEMO REPORT LOOKUP
   ========================================================= */
const cwReportForm = document.getElementById("cwReportForm");
const cwReportInput = document.getElementById("cwReportInput");
const cwReportMsg = document.getElementById("cwReportMsg");

if (cwReportForm && cwReportInput && cwReportMsg) {
  cwReportForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Stops the browser from refreshing the page

    const entered = cwReportInput.value.trim();

    if (entered.length < 4) {
      cwReportMsg.textContent =
        "Please enter at least 4 characters (for example, CW-1042 or a phone number).";
      cwReportMsg.className = "cw-report-msg is-error";
      return;
    }

    cwReportMsg.textContent =
      'Demo preview: No real database is connected, so no report was fetched for "' +
      entered +
      '". On a live hospital site, this verifies an OTP before opening the PDF.';
    cwReportMsg.className = "cw-report-msg is-success";
  });
}

/* =========================================================
   PHASE 3 (PART 2): HEALTH LIBRARY A–Z FILTER & GUIDE MODAL
   ========================================================= */
const cwAzBar = document.getElementById("cwAzBar");
const cwCondList = document.getElementById("cwCondList");
const cwCondSearch = document.getElementById("cwCondSearch");
const cwCondEmpty = document.getElementById("cwCondEmpty");

const cwGuideModal = document.getElementById("cwGuideModal");
const cwModalTag = document.getElementById("cwModalTag");
const cwModalTitle = document.getElementById("cwModalTitle");
const cwModalSummary = document.getElementById("cwModalSummary");
const cwModalList = document.getElementById("cwModalList");
const cwModalWhen = document.getElementById("cwModalWhen");
const cwModalClose = document.getElementById("cwModalClose");
const cwModalCloseBtn = document.getElementById("cwModalCloseBtn");

if (cwAzBar && cwCondList && cwGuideModal) {
  // 16 everyday sample conditions (every entry uses the same field names as GUIDES)
  const CONDITIONS = [
    {
      letter: "A",
      tag: "Lungs & Breathing",
      title: "Asthma",
      keywords: "wheezing cough breathlessness allergy inhaler",
      summary: "Long-term narrowing and swelling of the airways that can cause wheezing, coughing, or tight breathing.",
      points: [
        "Common triggers include dust, smoke, cold air, and seasonal changes.",
        "Regular prescribed inhalers help keep airways calmer over time.",
        "Keep a quick-relief inhaler accessible if your doctor prescribed one."
      ],
      whenToSee: "Book an OPD visit for frequent night coughing. Seek Emergency care (108) for severe shortness of breath or trouble speaking."
    },
    {
      letter: "B",
      tag: "Heart & Circulation",
      title: "Blood Pressure (High)",
      keywords: "bp hypertension heart headache dizzy",
      summary: "Persistently raised pressure inside blood vessels that often shows no obvious symptoms early on.",
      points: [
        "Many adults discover raised blood pressure during a routine checkup.",
        "Lower salt intake, daily walking, and consistent sleep support healthy levels.",
        "Do not stop prescribed BP tablets suddenly without talking to your doctor."
      ],
      whenToSee: "Schedule a check if home readings stay high repeatedly. Seek urgent care for chest pain, blurred vision, or severe headache."
    },
    {
      letter: "C",
      tag: "Eye Care",
      title: "Cataract",
      keywords: "cloudy vision eyes glare blur driving",
      summary: "Gradual clouding of the eye's natural lens that makes colours fade and night lights look hazy.",
      points: [
        "Commonly develops slowly with age, though diabetes or eye injury can speed it up.",
        "Early glare may improve with updated glasses and brighter reading light.",
        "A quick eye examination confirms whether lens replacement is needed."
      ],
      whenToSee: "Book an eye check when reading or night driving starts feeling hazy or uncomfortable."
    },
    {
      letter: "C",
      tag: "Primary Care",
      title: "Common Cold & Flu",
      keywords: "fever cough sore throat runny nose viral body ache",
      summary: "Everyday viral infections affecting the nose, throat, and sinuses.",
      points: [
        "Rest, steady fluids, and warm steam help soothe congestion while the body recovers.",
        "Antibiotics do not treat viral colds—only take them if a doctor prescribes them.",
        "Most mild colds improve within a week with basic home care."
      ],
      whenToSee: "See a doctor if high fever lasts past 3 days, breathing feels hard, or ear/chest pain appears."
    },
    {
      letter: "D",
      tag: "Primary Care",
      title: "Dengue Fever",
      keywords: "mosquito fever rash body pain platelets",
      summary: "A mosquito-borne viral fever that often causes sudden high temperature and strong body aches.",
      points: [
        "Rest and careful fluid intake matter greatly during recovery.",
        "Prevent mosquito bites at home by clearing standing water around pots and trays.",
        "Doctors often track simple blood counts to monitor recovery safely."
      ],
      whenToSee: "Consult promptly for persistent high fever. Go to Emergency for repeated vomiting, severe belly pain, or unusual bleeding."
    },
    {
      letter: "D",
      tag: "Primary Care",
      title: "Diabetes (Type 2)",
      keywords: "sugar blood hba1c thirst fatigue",
      summary: "A condition where the body struggles to regulate blood sugar levels effectively over time.",
      points: [
        "Routine fasting sugar and HbA1c blood tests catch raised levels early.",
        "Balanced meals, regular walking, and medication help prevent long-term strain.",
        "Annual eye, kidney, and foot checks keep management steady."
      ],
      whenToSee: "Book a screening for unusual thirst, frequent urination, or slow-healing cuts—or annually if diabetes runs in the family."
    },
    {
      letter: "E",
      tag: "ENT",
      title: "Ear Infection",
      keywords: "ear pain hearing block swimmer child",
      summary: "Swelling or trapped fluid behind the eardrum, especially common after a cold in children.",
      points: [
        "Avoid inserting cotton buds or oils into a painful ear canal.",
        "Pain may worsen when lying flat at night.",
        "A doctor can check the eardrum gently and recommend safe drops or medicines."
      ],
      whenToSee: "Visit ENT or Paediatrics if pain lasts over a day, fluid drains from the ear, or fever develops."
    },
    {
      letter: "F",
      tag: "Bones & Joints",
      title: "Fracture & Sprains",
      keywords: "bone break ankle twist swelling fall injury",
      summary: "Injuries affecting bones (fractures) or stretched joint ligaments (sprains) after slips or sports.",
      points: [
        "Resting the limb and avoiding heavy weight helps limit extra swelling early on.",
        "Ice wrapped in a cloth can soothe mild sprains during the first day or two.",
        "An X-ray is the reliable way to tell a sprain apart from a hairline fracture."
      ],
      whenToSee: "Go to Emergency for visible bending, numbness, severe swelling, or inability to stand on the injured limb."
    },
    {
      letter: "G",
      tag: "Primary Care",
      title: "Gastritis (Acidity)",
      keywords: "stomach burn acid reflux chest burn nausea",
      summary: "Irritation of the stomach lining causing upper belly discomfort, bloating, or burning.",
      points: [
        "Smaller, unhurried meals and avoiding very late dinners often calm symptoms.",
        "Frequent painkiller use on an empty stomach can irritate the stomach lining.",
        "Note any foods that consistently trigger discomfort to share with your doctor."
      ],
      whenToSee: "Check with a doctor if burning repeats weekly. Seek urgent care for chest pain or dark stools."
    },
    {
      letter: "H",
      tag: "Heart & Circulation",
      title: "Heart Palpitations",
      keywords: "fast heartbeat flutter chest skipped beat",
      summary: "The feeling that your heart is racing, fluttering, or skipping a beat.",
      points: [
        "Strong coffee, poor sleep, dehydration, or stress are common harmless triggers.",
        "A quick resting ECG checks your heart's electrical rhythm safely.",
        "Jot down when the fluttering started and how long it lasted before your visit."
      ],
      whenToSee: "Seek immediate care (108) if racing beats come with chest pain, fainting, or shortness of breath."
    },
    {
      letter: "K",
      tag: "Bones & Joints",
      title: "Knee Osteoarthritis",
      keywords: "joint pain knee stiffness stairs arthritis",
      summary: "Gradual wearing of cushioning cartilage in the knee joint leading to stiffness or aching.",
      points: [
        "Low-impact movement like gentle walking and leg strengthening supports joint stability.",
        "Morning stiffness often eases slowly once you start moving around.",
        "Physiotherapy helps many people manage discomfort before considering procedures."
      ],
      whenToSee: "Book an Ortho visit if stairs, squatting, or short walks become steadily painful."
    },
    {
      letter: "M",
      tag: "Brain & Nerves",
      title: "Migraine",
      keywords: "headache throbbing light nausea vision",
      summary: "A recurring throbbing headache, often one-sided, that can bring light or sound sensitivity.",
      points: [
        "Skipped meals, strong smells, bright screens, or disrupted sleep commonly trigger attacks.",
        "Keeping a brief headache diary helps your doctor spot patterns quickly.",
        "Early targeted treatment works better than waiting until pain peaks."
      ],
      whenToSee: "See Neurology if headaches disrupt work or sleep. Seek urgent care for a sudden 'worst-ever' headache."
    },
    {
      letter: "O",
      tag: "Preventive Care",
      title: "Obesity & Weight Health",
      keywords: "weight bmi diet metabolism fatigue",
      summary: "Carrying excess weight that can gradually increase strain on joints, sleep, heart, and blood sugar.",
      points: [
        "Small, steady habits—extra daily steps and portion awareness—last longer than crash diets.",
        "Thyroid or hormonal checks help rule out underlying causes of unexplained weight change.",
        "Focus on strength, stamina, and blood report trends rather than only a scale number."
      ],
      whenToSee: "Ask your physician about a simple metabolic screening and safe activity plan."
    },
    {
      letter: "S",
      tag: "ENT",
      title: "Sinusitis",
      keywords: "sinus blocked nose forehead pain allergy cold",
      summary: "Blocked or inflamed air pockets behind the cheeks and forehead causing facial pressure.",
      points: [
        "Saline sprays, gentle steam, and staying hydrated help thin trapped mucus.",
        "Most mild sinus pressure after a cold clears up on its own over a week or two.",
        "Recurring sinus blocks may relate to allergies or nasal structure."
      ],
      whenToSee: "Visit ENT if pressure lasts past 10 days, keeps returning, or comes with eye swelling."
    },
    {
      letter: "T",
      tag: "Primary Care",
      title: "Thyroid Disorders",
      keywords: "tsh hormone tiredness hair weight cold",
      summary: "An underactive or overactive thyroid gland that shifts how fast your body uses energy.",
      points: [
        "A simple morning blood test (TSH) checks thyroid balance clearly.",
        "If prescribed, thyroid tablets are usually taken consistently on an empty stomach.",
        "Follow-up blood tests help fine-tune dosage gradually."
      ],
      whenToSee: "Book a blood check for unexplained tiredness, weight shifts, or persistent sensitivity to heat or cold."
    },
    {
      letter: "V",
      tag: "Brain & Nerves",
      title: "Vertigo (Dizziness)",
      keywords: "spinning balance dizzy ear head",
      summary: "A spinning sensation—even while standing still—often linked to inner-ear balance changes.",
      points: [
        "Sit or lie down safely when spinning begins so you do not risk falling.",
        "Turning your head quickly in bed is a common trigger for inner-ear vertigo.",
        "Simple guided head exercises prescribed by a doctor often help clear loose ear crystals."
      ],
      whenToSee: "See a doctor for recurring spinning. Call 108 if dizziness happens with slurred speech, double vision, or weakness."
    }
  ];

  // 4 readable preventive guides (powered by the exact same reusable modal!)
  const GUIDES = {
    "heart-check": {
      tag: "Featured · Heart Health",
      title: "When should you get a routine heart check?",
      summary: "You do not need dramatic symptoms to look after your heart. A calm baseline check builds a clear reference your doctor can compare later.",
      points: [
        "Consider a basic check from your 30s onward—or earlier if heart issues, diabetes, or high BP run in the family.",
        "A standard visit usually includes blood pressure, cholesterol/sugar labs, and a painless 5-minute resting ECG.",
        "Carry old prescriptions or lab reports so doctors can spot slow year-to-year changes."
      ],
      whenToSee: "Book a routine review for breathlessness on stairs, ankle swelling, or new fatigue. Call 108 immediately for chest pressure or jaw/arm pain."
    },
    "child-vaccines": {
      tag: "Paediatrics",
      title: "A parent's simple guide to routine vaccinations",
      summary: "Preparing calmly makes vaccine days smoother for both babies and parents.",
      points: [
        "Always bring your child's immunisation booklet so every date and batch stays neatly recorded.",
        "Mild soreness at the injection spot or a brief low fever for a day is common—ask your doctor what safe relief to keep ready.",
        "Dress infants in loose, easy-to-open clothes around thighs or shoulders."
      ],
      whenToSee: "Contact Paediatrics if your child has a high fever lasting over 24 hours, refuses fluids, or seems unusually sleepy."
    },
    "joint-care": {
      tag: "Bones & Joints",
      title: "Everyday habits for calmer knees and backs",
      summary: "Small daily movement habits take surprising pressure off knees, hips, and lower backs.",
      points: [
        "Stand up and stretch for two minutes every hour if you sit at a desk or laptop.",
        "Flat, cushioned footwear helps absorb impact during everyday walking on hard floors.",
        "Gentle strength exercises protect stiff joints far better than complete bed rest."
      ],
      whenToSee: "Book an Ortho consultation if pain wakes you at night, locks your knee, or lingers past two weeks."
    },
    "sugar-bp": {
      tag: "Preventive Care",
      title: "Why blood pressure & sugar checks matter early",
      summary: "Waiting to 'feel sick' misses the quiet early years when blood pressure and sugar are easiest to balance.",
      points: [
        "Both conditions often feel completely invisible during their earliest stages.",
        "Annual fasting blood sugar, HbA1c, and BP checks take less than 20 minutes combined.",
        "Early lifestyle adjustments can keep numbers steady long before complications build up."
      ],
      whenToSee: "Book a General Medicine checkup once a year—especially if you work long desk hours or have a family history."
    }
  };

  let activeLetter = "ALL";

  // Helper: collect which letters actually have at least 1 condition
  const availableLetters = new Set(
    CONDITIONS.map(function (c) {
      return c.letter;
    })
  );

  // Build "All" + A–Z buttons dynamically using ASCII codes (65 = 'A', 90 = 'Z')
  function buildAzBar() {
    cwAzBar.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "cw-az-btn is-active";
    allBtn.textContent = "All";
    allBtn.dataset.letter = "ALL";
    cwAzBar.appendChild(allBtn);

    for (let i = 0; i < 26; i++) {
      const char = String.fromCharCode(65 + i);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cw-az-btn";
      btn.textContent = char;
      btn.dataset.letter = char;

      // Gray out letters that currently have no conditions in our list
      if (!availableLetters.has(char)) {
        btn.disabled = true;
      }

      cwAzBar.appendChild(btn);
    }

    cwAzBar.addEventListener("click", function (event) {
      const clicked = event.target.closest(".cw-az-btn");
      if (!clicked || clicked.disabled) return;

      activeLetter = clicked.dataset.letter;

      cwAzBar.querySelectorAll(".cw-az-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === clicked);
      });

      renderConditions();
    });
  }

  // Open the single reusable readable modal
  function openGuideModal(item) {
    cwModalTag.textContent = item.tag;
    cwModalTitle.textContent = item.title;
    cwModalSummary.textContent = item.summary;
    cwModalWhen.textContent = item.whenToSee;

    cwModalList.innerHTML = "";
    item.points.forEach(function (text) {
      const li = document.createElement("li");
      li.textContent = text;
      cwModalList.appendChild(li);
    });

    cwGuideModal.classList.add("is-open");
    cwGuideModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("cw-menu-lock");
    if (cwModalClose) cwModalClose.focus();
  }

  function closeGuideModal() {
    cwGuideModal.classList.remove("is-open");
    cwGuideModal.setAttribute("aria-hidden", "true");

    // Only unlock background scroll if the mobile drawer is not also open
    const navMenu = document.getElementById("cwNav");
    if (!navMenu || !navMenu.classList.contains("is-mobile-open")) {
      document.body.classList.remove("cw-menu-lock");
    }
  }

  // Filter & draw matching condition cards
  function renderConditions() {
    const query = cwCondSearch ? cwCondSearch.value.trim().toLowerCase() : "";

    const matches = CONDITIONS.filter(function (item) {
      const matchesLetter = activeLetter === "ALL" || item.letter === activeLetter;
      const haystack = (item.title + " " + item.tag + " " + item.keywords + " " + item.summary).toLowerCase();
      const matchesSearch = query === "" || haystack.includes(query);
      return matchesLetter && matchesSearch;
    });

    cwCondList.innerHTML = "";

    matches.forEach(function (item) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "cw-cond-card";

      const tag = document.createElement("span");
      tag.className = "cw-cond-cat";
      tag.textContent = item.tag;

      const heading = document.createElement("h3");
      heading.textContent = item.title;

      const blurb = document.createElement("p");
      blurb.textContent = item.summary;

      const more = document.createElement("span");
      more.className = "cw-cond-more";
      more.textContent = "Read overview \u2192";

      card.appendChild(tag);
      card.appendChild(heading);
      card.appendChild(blurb);
      card.appendChild(more);

      card.addEventListener("click", function () {
        openGuideModal(item);
      });

      cwCondList.appendChild(card);
    });

    if (cwCondEmpty) {
      cwCondEmpty.classList.toggle("is-hidden", matches.length > 0);
    }
  }

  // Reset letter to All automatically when typing a search query
  if (cwCondSearch) {
    cwCondSearch.addEventListener("input", function () {
      if (cwCondSearch.value.trim() !== "" && activeLetter !== "ALL") {
        activeLetter = "ALL";
        cwAzBar.querySelectorAll(".cw-az-btn").forEach(function (b) {
          b.classList.toggle("is-active", b.dataset.letter === "ALL");
        });
      }
      renderConditions();
    });
  }

  // Wire the 4 preventive guide cards to the same modal
  document.querySelectorAll(".cw-read-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const data = GUIDES[btn.dataset.guide];
      if (data) openGuideModal(data);
    });
  });

  // 3 clean ways to close the modal: × button, Close button, backdrop click, or Escape
  if (cwModalClose) cwModalClose.addEventListener("click", closeGuideModal);
  if (cwModalCloseBtn) cwModalCloseBtn.addEventListener("click", closeGuideModal);

  cwGuideModal.addEventListener("click", function (event) {
    if (event.target === cwGuideModal) {
      closeGuideModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && cwGuideModal.classList.contains("is-open")) {
      closeGuideModal();
    }
  });

  buildAzBar();
  renderConditions();
}

/* =========================================================
   PHASE 3 (PART 3): DEPARTMENTS EXPANDABLE DRAWER + HASH AUTO-OPEN
   ========================================================= */
const cwDeptGrid = document.getElementById("cwDeptGrid");
const cwDeptDrawerWrap = document.getElementById("cwDeptDrawerWrap");
const cwDeptTag = document.getElementById("cwDeptTag");
const cwDeptTitle = document.getElementById("cwDeptTitle");
const cwDeptDesc = document.getElementById("cwDeptDesc");
const cwDeptList = document.getElementById("cwDeptList");
const cwDeptDoc = document.getElementById("cwDeptDoc");
const cwDeptHours = document.getElementById("cwDeptHours");
const cwDeptClose = document.getElementById("cwDeptClose");

if (cwDeptGrid && cwDeptDrawerWrap) {
  const DEPT_DATA = {
    cardiology: {
      tag: "Heart Care",
      title: "Cardiology",
      desc: "Heart checks, ECG, echo tests and calm long-term management for high blood pressure and heart conditions.",
      treatments: [
        "Resting ECG & Echo Tests",
        "Blood Pressure Management",
        "Heart Failure Care",
        "Preventive Heart Screenings"
      ],
      doc: "Dr. Meera Nair",
      hours: "Mon to Fri · 9 am to 1 pm"
    },
    paediatrics: {
      tag: "Children's Health",
      title: "Paediatrics",
      desc: "Gentle, unhurried care for babies, children and teenagers—keeping parents clearly informed at every step.",
      treatments: [
        "Newborn & Growth Checkups",
        "Routine Vaccinations",
        "Seasonal Fever & Cough Care",
        "Child Nutrition Guidance"
      ],
      doc: "Dr. Arjun Rao",
      hours: "Mon to Sat · 10 am to 4 pm"
    },
    orthopaedics: {
      tag: "Bones & Joints",
      title: "Orthopaedics",
      desc: "Evaluation and recovery plans for knee aches, back stiffness, fractures and sports injuries.",
      treatments: [
        "Knee & Joint Pain Care",
        "Fracture & Cast Support",
        "Sports Injury Recovery",
        "Back & Neck Stiffness"
      ],
      doc: "Dr. Salma Khan",
      hours: "Tue to Sat · 11 am to 5 pm"
    },
    neurology: {
      tag: "Brain & Nerves",
      title: "Neurology",
      desc: "Care for the brain, nerves and spine—from recurring headaches and vertigo to stroke recovery follow-ups.",
      treatments: [
        "Migraine & Headache Plans",
        "Vertigo & Balance Checks",
        "Nerve Pain & Numbness",
        "Stroke Recovery Follow-Ups"
      ],
      doc: "Dr. Kiran Das",
      hours: "Mon, Wed, Fri · 2 pm to 6 pm"
    },
    "eye-care": {
      tag: "Vision & Surgery",
      title: "Eye Care",
      desc: "Comprehensive vision testing, cataract checks and calm outpatient eye procedures.",
      treatments: [
        "Vision & Glasses Check",
        "Cataract Screening & Surgery",
        "Dry Eye & Redness Relief",
        "Diabetic Eye Reviews"
      ],
      doc: "Dr. Priya Menon",
      hours: "Swap in doctor hours from doctors.html"
    },
    "general-medicine": {
      tag: "Primary Care",
      title: "General Medicine",
      desc: "Your first point of contact for everyday illnesses, routine blood reviews, diabetes and annual checkups.",
      treatments: [
        "Fevers & Everyday Infections",
        "Diabetes & Thyroid Care",
        "Annual Adult Checkups",
        "First-Visit Assessments"
      ],
      doc: "General Medicine Team",
      hours: "Swap in doctor hours from doctors.html"
    },
    maternity: {
      tag: "Women & Newborns",
      title: "Maternity",
      desc: "Steady antenatal monitoring, safe delivery care and supportive recovery for mothers and newborns.",
      treatments: [
        "Antenatal Checkups & Scans",
        "Delivery & Postnatal Care",
        "Newborn First Assessments",
        "Nutrition & Recovery Guidance"
      ],
      doc: "Maternity Specialist Team",
      hours: "Swap in doctor hours from doctors.html"
    },
    dermatology: {
      tag: "Skin, Hair & Nails",
      title: "Dermatology",
      desc: "Evidence-based care for everyday rashes, allergies, acne, hair fall and nail conditions.",
      treatments: [
        "Skin Rashes & Allergies",
        "Acne & Eczema Care",
        "Hair Fall Evaluations",
        "Nail Infection Treatments"
      ],
      doc: "Dermatology Specialist Team",
      hours: "Swap in doctor hours from doctors.html"
    },
    "dental-care": {
      tag: "Oral Health",
      title: "Dental Care",
      desc: "Routine checkups, gentle cleanings, tooth fillings and minor dental procedures for all ages.",
      treatments: [
        "Checkups & Polishing",
        "Tooth Fillings & Cavities",
        "Gum Care & Sensitivity",
        "Minor Dental Surgery"
      ],
      doc: "Dental Care Specialist Team",
      hours: "Swap in doctor hours from doctors.html"
    }
  };

  const deptCards = cwDeptGrid.querySelectorAll(".cw-dept-card");
  let activeDeptKey = null;

  function closeDeptDrawer() {
    activeDeptKey = null;
    cwDeptDrawerWrap.classList.remove("is-open");

    deptCards.forEach(function (card) {
      card.classList.remove("is-active");
      card.setAttribute("aria-expanded", "false");
    });
  }

  function openDeptDrawer(key, shouldScroll) {
    const info = DEPT_DATA[key];
    if (!info) return;

    // Clicking the already-open card toggles it shut
    if (activeDeptKey === key && !shouldScroll) {
      closeDeptDrawer();
      return;
    }

    activeDeptKey = key;
    cwDeptTag.textContent = info.tag;
    cwDeptTitle.textContent = info.title;
    cwDeptDesc.textContent = info.desc;
    cwDeptDoc.textContent = info.doc;
    cwDeptHours.textContent = info.hours;

    cwDeptList.innerHTML = "";
    info.treatments.forEach(function (itemText) {
      const li = document.createElement("li");
      li.textContent = itemText;
      cwDeptList.appendChild(li);
    });

    deptCards.forEach(function (card) {
      const isMatch = card.dataset.dept === key;
      card.classList.toggle("is-active", isMatch);
      card.setAttribute("aria-expanded", String(isMatch));
    });

    cwDeptDrawerWrap.classList.add("is-open");

    if (shouldScroll) {
      setTimeout(function () {
        cwDeptDrawerWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 180);
    }
  }

  // Click any of the 9 department cards
  deptCards.forEach(function (card) {
    card.addEventListener("click", function () {
      openDeptDrawer(card.dataset.dept, true);
    });
  });

  if (cwDeptClose) {
    cwDeptClose.addEventListener("click", closeDeptDrawer);
  }

  // Close drawer on Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && cwDeptDrawerWrap.classList.contains("is-open")) {
      closeDeptDrawer();
    }
  });

  // Auto-open matching drawer when arriving from mega-menu (#cardiology, #orthopaedics, etc.)
  function syncDeptFromHash() {
    const hashKey = window.location.hash.replace("#", "").trim();
    if (hashKey && DEPT_DATA[hashKey]) {
      openDeptDrawer(hashKey, true);
    }
  }

  syncDeptFromHash();
  window.addEventListener("hashchange", syncDeptFromHash);
}

/* =========================================================
   PHASE 3 (PART 4): CONTACT PAGE — 2-STEP WIZARD & CALLBACK
   ========================================================= */
const cwApptForm = document.getElementById("cwApptForm");
const cwCbForm = document.getElementById("cwCbForm");
const cwBookSuccess = document.getElementById("cwBookSuccess");
const cwSuccessSummary = document.getElementById("cwSuccessSummary");
const cwResetBookBtn = document.getElementById("cwResetBookBtn");

if (cwApptForm && cwCbForm && cwBookSuccess) {
  const bookTabs = document.querySelectorAll(".cw-book-tab");
  const wizardStep1 = document.getElementById("cwWizardStep1");
  const wizardStep2 = document.getElementById("cwWizardStep2");
  const stepDot1 = document.getElementById("cwStepDot1");
  const stepDot2 = document.getElementById("cwStepDot2");
  const nextStepBtn = document.getElementById("cwNextStepBtn");
  const prevStepBtn = document.getElementById("cwPrevStepBtn");

  const apptDate = document.getElementById("cwApptDate");
  const apptErr = document.getElementById("cwApptErr");
  const cbErr = document.getElementById("cwCbErr");

  // Block past dates on the calendar input using local year-month-day
  if (apptDate) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    apptDate.min = yyyy + "-" + mm + "-" + dd;
  }

  function showError(el, message) {
    if (!el) return;
    el.textContent = message;
    el.classList.remove("is-hidden");
  }

  function clearError(el) {
    if (!el) return;
    el.textContent = "";
    el.classList.add("is-hidden");
  }

  function hasEnoughDigits(phoneText) {
    // Strip spaces, dashes, brackets, and + so only digits are counted
    return phoneText.replace(/\D/g, "").length >= 7;
  }

  function setWizardStep(stepNumber) {
    const isStep1 = stepNumber === 1;
    wizardStep1.classList.toggle("is-hidden", !isStep1);
    wizardStep2.classList.toggle("is-hidden", isStep1);
    stepDot1.classList.toggle("is-active", isStep1);
    stepDot2.classList.toggle("is-active", !isStep1);
    clearError(apptErr);
  }

  function switchBookMode(mode) {
    cwBookSuccess.classList.add("is-hidden");
    clearError(apptErr);
    clearError(cbErr);

    bookTabs.forEach(function (tab) {
      const isMatch = tab.dataset.mode === mode;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    if (mode === "callback") {
      cwApptForm.classList.add("is-hidden");
      cwCbForm.classList.remove("is-hidden");
    } else {
      cwCbForm.classList.add("is-hidden");
      cwApptForm.classList.remove("is-hidden");
    }
  }

  // Tab clicks
  bookTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      switchBookMode(tab.dataset.mode);
    });
  });

  // Step 1 -> Step 2 and Back
  if (nextStepBtn) {
    nextStepBtn.addEventListener("click", function () {
      setWizardStep(2);
    });
  }

  if (prevStepBtn) {
    prevStepBtn.addEventListener("click", function () {
      setWizardStep(1);
    });
  }

  // Handle 2-step appointment submission
  cwApptForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const dateVal = apptDate ? apptDate.value : "";
    const slotVal = document.getElementById("cwApptSlot").value;
    const nameVal = document.getElementById("cwApptName").value.trim();
    const phoneVal = document.getElementById("cwApptPhone").value.trim();

    if (!dateVal) {
      showError(apptErr, "Please choose your preferred appointment date.");
      return;
    }
    if (nameVal.length < 2) {
      showError(apptErr, "Please enter the patient's full name.");
      return;
    }
    if (!hasEnoughDigits(phoneVal)) {
      showError(apptErr, "Please enter a valid contact phone number.");
      return;
    }

    const patientType = cwApptForm.querySelector('input[name="cwPatientType"]:checked').value;
    const deptVal = document.getElementById("cwApptDept").value;
    const docVal = document.getElementById("cwApptDoctor").value;

    cwSuccessSummary.textContent =
      nameVal + " (" + patientType + ") — " + deptVal + " with " + docVal +
      ", requested for " + dateVal + " during " + slotVal +
      ". (Demo preview only: no real appointment was submitted.)";

    cwApptForm.classList.add("is-hidden");
    cwBookSuccess.classList.remove("is-hidden");
  });

  // Handle fast Request Call Back submission
  cwCbForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameVal = document.getElementById("cwCbName").value.trim();
    const phoneVal = document.getElementById("cwCbPhone").value.trim();
    const timeVal = document.getElementById("cwCbTime").value;

    if (nameVal.length < 2) {
      showError(cbErr, "Please enter your name so our desk knows who to ask for.");
      return;
    }
    if (!hasEnoughDigits(phoneVal)) {
      showError(cbErr, "Please enter a valid phone number for the callback.");
      return;
    }

    cwSuccessSummary.textContent =
      "Thanks " + nameVal + " — callback requested on " + phoneVal + " during " +
      timeVal + ". (Demo preview only: no real phone call is placed.)";

    cwCbForm.classList.add("is-hidden");
    cwBookSuccess.classList.remove("is-hidden");
  });

  // Reset back to a clean blank form
  if (cwResetBookBtn) {
    cwResetBookBtn.addEventListener("click", function () {
      cwApptForm.reset();
      cwCbForm.reset();
      setWizardStep(1);
      switchBookMode("appt");
    });
  }

  // Auto-select tab when arriving from topbar/header hash links (#callback or #book)
  function syncContactTabFromHash() {
    const hash = window.location.hash;
    if (hash === "#callback") {
      switchBookMode("callback");
    } else if (hash === "#book") {
      switchBookMode("appt");
    }
  }

  syncContactTabFromHash();
  window.addEventListener("hashchange", syncContactTabFromHash);
}

/* =========================================================
   FINAL POLISH: DOCTORS LIVE SEARCH + ?q= URL SUPPORT
   ========================================================= */
const DOCTOR_CARD_SELECTOR = ".doctor"; // Change if your doctors.html cards use another class name
const cwDocSearch = document.getElementById("cwDocSearch");
const cwDocEmpty = document.getElementById("cwDocEmpty");

if (cwDocSearch) {
  const docCards = Array.from(document.querySelectorAll(DOCTOR_CARD_SELECTOR));

  function runDoctorSearch() {
    const query = cwDocSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    // 1. Toggle ONLY our own .cw-search-miss class so it won't fight your existing pill filter
    docCards.forEach(function (card) {
      const text = card.textContent.toLowerCase();
      const matches = query === "" || text.includes(query);
      card.classList.toggle("cw-search-miss", !matches);

      if (window.getComputedStyle(card).display !== "none") {
        visibleCount += 1;
      }
    });

    // 2. Show friendly empty message if pill filter + search leave 0 cards visible
    if (cwDocEmpty) {
      cwDocEmpty.classList.toggle("is-hidden", visibleCount > 0);
    }
  }

  cwDocSearch.addEventListener("input", runDoctorSearch);

  // Re-check empty state right after any existing specialty pill finishes filtering
  document.addEventListener("click", function (event) {
    if (event.target.closest("button")) {
      setTimeout(runDoctorSearch, 0);
    }
  });

  // Read ?q=... when arriving from the search strip on index.html
  const incomingQuery = new URLSearchParams(window.location.search).get("q");
  if (incomingQuery) {
    cwDocSearch.value = incomingQuery;
  }

  runDoctorSearch();
}