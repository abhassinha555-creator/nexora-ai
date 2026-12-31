/* =====================================================================
   NEXORA AI V2.1 — SMART ENGINE (AUTO-DEDUPE, STRICT ALT SEARCH, FAST)
   Powered by window.AI_TOOLS (from tools-data.js) with tools.json fallback
   ===================================================================== */

(function () {
  "use strict";

  // 1. CENTRAL AFFILIATE MANAGER
  const AFFILIATE_RULES = [
    { match: /elevenlabs/i, url: "https://try.elevenlabs.io/w93fe9h0qhfx" }
  ];

  // 2. EXACT FLAGSHIP PRIORITY (No loose prefix matching — keeps sub-tools in place)
  const FLAGSHIP_GROUPS = [
    ["chatgpt", "chat gpt"],
    ["claude"],
    ["google gemini", "gemini"],
    ["deepseek", "deepseek ai", "deepseek r1"],
    ["perplexity", "perplexity ai"],
    ["grok"],
    ["cursor"],
    ["claude code"],
    ["github copilot"],
    ["windsurf", "windsurf editor"],
    ["lovable"],
    ["bolt.new", "bolt"],
    ["replit", "replit agent"],
    ["midjourney"],
    ["ideogram"],
    ["flux", "flux.1"],
    ["leonardo ai", "leonardo.ai", "leonardo"],
    ["canva magic studio", "canva"],
    ["adobe firefly"],
    ["recraft ai", "recraft"],
    ["kling ai", "kling"],
    ["runway"],
    ["openai sora", "sora"],
    ["hailuo ai", "hailuo"],
    ["pika"],
    ["luma dream machine"],
    ["capcut", "capcut ai video editor"],
    ["elevenlabs"],
    ["suno", "suno ai"],
    ["udio"],
    ["notebooklm", "google notebooklm"],
    ["gamma"],
    ["notion ai"],
    ["n8n"],
    ["manus", "manus ai"],
    ["grammarly"],
    ["quillbot"],
    ["v0 by vercel", "v0"]
  ];

  const DEPRIORITIZE_NAMES = ["pi", "pi ai", "inflection pi"];

  const DEFAULT_DOCK_HINTS = [
    "chatgpt", "claude", "google gemini", "deepseek",
    "perplexity", "cursor", "kling ai", "elevenlabs"
  ];

  const TOP_PICKS_CONFIG = [
    { title: "AI Chatbots", category: "AI Chatbots", hints: ["chatgpt", "claude", "google gemini", "deepseek"] },
    { title: "AI Coding", category: "AI Coding", hints: ["cursor", "claude code", "github copilot", "windsurf"] },
    { title: "AI Image Generation", category: "AI Image Generation", hints: ["midjourney", "ideogram", "leonardo ai", "recraft ai"] },
    { title: "AI Video Generation", category: "AI Video Generation", hints: ["kling ai", "runway", "openai sora", "hailuo ai"] },
    { title: "AI Audio & Music", category: "AI Audio & Music", hints: ["elevenlabs", "suno", "udio", "fish audio"] },
    { title: "AI Writing", category: "AI Writing", hints: ["grammarly", "quillbot", "jasper ai", "copy.ai"] },
    { title: "AI Productivity & Design", category: "AI Productivity & Design", hints: ["notebooklm", "gamma", "notion ai", "napkin ai"] },
    { title: "AI Research & Agents", category: null, hints: ["perplexity", "manus", "n8n", "genspark"] }
  ];

  const WORKFLOW_RECIPES = [
    {
      badge: "₹0/MO CONTENT STACK",
      title: "Faceless YouTube / Reels Pipeline in 15 Mins",
      desc: "Research viral hooks, write crisp scripts, generate realistic voiceovers, and assemble clips at zero upfront cost.",
      steps: [
        { label: "1. Script: Claude / DeepSeek", hint: "claude" },
        { label: "2. Voice: ElevenLabs", hint: "elevenlabs" },
        { label: "3. Clips: Kling AI", hint: "kling ai" },
        { label: "4. Edit: CapCut", hint: "capcut" }
      ]
    },
    {
      badge: "₹0/MO DEV STACK",
      title: "Build & Ship a Full Web App Free",
      desc: "Design UI, write clean production code, debug bugs, and deploy live without paying for heavy cloud tools.",
      steps: [
        { label: "1. Plan: DeepSeek / ChatGPT", hint: "deepseek" },
        { label: "2. Code: Cursor / Windsurf", hint: "cursor" },
        { label: "3. UI Scaffold: Lovable / Bolt", hint: "lovable" },
        { label: "4. Review: GitHub Copilot", hint: "github copilot" }
      ]
    },
    {
      badge: "₹0/MO STUDY STACK",
      title: "Ace Exams, Research & PDFs in 10 Mins",
      desc: "Turn 100-page textbooks into verified summaries, audio podcasts, flashcards, and cited answers.",
      steps: [
        { label: "1. Sources: Perplexity AI", hint: "perplexity" },
        { label: "2. PDF Notes: NotebookLM", hint: "notebooklm" },
        { label: "3. Slides: Gamma", hint: "gamma" },
        { label: "4. Polish: QuillBot", hint: "quillbot" }
      ]
    },
    {
      badge: "₹0/MO GROWTH STACK",
      title: "Turn 1 Long Video into 10 Viral Shorts",
      desc: "Extract top hooks, auto-caption vertical clips, design click-worthy thumbnails, and draft captions fast.",
      steps: [
        { label: "1. Repurpose: OpusClip", hint: "opusclip" },
        { label: "2. Thumbnails: Ideogram / Canva", hint: "ideogram" },
        { label: "3. Captions: ChatGPT", hint: "chatgpt" },
        { label: "4. Music: Suno", hint: "suno" }
      ]
    }
  ];

  const PROMPT_LIBRARY = [
    {
      category: "Coding",
      title: "Senior Engineer Bug Fix & Refactor",
      text: "Role: Act as a Principal Software Engineer.\nContext: I am debugging [LANGUAGE/FRAMEWORK] code that should [EXPECTED BEHAVIOR], but currently [ACTUAL BUG].\nConstraints: Do not rewrite working parts; explain the root cause in 2 lines first; keep zero external dependencies.\nOutput: 1) Root Cause, 2) Exact Diff/Fix, 3) 2 Edge Cases to Test.\n\nCode:\n[PASTE CODE]"
    },
    {
      category: "Coding",
      title: "Zero-Bloat MVP Architecture Blueprint",
      text: "Role: Act as a Startup CTO.\nContext: I want to build [PRODUCT IDEA] for [TARGET USERS] with $0 hosting budget.\nConstraints: Recommend the simplest stack possible; avoid over-engineering; highlight free-tier limits honestly.\nOutput: Folder structure, 3-step launch roadmap, and exact free-tier quotas."
    },
    {
      category: "YouTube & Reels",
      title: "20-Second High-Retention Short/Reel Script",
      text: "Role: Act as a Viral Short-Form Video Strategist.\nContext: Topic is [TOPIC] for [AUDIENCE]. Goal is saves and link clicks.\nConstraints: Max 55 words total; start with a 3-second pattern-interrupt hook; zero fluff intros like 'Hey guys'.\nOutput: Table with [Timestamp | On-Screen Text | Voiceover | Visual Action]."
    },
    {
      category: "Study & Research",
      title: "Zero-Hallucination Concept Breakdown",
      text: "Role: Act as an IIT/MIT Professor.\nContext: Teach me [TOPIC] from scratch so I can solve exam/interview problems.\nConstraints: Explain using 1 real-world analogy, then exact technical steps; explicitly flag anything uncertain.\nOutput: 1) 60-Second Intuition, 2) Step-by-Step Formula/Logic, 3) 3 Practice Questions with Hidden Answers."
    },
    {
      category: "Career & Resume",
      title: "ATS-Proof Impact Bullet Rewriter",
      text: "Role: Act as a Senior Tech Recruiter.\nContext: Rewrite my resume bullets for a [TARGET ROLE] position.\nConstraints: Use Action Verb + Task + Measurable Result format; zero buzzwords like 'hardworking' or 'synergy'; keep each bullet under 22 words.\nOutput: 3 upgraded versions per bullet.\n\nDraft:\n[PASTE BULLETS]"
    },
    {
      category: "Image & Design",
      title: "Crisp Commercial Product Visual Prompt",
      text: "Subject: [PRODUCT/SUBJECT], centered hero composition.\nLighting: Soft studio rim lighting with subtle electric blue and cyan reflections.\nEnvironment: Minimal matte dark obsidian surface, shallow depth of field.\nStyle: Editorial commercial photography, 85mm lens, f/1.8, ultra-sharp micro-textures, no text, no watermark, 4:5 aspect ratio."
    },
    {
      category: "SEO & Marketing",
      title: "High-Intent Comparison Article Outline",
      text: "Role: Act as a SaaS SEO Editor.\nContext: Create an unbiased review comparing [TOOL A] vs [TOOL B] for [USER TYPE].\nConstraints: Focus on honest free-tier limits, hidden paywalls, and who should skip each tool.\nOutput: H1/H2 structure, comparison table metrics, and 5 high-intent FAQ questions."
    },
    {
      category: "SEO & Marketing",
      title: "Cold Founder Outreach DM (High Reply Rate)",
      text: "Role: Act as a B2B Founder.\nContext: I featured [TOOL NAME] on my directory [SITE] and want to offer a pinned featured slot.\nConstraints: Under 65 words; warm peer tone; zero pushy sales jargon; end with a simple yes/no question.\nOutput: 2 short variations (Email + X/LinkedIn DM)."
    }
  ];

  // SMART INTENT SEARCH DICTIONARY
  const STOP_WORDS = new Set([
    "a", "an", "the", "of", "for", "to", "in", "on", "with", "by", "is", "are", "was", "be",
    "best", "top", "good", "great", "awesome", "tool", "tools", "ai", "app", "apps", "software",
    "platform", "website", "site", "me", "my", "i", "find", "need", "want", "show", "give",
    "like", "similar", "alternative", "alternatives", "replace", "replacement", "instead",
    "vs", "versus", "or", "and", "that", "this", "which", "using", "use"
  ]);

  const CATEGORY_SYNONYMS = {
    "AI Coding": [
      "coding", "code", "coder", "dev", "developer", "programming", "program", "ide", "editor",
      "web", "website", "frontend", "backend", "fullstack", "react", "python", "javascript", "js",
      "html", "css", "debug", "debugger", "github", "git", "terminal", "cli", "devops", "sql", "api", "vibecoding"
    ],
    "AI Chatbots": [
      "chat", "chatbot", "chatbots", "llm", "assistant", "research", "search", "answer", "pdf",
      "study", "homework", "math", "reasoning", "tutor", "gpt", "chatgpt", "claude", "gemini", "deepseek", "perplexity", "grok"
    ],
    "AI Image Generation": [
      "image", "images", "photo", "photos", "art", "logo", "logos", "draw", "drawing", "picture",
      "poster", "thumbnail", "thumbnails", "3d", "upscale", "upscaler", "avatar", "headshot", "background", "remove", "midjourney", "flux", "ideogram"
    ],
    "AI Video Generation": [
      "video", "videos", "reel", "reels", "shorts", "youtube", "clip", "clips", "animation",
      "animate", "movie", "film", "cinema", "lip", "lipsync", "subtitle", "captions", "kling", "runway", "sora", "veo", "pika", "hailuo"
    ],
    "AI Audio & Music": [
      "audio", "voice", "voices", "music", "song", "songs", "tts", "speech", "podcast", "sound",
      "sfx", "clone", "dubbing", "transcribe", "transcription", "whisper", "beats", "elevenlabs", "suno", "udio"
    ],
    "AI Writing": [
      "write", "writing", "writer", "copy", "copywriting", "blog", "blogs", "seo", "essay",
      "email", "grammar", "paraphrase", "summarize", "summary", "article", "content", "script", "story", "humanizer", "grammarly", "quillbot"
    ],
    "AI Productivity & Design": [
      "productivity", "slide", "slides", "ppt", "presentation", "deck", "notion", "excel", "sheets",
      "spreadsheet", "resume", "cv", "meeting", "notes", "workflow", "automation", "design", "ui", "ux", "figma", "canva", "mindmap", "gamma", "notebooklm"
    ]
  };

  // APP STATE
  let ALL_TOOLS = [];
  let STATIC_SLUG_SET = new Set();
  const state = {
    query: "",
    category: "All",
    freeOnly: false,
    sort: "popular",
    page: 1,
    perPage: 15,
    finderGoal: "AI Chatbots",
    finderBudget: "unlimited",
    promptCat: "All",
    pinnedSlugs: [],
    compareSlugs: []
  };

  // ================= UTILITIES =================
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function makeSlug(idOrName) {
    return String(idOrName || "")
      .replace(/[^a-zA-Z0-9-]/g, "-")
      .toLowerCase()
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  // Strips trailing company/version labels like "(OpenAI)", "(Anthropic)", "(xAI)"
  function getBaseName(name) {
    return String(name || "")
      .toLowerCase()
      .replace(/\s*\([^)]*\)\s*/g, " ")
      .replace(/[^a-z0-9+.#\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (_) {
      return "";
    }
  }

  function getFaviconUrl(url) {
    const domain = getDomain(url);
    return domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128` : "";
  }

  function getVisitUrl(tool) {
    for (const rule of AFFILIATE_RULES) {
      if (rule.match.test(tool.slug) || rule.match.test(tool.name) || rule.match.test(tool.officialUrl)) {
        return rule.url;
      }
    }
    return tool.officialUrl || "#";
  }

  function isUnlimitedFree(tool) {
    const text = `${tool.pricingLabel || ""} ${tool.freeLimit || ""}`.toLowerCase();
    return Boolean(
      tool.hasFreePlan &&
      /(100%\s*free|free\s*forever|completely\s*free|open[\s-]*source|unlimited\s*(free|standard|usage|chats|local)|free\s*&\s*open)/i.test(text)
    );
  }

  function getFlagshipScore(tool) {
    if (DEPRIORITIZE_NAMES.includes(tool._baseName) || DEPRIORITIZE_NAMES.includes(tool.slug)) {
      return -25;
    }
    for (let i = 0; i < FLAGSHIP_GROUPS.length; i++) {
      const aliases = FLAGSHIP_GROUPS[i];
      if (aliases.includes(tool._baseName) || aliases.includes(tool._nameLower) || aliases.includes(tool.slug)) {
        return 120 - i * 2;
      }
    }
    return tool.trending ? 20 : 0;
  }

  function renderLogoHtml(tool, sizeClass = "") {
    const fav = getFaviconUrl(tool.officialUrl);
    const initial = esc((tool.name || "A").charAt(0).toUpperCase());
    if (!fav) {
      return `<div class="tool-logo-box ${sizeClass}"><span class="logo-fallback">${initial}</span></div>`;
    }
    return `
      <div class="tool-logo-box ${sizeClass}">
        <img src="${esc(fav)}" alt="${esc(tool.name)} logo" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='inline';">
        <span class="logo-fallback" style="display:none;">${initial}</span>
      </div>
    `;
  }

  function renderPricingBadge(tool) {
    if (tool._unlimited) {
      return `<span class="badge badge-unlimited">100% Free / Open</span>`;
    }
    if (tool.hasFreePlan) {
      return `<span class="badge badge-free">${esc(tool.pricingLabel || "Free Plan")}</span>`;
    }
    return `<span class="badge badge-paid">${esc(tool.pricingLabel || "Paid")}</span>`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toastMsg");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function sortRecommended(a, b) {
    return b._flagship - a._flagship || (b.hasFreePlan ? 1 : 0) - (a.hasFreePlan ? 1 : 0) || a.name.localeCompare(b.name);
  }

  function findToolByHint(hint, preferredCategory = null) {
    const h = getBaseName(hint);
    const hSlug = makeSlug(hint);
    if (!h) return null;
    const pool = preferredCategory ? ALL_TOOLS.filter((t) => t.category === preferredCategory) : ALL_TOOLS;
    const searchPools = preferredCategory ? [pool, ALL_TOOLS] : [ALL_TOOLS];

    for (const list of searchPools) {
      const exact = list
        .filter((t) => t._baseName === h || t.slug === hSlug || t._nameLower === h)
        .sort(sortRecommended);
      if (exact.length) return exact[0];

      const partial = list
        .filter((t) => t._baseName.includes(h) || t.slug.includes(hSlug))
        .sort(sortRecommended);
      if (partial.length) return partial[0];
    }
    return null;
  }

  // ================= SMART INTENT SEARCH ENGINE =================
  function searchTools(rawQuery, toolsList) {
    const q = String(rawQuery || "").trim().toLowerCase();
    if (!q) return toolsList.map((t) => ({ tool: t, score: t._flagship }));

    const rawTokens = q.replace(/[^a-z0-9+.#\s-]/g, " ").split(/\s+/).filter(Boolean);
    const wantsFree = rawTokens.some((w) => ["free", "unlimited", "opensource", "open", "zero", "cheap", "student"].includes(w)) || q.includes("100% free");
    const wantsUnlimited = q.includes("unlimited") || q.includes("100%") || q.includes("open source") || q.includes("opensource");
    const wantsAlt = rawTokens.some((w) => ["alternative", "alternatives", "replace", "replacement", "instead", "like", "similar"].includes(w));

    const meaningfulTokens = rawTokens.filter((w) => !STOP_WORDS.has(w) && w.length >= 2);
    const nonFreeTokens = meaningfulTokens.filter((w) => !["free", "unlimited", "100%", "open", "source", "opensource"].includes(w));

    // Detect target tool & brand to exclude when asking for "alternative of X"
    let altTargetTool = null;
    let altExcludeToken = "";
    if (wantsAlt) {
      for (let i = nonFreeTokens.length - 1; i >= 0; i--) {
        const tok = nonFreeTokens[i];
        const candidates = ALL_TOOLS
          .filter((t) => t._baseName === tok || t.slug === tok || t._baseName.split(" ").includes(tok))
          .sort(sortRecommended);
        if (candidates.length) {
          altTargetTool = candidates[0];
          altExcludeToken = tok;
          break;
        }
      }
    }

    // Detect target categories from synonyms
    const matchedCategories = new Set();
    for (const [cat, words] of Object.entries(CATEGORY_SYNONYMS)) {
      for (const tok of nonFreeTokens) {
        if (words.includes(tok) || cat.toLowerCase().includes(tok)) {
          matchedCategories.add(cat);
        }
      }
    }
    if (altTargetTool && matchedCategories.size === 0) {
      matchedCategories.add(altTargetTool.category);
    }

    const effectiveTokens = altExcludeToken
      ? nonFreeTokens.filter((tok) => tok !== altExcludeToken && !altTargetTool._baseName.split(" ").includes(tok))
      : nonFreeTokens;

    const scored = [];

    for (const tool of toolsList) {
      // Strictly exclude the target tool and its same-brand variants (e.g. Claude, Claude (Anthropic), Claude Code)
      if (altExcludeToken) {
        const brandRegex = new RegExp(`(^|\\b|-)${altExcludeToken.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\b|-|$)`, "i");
        if (
          (altTargetTool && (tool.slug === altTargetTool.slug || tool._baseName === altTargetTool._baseName)) ||
          brandRegex.test(tool._nameLower) ||
          brandRegex.test(tool.slug)
        ) {
          continue;
        }
      }

      let score = 0;

      // Exact phrase match bonus
      if (tool._baseName === q || tool._nameLower === q) score += 260;
      else if (tool._baseName.startsWith(q) || tool._nameLower.startsWith(q)) score += 170;
      else if (tool._nameLower.includes(q)) score += 120;
      else if (tool._searchBlob.includes(q)) score += 75;

      // Category intent match
      if (matchedCategories.size > 0 && matchedCategories.has(tool.category)) {
        score += 60;
      }

      // Per-token semantic scoring
      let tokenHits = 0;
      for (const tok of effectiveTokens) {
        if (tool._baseName === tok || tool._nameLower === tok) { score += 100; tokenHits++; }
        else if (tool._nameLower.includes(tok)) { score += 55; tokenHits++; }
        else if (tool._catLower.includes(tok)) { score += 35; tokenHits++; }
        else if (tool._descLower.includes(tok)) { score += 22; tokenHits++; }
        else if (tool._featLower.includes(tok)) { score += 16; tokenHits++; }
        else if (tool._limitLower.includes(tok)) { score += 12; tokenHits++; }
      }

      if (effectiveTokens.length > 0 && tokenHits === effectiveTokens.length) {
        score += 38;
      }

      // Free / Unlimited weighting
      if (wantsFree) {
        if (tool._unlimited) score += wantsUnlimited ? 60 : 35;
        else if (tool.hasFreePlan) score += 24;
        else score -= 50;
      }

      // Pure "free" / "100% free unlimited" query
      if (effectiveTokens.length === 0 && matchedCategories.size === 0 && wantsFree) {
        if (wantsUnlimited && tool._unlimited) score += 85;
        else if (!wantsUnlimited && tool.hasFreePlan) score += 55;
      }

      // Alternative intent: rank flagship category peers cleanly at the top
      if (altTargetTool && matchedCategories.has(tool.category) && score > 0) {
        score += 35 + Math.max(0, tool._flagship * 0.6);
      } else if (score > 0) {
        score += Math.max(0, tool._flagship * 0.35);
      }

      if (score > 0) {
        scored.push({ tool, score });
      }
    }

    scored.sort((a, b) => b.score - a.score || b.tool._flagship - a.tool._flagship || a.tool.name.localeCompare(b.tool.name));
    return scored;
  }

  // ================= PINNED DOCK STORAGE =================
  function loadPinnedSlugs() {
    try {
      const saved = JSON.parse(localStorage.getItem("nexora_pinned_tools_v2") || "null");
      if (Array.isArray(saved) && saved.length > 0) {
        const valid = saved.filter((s) => ALL_TOOLS.some((t) => t.slug === s));
        if (valid.length > 0) return valid;
      }
    } catch (_) {}
    return getDefaultDockSlugs();
  }

  function getDefaultDockSlugs() {
    const slugs = [];
    for (const hint of DEFAULT_DOCK_HINTS) {
      const found = findToolByHint(hint);
      if (found && !slugs.includes(found.slug)) slugs.push(found.slug);
    }
    for (const t of [...ALL_TOOLS].sort(sortRecommended)) {
      if (slugs.length >= 8) break;
      if (!slugs.includes(t.slug)) slugs.push(t.slug);
    }
    return slugs.slice(0, 8);
  }

  function savePinnedSlugs() {
    try {
      localStorage.setItem("nexora_pinned_tools_v2", JSON.stringify(state.pinnedSlugs));
    } catch (_) {}
  }

  function togglePin(slug) {
    const tool = ALL_TOOLS.find((t) => t.slug === slug);
    if (!tool) return;
    const idx = state.pinnedSlugs.indexOf(slug);
    if (idx !== -1) {
      state.pinnedSlugs.splice(idx, 1);
      showToast(`Removed ${tool.name} from My Tools`);
    } else {
      state.pinnedSlugs.unshift(slug);
      if (state.pinnedSlugs.length > 16) state.pinnedSlugs.pop();
      showToast(`Pinned ${tool.name} to My Tools`);
    }
    savePinnedSlugs();
    renderDock();
    renderDirectory();
  }

  // ================= RENDERERS =================
  function syncToolCounts() {
    const exact = ALL_TOOLS.length.toLocaleString("en-US");
    document.querySelectorAll(".nx-tool-count").forEach((el) => {
      el.textContent = exact;
    });
  }

  function renderDock() {
    const dock = document.getElementById("myToolsDock");
    if (!dock) return;
    const tools = state.pinnedSlugs
      .map((slug) => ALL_TOOLS.find((t) => t.slug === slug))
      .filter(Boolean);

    if (tools.length === 0) {
      dock.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted);font-size:0.85rem;">No pinned tools yet. Click the &#9733; icon on any tool card below to pin it here.</p>`;
      return;
    }

    dock.innerHTML = tools
      .map((tool) => `
        <a class="dock-item" href="${esc(getVisitUrl(tool))}" target="_blank" rel="noopener noreferrer" title="Launch ${esc(tool.name)}">
          <button type="button" class="dock-unpin" data-unpin="${esc(tool.slug)}" title="Remove from My Tools" aria-label="Unpin ${esc(tool.name)}">&times;</button>
          ${renderLogoHtml(tool)}
          <span class="dock-label">${esc(tool.name)}</span>
        </a>
      `)
      .join("");
  }

  function renderFinder() {
    const container = document.getElementById("finderResults");
    if (!container) return;

    const catTools = ALL_TOOLS.filter((t) => t.category === state.finderGoal);
    let pool = [];

    if (state.finderBudget === "unlimited") {
      const unlim = catTools.filter((t) => t._unlimited).sort(sortRecommended);
      const free = catTools.filter((t) => t.hasFreePlan && !t._unlimited).sort(sortRecommended);
      pool = [...unlim, ...free];
    } else if (state.finderBudget === "free") {
      pool = catTools.filter((t) => t.hasFreePlan).sort(sortRecommended);
    } else {
      pool = [...catTools].sort(sortRecommended);
    }

    const top4 = pool.slice(0, 4);
    container.innerHTML = top4
      .map((tool, i) => `
        <div class="finder-card">
          <div>
            <div class="finder-card-top">
              ${renderLogoHtml(tool, "sm")}
              <div style="min-width:0;">
                <span class="finder-rank">#${i + 1} MATCH</span>
                <h3>${esc(tool.name)}</h3>
              </div>
            </div>
            <div class="tool-badges" style="margin:10px 0 8px;">
              ${renderPricingBadge(tool)}
            </div>
            <p class="finder-limit">${esc(tool.freeLimit || tool.description)}</p>
          </div>
          <div class="finder-actions">
            <button type="button" class="btn-card-detail" style="flex:1;" data-open-modal="${esc(tool.slug)}">Details</button>
            <a class="btn-card-visit" style="flex:1;text-align:center;" href="${esc(getVisitUrl(tool))}" target="_blank" rel="noopener noreferrer">Visit &#8599;</a>
          </div>
        </div>
      `)
      .join("");
  }

  function getFilteredTools() {
    let base = ALL_TOOLS;

    if (state.category === "Trending") {
      base = base.filter((t) => t.trending || t._flagship >= 60);
    } else if (state.category === "FreeUnlimited") {
      base = base.filter((t) => t._unlimited);
    } else if (state.category !== "All") {
      base = base.filter((t) => t.category === state.category);
    }

    if (state.freeOnly) {
      base = base.filter((t) => t.hasFreePlan);
    }

    let results;
    if (state.query.trim()) {
      const scored = searchTools(state.query, base);
      results = scored.map((s) => s.tool);
    } else {
      results = [...base];
      if (state.sort === "popular") {
        results.sort(sortRecommended);
      }
    }

    if (state.sort === "free-first") {
      results.sort((a, b) => (b._unlimited ? 2 : b.hasFreePlan ? 1 : 0) - (a._unlimited ? 2 : a.hasFreePlan ? 1 : 0) || b._flagship - a._flagship);
    } else if (state.sort === "az") {
      results.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sort === "za") {
      results.sort((a, b) => b.name.localeCompare(a.name));
    }

    return results;
  }

  function renderDirectory() {
    const grid = document.getElementById("toolsGrid");
    const countEl = document.getElementById("resultsCount");
    const resetBtn = document.getElementById("resetFiltersBtn");
    const pagBar = document.getElementById("paginationBar");
    if (!grid || !countEl) return;

    const filtered = getFilteredTools();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.page > totalPages) state.page = totalPages;

    const start = (state.page - 1) * state.perPage;
    const slice = filtered.slice(start, start + state.perPage);

    const hasFilters = Boolean(state.query.trim() || state.category !== "All" || state.freeOnly || state.sort !== "popular");
    if (resetBtn) resetBtn.hidden = !hasFilters;

    if (total === 0) {
      countEl.textContent = `Showing 0 of ${ALL_TOOLS.length} verified AI tools`;
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No exact match in this filter</h3>
          <p>Try clearing the category filter or searching with broader keywords like "free coding" or "video".</p>
          <button type="button" class="btn-primary" id="emptyResetBtn">Show All ${ALL_TOOLS.length} Tools</button>
        </div>
      `;
      if (pagBar) pagBar.innerHTML = "";
      return;
    }

    const end = Math.min(start + slice.length, total);
    countEl.textContent = `Showing ${start + 1}–${end} of ${total} matching tools (${ALL_TOOLS.length} unique verified tools)`;

    grid.innerHTML = slice
      .map((tool) => {
        const pinned = state.pinnedSlugs.includes(tool.slug);
        return `
          <article class="tool-card">
            <div>
              <div class="tool-card-head">
                ${renderLogoHtml(tool)}
                <div class="tool-head-info">
                  <h3 class="tool-name" title="${esc(tool.name)}">${esc(tool.name)}</h3>
                  <div class="tool-cat">${esc(tool.category)}</div>
                </div>
              </div>

              <div class="tool-badges" style="margin:11px 0 9px;">
                ${renderPricingBadge(tool)}
                ${tool.trending ? `<span class="badge badge-trending">Trending</span>` : ""}
              </div>

              <p class="tool-desc">${esc(tool.description)}</p>
            </div>

            <div>
              <div class="tool-limit"><strong>Free Limit:</strong> ${esc(tool.freeLimit || "Check official pricing page.")}</div>

              <div class="tool-card-foot" style="margin-top:11px;">
                <div class="tool-quick-icons">
                  <button type="button" class="icon-btn ${pinned ? "is-pinned" : ""}" data-pin="${esc(tool.slug)}" title="${pinned ? "Unpin from My Tools" : "Pin to My Tools"}" aria-label="Pin ${esc(tool.name)}">&#9733;</button>
                  <button type="button" class="icon-btn" data-compare="${esc(tool.slug)}" title="Compare this tool" aria-label="Compare ${esc(tool.name)}">&#9878;</button>
                </div>

                <div class="tool-cta-group">
                  <button type="button" class="btn-card-detail" data-open-modal="${esc(tool.slug)}">Details</button>
                  <a class="btn-card-visit" href="${esc(getVisitUrl(tool))}" target="_blank" rel="noopener noreferrer">Visit &#8599;</a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    const bar = document.getElementById("paginationBar");
    if (!bar) return;
    if (totalPages <= 1) {
      bar.innerHTML = "";
      return;
    }

    const p = state.page;
    const pages = [];
    pages.push(1);
    if (p > 3) pages.push("...");
    for (let i = Math.max(2, p - 1); i <= Math.min(totalPages - 1, p + 1); i++) {
      pages.push(i);
    }
    if (p < totalPages - 2) pages.push("...");
    pages.push(totalPages);

    let html = `<button type="button" class="page-btn" data-page="${p - 1}" ${p === 1 ? "disabled" : ""}>&larr; Prev</button>`;
    for (const item of pages) {
      if (item === "...") {
        html += `<span class="page-dots">&hellip;</span>`;
      } else {
        html += `<button type="button" class="page-btn ${item === p ? "active" : ""}" data-page="${item}">${item}</button>`;
      }
    }
    html += `<button type="button" class="page-btn" data-page="${p + 1}" ${p === totalPages ? "disabled" : ""}>Next &rarr;</button>`;
    bar.innerHTML = html;
  }

  function renderSearchDropdown(rawQuery) {
    const dd = document.getElementById("searchDropdown");
    if (!dd) return;
    const q = String(rawQuery || "").trim();
    if (!q) {
      dd.hidden = true;
      dd.innerHTML = "";
      return;
    }

    const matches = searchTools(q, ALL_TOOLS);
    if (matches.length === 0) {
      dd.innerHTML = `<div class="sd-empty">No direct match for "${esc(q)}". Try words like <strong>free coding</strong>, <strong>video</strong>, or <strong>voice</strong>.</div>`;
      dd.hidden = false;
      return;
    }

    const top5 = matches.slice(0, 5);
    dd.innerHTML =
      top5
        .map(({ tool }) => `
          <button type="button" class="sd-item" data-open-modal="${esc(tool.slug)}">
            ${renderLogoHtml(tool, "sm")}
            <div class="sd-main">
              <div class="sd-title">
                <span>${esc(tool.name)}</span>
                ${renderPricingBadge(tool)}
              </div>
              <div class="sd-sub">${esc(tool.category)} &bull; ${esc(tool.freeLimit || tool.description)}</div>
            </div>
          </button>
        `)
        .join("") +
      `<button type="button" class="sd-footer" id="sdViewAllBtn">See all ${matches.length} matching tools in directory &darr;</button>`;
    dd.hidden = false;
  }

  function renderTopPicks() {
    const grid = document.getElementById("topPicksGrid");
    if (!grid) return;

    grid.innerHTML = TOP_PICKS_CONFIG.map((cfg) => {
      const picks = [];
      for (const hint of cfg.hints) {
        if (picks.length >= 2) break;
        const found = findToolByHint(hint, cfg.category);
        if (found && !picks.some((p) => p.slug === found.slug)) {
          picks.push(found);
        }
      }
      if (picks.length < 2 && cfg.category) {
        const fallback = ALL_TOOLS.filter((t) => t.category === cfg.category).sort(sortRecommended);
        for (const t of fallback) {
          if (picks.length >= 2) break;
          if (!picks.some((p) => p.slug === t.slug)) picks.push(t);
        }
      }

      return `
        <div class="pick-cat-card">
          <div class="pick-cat-title">${esc(cfg.title)}</div>
          ${picks
            .map((tool, i) => `
              <button type="button" class="pick-row" data-open-modal="${esc(tool.slug)}">
                <span class="pick-rank ${i === 0 ? "pick-rank-1" : "pick-rank-2"}">#${i + 1}</span>
                ${renderLogoHtml(tool, "sm")}
                <div class="pick-info">
                  <strong>${esc(tool.name)}</strong>
                  <span>${esc(tool.pricingLabel || (tool.hasFreePlan ? "Free Plan" : "Paid"))}</span>
                </div>
              </button>
            `)
            .join("")}
        </div>
      `;
    }).join("");
  }

  // ================= COMPARISON ENGINE =================
  function initCompare() {
    const selects = [
      document.getElementById("compareSelect1"),
      document.getElementById("compareSelect2"),
      document.getElementById("compareSelect3")
    ];
    if (selects.some((s) => !s)) return;

    const sorted = [...ALL_TOOLS].sort((a, b) => a.name.localeCompare(b.name));
    const optionsHtml = sorted.map((t) => `<option value="${esc(t.slug)}">${esc(t.name)} (${esc(t.category)})</option>`).join("");
    selects.forEach((sel) => {
      sel.innerHTML = optionsHtml;
    });

    const defaults = ["chatgpt", "claude", "google gemini"].map((h, i) => {
      const f = findToolByHint(h);
      return f ? f.slug : (ALL_TOOLS[i] && ALL_TOOLS[i].slug);
    });

    state.compareSlugs = defaults;
    selects.forEach((sel, i) => {
      if (defaults[i]) sel.value = defaults[i];
      sel.addEventListener("change", () => {
        state.compareSlugs[i] = sel.value;
        renderCompareTable();
      });
    });

    renderCompareTable();
  }

  function renderCompareTable() {
    const head = document.getElementById("compareHead");
    const body = document.getElementById("compareBody");
    if (!head || !body) return;

    const tools = state.compareSlugs.map((slug) => ALL_TOOLS.find((t) => t.slug === slug)).filter(Boolean);
    if (tools.length === 0) return;

    head.innerHTML = `
      <tr>
        <th>Feature</th>
        ${tools.map((t) => `<th><div style="display:flex;align-items:center;gap:8px;">${renderLogoHtml(t, "sm")}<span>${esc(t.name)}</span></div></th>`).join("")}
      </tr>
    `;

    body.innerHTML = `
      <tr>
        <td>Category</td>
        ${tools.map((t) => `<td>${esc(t.category)}</td>`).join("")}
      </tr>
      <tr>
        <td>Pricing Model</td>
        ${tools.map((t) => `<td>${renderPricingBadge(t)}</td>`).join("")}
      </tr>
      <tr>
        <td>Honest Free Limit</td>
        ${tools.map((t) => `<td>${esc(t.freeLimit || "No free tier listed.")}</td>`).join("")}
      </tr>
      <tr>
        <td>Key Strengths</td>
        ${tools
          .map((t) => {
            const feats = Array.isArray(t.features) && t.features.length ? t.features : [t.description];
            return `<td><ul style="padding-left:16px;margin:0;">${feats.map((f) => `<li style="margin-bottom:4px;">${esc(f)}</li>`).join("")}</ul></td>`;
          })
          .join("")}
      </tr>
      <tr>
        <td>Official Link</td>
        ${tools
          .map((t) => `<td><a class="btn-card-visit" href="${esc(getVisitUrl(t))}" target="_blank" rel="noopener noreferrer">Open ${esc(t.name)} &#8599;</a></td>`)
          .join("")}
      </tr>
    `;
  }

  function sendToCompare(slug) {
    const panel = document.querySelector("#compare .panel-card");
    if (panel && panel.classList.contains("is-collapsed")) {
      panel.classList.remove("is-collapsed");
      const btn = panel.querySelector(".panel-header");
      if (btn) btn.setAttribute("aria-expanded", "true");
      const chev = panel.querySelector(".panel-chevron");
      if (chev) chev.innerHTML = "&#9650;";
    }

    if (!state.compareSlugs.includes(slug)) {
      state.compareSlugs = [slug, state.compareSlugs[0], state.compareSlugs[1]].filter(Boolean);
      [0, 1, 2].forEach((i) => {
        const sel = document.getElementById(`compareSelect${i + 1}`);
        if (sel && state.compareSlugs[i]) sel.value = state.compareSlugs[i];
      });
      renderCompareTable();
    }

    document.getElementById("compare")?.scrollIntoView({ behavior: "smooth" });
    showToast("Loaded into side-by-side comparison");
  }

  // ================= WORKFLOWS, PROMPTS & FOOTER SEO =================
  function renderRecipes() {
    const grid = document.getElementById("recipesGrid");
    if (!grid) return;
    grid.innerHTML = WORKFLOW_RECIPES.map((r) => `
      <div class="recipe-card">
        <span class="recipe-badge">${esc(r.badge)}</span>
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.desc)}</p>
        <div class="recipe-steps">
          ${r.steps
            .map((s) => `<button type="button" class="recipe-step-chip" data-hint-modal="${esc(s.hint)}">${esc(s.label)}</button>`)
            .join("")}
        </div>
      </div>
    `).join("");
  }

  function renderPrompts() {
    const tabsEl = document.getElementById("promptTabs");
    const gridEl = document.getElementById("promptsGrid");
    if (!tabsEl || !gridEl) return;

    const cats = ["All", ...Array.from(new Set(PROMPT_LIBRARY.map((p) => p.category)))];
    tabsEl.innerHTML = cats
      .map((c) => `<button type="button" class="prompt-tab ${c === state.promptCat ? "active" : ""}" data-prompt-cat="${esc(c)}">${esc(c)}</button>`)
      .join("");

    const list = state.promptCat === "All" ? PROMPT_LIBRARY : PROMPT_LIBRARY.filter((p) => p.category === state.promptCat);
    gridEl.innerHTML = list
      .map((p, idx) => `
        <div class="prompt-card">
          <div class="prompt-head">
            <h3>${esc(p.title)}</h3>
            <button type="button" class="copy-btn" data-copy-prompt="${idx}">Copy Prompt</button>
          </div>
          <pre class="prompt-text">${esc(p.text)}</pre>
        </div>
      `)
      .join("");
  }

  function copyTextSafe(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  function renderFooterSeoLinks() {
    const strip = document.querySelector(".footer-seo-links");
    if (!strip || ALL_TOOLS.length === 0) return;

    const staticTools = ALL_TOOLS.filter((t) => STATIC_SLUG_SET.has(t.slug)).slice(0, 14);
    if (staticTools.length === 0) return;

    strip.innerHTML =
      `<span class="seo-strip-label">Verified Tool Reviews:</span>` +
      staticTools.map((t) => `<a href="/tools/${esc(t.slug)}.html">${esc(t.name)}</a>`).join("");
  }

  // ================= DETAIL MODAL =================
  function openModalBySlug(slug, updateUrl = true) {
    const tool = ALL_TOOLS.find((t) => t.slug === slug);
    const modal = document.getElementById("detailModal");
    const body = document.getElementById("modalBody");
    if (!tool || !modal || !body) return;

    const pinned = state.pinnedSlugs.includes(tool.slug);
    const feats = Array.isArray(tool.features) && tool.features.length ? tool.features : ["Verified AI workflow utility in " + tool.category];
    const hasStaticPage = STATIC_SLUG_SET.has(tool.slug);

    body.innerHTML = `
      <div class="modal-hero">
        ${renderLogoHtml(tool, "lg")}
        <div>
          <h2 id="modalTitle">${esc(tool.name)}</h2>
          <div class="modal-meta">
            <span class="badge" style="background:var(--bg-elevated);color:var(--text-secondary);border-color:var(--border-subtle);">${esc(tool.category)}</span>
            ${renderPricingBadge(tool)}
            <span class="badge" style="background:rgba(56,189,248,0.1);color:#bae6fd;">Verified 2026</span>
          </div>
        </div>
      </div>

      <p class="modal-desc">${esc(tool.description)}</p>

      <div class="modal-box">
        <h4>Honest Free-Tier Limit &amp; Pricing</h4>
        <p>${esc(tool.freeLimit || "Check the official site for current plan quotas.")}</p>
      </div>

      <div class="modal-box">
        <h4>Key Capabilities</h4>
        <ul>${feats.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      </div>

      <div class="modal-actions">
        <a class="btn-primary" href="${esc(getVisitUrl(tool))}" target="_blank" rel="noopener noreferrer">Visit Official Website &#8599;</a>
        <button type="button" class="btn-secondary" data-modal-pin="${esc(tool.slug)}">${pinned ? "&#9733; Pinned in My Tools" : "&#9734; Pin to My Tools"}</button>
        <button type="button" class="btn-secondary" data-modal-compare="${esc(tool.slug)}">Compare</button>
        ${hasStaticPage ? `<a class="btn-secondary" href="/tools/${esc(tool.slug)}.html">Full SEO Review</a>` : ""}
      </div>
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (updateUrl && location.protocol !== "file:") {
      try {
        const u = new URL(location.href);
        u.searchParams.set("tool", tool.slug);
        history.replaceState(null, "", u.toString());
      } catch (_) {}
    }
  }

  function closeModal() {
    const modal = document.getElementById("detailModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (location.protocol !== "file:") {
      try {
        const u = new URL(location.href);
        if (u.searchParams.has("tool")) {
          u.searchParams.delete("tool");
          history.replaceState(null, "", u.toString());
        }
      } catch (_) {}
    }
  }

  // ================= EVENT BINDING =================
  function bindEvents() {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
          navLinks.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    document.querySelectorAll('[data-collapsible="true"] .panel-header').forEach((header) => {
      header.addEventListener("click", () => {
        const card = header.closest(".panel-card");
        const collapsed = card.classList.toggle("is-collapsed");
        header.setAttribute("aria-expanded", String(!collapsed));
        const chev = header.querySelector(".panel-chevron");
        if (chev) chev.innerHTML = collapsed ? "&#9660;" : "&#9650;";
      });
    });

    const searchInput = document.getElementById("searchInput");
    const clearBtn = document.getElementById("clearSearchBtn");
    const goBtn = document.getElementById("searchGoBtn");
    const dropdown = document.getElementById("searchDropdown");
    const searchShell = document.getElementById("searchShell");

    function applySearch(val, openDd = true) {
      state.query = val;
      state.page = 1;
      if (clearBtn) clearBtn.hidden = !val.trim();
      renderDirectory();
      if (openDd) renderSearchDropdown(val);
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => applySearch(searchInput.value, true));
      searchInput.addEventListener("focus", () => {
        if (searchInput.value.trim()) renderSearchDropdown(searchInput.value);
      });
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (dropdown) dropdown.hidden = true;
          document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
        } else if (e.key === "Escape") {
          if (dropdown) dropdown.hidden = true;
        }
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        applySearch("", false);
        if (dropdown) dropdown.hidden = true;
        searchInput.focus();
      });
    }

    if (goBtn) {
      goBtn.addEventListener("click", () => {
        if (dropdown) dropdown.hidden = true;
        document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    document.addEventListener("click", (e) => {
      if (dropdown && searchShell && !searchShell.contains(e.target)) {
        dropdown.hidden = true;
      }
    });

    document.getElementById("intentChips")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".intent-chip");
      if (!chip || !searchInput) return;
      const q = chip.dataset.query || "";
      searchInput.value = q;
      state.category = "All";
      document.querySelectorAll("#categoryBar .cat-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.category === "All");
      });
      applySearch(q, false);
      if (dropdown) dropdown.hidden = true;
      document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("resetDockBtn")?.addEventListener("click", () => {
      state.pinnedSlugs = getDefaultDockSlugs();
      savePinnedSlugs();
      renderDock();
      renderDirectory();
      showToast("My Tools reset to top 8 defaults");
    });

    document.getElementById("myToolsDock")?.addEventListener("click", (e) => {
      const unpin = e.target.closest("[data-unpin]");
      if (unpin) {
        e.preventDefault();
        e.stopPropagation();
        togglePin(unpin.dataset.unpin);
      }
    });

    document.getElementById("finderGoalPills")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill-btn");
      if (!btn) return;
      state.finderGoal = btn.dataset.goal;
      document.querySelectorAll("#finderGoalPills .pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderFinder();
    });

    document.getElementById("finderBudgetPills")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill-btn");
      if (!btn) return;
      state.finderBudget = btn.dataset.budget;
      document.querySelectorAll("#finderBudgetPills .pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderFinder();
    });

    document.getElementById("categoryBar")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-btn");
      if (!btn) return;
      state.category = btn.dataset.category;
      state.page = 1;
      document.querySelectorAll("#categoryBar .cat-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderDirectory();
    });

    document.getElementById("freeOnlyToggle")?.addEventListener("change", (e) => {
      state.freeOnly = e.target.checked;
      state.page = 1;
      renderDirectory();
    });

    document.getElementById("sortSelect")?.addEventListener("change", (e) => {
      state.sort = e.target.value;
      state.page = 1;
      renderDirectory();
    });

    function resetAllFilters() {
      state.query = "";
      state.category = "All";
      state.freeOnly = false;
      state.sort = "popular";
      state.page = 1;
      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.hidden = true;
      const freeEl = document.getElementById("freeOnlyToggle");
      if (freeEl) freeEl.checked = false;
      const sortEl = document.getElementById("sortSelect");
      if (sortEl) sortEl.value = "popular";
      document.querySelectorAll("#categoryBar .cat-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.category === "All");
      });
      renderDirectory();
    }

    document.getElementById("resetFiltersBtn")?.addEventListener("click", resetAllFilters);

    document.getElementById("paginationBar")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-page]");
      if (!btn || btn.disabled) return;
      state.page = Number(btn.dataset.page);
      renderDirectory();
      document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("comparePresets")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".preset-btn");
      if (!btn) return;
      const hints = (btn.dataset.ids || "").split(",");
      const resolved = hints.map((h) => findToolByHint(h)).filter(Boolean);
      if (resolved.length >= 2) {
        state.compareSlugs = resolved.slice(0, 3).map((t) => t.slug);
        [0, 1, 2].forEach((i) => {
          const sel = document.getElementById(`compareSelect${i + 1}`);
          if (sel && state.compareSlugs[i]) sel.value = state.compareSlugs[i];
        });
        renderCompareTable();
      }
    });

    document.getElementById("promptTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".prompt-tab");
      if (!btn) return;
      state.promptCat = btn.dataset.promptCat;
      renderPrompts();
    });

    document.getElementById("promptsGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-prompt]");
      if (!btn) return;
      const list = state.promptCat === "All" ? PROMPT_LIBRARY : PROMPT_LIBRARY.filter((p) => p.category === state.promptCat);
      const item = list[Number(btn.dataset.copyPrompt)];
      if (!item) return;
      copyTextSafe(item.text).then(
        () => showToast("Prompt copied — paste into ChatGPT, Claude, or Gemini!"),
        () => showToast("Copy failed — select text manually.")
      );
    });

    document.addEventListener("click", (e) => {
      if (e.target.id === "emptyResetBtn") {
        resetAllFilters();
        return;
      }

      if (e.target.id === "sdViewAllBtn") {
        if (dropdown) dropdown.hidden = true;
        document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const openBtn = e.target.closest("[data-open-modal]");
      if (openBtn) {
        if (dropdown) dropdown.hidden = true;
        openModalBySlug(openBtn.dataset.openModal);
        return;
      }

      const hintBtn = e.target.closest("[data-hint-modal]");
      if (hintBtn) {
        const found = findToolByHint(hintBtn.dataset.hintModal);
        if (found) openModalBySlug(found.slug);
        return;
      }

      const pinBtn = e.target.closest("[data-pin]");
      if (pinBtn) {
        togglePin(pinBtn.dataset.pin);
        return;
      }

      const cmpBtn = e.target.closest("[data-compare]");
      if (cmpBtn) {
        sendToCompare(cmpBtn.dataset.compare);
        return;
      }

      const modalPin = e.target.closest("[data-modal-pin]");
      if (modalPin) {
        togglePin(modalPin.dataset.modalPin);
        openModalBySlug(modalPin.dataset.modalPin, false);
        return;
      }

      const modalCmp = e.target.closest("[data-modal-compare]");
      if (modalCmp) {
        closeModal();
        sendToCompare(modalCmp.dataset.modalCompare);
        return;
      }
    });

    document.getElementById("closeModalBtn")?.addEventListener("click", closeModal);
    document.getElementById("detailModal")?.addEventListener("click", (e) => {
      if (e.target.id === "detailModal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Weekly Newsletter AJAX submit (Web3Forms)
    const nlForm = document.getElementById("newsletterForm");
    const nlStatus = document.getElementById("newsletterStatus");
    const nlBtn = document.getElementById("newsletterSubmitBtn");
    if (nlForm && nlStatus && nlBtn) {
      nlForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        nlBtn.disabled = true;
        nlBtn.textContent = "Joining...";
        nlStatus.textContent = "";
        try {
          const res = await fetch(nlForm.action, {
            method: "POST",
            body: new FormData(nlForm),
            headers: { Accept: "application/json" }
          });
          const data = await res.json();
          if (data.success) {
            nlStatus.style.color = "#34d399";
            nlStatus.textContent = "You're in! Watch your inbox this Sunday for 3 verified free AI tools.";
            nlForm.reset();
            showToast("Subscribed to Nexora AI Weekly!");
          } else {
            throw new Error("Submission failed");
          }
        } catch (_) {
          nlStatus.style.color = "#f87171";
          nlStatus.textContent = "Could not subscribe right now — please try again in a moment.";
        } finally {
          nlBtn.disabled = false;
          nlBtn.textContent = "Join Free";
        }
      });
    }
  }

  // ================= BOOTSTRAP (WITH SMART AUTO-DEDUPE) =================
  function normalizeDataset(rawList) {
    const seenSlugs = new Set();
    const byBaseKey = new Map();
    const clean = [];
    let validStaticIdx = 0;

    for (const item of rawList) {
      if (!item || !item.name) continue;
      const slug = makeSlug(item.id || item.name);
      if (!slug) continue;

      if (item.id && item.name && item.officialUrl && validStaticIdx < 50) {
        STATIC_SLUG_SET.add(slug);
        validStaticIdx++;
      }

      if (seenSlugs.has(slug)) continue;
      seenSlugs.add(slug);

      const category = String(item.category || "AI Productivity & Design").trim();
      const baseName = getBaseName(item.name);
      const dedupeKey = `${baseName}::${category.toLowerCase()}`;

      // Merge duplicates like "ChatGPT" + "ChatGPT (OpenAI)" into one clean card
      if (byBaseKey.has(dedupeKey)) {
        const existing = byBaseKey.get(dedupeKey);
        if (item.trending) existing.trending = true;
        if (!existing.freeLimit && item.freeLimit) existing.freeLimit = String(item.freeLimit).trim();
        if (existing.features.length === 0 && Array.isArray(item.features)) existing.features = item.features;
        continue;
      }

      const t = {
        id: String(item.id || slug),
        slug,
        name: String(item.name).trim(),
        category,
        hasFreePlan: Boolean(item.hasFreePlan),
        pricingLabel: String(item.pricingLabel || (item.hasFreePlan ? "Free Plan" : "Paid")).trim(),
        freeLimit: String(item.freeLimit || "").trim(),
        description: String(item.description || "").trim(),
        features: Array.isArray(item.features) ? item.features : [],
        officialUrl: String(item.officialUrl || "").trim(),
        trending: Boolean(item.trending)
      };

      t._baseName = baseName;
      t._nameLower = t.name.toLowerCase();
      t._catLower = t.category.toLowerCase();
      t._descLower = t.description.toLowerCase();
      t._featLower = t.features.join(" ").toLowerCase();
      t._limitLower = t.freeLimit.toLowerCase();
      t._unlimited = isUnlimitedFree(t);
      t._flagship = getFlagshipScore(t);
      t._searchBlob = `${t._nameLower} ${t._baseName} ${t.slug} ${t._catLower} ${t._descLower} ${t._featLower} ${t._limitLower} ${t.pricingLabel.toLowerCase()}`;

      byBaseKey.set(dedupeKey, t);
      clean.push(t);
    }

    return clean;
  }

  async function initApp() {
    let raw = Array.isArray(window.AI_TOOLS) ? window.AI_TOOLS : null;
    if (!raw) {
      try {
        const res = await fetch("tools.json");
        if (res.ok) raw = await res.json();
      } catch (_) {}
    }

    ALL_TOOLS = normalizeDataset(raw || []);
    state.pinnedSlugs = loadPinnedSlugs();

    syncToolCounts();
    renderDock();
    renderFinder();
    renderDirectory();
    renderTopPicks();
    initCompare();
    renderRecipes();
    renderPrompts();
    renderFooterSeoLinks();
    bindEvents();

    try {
      const params = new URLSearchParams(location.search);
      const qParam = params.get("q");
      const toolParam = params.get("tool");
      if (qParam) {
        const input = document.getElementById("searchInput");
        if (input) input.value = qParam;
        state.query = qParam;
        renderDirectory();
      }
      if (toolParam) {
        const match = findToolByHint(toolParam);
        if (match) openModalBySlug(match.slug, false);
      }
    } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();