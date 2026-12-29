/* ==========================================================================
   হৃদয়ের প্রশান্তি — Interactive Logic & Verified Data
   ========================================================================== */

const CHANNEL_URL =
  "https://www.youtube.com/@%E0%A6%B9%E0%A7%83%E0%A6%A6%E0%A6%AF%E0%A6%BC%E0%A7%87%E0%A6%B0%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B6%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%BF-0.5";

const SURAHS = [
  {
    id: "kawthar",
    name: "সূরা আল-কাওসার",
    arabicName: "سُورَةُ الْكَوْثَرِ",
    number: "১০৮",
    meta: "মাক্কী সূরা • আয়াত ১–৩",
    summary: "কুরআনের সবচেয়ে ছোট সূরা — কৃতজ্ঞতা, নামায ও আল্লাহর বিশেষ অনুগ্রহের বার্তা।",
    ayahs: [
      { n: "১", ar: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", bn: "নিশ্চয় আমি আপনাকে আল-কাওসার দান করেছি।" },
      { n: "২", ar: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", bn: "অতএব আপনি আপনার প্রতিপালকের উদ্দেশ্যে নামায আদায় করুন এবং কুরবানি করুন।" },
      { n: "৩", ar: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", bn: "নিশ্চয় আপনার প্রতি বিদ্বেষ পোষণকারীই নির্বংশ।" },
    ],
  },
  {
    id: "kafirun",
    name: "সূরা আল-কাফিরুন",
    arabicName: "سُورَةُ الْكَافِرُونَ",
    number: "১০৯",
    meta: "মাক্কী সূরা • আয়াত ১–৬",
    summary: "তাওহীদ ও ঈমানের দৃঢ়তার স্পষ্ট ঘোষণা।",
    ayahs: [
      { n: "১", ar: "قُلْ يَا أَيُّهَا الْكَافِرُونَ", bn: "বলুন, হে কাফিররা!" },
      { n: "২", ar: "لَا أَعْبُدُ مَا تَعْبُدُونَ", bn: "আমি তার ইবাদত করি না যার ইবাদত তোমরা কর," },
      { n: "৩", ar: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ", bn: "এবং তোমরাও তাঁর ইবাদতকারী নও যাঁর ইবাদত আমি করি," },
      { n: "৪", ar: "وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ", bn: "এবং আমি ইবাদতকারী নই তার যার ইবাদত তোমরা করে আসছ," },
      { n: "৫", ar: "وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ", bn: "এবং তোমরাও তাঁর ইবাদতকারী হবে না যাঁর ইবাদত আমি করি," },
      { n: "৬", ar: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ", bn: "তোমাদের দ্বীন তোমাদের, আর আমার দ্বীন আমার।" },
    ],
  },
  {
    id: "masad",
    name: "সূরা আল-মাসাদ",
    arabicName: "سُورَةُ الْمَسَدِ",
    number: "১১১",
    meta: "মাক্কী সূরা • আয়াত ১–৫",
    summary: "সূরা লাহাব নামেও পরিচিত — অহংকার ও সত্যবিরোধিতার পরিণতি।",
    ayahs: [
      { n: "১", ar: "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ", bn: "ধ্বংস হোক আবু লাহাবের দু’হাত এবং ধ্বংস হয়েছে সে নিজেও।" },
      { n: "২", ar: "مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ", bn: "তার ধন-সম্পদ ও তার উপার্জন তার কোনো কাজে আসেনি।" },
      { n: "৩", ar: "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ", bn: "অচিরেই সে দগ্ধ হবে লেলিহান আগুনে," },
      { n: "৪", ar: "وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ", bn: "আর তার স্ত্রীও — যে ইন্ধন বহন করে," },
      { n: "৫", ar: "فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ", bn: "তার গলায় পাকানো রশি।" },
    ],
  },
  {
    id: "asr",
    name: "সূরা আল-আসর",
    arabicName: "سُورَةُ الْعَصْرِ",
    number: "১০৩",
    meta: "মাক্কী সূরা • আয়াত ১–৩",
    summary: "মাত্র ৩ আয়াতে মানবজাতির সফলতার ৪টি মূল শর্ত।",
    ayahs: [
      { n: "১", ar: "وَالْعَصْرِ", bn: "শপথ সময়ের (যুগের)," },
      { n: "২", ar: "إِنَّ الْإِنسَانَ لَفِي خُسْرٍ", bn: "নিশ্চয় মানুষ ক্ষতিগ্রস্ত;" },
      { n: "৩", ar: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", bn: "তবে তারা নয়, যারা ঈমান আনে ও সৎকর্ম করে এবং পরস্পরকে সত্যের উপদেশ দেয় ও ধৈর্যের উপদেশ দেয়।" },
    ],
  },
  {
    id: "duha",
    name: "সূরা আদ-দুহা (১–৫)",
    arabicName: "سُورَةُ الضُّحَىٰ",
    number: "৯৩",
    meta: "মাক্কী সূরা • আয়াত ১–৫",
    summary: "কঠিন ও বিষণ্ণ সময়ে আল্লাহর পক্ষ থেকে আশা ও আশ্বাসের বাণী।",
    ayahs: [
      { n: "১", ar: "وَالضُّحَىٰ", bn: "শপথ পূর্বাহ্ণের (উজ্জ্বল দিনের)," },
      { n: "২", ar: "وَاللَّيْلِ إِذَا سَجَىٰ", bn: "এবং রাতের, যখন তার অন্ধকার গভীর হয়।" },
      { n: "৩", ar: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ", bn: "তোমার প্রতিপালক তোমাকে পরিত্যাগ করেননি এবং তোমার প্রতি নারাজও হননি।" },
      { n: "৪", ar: "وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ", bn: "নিশ্চয়ই পরবর্তী সময় তোমার পক্ষে পূর্বের সময় অপেক্ষা শ্রেয়।" },
      { n: "৫", ar: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", bn: "অচিরেই তোমার প্রতিপালক তোমাকে এত দেবেন যে, তুমি খুশি হয়ে যাবে।" },
    ],
  },
];

const SCHEDULE = [
  {
    date: "২৭ ডিসেম্বর",
    timeSgt: "বিকেল ৪:১০ (SGT)",
    timeBst: "দুপুর ২:১০ (BST)",
    surahId: "kawthar",
    title: "সূরা আল-কাওসার",
    detail: "সূরা ১০৮ • আয়াত ১–৩ • ৪৩৩ ভিউ (প্রকাশিত)",
    status: "প্রকাশিত",
    statusClass: "status-scheduled",
    cover: "./assets/cover-al-kawthar.jpg",
  },
  {
    date: "২৭ ডিসেম্বর",
    timeSgt: "রাত ৯:০০ (SGT)",
    timeBst: "সন্ধ্যা ৭:০০ (BST)",
    surahId: "kafirun",
    title: "সূরা আল-কাফিরুন",
    detail: "সূরা ১০৯ • আয়াত ১–৬ • ৬২ ভিউ (প্রকাশিত)",
    status: "প্রকাশিত",
    statusClass: "status-scheduled",
    cover: "./assets/cover-al-kafirun.jpg",
  },
  {
    date: "২৮ ডিসেম্বর",
    timeSgt: "রাত ৯:০০ (SGT)",
    timeBst: "সন্ধ্যা ৭:০০ (BST)",
    surahId: "masad",
    title: "সূরা আল-মাসাদ",
    detail: "সূরা ১১১ • আয়াত ১–৫ • প্রকাশের অপেক্ষায়",
    status: "আসন্ন",
    statusClass: "status-planned",
    cover: "./assets/cover-al-masad.jpg",
  },
  {
    date: "২৯ ডিসেম্বর",
    timeSgt: "রাত ৯:০০ (SGT)",
    timeBst: "সন্ধ্যা ৭:০০ (BST)",
    surahId: "asr",
    title: "সূরা আল-আসর",
    detail: "সূরা ১০৩ • আয়াত ১–৩ • প্রস্তাবিত Shorts",
    status: "প্রস্তাবিত",
    statusClass: "status-planned",
    cover: "./assets/cover-al-asr.jpg",
  },
  {
    date: "৩০ ডিসেম্বর",
    timeSgt: "রাত ৯:০০ (SGT)",
    timeBst: "সন্ধ্যা ৭:০০ (BST)",
    surahId: "duha",
    title: "সূরা আদ-দুহা (১–৫)",
    detail: "সূরা ৯৩ • আয়াত ১–৫ • প্রস্তাবিত Shorts",
    status: "প্রস্তাবিত",
    statusClass: "status-planned",
    cover: "./assets/cover-ad-duha.jpg",
  },
];

const VIDEOS = [
  {
    title: "সূরা আর-রাহমানের প্রথম ১১ আয়াত | বাংলা অর্থসহ",
    category: "short",
    typeLabel: "Shorts",
    duration: "কুরআন তিলাওয়াত",
    views: "৮৬৫ ভিউ",
    desc: "চ্যানেলের সবচেয়ে জনপ্রিয় Shorts — প্রশান্তিময় তিলাওয়াত ও সহজ বাংলা অর্থ।",
    url: `${CHANNEL_URL}/shorts`,
  },
  {
    title: "সূরা আল-কারিয়াহ (বাংলা অর্থসহ)",
    category: "short",
    typeLabel: "Shorts",
    duration: "কুরআন তিলাওয়াত",
    views: "৭৪৬ ভিউ",
    desc: "কিয়ামতের ভয়াবহতা ও আমলের গুরুত্ব স্মরণ করিয়ে দেওয়া একটি সূরা।",
    url: `${CHANNEL_URL}/shorts`,
  },
  {
    title: "সূরা আল-ইনসান (১–৬ আয়াত) | তিলাওয়াত ও বাংলা অনুবাদ",
    category: "short",
    typeLabel: "Shorts",
    duration: "কুরআন তিলাওয়াত",
    views: "৬১৭ ভিউ",
    desc: "মানুষের সৃষ্টি ও নেককার বান্দাদের পুরস্কারের হৃদয়ছোঁয়া বর্ণনা।",
    url: `${CHANNEL_URL}/shorts`,
  },
  {
    title: "সূরা আয-যিলযাল | তিলাওয়াত ও বাংলা অনুবাদ",
    category: "short",
    typeLabel: "Shorts",
    duration: "কুরআন তিলাওয়াত",
    views: "৫০৯ ভিউ",
    desc: "অণু পরিমাণ ভালো ও মন্দ কাজেরও প্রতিদান দেখানো হবে।",
    url: `${CHANNEL_URL}/shorts`,
  },
  {
    title: "সূরা আল-কাওসার | তিলাওয়াত ও বাংলা অনুবাদ",
    category: "short",
    typeLabel: "নতুন Shorts",
    duration: "কুরআন তিলাওয়াত",
    views: "৪৩৩ ভিউ",
    desc: "কুরআনের সবচেয়ে ছোট সূরা ও গভীর অর্থসহ সদ্য প্রকাশিত Shorts।",
    url: `${CHANNEL_URL}/shorts`,
  },
  {
    title: "সূরা আন-নূর (১–২) | তিলাওয়াত ও বাংলা অনুবাদ",
    category: "short",
    typeLabel: "নতুন Shorts",
    duration: "কুরআন তিলাওয়াত",
    views: "১১৮ ভিউ",
    desc: "সূরা আন-নূরের প্রথম দুই আয়াতের আরবি তিলাওয়াত ও বাংলা অনুবাদ।",
    url: `${CHANNEL_URL}/shorts`,
  },
  {
    title: "সূরা আল-কাফিরুন | তিলাওয়াত ও বাংলা অনুবাদ",
    category: "short",
    typeLabel: "নতুন Shorts",
    duration: "কুরআন তিলাওয়াত",
    views: "৬২ ভিউ",
    desc: "তাওহীদ ও ঈমানের দৃঢ়তার ঘোষণা — সদ্য প্রকাশিত Shorts।",
    url: `${CHANNEL_URL}/shorts`,
  },
  {
    title: "সূরা আর-রাহমান | তিলাওয়াত ও বাংলা অনুবাদ",
    category: "video",
    typeLabel: "পূর্ণাঙ্গ ভিডিও",
    duration: "৯:০৮ মিনিট",
    views: "৩৬ ভিউ",
    desc: "নামাজ শেষে বা শান্ত সময়ে শোনার জন্য পূর্ণাঙ্গ সূরা আর-রাহমান।",
    url: `${CHANNEL_URL}/videos`,
  },
  {
    title: "সূরা আল-মুনাফিকুন | তিলাওয়াত ও বাংলা অনুবাদ",
    category: "video",
    typeLabel: "পূর্ণাঙ্গ ভিডিও",
    duration: "৪:৪৯ মিনিট",
    views: "৯ ভিউ",
    desc: "স্পষ্ট আরবি তিলাওয়াতসহ সূরা আল-মুনাফিকুন।",
    url: `${CHANNEL_URL}/videos`,
  },
  {
    title: "সূরা আল-জুমুআহ (১–১১ আয়াত) | তিলাওয়াত ও বাংলা অনুবাদ",
    category: "video",
    typeLabel: "পূর্ণাঙ্গ ভিডিও",
    duration: "৪:২৫ মিনিট",
    views: "৯ ভিউ",
    desc: "জুমুআর দিনের বিশেষ সূরা — অর্থসহ শুনুন।",
    url: `${CHANNEL_URL}/videos`,
  },
  {
    title: "আপনার বাবা কতটা কষ্ট করেন? | বাবার ভালোবাসা",
    category: "story",
    typeLabel: "গল্প ও দোয়া",
    duration: "Shorts",
    views: "১৪৫ ভিউ",
    desc: "সন্তানের জন্য বাবার নীরব ত্যাগ ও ভালোবাসার হৃদয়স্পর্শী স্মরণ।",
    url: `${CHANNEL_URL}/shorts`,
  },
  {
    title: "হযরত ইউসুফ (আ.)-এর হৃদয়স্পর্শী কাহিনি",
    category: "story",
    typeLabel: "গল্প ও দোয়া",
    duration: "Shorts",
    views: "১১২ ভিউ",
    desc: "ধৈর্য, ক্ষমা ও আল্লাহর ওপর অবিচল ভরসার অনন্য শিক্ষা।",
    url: `${CHANNEL_URL}/shorts`,
  },
];

let activeSurahId = SURAHS[0].id;
let activeFontSize = "md";
let activeTimezone = "sgt";
let activeFilter = "all";
let toastTimer;

const toastEl = document.getElementById("toast");

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
}

function renderSurahTabs() {
  const container = document.getElementById("surah-tabs");
  container.innerHTML = SURAHS.map(
    (s) => `
      <button
        type="button"
        class="surah-tab ${s.id === activeSurahId ? "is-active" : ""}"
        role="tab"
        aria-selected="${s.id === activeSurahId}"
        data-surah="${s.id}"
        id="tab-${s.id}"
      >
        ${s.name}
      </button>`
  ).join("");

  container.querySelectorAll(".surah-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSurahId = btn.dataset.surah;
      renderSurahTabs();
      renderMushaf();
    });
  });
}

function renderMushaf() {
  const surah = SURAHS.find((s) => s.id === activeSurahId) || SURAHS[0];
  const panel = document.getElementById("mushaf-panel");
  panel.setAttribute("data-size", activeFontSize);

  panel.innerHTML = `
    <div class="mushaf-header">
      <div class="mushaf-title-group">
        <h3>${surah.name}</h3>
        <p class="mushaf-meta">সূরা নং ${surah.number} • ${surah.meta}</p>
      </div>
      <p class="mushaf-arabic-name" lang="ar" dir="rtl">${surah.arabicName}</p>
    </div>

    <p class="mushaf-bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>

    <div class="ayah-list">
      ${surah.ayahs
        .map(
          (a) => `
        <div class="ayah-item">
          <div class="ayah-top">
            <span class="ayah-num" aria-label="আয়াত ${a.n}">${a.n}</span>
            <p class="ayah-ar" lang="ar" dir="rtl">${a.ar}</p>
          </div>
          <p class="ayah-bn">${a.bn}</p>
        </div>`
        )
        .join("")}
    </div>

    <div class="mushaf-footer">
      <span>${surah.summary}</span>
      <a href="${CHANNEL_URL}/shorts" target="_blank" rel="noopener noreferrer">
        YouTube-এ তিলাওয়াত শুনুন →
      </a>
    </div>
  `;
}

function renderSchedule() {
  const list = document.getElementById("schedule-list");
  list.innerHTML = SCHEDULE.map((item) => {
    const timeText = activeTimezone === "sgt" ? item.timeSgt : item.timeBst;
    return `
      <div class="schedule-row">
        <img src="${item.cover}" alt="${item.title} কভার" class="schedule-thumb" loading="lazy" />
        <div class="schedule-date-wrap">
          <span class="schedule-date">${item.date}</span>
          <span class="schedule-time">${timeText}</span>
        </div>
        <div class="schedule-surah">
          <h3>${item.title}</h3>
          <p>${item.detail}</p>
        </div>
        <span class="status-label ${item.statusClass}">${item.status}</span>
        <button type="button" class="schedule-action" data-open-surah="${item.surahId}">
          পড়ুন
        </button>
      </div>`;
  }).join("");

  list.querySelectorAll("[data-open-surah]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSurahId = btn.dataset.openSurah;
      renderSurahTabs();
      renderMushaf();
      document.getElementById("surah-reader").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderVideos() {
  const grid = document.getElementById("video-grid");
  const filtered =
    activeFilter === "all" ? VIDEOS : VIDEOS.filter((v) => v.category === activeFilter);

  grid.innerHTML = filtered
    .map(
      (v) => `
      <article class="video-card">
        <div>
          <div class="video-card-top">
            <span class="video-type">${v.typeLabel}</span>
            <span>${v.duration}</span>
          </div>
          <h3>${v.title}</h3>
          <p>${v.desc}</p>
        </div>
        <div class="video-card-foot">
          <span class="video-views">${v.views}</span>
          <a class="video-link" href="${v.url}" target="_blank" rel="noopener noreferrer">
            দেখুন →
          </a>
        </div>
      </article>`
    )
    .join("");
}

// Font size controls
document.querySelectorAll("[data-size]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFontSize = btn.dataset.size;
    document.querySelectorAll("[data-size]").forEach((b) =>
      b.classList.toggle("is-active", b === btn)
    );
    document.getElementById("mushaf-panel").setAttribute("data-size", activeFontSize);
  });
});

// Copy full Surah
document.getElementById("copy-surah-btn").addEventListener("click", async () => {
  const surah = SURAHS.find((s) => s.id === activeSurahId);
  if (!surah) return;
  const text = [
    `${surah.name} (${surah.arabicName}) — ${surah.meta}`,
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "",
    ...surah.ayahs.map((a) => `${a.n}. ${a.ar}\n${a.bn}`),
    "",
    "সূত্র: হৃদয়ের প্রশান্তি (@হৃদয়েরপ্রশান্তি-0.5)",
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    showToast(`${surah.name} কপি করা হয়েছে`);
  } catch {
    showToast("কপি করা যায়নি, অনুগ্রহ করে ম্যানুয়ালি সিলেক্ট করুন");
  }
});

// Copy channel URL
document.getElementById("share-channel-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CHANNEL_URL);
    showToast("YouTube চ্যানেলের লিংক কপি করা হয়েছে");
  } catch {
    showToast("লিংক কপি করা যায়নি");
  }
});

// Timezone toggle
document.querySelectorAll("[data-tz]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTimezone = btn.dataset.tz;
    document.querySelectorAll("[data-tz]").forEach((b) =>
      b.classList.toggle("is-active", b === btn)
    );
    renderSchedule();
  });
});

// Video filters
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    renderVideos();
  });
});

// Header scroll state
const siteHeader = document.getElementById("site-header");
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
}, { passive: true });

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Initial render
renderSurahTabs();
renderMushaf();
renderSchedule();
renderVideos();
