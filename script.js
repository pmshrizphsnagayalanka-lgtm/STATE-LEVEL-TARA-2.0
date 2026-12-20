(function () {
  "use strict";

  const STORAGE_KEY = "TARA_2_0_YASWANTH_STATE_V9";
  const SCANNER_IMG_KEY = "TARA_2_0_FOOTER_SCANNER_IMG";
  const DEFAULT_WALLET = 10000;

  const DEFAULT_GEMINI_API_KEY = "";
  const GEMINI_MODEL = "gemini-3.1-flash-lite";

  const I18N = {
    en: {
      slogan: "LEARN TODAY • SECURE TOMORROW",
      tagline: "Your Money, Your Security, Your Smart Assistant.",
      nav_dashboard: "Dashboard",
      nav_transactions: "Transactions",
      nav_transfer: "Demo Money Transfer",
      nav_emi: "EMI & Loans",
      nav_investments: "Investment Centre",
      nav_guardian: "Financial Guardian",
      nav_quiz: "50-Level Quiz",
      nav_certificate: "Certificate",
      nav_settings: "Senior & Settings",
      senior_mode: "Senior Mode",
      voice_cmd: "Voice Command",
      dash_title: "Smart Financial Dashboard",
      add_tx: "Add Transaction",
      demo_transfer: "Demo Transfer",
      scan_scam: "Scan Message",
      total_income: "Total Income",
      total_expenses: "Total Expenses",
      available_balance: "Available Balance",
      monthly_savings: "Monthly Savings",
    },
    te: {
      slogan: "ఈరోజే నేర్చుకోండి • రేపటిని సురక్షితం చేసుకోండి",
      tagline: "మీ డబ్బు, మీ భద్రత, మీ స్మార్ట్ సహాయకురాలు.",
      nav_dashboard: "డాష్‌బోర్డ్",
      nav_transactions: "లావాదేవీలు",
      nav_transfer: "డెమో మనీ ట్రాన్స్‌ఫర్",
      nav_emi: "EMI & లోన్లు",
      nav_investments: "పెట్టుబడి కేంద్రం",
      nav_guardian: "ఫైనాన్షియల్ గార్డియన్",
      nav_quiz: "50-లెవెల్ క్విజ్",
      nav_certificate: "సర్టిఫికేట్",
      nav_settings: "సీనియర్ & సెట్టింగ్స్",
      senior_mode: "సీనియర్ మోడ్",
      voice_cmd: "వాయిస్ కమాండ్",
      dash_title: "స్మార్ట్ ఫైనాన్షియల్ డాష్‌బోర్డ్",
      add_tx: "లావాదేవీ చేర్చండి",
      demo_transfer: "డెమో బదిలీ",
      scan_scam: "మెసేజ్ తనిఖీ",
      total_income: "మొత్తం ఆదాయం",
      total_expenses: "మొత్తం ఖర్చులు",
      available_balance: "అందుబాటులో ఉన్న నిల్వ",
      monthly_savings: "నెలవారీ పొదుపు",
    },
  };

  const LOAN_PRESETS = {
    home: { title: "Home Loan EMI", amount: 1000000, rate: 8.5, months: 120 },
    car: { title: "Car Loan EMI", amount: 600000, rate: 9.0, months: 60 },
    education: {
      title: "Education Loan EMI",
      amount: 800000,
      rate: 8.8,
      months: 84,
    },
    personal: {
      title: "Personal Loan EMI",
      amount: 250000,
      rate: 12.0,
      months: 36,
    },
  };

  const QUIZ_BANK = [
    {
      topic: "Banking",
      q: "What is the main role of a bank?",
      opts: [
        "Safeguard deposits & provide banking services",
        "Print currency notes",
        "Collect income tax",
        "Set movie ticket prices",
      ],
      ans: 0,
      exp: "Banks keep money safe, offer loans, and enable payments.",
    },
    {
      topic: "UPI Safety",
      q: "When someone SENDS you money via UPI, what do you need to enter?",
      opts: [
        "Your UPI PIN",
        "Nothing—no PIN is required to receive money",
        "Your ATM PIN",
        "Your card CVV",
      ],
      ans: 1,
      exp: "UPI PIN is only for sending/authorizing payments, never for receiving money.",
    },
    {
      topic: "OTP Security",
      q: "What should you do if someone calls claiming to be bank staff and asks for your OTP?",
      opts: [
        "Share OTP immediately",
        "Never share OTP; hang up and call official bank number",
        "Send ₹1 to verify",
        "Install unknown app",
      ],
      ans: 1,
      exp: "OTP is confidential—never share it with anyone.",
    },
    {
      topic: "Budgeting",
      q: "In the 50/30/20 budgeting rule, what does 20% stand for?",
      opts: [
        "Savings & Investments",
        "Only snacks",
        "Only clothes",
        "Lottery tickets",
      ],
      ans: 0,
      exp: "50% Needs, 30% Wants, 20% Savings & Investments.",
    },
    {
      topic: "Phishing",
      q: "A message says 'Your account will be blocked in 1 hour, click this link'. What is it?",
      opts: [
        "Urgent scam / phishing attempt",
        "Official reward",
        "Free loan approval",
        "Safe tax refund",
      ],
      ans: 0,
      exp: "False urgency + suspicious links are classic scam red flags.",
    },
    {
      topic: "EMI",
      q: "What does EMI mean?",
      opts: [
        "Equated Monthly Installment",
        "Easy Money Interest",
        "Electronic Mail Index",
        "Extra Maturity Income",
      ],
      ans: 0,
      exp: "EMI is a fixed monthly loan payment.",
    },
    {
      topic: "Investments",
      q: "What does SIP stand for?",
      opts: [
        "Systematic Investment Plan",
        "Safe Interest Passbook",
        "Standard Income Policy",
        "Simple Insurance Plan",
      ],
      ans: 0,
      exp: "SIP invests a regular sum over time; market returns vary.",
    },
    {
      topic: "Compound Interest",
      q: "What is compound interest?",
      opts: [
        "Interest earned on principal plus past interest",
        "A one-time penalty",
        "Zero interest",
        "A bank fee",
      ],
      ans: 0,
      exp: "Compounding helps money grow over longer periods.",
    },
    {
      topic: "ATM Safety",
      q: "While entering your ATM PIN, what is good practice?",
      opts: [
        "Shield the keypad with your hand",
        "Write PIN on the card",
        "Ask strangers for help",
        "Leave receipt behind",
      ],
      ans: 0,
      exp: "Always shield your PIN and keep your card details private.",
    },
    {
      topic: "Digital Safety",
      q: "Before scanning a QR code to pay, what should you check?",
      opts: [
        "Payee name and amount",
        "Nothing at all",
        "Only the color",
        "Random link",
      ],
      ans: 0,
      exp: "Always verify the recipient and amount before confirming.",
    },
  ];

  const QUESTIONS_50 = Array.from({ length: 50 }, (_, idx) => {
    const item = QUIZ_BANK[idx % QUIZ_BANK.length];
    return {
      level: idx + 1,
      topic: item.topic,
      q: item.q,
      opts: item.opts,
      ans: item.ans,
      exp: item.exp,
    };
  });

  function defaultState() {
    const today = new Date().toISOString().slice(0, 10);
    return {
      studentName: "Yaswanth Boddu",
      language: "en",
      voiceGender: "female",
      geminiApiKey: DEFAULT_GEMINI_API_KEY,
      accessibility: {
        master: false,
        largeText: false,
        largeButtons: false,
        highContrast: false,
      },
      transactions: [
        {
          id: "t-1",
          date: today,
          description: "Monthly Allowance",
          category: "Allowance / Salary",
          type: "income",
          amount: 5000,
        },
        {
          id: "t-2",
          date: today,
          description: "Study Books & Notes",
          category: "Education & Books",
          type: "expense",
          amount: 1200,
        },
        {
          id: "t-3",
          date: today,
          description: "Bus Pass",
          category: "Transport",
          type: "expense",
          amount: 400,
        },
      ],
      savingsGoal: { title: "Emergency & Study Fund", target: 20000 },
      walletBalance: DEFAULT_WALLET,
      walletHistory: [
        {
          txId: "SIM-1001",
          time: new Date().toLocaleTimeString(),
          action: "DEMO SEED",
          details: "Initial Demo Balance",
          amount: DEFAULT_WALLET,
          status: "SUCCESS",
        },
      ],
      quiz: {
        currentLevel: 1,
        completed: [],
        score: 0,
        certId: null,
        certDate: null,
      },
      chat: [
        {
          sender: "tara",
          text: "Namaskaram! Ask anything fast (EMI, UPI, 1930, Scam) or use Delete to clear chat.",
        },
      ],
    };
  }

  let state = loadState();
  let pendingTx = null;
  let pendingTransfer = null;
  let ieChart = null,
    catChart = null,
    emiChart = null;
  let lastScamSpokenText = "";
  const fastAiCache = new Map();

  let wakeActive = false;
  let wakeTimeout = null;
  let alwaysListenRecognizer = null;
  let alwaysListenEnabled = true;
  let isSpeakingNow = false;
  let lastProcessedPhrase = "";
  let lastProcessedTime = 0;

  const $ = (id) => document.getElementById(id);
  const inr = (n) => "₹" + Math.round(Number(n) || 0).toLocaleString("en-IN");
  const inr2 = (n) =>
    "₹" +
    (Number(n) || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  const esc = (s) =>
    String(s || "").replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function getApiKey() {
    return (
      state.geminiApiKey ||
      DEFAULT_GEMINI_API_KEY ||
      window.GEMINI_API_KEY ||
      ""
    ).trim();
  }

  function toast(msg, type = "info") {
    const box = $("toastContainer");
    if (!box) return;
    const div = document.createElement("div");
    div.className = `toast ${type}`;
    div.textContent = msg;
    box.appendChild(div);
    setTimeout(() => div.remove(), 3600);
  }

  function getActiveLangCode() {
    return state.language === "te" ? "te-IN" : "en-IN";
  }

  function speak(text) {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    isSpeakingNow = true;
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = getActiveLangCode();
    u.pitch = state.voiceGender === "male" ? 0.88 : 1.12;
    u.rate = 1.05;
    u.onend = () => {
      isSpeakingNow = false;
    };
    u.onerror = () => {
      isSpeakingNow = false;
    };
    window.speechSynthesis.speak(u);
  }

  function narrateAction(enText, teText, showToastFlag = false) {
    const msg = state.language === "te" ? teText || enText : enText || teText;
    if (!msg) return;
    if (showToastFlag) toast(msg, "info");
    speak(msg);
  }

  function ensureSettingsControlsUI() {
    const profileForm = $("profileSettingsForm");
    if (!profileForm) return;

    if (!$("settingsVoiceGender")) {
      const wrap = document.createElement("div");
      wrap.className = "form-group";
      wrap.innerHTML = `
        <label for="settingsVoiceGender">TARA Voice (Male / Female)</label>
        <select id="settingsVoiceGender">
          <option value="female">Female Voice</option>
          <option value="male">Male Voice</option>
        </select>
      `;
      const submitBtn = profileForm.querySelector('button[type="submit"]');
      profileForm.insertBefore(wrap, submitBtn || null);
      $("settingsVoiceGender").value = state.voiceGender || "female";
    }

    if (!$("settingsGeminiApiKey")) {
      const keyWrap = document.createElement("div");
      keyWrap.className = "form-group";
      keyWrap.innerHTML = `
        <label for="settingsGeminiApiKey">Gemini API Key (Localhost Demo Only)</label>
        <input type="password" id="settingsGeminiApiKey" placeholder="AIzaSy..." autocomplete="off" />
      `;
      const submitBtn = profileForm.querySelector('button[type="submit"]');
      profileForm.insertBefore(keyWrap, submitBtn || null);
      $("settingsGeminiApiKey").value = getApiKey();
    }
  }

  function applyLanguage(lang) {
    state.language = lang === "te" ? "te" : "en";
    saveState();
    document
      .querySelectorAll(".lang-btn")
      .forEach((b) =>
        b.classList.toggle("active", b.dataset.lang === state.language),
      );
    const dict = I18N[state.language] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    if ($("settingsLanguage")) $("settingsLanguage").value = state.language;
  }

  function applyAccessibility() {
    const a = state.accessibility;
    const isSenior = Boolean(a.master);
    document.body.classList.toggle("senior-clean", isSenior);
    document.body.classList.toggle(
      "acc-large-text",
      !!(isSenior || a.largeText),
    );
    document.body.classList.toggle(
      "acc-large-buttons",
      !!(isSenior || a.largeButtons),
    );
    document.body.classList.toggle(
      "acc-high-contrast",
      !!(isSenior || a.highContrast),
    );

    if ($("seniorModeToggleBtn"))
      $("seniorModeToggleBtn").classList.toggle("active", isSenior);
    if ($("accMasterToggle")) $("accMasterToggle").checked = isSenior;
    if ($("accLargeTextToggle"))
      $("accLargeTextToggle").checked = !!a.largeText;
    if ($("accLargeButtonsToggle"))
      $("accLargeButtonsToggle").checked = !!a.largeButtons;
    if ($("accHighContrastToggle"))
      $("accHighContrastToggle").checked = !!a.highContrast;
  }

  function goToPage(page, shouldSpeak = false) {
    const sec = $("page-" + page);
    if (!sec) return false;
    document
      .querySelectorAll(".page")
      .forEach((p) => p.classList.remove("active"));
    sec.classList.add("active");
    document
      .querySelectorAll(".nav-item")
      .forEach((n) => n.classList.toggle("active", n.dataset.page === page));
    if ($("sidebar")) $("sidebar").classList.remove("open");

    if (page === "dashboard") renderDashboard();
    if (page === "transactions") renderTransactions();
    if (page === "transfer") renderWallet();
    if (page === "emi") calcEmi();
    if (page === "investments") calcInvestments();
    if (page === "quiz") renderQuiz();
    if (page === "certificate") renderCertificate();

    if (shouldSpeak) narrateAction(`Opened ${page}.`, `${page} ఓపెన్ చేశాను.`);
    return true;
  }

  function getTotals() {
    let inc = 0,
      exp = 0;
    const cats = {};
    state.transactions.forEach((t) => {
      const amt = Number(t.amount) || 0;
      if (t.type === "income") inc += amt;
      else {
        exp += amt;
        cats[t.category] = (cats[t.category] || 0) + amt;
      }
    });
    const bal = inc - exp;
    const sav = Math.max(0, bal);
    const rate = inc > 0 ? Math.round((sav / inc) * 100) : 0;
    const score =
      inc > 0
        ? Math.max(10, Math.min(100, Math.round(55 + (bal / inc) * 40)))
        : 50;
    return { inc, exp, bal, sav, rate, score, cats };
  }

  function localFallbackCommand(rawCommand) {
    const cmd = String(rawCommand || "").trim();
    const c = cmd.toLowerCase();
    const isTe = state.language === "te";
    const t = getTotals();

    if (/\b(1930|cyber|scam|otp|fraud|మోసం|స్కామ్)\b/.test(c)) {
      return isTe
        ? "OTP చెప్పవద్దు. మోసం జరిగితే వెంటనే 1930 కి కాల్ చేయండి."
        : "Never share OTP. Report fraud immediately on 1930.";
    }
    if (/\b(emi|loan|ఈఎంఐ|లోన్)\b/.test(c)) {
      goToPage("emi");
      calcEmi();
      return isTe
        ? `నెలవారీ EMI ${$("emiMonthlyResult")?.textContent || "₹0"}.`
        : `Monthly EMI is ${$("emiMonthlyResult")?.textContent || "₹0"}.`;
    }
    if (/\b(balance|savings|నిల్వ|పొదుపు)\b/.test(c)) {
      return isTe
        ? `నిల్వ ${inr(t.bal)}, పొదుపు ${inr(t.sav)}.`
        : `Balance is ${inr(t.bal)}, Savings is ${inr(t.sav)}.`;
    }
    if (/\b(analyzer|guardian|message|మెసేజ్)\b/.test(c)) {
      goToPage("guardian");
      return isTe
        ? "Message Analyzer ఓపెన్ చేశాను."
        : "Opened Message Analyzer.";
    }
    return isTe
      ? `డెమో నిల్వ ${inr(t.bal)}. EMI, UPI, 1930 గురించి అడగండి.`
      : `Demo balance is ${inr(t.bal)}. Ask about EMI, UPI, or 1930.`;
  }

  async function askFastRobotAI(promptText) {
    const clean = String(promptText || "").trim();
    const key = `${state.language}:${clean.toLowerCase()}`;
    if (fastAiCache.has(key)) return fastAiCache.get(key);

    const localFast = localFallbackCommand(clean);
    const apiKey = getApiKey();
    if (!apiKey) return localFast;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3200);
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Reply concisely in 1-2 sentences (${state.language === "te" ? "Telugu" : "English"}): ${clean}`,
                },
              ],
            },
          ],
          generationConfig: { temperature: 0.2, maxOutputTokens: 120 },
        }),
      });
      clearTimeout(timer);
      if (!res.ok) return localFast;
      const data = await res.json();
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || localFast;
      fastAiCache.set(key, reply);
      return reply;
    } catch {
      clearTimeout(timer);
      return localFast;
    }
  }

  function renderRobotMessages() {
    const box = $("robotMessagesBox");
    if (!box) return;
    box.innerHTML = state.chat
      .map(
        (m) => `<div class="chat-bubble ${esc(m.sender)}">${esc(m.text)}</div>`,
      )
      .join("");
    box.scrollTop = box.scrollHeight;
  }

  function analyzeMessageAdvanced(rawMsg) {
    const msg = String(rawMsg || "").trim();
    const reasons = [];
    let score = 0;

    const rules = [
      {
        label: "OTP / PIN / CVV Request",
        pts: 35,
        re: /\b(otp|pin|cvv|mpin|atm pin|upi pin|password|ఓటీపీ|పిన్)\b/gi,
      },
      {
        label: "Urgency / Account Threat",
        pts: 25,
        re: /\b(urgent|immediately|blocked|block|suspend|within\s*\d+\s*(hour|min)|freeze|kyc\s*(pending|expire)|బ్లాక్|తక్షణమే|ఖాతా\s*నిలిపివేత|account\s*block|kyc\s*update)\b/gi,
      },
      {
        label: "Lottery / Fake Prize / Loan Trap",
        pts: 20,
        re: /\b(lottery|prize|won|winner|jackpot|cashback|instant loan|free money|బహుమతి|లాటరీ|లోన్)\b/gi,
      },
      {
        label: "Suspicious / Shortened URL",
        pts: 25,
        re: /(https?:\/\/[^\s]+|bit\.ly\/[^\s]+|tinyurl\.com\/[^\s]+|[a-z0-9-]+-kyc[^\s]*|[^\s]+\.(xyz|top|click|gq|tk)\b)/gi,
      },
      {
        label: "Unknown Mobile / Fake Toll-Free Number",
        pts: 15,
        re: /(?:\+91[\s-]?)?[6-9]\d{9}\b|1800[-s]?\d{5,}/g,
      },
    ];

    const highlights = [];
    rules.forEach((r) => {
      const matches = msg.match(r.re);
      if (matches && matches.length) {
        score += r.pts;
        reasons.push(`${r.label} (${matches.slice(0, 2).join(", ")})`);
        matches.forEach((m) => highlights.push(m));
      }
    });

    score = Math.min(100, score);
    const isTe = state.language === "te";
    let category = isTe ? "సురక్షితం (Safe)" : "SAFE";
    let cls = "risk-low";
    if (score >= 55) {
      category = isTe
        ? "అధిక ప్రమాదం – స్కామ్ (High Risk Scam)"
        : "HIGH RISK SCAM";
      cls = "risk-high";
    } else if (score >= 25) {
      category = isTe ? "అనుమానాస్పదం (Suspicious)" : "SUSPICIOUS";
      cls = "risk-med";
    }

    const escaped = esc(msg);
    const uniqueHits = [...new Set(highlights)].sort(
      (a, b) => b.length - a.length,
    );
    let highlightedHtml = escaped;
    uniqueHits.forEach((h) => {
      const safeH = esc(h).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      highlightedHtml = highlightedHtml.replace(
        new RegExp(safeH, "gi"),
        (m) => `<mark class="scam-hit">${m}</mark>`,
      );
    });

    const actionSteps = isTe
      ? "లింక్ క్లిక్ చేయవద్దు, OTP చెప్పవద్దు. డబ్బు పోతే వెంటనే 1930 కి కాల్ చేయండి లేదా cybercrime.gov.in లో ఫిర్యాదు చేయండి."
      : "Do not click links or share OTP. If money is lost, call 1930 immediately or report at cybercrime.gov.in.";

    return { score, category, cls, reasons, highlightedHtml, actionSteps };
  }

  function runAdvancedMessageAnalyzer(msg, autoSpeak = true) {
    const res = analyzeMessageAdvanced(msg);
    const container = $("scamResultContainer");
    if (!container) return res;

    const barColor =
      res.score >= 55 ? "#ef4444" : res.score >= 25 ? "#f59e0b" : "#10b981";
    container.innerHTML = `
      <div class="scam-verdict ${res.cls}">${esc(res.category)} — Risk Score: ${res.score}%</div>
      <div class="risk-meter"><div class="risk-meter-fill" style="width:${res.score}%;background:${barColor};"></div></div>
      <div class="highlighted-msg">${res.highlightedHtml}</div>
      <ul class="scam-list">
        ${
          res.reasons.length
            ? res.reasons
                .map(
                  (r) =>
                    `<li><i class="fa-solid fa-triangle-exclamation text-red"></i> ${esc(r)}</li>`,
                )
                .join("")
            : `<li><i class="fa-solid fa-check-circle text-green"></i> No high-risk scam patterns detected.</li>`
        }
      </ul>
      <div class="edu-note mt-12"><strong>1930 Action Guide:</strong> ${esc(res.actionSteps)}</div>
    `;

    lastScamSpokenText = `${res.category}. Risk score ${res.score} percent. ${res.actionSteps}`;
    $("speakScamResultBtn")?.classList.remove("hidden");
    if (autoSpeak) speak(lastScamSpokenText);
    return res;
  }

  function initAndroidShareTarget() {
    const params = new URLSearchParams(window.location.search);
    const shared = [params.get("title"), params.get("text"), params.get("url")]
      .filter(Boolean)
      .join(" ")
      .trim();
    if (shared && $("scamMessageInput")) {
      $("scamMessageInput").value = shared;
      goToPage("guardian", false);
      runAdvancedMessageAnalyzer(shared, true);
    }
  }

  function renderDashboard() {
    const t = getTotals();
    if ($("dashTotalIncome")) $("dashTotalIncome").textContent = inr(t.inc);
    if ($("dashTotalExpenses")) $("dashTotalExpenses").textContent = inr(t.exp);
    if ($("dashAvailableBalance"))
      $("dashAvailableBalance").textContent = inr(t.bal);
    if ($("dashMonthlySavings"))
      $("dashMonthlySavings").textContent = inr(t.sav);
    if ($("dashSavingsRate"))
      $("dashSavingsRate").textContent = `${t.rate}% savings rate`;
    if ($("healthScoreBadge"))
      $("healthScoreBadge").textContent = `${t.score} / 100`;
    if ($("healthScoreBar")) $("healthScoreBar").style.width = `${t.score}%`;
    if ($("budgetNeedsVal")) $("budgetNeedsVal").textContent = inr(t.inc * 0.5);
    if ($("budgetWantsVal")) $("budgetWantsVal").textContent = inr(t.inc * 0.3);
    if ($("budgetSavingsVal"))
      $("budgetSavingsVal").textContent = inr(t.inc * 0.2);

    const target = Math.max(100, Number(state.savingsGoal.target) || 20000);
    const pct = Math.min(100, Math.max(0, Math.round((t.sav / target) * 100)));
    if ($("goalNameDisplay"))
      $("goalNameDisplay").textContent = state.savingsGoal.title;
    if ($("goalPercentDisplay"))
      $("goalPercentDisplay").textContent = `${pct}%`;
    if ($("goalProgressBar")) $("goalProgressBar").style.width = `${pct}%`;
    if ($("goalCurrentText")) $("goalCurrentText").textContent = inr(t.sav);
    if ($("goalTargetText")) $("goalTargetText").textContent = inr(target);

    if ($("recentTransactionsBody")) {
      $("recentTransactionsBody").innerHTML =
        state.transactions
          .slice(0, 5)
          .map(
            (tx) => `
        <tr><td>${esc(tx.date)}</td><td>${esc(tx.description)}</td><td>${esc(tx.category)}</td>
        <td class="${tx.type === "income" ? "text-green" : "text-red"}"><strong>${tx.type === "income" ? "+" : "-"}${inr(tx.amount)}</strong></td></tr>`,
          )
          .join("") || `<tr><td colspan="4">No transactions yet.</td></tr>`;
    }

    if (typeof Chart !== "undefined") {
      if ($("incomeExpenseChart")) {
        if (ieChart) ieChart.destroy();
        ieChart = new Chart($("incomeExpenseChart"), {
          type: "bar",
          data: {
            labels: ["Income", "Expenses", "Balance"],
            datasets: [
              {
                data: [t.inc, t.exp, Math.max(0, t.bal)],
                backgroundColor: ["#10b981", "#ef4444", "#2563eb"],
                borderRadius: 8,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
          },
        });
      }
      if ($("expenseCategoryChart")) {
        if (catChart) catChart.destroy();
        const labels = Object.keys(t.cats),
          vals = Object.values(t.cats);
        catChart = new Chart($("expenseCategoryChart"), {
          type: "doughnut",
          data: {
            labels: labels.length ? labels : ["No Expenses"],
            datasets: [
              {
                data: vals.length ? vals : [1],
                backgroundColor: [
                  "#2563eb",
                  "#7c3aed",
                  "#06b6d4",
                  "#f59e0b",
                  "#10b981",
                ],
              },
            ],
          },
          options: { responsive: true, maintainAspectRatio: false },
        });
      }
    }
  }

  function renderTransactions() {
    const tbody = $("transactionsTableBody");
    if (!tbody) return;
    const q = ($("txSearchInput")?.value || "").toLowerCase();
    const f = $("txFilterType")?.value || "all";
    const list = state.transactions.filter(
      (tx) =>
        (f === "all" || tx.type === f) &&
        (!q ||
          tx.description.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q)),
    );
    tbody.innerHTML =
      list
        .map(
          (tx) => `
      <tr><td>${esc(tx.date)}</td><td>${esc(tx.description)}</td><td>${esc(tx.category)}</td>
      <td><span class="badge-pill ${tx.type === "income" ? "pill-income" : "pill-expense"}">${tx.type}</span></td>
      <td class="${tx.type === "income" ? "text-green" : "text-red"}"><strong>${tx.type === "income" ? "+" : "-"}${inr(tx.amount)}</strong></td>
      <td><button type="button" class="btn btn-xs btn-danger del-tx" data-id="${esc(tx.id)}"><i class="fa-solid fa-trash"></i></button></td></tr>`,
        )
        .join("") || `<tr><td colspan="6">No transactions found.</td></tr>`;
    tbody.querySelectorAll(".del-tx").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.transactions = state.transactions.filter(
          (x) => x.id !== btn.dataset.id,
        );
        saveState();
        renderTransactions();
        renderDashboard();
      }),
    );
  }

  function exportTransactionsPdf() {
    if (!window.jspdf || !window.jspdf.jsPDF)
      return toast("PDF library unavailable offline.", "error");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("TARA 2.0 - Demo Transaction Statement", 14, 18);
    doc.setFontSize(10);
    doc.text("Creator: " + state.studentName + " | ZPHS+ Nagayalanka", 14, 26);
    let y = 38;
    state.transactions.forEach((tx, i) => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }
      doc.text(
        `${i + 1}. ${tx.date} | ${tx.description} | ${tx.category} | ${tx.type.toUpperCase()} | Rs.${tx.amount}`,
        14,
        y,
      );
      y += 8;
    });
    doc.save("TARA-2.0-Transactions.pdf");
    toast("PDF statement downloaded!", "success");
  }

  function renderWallet() {
    if ($("demoWalletBalanceDisplay"))
      $("demoWalletBalanceDisplay").textContent = inr2(state.walletBalance);
    if ($("walletHistoryBody")) {
      $("walletHistoryBody").innerHTML = state.walletHistory
        .map(
          (h) => `
        <tr><td><code>${esc(h.txId)}</code></td><td>${esc(h.time)}</td><td>${esc(h.action)}</td><td>${esc(h.details)}</td>
        <td><strong>${inr2(h.amount)}</strong></td><td class="${h.status === "SUCCESS" ? "text-green" : "text-red"}"><strong>${esc(h.status)}</strong></td></tr>`,
        )
        .join("");
    }
  }

  function logWallet(action, details, amount, status) {
    const entry = {
      txId: "SIM-" + Date.now().toString().slice(-6),
      time: new Date().toLocaleTimeString(),
      action,
      details,
      amount: Number(amount),
      status,
    };
    state.walletHistory.unshift(entry);
    saveState();
    renderWallet();
    return entry;
  }

  function calcEmi() {
    const P = parseFloat($("emiPrincipal")?.value) || 0,
      R = parseFloat($("emiRate")?.value) || 0,
      n = parseInt($("emiTenure")?.value, 10) || 1;
    if (P <= 0 || n <= 0) return;
    const r = R / 12 / 100;
    const emi =
      r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n,
      interest = Math.max(0, total - P);
    if ($("emiMonthlyResult")) $("emiMonthlyResult").textContent = inr(emi);
    if ($("emiInterestResult"))
      $("emiInterestResult").textContent = inr(interest);
    if ($("emiTotalResult")) $("emiTotalResult").textContent = inr(total);
    if (typeof Chart !== "undefined" && $("emiPieChart")) {
      if (emiChart) emiChart.destroy();
      emiChart = new Chart($("emiPieChart"), {
        type: "doughnut",
        data: {
          labels: ["Principal", "Interest"],
          datasets: [
            {
              data: [Math.round(P), Math.round(interest)],
              backgroundColor: ["#2563eb", "#f59e0b"],
            },
          ],
        },
        options: { responsive: true, maintainAspectRatio: false },
      });
    }
  }

  function calcInvestments() {
    const fdP = +($("fdPrincipal")?.value || 0),
      fdR = +($("fdRate")?.value || 0) / 100,
      fdY = +($("fdYears")?.value || 1);
    const fdMat = fdP * Math.pow(1 + fdR / 4, 4 * fdY);
    if ($("fdInvestedOut")) $("fdInvestedOut").textContent = inr(fdP);
    if ($("fdInterestOut")) $("fdInterestOut").textContent = inr(fdMat - fdP);
    if ($("fdMaturityOut")) $("fdMaturityOut").textContent = inr(fdMat);
    const rdM = +($("rdMonthly")?.value || 0),
      rdR = +($("rdRate")?.value || 0) / 100,
      rdY = +($("rdYears")?.value || 1);
    let rdMat = 0;
    const rdN = rdY * 12;
    for (let k = 1; k <= rdN; k++)
      rdMat += rdM * Math.pow(1 + rdR / 4, 4 * ((rdN - k + 1) / 12));
    if ($("rdInvestedOut")) $("rdInvestedOut").textContent = inr(rdM * rdN);
    if ($("rdInterestOut"))
      $("rdInterestOut").textContent = inr(rdMat - rdM * rdN);
    if ($("rdMaturityOut")) $("rdMaturityOut").textContent = inr(rdMat);
    const sM = +($("sipMonthly")?.value || 0),
      sR = +($("sipRate")?.value || 0) / 12 / 100,
      sN = +($("sipYears")?.value || 1) * 12;
    const sMat =
      sR === 0 ? sM * sN : sM * ((Math.pow(1 + sR, sN) - 1) / sR) * (1 + sR);
    if ($("sipInvestedOut")) $("sipInvestedOut").textContent = inr(sM * sN);
    if ($("sipInterestOut"))
      $("sipInterestOut").textContent = inr(sMat - sM * sN);
    if ($("sipMaturityOut")) $("sipMaturityOut").textContent = inr(sMat);
    const cP = +($("ciPrincipal")?.value || 0),
      cR = +($("ciRate")?.value || 0) / 100,
      cY = +($("ciYears")?.value || 1);
    const cMat = cP * Math.pow(1 + cR, cY);
    if ($("ciInvestedOut")) $("ciInvestedOut").textContent = inr(cP);
    if ($("ciInterestOut")) $("ciInterestOut").textContent = inr(cMat - cP);
    if ($("ciMaturityOut")) $("ciMaturityOut").textContent = inr(cMat);
  }

  function renderQuiz() {
    const lvl = Math.max(1, Math.min(50, state.quiz.currentLevel || 1)),
      q = QUESTIONS_50[lvl - 1],
      done = state.quiz.completed.length;
    if ($("quizLevelDisplay"))
      $("quizLevelDisplay").textContent = `${lvl} / 50`;
    if ($("quizTopicDisplay")) $("quizTopicDisplay").textContent = q.topic;
    if ($("quizScoreDisplay"))
      $("quizScoreDisplay").textContent = `${state.quiz.score} / 50`;
    if ($("quizCompletedDisplay"))
      $("quizCompletedDisplay").textContent =
        `${Math.round((done / 50) * 100)}%`;
    if ($("quizProgressBar"))
      $("quizProgressBar").style.width =
        `${Math.max(2, Math.round((done / 50) * 100))}%`;
    if ($("quizQuestionText"))
      $("quizQuestionText").textContent = `Level ${lvl}: ${q.q}`;
    const fb = $("quizFeedbackBox"),
      retry = $("retryQuestionBtn"),
      next = $("nextLevelBtn"),
      cert = $("goToCertBtn");
    if (fb) fb.className = "quiz-feedback hidden";
    if (retry) retry.classList.add("hidden");
    if (next) next.classList.add("hidden");
    if (cert) cert.classList.add("hidden");
    const list = $("quizOptionsList");
    if (!list) return;
    list.innerHTML = "";
    q.opts.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
      btn.addEventListener("click", () => {
        list.querySelectorAll("button").forEach((b) => (b.disabled = true));
        if (fb) fb.classList.remove("hidden");
        if (i === q.ans) {
          btn.classList.add("opt-correct");
          if (fb) {
            fb.className = "quiz-feedback correct";
            fb.innerHTML = `<strong>Correct!</strong> ${esc(q.exp)}`;
          }
          if (!state.quiz.completed.includes(lvl)) {
            state.quiz.completed.push(lvl);
            state.quiz.score = state.quiz.completed.length;
          }
          if (state.quiz.completed.length === 50 && !state.quiz.certId) {
            state.quiz.certId =
              "TARA2026-" + Math.floor(100000 + Math.random() * 900000);
            state.quiz.certDate = new Date().toLocaleDateString("en-IN");
          }
          saveState();
          if (lvl < 50 && next) next.classList.remove("hidden");
          if (state.quiz.completed.length === 50 && cert)
            cert.classList.remove("hidden");
        } else {
          btn.classList.add("opt-wrong");
          if (fb) {
            fb.className = "quiz-feedback wrong";
            fb.innerHTML = `<strong>Not quite.</strong> ${esc(q.exp)}`;
          }
          if (retry) retry.classList.remove("hidden");
        }
      });
      list.appendChild(btn);
    });
  }

  function renderCertificate() {
    const unlocked = state.quiz.completed.length >= 50;
    if ($("certProgressCount"))
      $("certProgressCount").textContent = state.quiz.completed.length;
    $("certLockedView")?.classList.toggle("hidden", unlocked);
    $("certUnlockedView")?.classList.toggle("hidden", !unlocked);
    $("printCertBtn")?.classList.toggle("hidden", !unlocked);
    if (unlocked) {
      if ($("certStudentName"))
        $("certStudentName").textContent = state.studentName;
      if ($("certFinalScore"))
        $("certFinalScore").textContent = `${state.quiz.score} / 50`;
      if ($("certCompletionDate"))
        $("certCompletionDate").textContent =
          state.quiz.certDate || new Date().toLocaleDateString("en-IN");
      if ($("certUniqueId"))
        $("certUniqueId").textContent =
          state.quiz.certId || "TARA2026-COMPLETE";
    }
  }

  function restoreScannerImage() {
    const savedImg = localStorage.getItem(SCANNER_IMG_KEY);
    if (savedImg && $("scannerFrameBox")) {
      $("scannerFrameBox").innerHTML =
        `<img src="${savedImg}" alt="Scanner QR" /><span>Click to change QR</span>`;
    }
  }

  function startAlwaysOnListener() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR || !alwaysListenEnabled) return;
    try {
      if (alwaysListenRecognizer) alwaysListenRecognizer.abort();
    } catch {}
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = getActiveLangCode();
    rec.onresult = (event) => {
      if (isSpeakingNow) return;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (!event.results[i].isFinal) continue;
        const text = (event.results[i][0].transcript || "").trim();
        const now = Date.now();
        if (
          text.toLowerCase() === lastProcessedPhrase &&
          now - lastProcessedTime < 1500
        )
          continue;
        lastProcessedPhrase = text.toLowerCase();
        lastProcessedTime = now;

        if (/\b(tara|తారా)\b/i.test(text)) {
          const after = text
            .replace(/\b(hey|hi|hello|please)?\s*(tara|తారా)\b[,:\s-]*/gi, " ")
            .trim();
          if (!after) {
            wakeActive = true;
            clearTimeout(wakeTimeout);
            wakeTimeout = setTimeout(() => {
              wakeActive = false;
            }, 10000);
            $("voiceBanner")?.classList.remove("hidden");
            if ($("voiceStatusText"))
              $("voiceStatusText").textContent =
                state.language === "te" ? "చెప్పండి..." : "Cheppandi...";
            speak(state.language === "te" ? "చెప్పండి" : "Cheppandi");
            return;
          }
          $("floatingRobotPanel")?.classList.remove("hidden");
          $("robotChatInput").value = after;
          $("robotChatForm")?.requestSubmit();
        } else if (wakeActive) {
          wakeActive = false;
          $("voiceBanner")?.classList.add("hidden");
          $("floatingRobotPanel")?.classList.remove("hidden");
          $("robotChatInput").value = text;
          $("robotChatForm")?.requestSubmit();
        }
      }
    };
    rec.onerror = () => {};
    rec.onend = () => {
      if (alwaysListenEnabled && !isSpeakingNow) {
        setTimeout(() => {
          try {
            rec.lang = getActiveLangCode();
            rec.start();
          } catch {}
        }, 400);
      }
    };
    alwaysListenRecognizer = rec;
    try {
      rec.start();
    } catch {}
  }

  function bindEvents() {
    document
      .querySelectorAll(".nav-item")
      .forEach((b) =>
        b.addEventListener("click", () => goToPage(b.dataset.page, true)),
      );
    document
      .querySelectorAll("[data-goto]")
      .forEach((b) =>
        b.addEventListener("click", () => goToPage(b.dataset.goto, true)),
      );
    $("menuToggleBtn")?.addEventListener("click", () =>
      $("sidebar")?.classList.toggle("open"),
    );
    $("closeSidebarBtn")?.addEventListener("click", () =>
      $("sidebar")?.classList.remove("open"),
    );
    $("langEnBtn")?.addEventListener("click", () => {
      applyLanguage("en");
      startAlwaysOnListener();
    });
    $("langTeBtn")?.addEventListener("click", () => {
      applyLanguage("te");
      startAlwaysOnListener();
    });

    $("seniorModeToggleBtn")?.addEventListener("click", () => {
      state.accessibility.master = !state.accessibility.master;
      saveState();
      applyAccessibility();
      narrateAction("Senior Mode toggled.", "సీనియర్ మోడ్ మార్చాను.", true);
    });

    const armVoice = () => {
      wakeActive = true;
      clearTimeout(wakeTimeout);
      wakeTimeout = setTimeout(() => {
        wakeActive = false;
      }, 10000);
      $("voiceBanner")?.classList.remove("hidden");
      if ($("voiceStatusText"))
        $("voiceStatusText").textContent =
          state.language === "te" ? "చెప్పండి..." : "Cheppandi...";
      speak(state.language === "te" ? "చెప్పండి" : "Cheppandi");
      startAlwaysOnListener();
    };
    $("voiceCommandBtn")?.addEventListener("click", armVoice);
    $("mobileVoiceBtn")?.addEventListener("click", armVoice);
    $("robotVoiceBtn")?.addEventListener("click", armVoice);
    $("stopVoiceBtn")?.addEventListener("click", () => {
      wakeActive = false;
      $("voiceBanner")?.classList.add("hidden");
    });

    $("pasteMessageBtn")?.addEventListener("click", async () => {
      try {
        const clip = await navigator.clipboard.readText();
        if (clip && $("scamMessageInput")) {
          $("scamMessageInput").value = clip;
          runAdvancedMessageAnalyzer(clip, true);
          toast("Pasted & analyzed!", "success");
        } else {
          toast("Clipboard is empty.", "info");
        }
      } catch {
        toast("Allow clipboard permission or paste manually.", "error");
      }
    });
    $("clearScamBtn")?.addEventListener("click", () => {
      if ($("scamMessageInput")) $("scamMessageInput").value = "";
      $("speakScamResultBtn")?.classList.add("hidden");
      if ($("scamResultContainer"))
        $("scamResultContainer").innerHTML =
          `<div class="empty-stage"><p>Share or paste a message and click <strong>Analyze Message Now</strong>.</p></div>`;
    });
    $("scamAnalyzerForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      runAdvancedMessageAnalyzer($("scamMessageInput").value, true);
    });
    $("speakScamResultBtn")?.addEventListener("click", () => {
      if (lastScamSpokenText) speak(lastScamSpokenText);
    });

    $("floatingRobotBtn")?.addEventListener("click", () => {
      $("floatingRobotPanel")?.classList.toggle("hidden");
      renderRobotMessages();
    });
    $("closeRobotPanelBtn")?.addEventListener("click", () =>
      $("floatingRobotPanel")?.classList.add("hidden"),
    );
    $("clearRobotChatBtn")?.addEventListener("click", () => {
      state.chat = [];
      saveState();
      renderRobotMessages();
      toast("Chat deleted.", "info");
    });
    $("robotChatForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const inp = $("robotChatInput");
      const val = (inp?.value || "").trim();
      if (!val) return;
      inp.value = "";
      state.chat.push({ sender: "user", text: val });
      renderRobotMessages();
      const reply = await askFastRobotAI(val);
      state.chat.push({ sender: "tara", text: reply });
      saveState();
      renderRobotMessages();
      speak(reply);
    });

    $("scannerFrameBox")?.addEventListener("click", () =>
      $("scannerUploadInput")?.click(),
    );
    $("scannerUploadInput")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          localStorage.setItem(SCANNER_IMG_KEY, String(reader.result));
        } catch {}
        restoreScannerImage();
        toast("Scanner QR saved!", "success");
      };
      reader.readAsDataURL(file);
    });

    $("goalUpdateForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("goalTitleInput").value.trim(),
        target = parseFloat($("goalTargetInput").value);
      if (title) state.savingsGoal.title = title;
      if (target >= 100) state.savingsGoal.target = target;
      saveState();
      renderDashboard();
    });
    if ($("txDate")) $("txDate").value = new Date().toISOString().slice(0, 10);
    $("transactionForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const type =
          document.querySelector('input[name="txType"]:checked')?.value ||
          "expense",
        description = $("txDescription").value.trim(),
        category = $("txCategory").value,
        amount = parseFloat($("txAmount").value),
        date = $("txDate").value;
      if (!description || !(amount > 0)) return;
      pendingTx = {
        id: "t-" + Date.now(),
        type,
        description,
        category,
        amount,
        date,
      };
      $("txReviewSummary").innerHTML =
        `<p><strong>${type.toUpperCase()}:</strong> ${esc(description)} — ${inr(amount)}</p>`;
      $("txReviewBox").classList.remove("hidden");
    });
    $("confirmSaveTxBtn")?.addEventListener("click", () => {
      if (!pendingTx) return;
      state.transactions.unshift(pendingTx);
      pendingTx = null;
      saveState();
      $("txReviewBox").classList.add("hidden");
      $("transactionForm").reset();
      if ($("txDate"))
        $("txDate").value = new Date().toISOString().slice(0, 10);
      renderTransactions();
      renderDashboard();
    });
    $("cancelReviewTxBtn")?.addEventListener("click", () => {
      pendingTx = null;
      $("txReviewBox").classList.add("hidden");
    });
    $("txFilterType")?.addEventListener("change", renderTransactions);
    $("txSearchInput")?.addEventListener("input", renderTransactions);
    $("exportTxPdfBtn")?.addEventListener("click", exportTransactionsPdf);
    $("printTxBtn")?.addEventListener("click", () => window.print());

    $("addWalletMoneyForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const amt = parseFloat($("addWalletAmount").value);
      if (amt > 0) {
        state.walletBalance += amt;
        logWallet("ADD DEMO", "Added Demo Funds", amt, "SUCCESS");
      }
    });
    $("receiveDemoMoneyBtn")?.addEventListener("click", () => {
      const amt = parseFloat($("addWalletAmount").value) || 500;
      state.walletBalance += amt;
      logWallet("RECEIVE DEMO", "Simulated Credit", amt, "SUCCESS");
    });
    $("withdrawWalletMoneyForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const amt = parseFloat($("withdrawWalletAmount").value);
      if (amt > state.walletBalance)
        return logWallet(
          "WITHDRAW DEMO",
          "Insufficient Balance",
          amt,
          "FAILED",
        );
      state.walletBalance -= amt;
      logWallet("WITHDRAW DEMO", "Simulated Withdrawal", amt, "SUCCESS");
    });
    $("demoTransferForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("recipientName").value.trim(),
        upi = $("recipientUpi").value.trim(),
        amount = parseFloat($("transferAmount").value);
      if (!name || !upi || !(amount > 0)) return;
      pendingTransfer = { name, upi, amount };
      $("transferIdleState").classList.add("hidden");
      $("transferPreviewDetails").innerHTML =
        `<p><strong>To:</strong> ${esc(name)} (${esc(upi)}) — ${inr2(amount)}</p>`;
      $("transferPreviewStage").classList.remove("hidden");
    });
    $("cancelDemoTransferBtn")?.addEventListener("click", () => {
      pendingTransfer = null;
      $("transferPreviewStage").classList.add("hidden");
      $("transferIdleState").classList.remove("hidden");
    });
    $("confirmDemoTransferBtn")?.addEventListener("click", () => {
      if (!pendingTransfer) return;
      const p = pendingTransfer;
      pendingTransfer = null;
      const ok = p.amount <= state.walletBalance;
      if (ok) state.walletBalance -= p.amount;
      const entry = logWallet(
        "SEND DEMO",
        `${p.name} (${p.upi})`,
        p.amount,
        ok ? "SUCCESS" : "FAILED",
      );
      $("transferPreviewStage").classList.add("hidden");
      $("transferResultStage").classList.remove("hidden");
      $("receiptBody").innerHTML =
        `<p><strong>ID:</strong> ${entry.txId}</p><p><strong>Amount:</strong> ${inr2(p.amount)}</p>`;
    });
    $("newDemoTransferBtn")?.addEventListener("click", () => {
      $("transferResultStage").classList.add("hidden");
      $("transferIdleState").classList.remove("hidden");
    });

    document.querySelectorAll(".loan-tab").forEach((tab) =>
      tab.addEventListener("click", () => {
        document
          .querySelectorAll(".loan-tab")
          .forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const pr = LOAN_PRESETS[tab.dataset.loantype];
        if (pr) {
          $("loanTypeHeading").textContent = pr.title;
          $("emiPrincipal").value = pr.amount;
          $("emiRate").value = pr.rate;
          $("emiTenure").value = pr.months;
          calcEmi();
        }
      }),
    );
    $("emiForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      calcEmi();
    });
    $("fdForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      calcInvestments();
    });
    $("rdForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      calcInvestments();
    });
    $("sipForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      calcInvestments();
    });
    $("ciForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      calcInvestments();
    });

    $("retryQuestionBtn")?.addEventListener("click", renderQuiz);
    $("nextLevelBtn")?.addEventListener("click", () => {
      state.quiz.currentLevel = Math.min(
        50,
        (state.quiz.currentLevel || 1) + 1,
      );
      saveState();
      renderQuiz();
    });
    $("restartQuizBtn")?.addEventListener("click", () => {
      state.quiz = {
        currentLevel: 1,
        completed: [],
        score: 0,
        certId: null,
        certDate: null,
      };
      saveState();
      renderQuiz();
      renderCertificate();
    });
    $("printCertBtn")?.addEventListener("click", () => window.print());

    $("profileSettingsForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("settingsStudentName").value.trim();
      if (name) state.studentName = name;
      if ($("settingsVoiceGender"))
        state.voiceGender =
          $("settingsVoiceGender").value === "male" ? "male" : "female";
      if ($("settingsGeminiApiKey"))
        state.geminiApiKey = $("settingsGeminiApiKey").value.trim();
      applyLanguage($("settingsLanguage").value);
      saveState();
      renderCertificate();
      startAlwaysOnListener();
      toast("Settings saved!", "success");
    });

    [
      "accMasterToggle",
      "accLargeTextToggle",
      "accLargeButtonsToggle",
      "accHighContrastToggle",
    ].forEach((id) =>
      $(id)?.addEventListener("change", () => {
        state.accessibility = {
          master: $("accMasterToggle").checked,
          largeText: $("accLargeTextToggle").checked,
          largeButtons: $("accLargeButtonsToggle").checked,
          highContrast: $("accHighContrastToggle").checked,
        };
        saveState();
        applyAccessibility();
      }),
    );

    $("testVoiceEnBtn")?.addEventListener("click", () => {
      applyLanguage("en");
      speak("Welcome to TARA 2.0.");
    });
    $("testVoiceTeBtn")?.addEventListener("click", () => {
      applyLanguage("te");
      speak("తారా 2.0 కు స్వాగతం.");
    });
    $("resetAllDataBtn")?.addEventListener("click", () => {
      const keepKey = state.geminiApiKey;
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      state.geminiApiKey = keepKey;
      saveState();
      init();
    });
  }

  function init() {
    ensureSettingsControlsUI();
    if ($("settingsStudentName"))
      $("settingsStudentName").value = state.studentName;
    if ($("settingsVoiceGender"))
      $("settingsVoiceGender").value = state.voiceGender || "female";
    if ($("settingsGeminiApiKey"))
      $("settingsGeminiApiKey").value = getApiKey();
    applyLanguage(state.language);
    applyAccessibility();
    renderDashboard();
    renderTransactions();
    renderWallet();
    calcEmi();
    calcInvestments();
    renderQuiz();
    renderCertificate();
    renderRobotMessages();
    restoreScannerImage();
    initAndroidShareTarget();
    startAlwaysOnListener();
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    init();
  });
})();
