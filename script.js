// ===== Verified AI Tools Dataset =====
const AI_TOOLS = [
    {
        id: "chatgpt",
        name: "ChatGPT",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$20/mo",
        freeLimit: "Free tier offers access to flagship models with dynamic usage caps; reverts to lighter models once reached.",
        description: "Versatile conversational AI assistant for brainstorming, writing, coding, image analysis, and voice conversations.",
        features: [
            "Web search, data analysis, and file uploads",
            "Custom GPTs and image generation support",
            "Available on Web, iOS, Android, and Desktop"
        ],
        officialUrl: "https://chatgpt.com",
        trending: true
    },
    {
        id: "claude",
        name: "Claude",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free tier includes daily message limits that reset every few hours depending on message length and demand.",
        description: "Anthropic's AI assistant known for natural writing tone, deep document reasoning, and strong coding workflows.",
        features: [
            "Large context window for analyzing long PDFs and codebases",
            "Artifacts workspace for live code and document previews",
            "Strong instruction-following with low fluff"
        ],
        officialUrl: "https://claude.ai",
        trending: true
    },
    {
        id: "gemini",
        name: "Google Gemini",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / AI Pro ~$19.99/mo",
        freeLimit: "Free web and mobile access with standard daily usage limits; paid Google One AI tier unlocks higher limits and Workspace integration.",
        description: "Google's multimodal AI assistant built for real-time search, coding, document summaries, and Google Workspace workflows.",
        features: [
            "Deep integration with Gmail, Docs, and Drive",
            "Multimodal understanding for images, code, and long text",
            "Available on Web, Android, and iOS"
        ],
        officialUrl: "https://gemini.google.com",
        trending: true
    },
    {
        id: "grok",
        name: "Grok",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / X Premium+ & SuperGrok",
        freeLimit: "Free tier available on grok.com and X with rolling message limits every few hours; higher caps require a paid subscription.",
        description: "xAI's conversational assistant with real-time web and X post awareness, coding support, and image generation.",
        features: [
            "Real-time web and X platform information retrieval",
            "DeepSearch reasoning mode and Aurora image generation",
            "Available via standalone web/app and inside X"
        ],
        officialUrl: "https://grok.com",
        trending: true
    },
    {
        id: "midjourney",
        name: "Midjourney",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$10/mo)",
        freeLimit: "No permanent free tier; requires a paid subscription to generate images on web or Discord.",
        description: "Industry-leading text-to-image generator prized for artistic composition, photorealism, and lighting control.",
        features: [
            "High-resolution image upscaling and style references",
            "In-painting (Vary Region) and aspect ratio controls",
            "Dedicated web editor and community gallery"
        ],
        officialUrl: "https://www.midjourney.com",
        trending: false
    },
    {
        id: "leonardo-ai",
        name: "Leonardo AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$12/mo",
        freeLimit: "Free plan provides 150 daily fast tokens (resets every 24 hours) for image generation.",
        description: "Creative AI image studio offering fine-tuned models, canvas editing, and consistent character generation.",
        features: [
            "Daily replenishing free token allowance",
            "Realtime Canvas and image-to-motion tools",
            "Multiple preset art and photography models"
        ],
        officialUrl: "https://leonardo.ai",
        trending: true
    },
    {
        id: "canva-magic",
        name: "Canva Magic Studio",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free Canva users get limited lifetime AI image and text generation credits; Canva Pro unlocks higher monthly usage.",
        description: "All-in-one visual design suite with built-in AI image generation, background remover, and social media templates.",
        features: [
            "Text-to-image and Magic Edit inside design templates",
            "One-click background removal and resizing (Pro)",
            "Ideal for thumbnails, presentations, and posters"
        ],
        officialUrl: "https://www.canva.com/magic/",
        trending: false
    },
    {
        id: "runway",
        name: "Runway",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$15/mo",
        freeLimit: "Free plan includes a one-time grant of 125 credits (non-renewing) with watermarked exports.",
        description: "Generative AI video platform for text-to-video, image-to-video, and professional post-production editing.",
        features: [
            "Gen-3 Alpha video synthesis and camera motion controls",
            "Background removal, inpainting, and lip-sync tools",
            "Browser-based multi-track video timeline"
        ],
        officialUrl: "https://runwayml.com",
        trending: true
    },
    {
        id: "pika",
        name: "Pika",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$10/mo",
        freeLimit: "Free tier grants limited monthly video generation credits with Pika watermark and standard queue speed.",
        description: "Fast AI video creator tailored for social media clips, animations, and creative visual effects.",
        features: [
            "Text-to-video and image-to-video animation",
            "Pikaffects and region-specific video modification",
            "Sound effects generation synced to video"
        ],
        officialUrl: "https://pika.art",
        trending: false
    },
    {
        id: "elevenlabs",
        name: "ElevenLabs",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$5/mo",
        freeLimit: "Free tier includes 10,000 characters/month (~10 minutes of audio) with attribution required for non-commercial use.",
        description: "Realistic AI voice generator and dubbing studio used by video creators for voiceovers in 29+ languages including Hindi.",
        features: [
            "Natural multilingual text-to-speech including Hindi and Indian English",
            "Voice cloning and AI audio dubbing for videos",
            "Sound effects generator from text prompts"
        ],
        officialUrl: "https://elevenlabs.io",
        trending: false
    },
    {
        id: "grammarly",
        name: "Grammarly",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free version covers core grammar, spelling, punctuation, tone detection, and 100 AI prompts/month.",
        description: "Real-time AI writing and editing assistant that works across browsers, Google Docs, and desktop apps.",
        features: [
            "Instant grammar, clarity, and tone suggestions",
            "AI rewrite and email drafting assistant",
            "Cross-platform browser and desktop extensions"
        ],
        officialUrl: "https://www.grammarly.com",
        trending: false
    },
    {
        id: "jasper",
        name: "Jasper",
        category: "AI Writing",
        hasFreePlan: false,
        pricingLabel: "Paid (7-Day Free Trial)",
        freeLimit: "No permanent free plan; offers a 7-day free trial (card required) starting around $49/month after trial.",
        description: "Enterprise-focused AI marketing and content platform built to maintain consistent brand voice across teams.",
        features: [
            "Custom Brand Voice and style guide enforcement",
            "Campaign workflow templates for blogs and ads",
            "Team collaboration and SEO mode integrations"
        ],
        officialUrl: "https://www.jasper.ai",
        trending: false
    },
    {
        id: "quillbot",
        name: "QuillBot",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$8.33/mo",
        freeLimit: "Free plan lets you paraphrase up to 125 words at a time with Standard and Fluency modes.",
        description: "Popular paraphrasing, grammar checking, and summarizing tool for students, researchers, and bloggers.",
        features: [
            "Sentence rewriter with multiple tone modes",
            "Built-in grammar checker and citation generator",
            "Chrome and MS Word integrations"
        ],
        officialUrl: "https://quillbot.com",
        trending: false
    },
    {
        id: "github-copilot",
        name: "GitHub Copilot",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free tier includes 2,000 code completions and 50 chat messages per month; free Pro access for verified students.",
        description: "AI pair programmer integrated directly into VS Code and major IDEs for real-time code suggestions and chat.",
        features: [
            "Inline autocomplete across dozens of languages",
            "Workspace-aware chat and multi-file edits in VS Code",
            "Free for verified students and open-source maintainers"
        ],
        officialUrl: "https://github.com/features/copilot",
        trending: true
    },
    {
        id: "cursor",
        name: "Cursor",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Hobby (Free) tier includes a two-week Pro trial plus limited monthly slow requests and completions.",
        description: "AI-first code editor built on VS Code that understands your entire repository for multi-file edits.",
        features: [
            "Codebase-wide indexing and natural language editing",
            "Composer mode for generating and refactoring features",
            "Compatible with existing VS Code extensions and themes"
        ],
        officialUrl: "https://www.cursor.com",
        trending: true
    },
    {
        id: "replit",
        name: "Replit",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Core ~$20/mo",
        freeLimit: "Free Starter plan allows building public apps in the browser with limited AI Agent trial usage.",
        description: "Browser-based coding environment with Replit Agent that builds and deploys full apps from natural language prompts.",
        features: [
            "Zero-setup cloud IDE directly in your browser",
            "AI Agent for generating project scaffolding and debugging",
            "Built-in hosting and database tools"
        ],
        officialUrl: "https://replit.com",
        trending: false
    },
    {
        id: "notion-ai",
        name: "Notion AI",
        category: "AI Productivity",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Add-on ~$10/mo",
        freeLimit: "Free Notion accounts get limited complimentary AI responses to test Q&A, summaries, and drafting.",
        description: "Integrated workspace AI that summarizes notes, drafts docs, and answers questions across your Notion pages.",
        features: [
            "Workspace Q&A across connected docs and wikis",
            "Automatic action-item extraction from meeting notes",
            "Database autofill and translation tools"
        ],
        officialUrl: "https://www.notion.so/product/ai",
        trending: false
    },
    {
        id: "perplexity",
        name: "Perplexity AI",
        category: "AI Productivity",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Unlimited standard quick searches for free; limited daily Pro searches with advanced reasoning models.",
        description: "AI-powered answer engine that searches the live web and cites verifiable sources for every response.",
        features: [
            "Real-time web search with inline source citations",
            "Follow-up contextual threads and Academic/Web filters",
            "Spaces for organizing research topics"
        ],
        officialUrl: "https://www.perplexity.ai",
        trending: true
    }
];

// ===== Guides Content =====
const GUIDES_CONTENT = {
    "free-vs-paid": {
        title: "How to Choose Between Free and Paid AI Plans",
        tag: "Beginner Guide",
        body: `
            <p>Most major AI tools use a <strong>freemium model</strong>, which means you can test their core capabilities at zero cost before spending money.</p>
            <div class="modal-section">
                <h4>1. Understand Daily vs. One-Time Credits</h4>
                <p>Tools like <strong>Leonardo AI</strong> reset your free tokens every 24 hours, making them great for ongoing light use. In contrast, tools like <strong>Runway</strong> give a one-time credit grant—use those carefully for testing quality.</p>
            </div>
            <div class="modal-section">
                <h4>2. When Should You Upgrade?</h4>
                <ul>
                    <li>You hit daily message caps during active work hours.</li>
                    <li>You need commercial usage rights without watermarks.</li>
                    <li>You require larger file uploads or priority speed.</li>
                </ul>
            </div>
        `
    },
    "ai-web-dev": {
        title: "Building Websites with AI Without Complex Setup",
        tag: "Coding Workflow",
        body: `
            <p>You do not need heavy frameworks like React or Node.js to launch a fast, high-ranking directory or content website.</p>
            <div class="modal-section">
                <h4>The Zero-Overhead Stack</h4>
                <ul>
                    <li><strong>HTML, CSS & Vanilla JS:</strong> Loads instantaneously, requires zero build tools, and is easy to inspect.</li>
                    <li><strong>VS Code + GitHub:</strong> Edit locally with full control and store versioned backups in the cloud.</li>
                    <li><strong>Cloudflare Edge Hosting:</strong> Serves static files globally with free SSL and automatic Git deployments.</li>
                </ul>
            </div>
        `
    },
    "structured-prompting": {
        title: "Structured Prompting for Accurate Research & Writing",
        tag: "Prompting",
        body: `
            <p>Generic prompts produce generic answers. Structuring your instructions improves accuracy across ChatGPT, Claude, and Gemini.</p>
            <div class="modal-section">
                <h4>Use the 3-Part Prompt Formula</h4>
                <ul>
                    <li><strong>Context & Role:</strong> Define who the AI is helping and the target audience (e.g., beginners in India and globally).</li>
                    <li><strong>Clear Constraints:</strong> Specify word count, tone, and ask it to clearly note uncertainties instead of guessing.</li>
                    <li><strong>Output Format:</strong> Request bullet points, comparison tables, or step-by-step checklists.</li>
                </ul>
            </div>
        `
    }
};

// ===== DOM Elements =====
const toolsGrid = document.getElementById("toolsGrid");
const trendingGrid = document.getElementById("trendingGrid");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryBar = document.getElementById("categoryBar");
const freeOnlyToggle = document.getElementById("freeOnlyToggle");
const resultsCount = document.getElementById("resultsCount");
const detailModal = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

// ===== Filter State =====
let currentCategory = "All";
let searchQuery = "";
let freeOnly = false;

// ===== Create Single Tool Card HTML =====
function createToolCard(tool) {
    const badgeClass = tool.hasFreePlan ? "pricing-free" : "pricing-paid";
    return `
        <article class="tool-card">
            <div>
                <div class="tool-top">
                    <div class="tool-title-group">
                        <span class="tool-category">${tool.category}</span>
                        <h3>${tool.name}</h3>
                    </div>
                    <span class="pricing-badge ${badgeClass}">${tool.pricingLabel}</span>
                </div>
                <p class="tool-desc">${tool.description}</p>
                <div class="tool-limit">
                    <strong>Free Tier Info:</strong> ${tool.freeLimit}
                </div>
            </div>
            <div class="tool-actions">
                <a href="${tool.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit Official Site ↗</a>
                <button class="btn btn-outline" onclick="openToolModal('${tool.id}')">Details</button>
            </div>
        </article>
    `;
}

// ===== Render Directory Grid =====
function renderDirectory() {
    const filtered = AI_TOOLS.filter(tool => {
        const matchesCategory = currentCategory === "All" || tool.category === currentCategory;
        const matchesFree = !freeOnly || tool.hasFreePlan;
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            tool.name.toLowerCase().includes(q) ||
            tool.category.toLowerCase().includes(q) ||
            tool.description.toLowerCase().includes(q) ||
            tool.freeLimit.toLowerCase().includes(q);

        return matchesCategory && matchesFree && matchesSearch;
    });

    resultsCount.textContent = `Showing ${filtered.length} of ${AI_TOOLS.length} verified AI tools`;

    if (filtered.length === 0) {
        toolsGrid.innerHTML = `
            <div class="empty-state">
                <h3>No matching AI tools found</h3>
                <p>Try clearing your search term or switching back to "All Tools".</p>
            </div>
        `;
        return;
    }

    toolsGrid.innerHTML = filtered.map(createToolCard).join("");
}

// ===== Render Trending Section =====
function renderTrending() {
    const trendingTools = AI_TOOLS.filter(tool => tool.trending);
    trendingGrid.innerHTML = trendingTools.map(createToolCard).join("");
}

// ===== Open Tool Detail Modal =====
function openToolModal(toolId) {
    const tool = AI_TOOLS.find(t => t.id === toolId);
    if (!tool) return;

    const badgeClass = tool.hasFreePlan ? "pricing-free" : "pricing-paid";
    const featuresList = tool.features.map(f => `<li>${f}</li>`).join("");

    modalBody.innerHTML = `
        <div class="modal-body">
            <span class="tool-category">${tool.category}</span>
            <h2>${tool.name}</h2>
            <div class="modal-meta">
                <span class="pricing-badge ${badgeClass}">${tool.pricingLabel}</span>
            </div>
            <p>${tool.description}</p>
            <div class="modal-section">
                <h4>Free Plan & Pricing Boundaries</h4>
                <p>${tool.freeLimit}</p>
            </div>
            <div class="modal-section">
                <h4>Key Capabilities</h4>
                <ul>${featuresList}</ul>
            </div>
            <div class="modal-section">
                <a href="${tool.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width: 100%;">Open ${tool.name} Official Website ↗</a>
            </div>
        </div>
    `;
    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
}

// ===== Open Guide Modal =====
function openGuideModal(guideKey) {
    const guide = GUIDES_CONTENT[guideKey];
    if (!guide) return;

    modalBody.innerHTML = `
        <div class="modal-body">
            <span class="guide-tag">${guide.tag}</span>
            <h2 style="margin-top: 8px;">${guide.title}</h2>
            <div style="margin-top: 14px;">${guide.body}</div>
        </div>
    `;
    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
}

// ===== Close Modal =====
function closeModal() {
    detailModal.classList.remove("open");
    detailModal.setAttribute("aria-hidden", "true");
}

// ===== Event Listeners =====
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    clearSearchBtn.style.display = searchQuery.length > 0 ? "block" : "none";
    renderDirectory();
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.style.display = "none";
    renderDirectory();
    searchInput.focus();
});

categoryBar.addEventListener("click", (e) => {
    if (!e.target.classList.contains("cat-btn")) return;
    document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
    e.target.classList.add("active");
    currentCategory = e.target.dataset.category;
    renderDirectory();
});

freeOnlyToggle.addEventListener("change", (e) => {
    freeOnly = e.target.checked;
    renderDirectory();
});

closeModalBtn.addEventListener("click", closeModal);
detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});

mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
// ===== URL Routing for Shareable Tool Pages =====
function handleInitialUrl() {
    const params = new URLSearchParams(window.location.search);
    const toolParam = params.get("tool");
    if (toolParam) {
        const matchedTool = AI_TOOLS.find(t => t.id === toolParam);
        if (matchedTool) {
            openToolModal(matchedTool.id);
        }
    }
}

// Update openToolModal & closeModal to sync browser URL
const originalOpenToolModal = openToolModal;
openToolModal = function(toolId) {
    originalOpenToolModal(toolId);
    const tool = AI_TOOLS.find(t => t.id === toolId);
    if (tool) {
        const newUrl = `${window.location.pathname}?tool=${tool.id}`;
        window.history.pushState({ toolId: tool.id }, "", newUrl);
        document.title = `${tool.name} — Pricing, Free Plan & Review | Nexora AI`;
    }
};

const originalCloseModal = closeModal;
closeModal = function() {
    originalCloseModal();
    window.history.pushState({}, "", window.location.pathname);
    document.title = "Nexora AI — Discover. Compare. Create.";
};

window.addEventListener("popstate", () => {
    const params = new URLSearchParams(window.location.search);
    const toolParam = params.get("tool");
    if (toolParam) {
        originalOpenToolModal(toolParam);
    } else {
        originalCloseModal();
    }
});

// ===== Initialize App =====
renderDirectory();
renderTrending();
handleInitialUrl();