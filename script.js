// ===== 56 Verified AI Tools Dataset =====
const AI_TOOLS = [
    // --- AI Chatbots & Search (10) ---
    {
        id: "chatgpt",
        name: "ChatGPT",
        category: "AI Chatbots",
        categoryRank: 1,
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$20/mo",
        freeLimit: "Free tier offers flagship model access with dynamic usage caps; reverts to lighter models once reached.",
        description: "Versatile conversational AI assistant for brainstorming, writing, coding, image analysis, and voice conversations.",
        features: [
            "Real-time web search, data analysis, and file uploads",
            "Custom GPTs, canvas editing, and image generation",
            "Available on Web, iOS, Android, and Desktop"
        ],
        starterPrompt: "Act as a senior product strategist. Break down my idea [insert idea] into target users, core MVP features, and a 7-day launch plan.",
        officialUrl: "https://chatgpt.com",
        trending: true
    },
    {
        id: "claude",
        name: "Claude",
        category: "AI Chatbots",
        categoryRank: 2,
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free tier includes daily message limits that reset every few hours based on conversation length.",
        description: "Anthropic's AI assistant prized for natural writing tone, deep document reasoning, and coding workflows.",
        features: [
            "Large context window for analyzing long PDFs and codebases",
            "Artifacts workspace for live code and document previews",
            "Strong instruction-following with clean, structured output"
        ],
        starterPrompt: "Review the following text/code for clarity, edge cases, and structure. Rewrite it cleanly while preserving my exact intent: [paste text]",
        officialUrl: "https://claude.ai",
        trending: true
    },
    {
        id: "gemini",
        name: "Google Gemini",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / AI Pro ~$19.99/mo",
        freeLimit: "Free web and mobile access with standard daily usage limits; paid Google One AI tier unlocks higher limits.",
        description: "Google's multimodal AI assistant built for real-time search, coding, document summaries, and Workspace workflows.",
        features: [
            "Deep integration with Gmail, Docs, Drive, and YouTube",
            "Multimodal understanding for images, video, code, and long text",
            "Available on Web, Android, and iOS"
        ],
        starterPrompt: "Summarize the key takeaways from this topic/document into 5 actionable bullet points and a quick comparison table: [insert topic]",
        officialUrl: "https://gemini.google.com",
        trending: true
    },
    {
        id: "deepseek",
        name: "DeepSeek",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open-Weights)",
        freeLimit: "Generous free access on web and mobile apps with DeepThink reasoning and web search enabled.",
        description: "High-efficiency reasoning and coding AI assistant offering strong math, logic, and programming performance at zero cost.",
        features: [
            "DeepThink step-by-step chain-of-thought reasoning mode",
            "Strong performance on coding and mathematical problem solving",
            "Live web search integration on web and mobile apps"
        ],
        starterPrompt: "Think step by step and solve this logic/coding problem, explaining trade-offs and time complexity clearly: [insert problem]",
        officialUrl: "https://chat.deepseek.com",
        trending: true
    },
    {
        id: "grok",
        name: "Grok",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / SuperGrok & X",
        freeLimit: "Free tier available on grok.com and X with rolling message limits every few hours.",
        description: "xAI's conversational assistant with real-time web and X post awareness, coding support, and image generation.",
        features: [
            "Real-time web and X platform information retrieval",
            "DeepSearch reasoning mode and built-in image generation",
            "Available via standalone web/app and inside X"
        ],
        starterPrompt: "Give me a real-time summary of the latest developments and community reactions around [insert topic] today.",
        officialUrl: "https://grok.com",
        trending: true
    },
    {
        id: "perplexity",
        name: "Perplexity AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Unlimited standard quick searches for free; limited daily Pro searches with advanced reasoning models.",
        description: "AI-powered answer engine that searches the live web and cites verifiable sources for every response.",
        features: [
            "Real-time web search with inline clickable source citations",
            "Academic, Web, and Social search focus filters",
            "Spaces for organizing collaborative research threads"
        ],
        starterPrompt: "Research [insert topic] using recent credible sources. Provide a concise summary with exact numbers and cited links.",
        officialUrl: "https://www.perplexity.ai",
        trending: true
    },
    {
        id: "microsoft-copilot",
        name: "Microsoft Copilot",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free conversational access, web search, and image generation across Windows, Edge, and mobile.",
        description: "Microsoft's everyday AI companion integrated across Windows, Edge browser, and Microsoft 365 apps.",
        features: [
            "Live Bing web grounding with cited links",
            "Built-in image creation and voice conversation mode",
            "Native integration in Windows and Edge sidebar"
        ],
        officialUrl: "https://copilot.microsoft.com",
        trending: false
    },
    {
        id: "meta-ai",
        name: "Meta AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free on meta.ai as well as inside WhatsApp, Instagram, and Messenger.",
        description: "Fast, free AI assistant powered by Llama models for quick answers, brainstorming, and instant image generation.",
        features: [
            "Accessible directly inside WhatsApp, Instagram, and web",
            "Real-time image generation as you type prompts",
            "Zero subscription fees or paywalls"
        ],
        officialUrl: "https://www.meta.ai",
        trending: false
    },
    {
        id: "mistral-le-chat",
        name: "Mistral Le Chat",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$14.99/mo",
        freeLimit: "Free tier includes fast Flash Answers, web search, Canvas editing, and daily image generation.",
        description: "European AI assistant by Mistral AI known for ultra-fast response speeds, coding, and document analysis.",
        features: [
            "Extremely fast token generation with Flash Answers",
            "Interactive Canvas workspace for documents and code",
            "Web search with source citations and image generation"
        ],
        officialUrl: "https://chat.mistral.ai",
        trending: false
    },
    {
        id: "poe",
        name: "Poe",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$19.99/mo",
        freeLimit: "Free daily compute points allow testing multiple AI models in one place.",
        description: "Multi-model AI hub by Quora letting you chat with GPT, Claude, Gemini, Llama, and custom bots in one interface.",
        features: [
            "Access dozens of text, image, and video models under one login",
            "Compare answers across different AI models easily",
            "Create and share custom prompt bots"
        ],
        officialUrl: "https://poe.com",
        trending: false
    },

    // --- AI Image Generation (9) ---
    {
        id: "midjourney",
        name: "Midjourney",
        category: "AI Image Generation",
        categoryRank: 1,
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$10/mo)",
        freeLimit: "No permanent free tier; requires a paid subscription starting at ~$10/month.",
        description: "Industry-leading text-to-image generator prized for artistic composition, photorealism, and lighting control.",
        features: [
            "High-resolution image upscaling and style references",
            "In-painting (Vary Region) and aspect ratio controls",
            "Dedicated web editor and community gallery"
        ],
        starterPrompt: "Editorial product photography of a sleek minimalist smartwatch on dark slate stone, dramatic rim lighting, 85mm lens, shallow depth of field --ar 16:9",
        officialUrl: "https://www.midjourney.com",
        trending: false
    },
    {
        id: "leonardo-ai",
        name: "Leonardo AI",
        category: "AI Image Generation",
        categoryRank: 2,
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$12/mo",
        freeLimit: "Free plan provides 150 daily fast tokens (resets every 24 hours) for image generation.",
        description: "Creative AI image studio offering fine-tuned models, canvas editing, and consistent character generation.",
        features: [
            "Daily replenishing free token allowance",
            "Realtime Canvas and image-to-motion tools",
            "Multiple preset art, 3D, and photography models"
        ],
        starterPrompt: "Isometric 3D illustration of a futuristic cozy developer workspace at night, glowing neon blue accents, ultra-detailed, clean dark background",
        officialUrl: "https://leonardo.ai",
        trending: true
    },
    {
        id: "ideogram",
        name: "Ideogram",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$8/mo",
        freeLimit: "Free tier grants weekly slow-queue generation credits with public gallery visibility.",
        description: "AI image generator renowned for rendering accurate, legible typography inside logos, posters, and t-shirt designs.",
        features: [
            "Best-in-class text and typography accuracy inside images",
            "Magic Prompt enhancer and style presets",
            "Ideal for posters, logos, and social graphics"
        ],
        starterPrompt: "Minimalist modern tech brand logo with bold geometric typography reading 'NEXORA AI' on a deep navy background, vector style",
        officialUrl: "https://ideogram.ai",
        trending: true
    },
    {
        id: "flux-black-forest",
        name: "FLUX (Black Forest Labs)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free via Partners / API",
        freeLimit: "Open-weights FLUX models can be used free on platforms like Hugging Face, Freepik, and NightCafe.",
        description: "Next-generation image generation model family known for realistic hands, lighting, and prompt adherence.",
        features: [
            "Photorealistic detail and accurate human anatomy",
            "Strong text rendering and complex scene composition",
            "Available across multiple web playgrounds and APIs"
        ],
        officialUrl: "https://blackforestlabs.ai",
        trending: false
    },
    {
        id: "adobe-firefly",
        name: "Adobe Firefly",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$9.99/mo",
        freeLimit: "Free Adobe account includes 25 monthly generative credits with watermark on free exports.",
        description: "Commercially safe AI image generator trained on licensed Adobe Stock content with Photoshop Generative Fill.",
        features: [
            "Trained on licensed imagery for commercial safety",
            "Generative Fill and object removal inside Photoshop",
            "Structure and style reference matching"
        ],
        officialUrl: "https://firefly.adobe.com",
        trending: false
    },
    {
        id: "recraft",
        name: "Recraft",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$12/mo",
        freeLimit: "Free plan includes 50 daily credits (resets every 24 hours) with public image ownership.",
        description: "AI design tool built specifically for graphic designers to generate editable SVG vectors, icons, and brand mockups.",
        features: [
            "Generates true scalable SVG vector illustrations and icons",
            "Custom brand color palette enforcement",
            "Infinite canvas with mockup generator"
        ],
        officialUrl: "https://www.recraft.ai",
        trending: false
    },
    {
        id: "playground-ai",
        name: "Playground",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free tier lets users create limited daily designs and social graphics with templates.",
        description: "AI graphic design and image creation platform tailored for logos, stickers, posters, and social media visuals.",
        features: [
            "Template-driven AI graphic and logo generation",
            "Easy text and layout customization",
            "Fast web-based visual editor"
        ],
        officialUrl: "https://playground.com",
        trending: false
    },
    {
        id: "freepik-ai",
        name: "Freepik AI Suite",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Essential ~$9/mo",
        freeLimit: "Free users get limited daily AI image generations and background removals.",
        description: "All-in-one creative platform combining Flux/Mystic image generation, AI upscaling, and stock design assets.",
        features: [
            "Access Mystic and Flux models in one studio",
            "AI image upscaler, retouch, and mockup generator",
            "Integrated with Freepik's huge icon and template library"
        ],
        officialUrl: "https://www.freepik.com/ai",
        trending: false
    },
    {
        id: "canva-magic",
        name: "Canva Magic Studio",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free Canva users get limited lifetime AI image credits; Canva Pro unlocks higher monthly usage.",
        description: "Visual design suite with built-in AI image generation, background remover, and social media templates.",
        features: [
            "Text-to-image and Magic Edit inside design templates",
            "One-click background removal and Magic Resize (Pro)",
            "Ideal for YouTube thumbnails, presentations, and posters"
        ],
        officialUrl: "https://www.canva.com/magic/",
        trending: false
    },

    // --- AI Video Generation (8) ---
    {
        id: "kling-ai",
        name: "Kling AI",
        category: "AI Video Generation",
        categoryRank: 1,
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$10/mo",
        freeLimit: "Free plan provides daily login credits for generating short AI video clips with watermark.",
        description: "High-realism AI video generator known for smooth human motion, physics accuracy, and 1080p output.",
        features: [
            "Realistic human movement and facial expressions",
            "Image-to-video, text-to-video, and lip-sync features",
            "Camera movement controls and motion brush"
        ],
        starterPrompt: "Slow cinematic dolly zoom towards a solo creator working on a glowing laptop in a rainy Tokyo cafe at night, realistic reflections, 4k",
        officialUrl: "https://klingai.com",
        trending: true
    },
    {
        id: "runway",
        name: "Runway",
        category: "AI Video Generation",
        categoryRank: 2,
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$15/mo",
        freeLimit: "Free plan includes a one-time grant of 125 credits (non-renewing) with watermarked exports.",
        description: "Generative AI video platform for text-to-video, image-to-video, and professional post-production editing.",
        features: [
            "Gen-3 Alpha / Gen-4 video synthesis and camera controls",
            "Background removal, inpainting, and lip-sync tools",
            "Browser-based multi-track video timeline"
        ],
        starterPrompt: "Aerial drone shot gliding smoothly over misty emerald mountains at sunrise, golden hour volumetric light, smooth motion",
        officialUrl: "https://runwayml.com",
        trending: true
    },
    {
        id: "sora",
        name: "OpenAI Sora",
        category: "AI Video Generation",
        hasFreePlan: false,
        pricingLabel: "Included in ChatGPT Plus ($20/mo)",
        freeLimit: "Requires an active ChatGPT Plus or Pro subscription; no standalone permanent free tier.",
        description: "OpenAI's video generation model that creates cinematic clips from text or images with storyboard remixing.",
        features: [
            "Text-to-video and image-to-video up to 1080p (Pro)",
            "Storyboard timeline for frame-by-frame direction",
            "Remix, re-cut, and loop video tools"
        ],
        officialUrl: "https://sora.com",
        trending: false
    },
    {
        id: "hailuo-minimax",
        name: "Hailuo AI (MiniMax)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$9.99/mo",
        freeLimit: "Free tier offers daily credits upon login for text-to-video and image-to-video generation.",
        description: "Fast AI video creator praised for expressive character animation, dynamic camera angles, and subject consistency.",
        features: [
            "Subject Reference mode to keep character faces consistent",
            "High-energy cinematic camera motion",
            "Daily free credits for casual testing"
        ],
        officialUrl: "https://hailuoai.video",
        trending: false
    },
    {
        id: "luma-dream-machine",
        name: "Luma Dream Machine",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$9.99/mo",
        freeLimit: "Free plan allows limited monthly generations at standard speed with watermark.",
        description: "AI video and image generator focused on smooth keyframe transitions and realistic physics.",
        features: [
            "Start and end keyframe interpolation",
            "Extend and loop video clips seamlessly",
            "Fast draft rendering mode"
        ],
        officialUrl: "https://lumalabs.ai/dream-machine",
        trending: false
    },
    {
        id: "pika",
        name: "Pika",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$10/mo",
        freeLimit: "Free tier grants limited monthly video credits with Pika watermark and standard queue speed.",
        description: "Fun, fast AI video creator tailored for social media clips, animations, and creative Pikaffects.",
        features: [
            "Text-to-video and image-to-video animation",
            "Pikaffects and scene element swapping",
            "Sound effects generation synced to video"
        ],
        officialUrl: "https://pika.art",
        trending: false
    },
    {
        id: "heygen",
        name: "HeyGen",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$29/mo",
        freeLimit: "Free plan includes 3 videos per month (up to 3 minutes each) at 720p with HeyGen watermark.",
        description: "Leading AI avatar and video translation platform for creating spokesperson videos without a camera.",
        features: [
            "Lifelike digital avatars with natural lip-sync",
            "One-click video translation into 175+ languages with voice cloning",
            "Ideal for explainers, training, and marketing videos"
        ],
        officialUrl: "https://www.heygen.com",
        trending: false
    },
    {
        id: "capcut-ai",
        name: "CapCut AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free web, desktop, and mobile editor with auto-captions, background removal, and AI effects.",
        description: "Popular video editor packed with AI auto-captions, script-to-video, and social media templates.",
        features: [
            "Accurate multi-language auto captions and subtitles",
            "One-click video background remover and relight",
            "Built-in templates for Reels, Shorts, and TikTok"
        ],
        officialUrl: "https://www.capcut.com",
        trending: false
    },

    // --- AI Audio & Music (6) ---
    {
        id: "elevenlabs",
        name: "ElevenLabs",
        category: "AI Audio & Music",
        categoryRank: 1,
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$5/mo",
        freeLimit: "Free tier includes 10,000 characters/month (~10 minutes of audio) with attribution required.",
        description: "Ultra-realistic AI voice generator and dubbing studio for voiceovers in 29+ languages including Hindi.",
        features: [
            "Natural multilingual text-to-speech including Hindi and Indian English",
            "Voice cloning and AI audio dubbing for videos",
            "Sound effects generator from text prompts"
        ],
        starterPrompt: "Welcome to Nexora AI — where you can discover, compare, and master the world's best artificial intelligence tools in seconds.",
        officialUrl: "https://elevenlabs.io",
        trending: true
    },
    {
        id: "suno",
        name: "Suno",
        category: "AI Audio & Music",
        categoryRank: 2,
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free plan provides 50 credits/day (~10 songs/day) for non-commercial personal use.",
        description: "AI music generator that creates complete radio-style songs with vocals, lyrics, and instruments from a prompt.",
        features: [
            "Generates full songs with vocals in Hindi, English, and dozens of languages",
            "Custom lyrics mode and instrumental-only toggle",
            "Extend and remix song sections easily"
        ],
        starterPrompt: "Upbeat lo-fi synthwave instrumental track for late-night coding and deep focus, warm analog bass, crisp drums, 95 BPM",
        officialUrl: "https://suno.com",
        trending: true
    },
    {
        id: "udio",
        name: "Udio",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$10/mo",
        freeLimit: "Free tier grants daily and monthly credits for generating and remixing AI music tracks.",
        description: "High-fidelity AI music studio known for rich vocal clarity, genre control, and stem downloads.",
        features: [
            "Detailed genre, mood, and vocal style controls",
            "Track extension, inpainting, and audio upload remixing",
            "High-quality stereo audio exports"
        ],
        officialUrl: "https://www.udio.com",
        trending: false
    },
    {
        id: "adobe-podcast",
        name: "Adobe Podcast Enhance",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Express ~$9.99/mo",
        freeLimit: "Free tier lets you enhance up to 30 minutes of speech audio per day (max 500MB per file).",
        description: "AI audio cleanup tool that removes background noise and echo to make phone recordings sound like a studio mic.",
        features: [
            "One-click background noise and room echo removal",
            "Browser-based drag-and-drop workflow",
            "Great for YouTubers, podcasters, and voiceovers"
        ],
        officialUrl: "https://podcast.adobe.com",
        trending: false
    },
    {
        id: "whisper-turboscribe",
        name: "TurboScribe (Whisper)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Unlimited ~$10/mo",
        freeLimit: "Free plan allows 3 free transcriptions every day (up to 30 minutes each) in 98+ languages.",
        description: "Fast, accurate AI audio-to-text transcription powered by OpenAI Whisper for meetings, lectures, and videos.",
        features: [
            "Supports 98+ languages including Hindi and English",
            "Exports transcripts as TXT, DOCX, PDF, and SRT subtitles",
            "Speaker recognition and high accuracy"
        ],
        officialUrl: "https://turboscribe.ai",
        trending: false
    },
    {
        id: "mubert",
        name: "Mubert",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$14/mo",
        freeLimit: "Free Ambassador plan lets you generate royalty-free background tracks with Mubert attribution.",
        description: "Generative royalty-free background music tool designed for YouTube videos, streams, and apps.",
        features: [
            "Generate custom-length tracks by mood, genre, or activity",
            "Royalty-free background loops for content creators",
            "Instant MP3/WAV rendering"
        ],
        officialUrl: "https://mubert.com",
        trending: false
    },

    // --- AI Coding & App Builders (9) ---
    {
        id: "cursor",
        name: "Cursor",
        category: "AI Coding",
        categoryRank: 1,
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Hobby (Free) tier includes a two-week Pro trial plus limited monthly completions and agent requests.",
        description: "AI-first code editor built on VS Code that understands your entire repository for multi-file edits.",
        features: [
            "Codebase-wide indexing and natural language editing",
            "Agent / Composer mode for building and refactoring features",
            "Compatible with existing VS Code extensions and themes"
        ],
        starterPrompt: "Inspect the current folder structure, identify any responsive layout bugs on mobile, and refactor cleanly without breaking existing state.",
        officialUrl: "https://www.cursor.com",
        trending: true
    },
    {
        id: "github-copilot",
        name: "GitHub Copilot",
        category: "AI Coding",
        categoryRank: 2,
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free tier includes 2,000 code completions and 50 chat messages/month; free Pro for verified students.",
        description: "AI pair programmer integrated directly into VS Code and major IDEs for real-time code suggestions and chat.",
        features: [
            "Inline autocomplete across dozens of programming languages",
            "Workspace-aware chat and multi-file edits in VS Code",
            "Free Pro access for verified students and teachers"
        ],
        starterPrompt: "Write clean, well-commented unit tests for this function covering normal inputs, empty values, and edge cases.",
        officialUrl: "https://github.com/features/copilot",
        trending: true
    },
    {
        id: "windsurf",
        name: "Windsurf",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan includes unlimited fast autocomplete plus monthly prompt credits for Cascade AI agent.",
        description: "Agentic AI IDE with Cascade assistant that plans, writes, runs terminal commands, and debugs across files.",
        features: [
            "Cascade agent with deep codebase context and terminal execution",
            "Unlimited fast inline code autocomplete on free tier",
            "Supports VS Code extensions and settings import"
        ],
        officialUrl: "https://windsurf.com",
        trending: false
    },
    {
        id: "lovable",
        name: "Lovable",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$25/mo",
        freeLimit: "Free tier grants 5 daily credits (up to 30/month) to build and preview web apps from prompts.",
        description: "Full-stack AI web app builder that turns plain English descriptions into React + Tailwind apps with GitHub sync.",
        features: [
            "Generates full-stack web apps with live instant preview",
            "Two-way GitHub repository synchronization",
            "Built-in Supabase database and authentication integration"
        ],
        starterPrompt: "Build a dark-mode SaaS waitlist landing page with a live email form, feature cards, and mobile navigation.",
        officialUrl: "https://lovable.dev",
        trending: true
    },
    {
        id: "bolt-new",
        name: "Bolt.new",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free tier provides daily and monthly token limits to prompt, run, and deploy full-stack apps in browser.",
        description: "Browser-based AI full-stack development environment powered by WebContainers with one-click deployment.",
        features: [
            "Runs Node.js servers and npm packages directly in the browser",
            "Instant live preview and error auto-fixing",
            "One-click Netlify deployment and code download"
        ],
        officialUrl: "https://bolt.new",
        trending: false
    },
    {
        id: "v0-vercel",
        name: "v0 by Vercel",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$20/mo",
        freeLimit: "Free plan includes monthly message credits to generate UI components and full Next.js web pages.",
        description: "Generative UI and web app builder by Vercel specializing in clean React, Tailwind CSS, and shadcn/ui designs.",
        features: [
            "Generates clean, responsive UI components and landing pages",
            "Interactive visual preview and code inspection",
            "One-click deployment to Vercel hosting"
        ],
        officialUrl: "https://v0.dev",
        trending: false
    },
    {
        id: "replit",
        name: "Replit",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Core ~$20/mo",
        freeLimit: "Free Starter plan allows building public apps in the browser with limited AI Agent trial usage.",
        description: "Browser-based coding environment with Replit Agent that builds and deploys full apps from natural language.",
        features: [
            "Zero-setup cloud IDE directly in your browser or phone",
            "AI Agent for generating project scaffolding and debugging",
            "Built-in hosting, database, and domain deployment"
        ],
        officialUrl: "https://replit.com",
        trending: false
    },
    {
        id: "claude-code",
        name: "Claude Code",
        category: "AI Coding",
        hasFreePlan: false,
        pricingLabel: "Included in Claude Pro ($20/mo)",
        freeLimit: "Requires a Claude Pro/Max subscription or Anthropic API credits; runs directly in your terminal.",
        description: "Agentic command-line coding tool by Anthropic that edits files, runs tests, and manages Git commits.",
        features: [
            "Works directly inside your local terminal and VS Code",
            "Understands entire repositories and runs shell commands",
            "Ideal for complex refactoring and debugging"
        ],
        officialUrl: "https://docs.anthropic.com/en/docs/claude-code",
        trending: false
    },
    {
        id: "codeium-tabnine",
        name: "Tabnine",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Dev ~$9/mo",
        freeLimit: "Basic free tier provides short inline code completions across popular IDEs.",
        description: "Privacy-focused AI coding assistant with zero data retention options for individual developers and teams.",
        features: [
            "Strict code privacy with zero training on user code",
            "Supports VS Code, JetBrains, Vim, and Eclipse",
            "Context-aware unit test and documentation generation"
        ],
        officialUrl: "https://www.tabnine.com",
        trending: false
    },

    // --- AI Writing & SEO (7) ---
    {
        id: "grammarly",
        name: "Grammarly",
        category: "AI Writing",
        categoryRank: 1,
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free version covers core grammar, spelling, punctuation, tone detection, and 100 AI prompts/month.",
        description: "Real-time AI writing and editing assistant that works across browsers, Google Docs, and desktop apps.",
        features: [
            "Instant grammar, clarity, and tone suggestions",
            "AI rewrite and email drafting assistant",
            "Cross-platform browser and desktop extensions"
        ],
        starterPrompt: "Polish this email to sound confident, polite, and concise while removing filler words: [paste email]",
        officialUrl: "https://www.grammarly.com",
        trending: false
    },
    {
        id: "quillbot",
        name: "QuillBot",
        category: "AI Writing",
        categoryRank: 2,
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$8.33/mo",
        freeLimit: "Free plan lets you paraphrase up to 125 words at a time with Standard and Fluency modes.",
        description: "Popular paraphrasing, grammar checking, and summarizing tool for students, researchers, and bloggers.",
        features: [
            "Sentence rewriter with multiple tone modes",
            "Built-in grammar checker, summarizer, and citation generator",
            "Chrome and MS Word integrations"
        ],
        officialUrl: "https://quillbot.com",
        trending: false
    },
    {
        id: "jasper",
        name: "Jasper",
        category: "AI Writing",
        hasFreePlan: false,
        pricingLabel: "Paid (7-Day Free Trial)",
        freeLimit: "No permanent free plan; offers a 7-day free trial (card required) starting around $49/month.",
        description: "Enterprise-focused AI marketing and content platform built to maintain consistent brand voice across teams.",
        features: [
            "Custom Brand Voice and style guide enforcement",
            "Campaign workflow templates for blogs, emails, and ads",
            "Team collaboration and SEO mode integrations"
        ],
        officialUrl: "https://www.jasper.ai",
        trending: false
    },
    {
        id: "copy-ai",
        name: "Copy.ai",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$49/mo",
        freeLimit: "Free plan includes up to 2,000 words in chat for testing marketing copy and workflows.",
        description: "AI go-to-market and copywriting platform for generating ad copy, product descriptions, and sales emails.",
        features: [
            "Templates for social captions, cold emails, and ad headlines",
            "Automated content workflows for marketing teams",
            "Multi-language copy generation"
        ],
        officialUrl: "https://www.copy.ai",
        trending: false
    },
    {
        id: "writesonic",
        name: "Writesonic",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Lite ~$39/mo",
        freeLimit: "Free trial grants limited credits to test SEO article writer and keyword research tools.",
        description: "SEO-focused AI content platform for drafting fact-checked blog articles with real-time Google search data.",
        features: [
            "SEO Article Writer with live competitor analysis",
            "Built-in keyword clustering and internal linking",
            "WordPress one-click publishing"
        ],
        officialUrl: "https://writesonic.com",
        trending: false
    },
    {
        id: "deepl-write",
        name: "DeepL Translator & Write",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.74/mo",
        freeLimit: "Free web and app access for text translation and writing style refinement with character limits.",
        description: "High-accuracy AI translation and writing companion prized for natural phrasing across 30+ languages.",
        features: [
            "Nuanced, context-aware language translation",
            "DeepL Write polishes clarity and tone in English/German",
            "Document translation for PDF and DOCX files"
        ],
        officialUrl: "https://www.deepl.com",
        trending: false
    },
    {
        id: "rytr",
        name: "Rytr",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Unlimited ~$7.50/mo",
        freeLimit: "Free plan lets you generate up to 10,000 characters per month across 40+ writing use cases.",
        description: "Budget-friendly AI writing assistant for quick emails, blog outlines, and social media posts.",
        features: [
            "40+ ready-to-use copywriting templates",
            "20+ tone presets and built-in plagiarism checker",
            "Simple, distraction-free editor"
        ],
        officialUrl: "https://rytr.me",
        trending: false
    },

    // --- AI Productivity & Design (7) ---
    {
        id: "notebooklm",
        name: "Google NotebookLM",
        category: "AI Productivity & Design",
        categoryRank: 1,
        hasFreePlan: true,
        pricingLabel: "Free / Plus via Google One",
        freeLimit: "Free Google account allows creating up to 100 notebooks with 50 sources each and Audio Overviews.",
        description: "Source-grounded AI research notebook that answers strictly from your uploaded PDFs, docs, and YouTube links.",
        features: [
            "Generates realistic two-host AI Audio Overviews (podcasts) from your notes",
            "Inline citations pointing directly to exact passages in your PDFs",
            "Creates study guides, timelines, and FAQs automatically"
        ],
        starterPrompt: "Based strictly on my uploaded sources, list the 5 most important concepts and any contradictions across the documents.",
        officialUrl: "https://notebooklm.google.com",
        trending: true
    },
    {
        id: "gamma",
        name: "Gamma",
        category: "AI Productivity & Design",
        categoryRank: 2,
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$8/mo",
        freeLimit: "Free plan includes 400 one-time AI credits to generate presentations, documents, and webpages.",
        description: "AI presentation and deck builder that turns a topic or outline into polished slides in seconds.",
        features: [
            "Generates full slide decks with layouts and images from one prompt",
            "Exports cleanly to PowerPoint (PPTX), PDF, and Google Slides",
            "One-click theme restyling"
        ],
        starterPrompt: "Create an 8-slide investor pitch deck outline for an AI tools discovery platform covering problem, solution, traction, and roadmap.",
        officialUrl: "https://gamma.app",
        trending: true
    },
    {
        id: "notion-ai",
        name: "Notion AI",
        category: "AI Productivity & Design",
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
        id: "otter-ai",
        name: "Otter.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.33/mo",
        freeLimit: "Free Basic plan includes 300 monthly transcription minutes (up to 30 minutes per conversation).",
        description: "AI meeting assistant that joins Zoom, Google Meet, and Teams calls to transcribe and summarize action items.",
        features: [
            "Automated meeting notes, summaries, and action items",
            "Live speaker identification and searchable transcripts",
            "Syncs with Google Calendar and Zoom"
        ],
        officialUrl: "https://otter.ai",
        trending: false
    },
    {
        id: "framer-ai",
        name: "Framer AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Mini ~$5/mo",
        freeLimit: "Free plan lets you design and publish a site on a framer.website subdomain with AI layout tools.",
        description: "No-code web design and publishing platform with AI page generation, localization, and animations.",
        features: [
            "AI-assisted responsive landing page creation",
            "Built-in CMS, SEO tools, and fast global hosting",
            "Smooth interactive animations without coding"
        ],
        officialUrl: "https://www.framer.com",
        trending: false
    },
    {
        id: "napkin-ai",
        name: "Napkin AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$9/mo",
        freeLimit: "Free Starter plan includes weekly AI visual generation credits with PNG, SVG, and PDF exports.",
        description: "Turns plain text paragraphs into clean flowcharts, infographics, and business diagrams automatically.",
        features: [
            "One-click conversion of text into editable flowcharts and diagrams",
            "Customizable icons, connectors, and color palettes",
            "Exports as SVG, PNG, or PPT slides"
        ],
        officialUrl: "https://www.napkin.ai",
        trending: false
    },
    {
        id: "tome-beautiful-ai",
        name: "Beautiful.ai",
        category: "AI Productivity & Design",
        hasFreePlan: false,
        pricingLabel: "Paid (14-Day Free Trial)",
        freeLimit: "No permanent free plan; offers a 14-day free trial starting around $12/month (billed annually).",
        description: "Smart presentation software with DesignerBot AI that auto-adjusts slide layouts as you add content.",
        features: [
            "Smart Slide templates that automatically maintain alignment",
            "DesignerBot generates draft decks from prompts",
            "Exports to PowerPoint and PDF"
        ],
        officialUrl: "https://www.beautiful.ai",
        trending: false
    }
];

// ===== Guides Content =====
const GUIDES_CONTENT = {
    "free-vs-paid": {
        title: "How to Choose Between Free and Paid AI Plans",
        tag: "Beginner Guide",
        body: `
            <p>Most major AI tools use a <strong>freemium model</strong>, letting you test their core capabilities at zero cost before spending money.</p>
            <div class="modal-section">
                <h4>1. Understand Daily vs. One-Time Credits</h4>
                <p>Tools like <strong>Leonardo AI</strong>, <strong>Suno</strong>, and <strong>Recraft</strong> reset free credits every 24 hours, making them great for regular light use. In contrast, tools like <strong>Runway</strong> or <strong>Gamma</strong> give a one-time credit grant—use those carefully for testing quality.</p>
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
        title: "Building Fast Websites with AI & Zero Server Cost",
        tag: "Coding Workflow",
        body: `
            <p>You do not need heavy frameworks to launch a fast, high-ranking directory or content website.</p>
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
        title: "3-Part Prompt Formula for Accurate Research",
        tag: "Prompting",
        body: `
            <p>Generic prompts produce generic answers. Structuring your instructions improves accuracy across ChatGPT, Claude, DeepSeek, and Gemini.</p>
            <div class="modal-section">
                <h4>Use the 3-Part Prompt Formula</h4>
                <ul>
                    <li><strong>Context & Role:</strong> Define who the AI is helping and the target audience.</li>
                    <li><strong>Clear Constraints:</strong> Specify word count, tone, and ask it to note uncertainties instead of guessing.</li>
                    <li><strong>Output Format:</strong> Request bullet points, comparison tables, or step-by-step checklists.</li>
                </ul>
            </div>
        `
    }
};

// ===== Logo Helper (Official Domain Favicon + Clean Fallback) =====
function getToolLogoUrl(officialUrl) {
    try {
        const hostname = new URL(officialUrl).hostname;
        return `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`;
    } catch {
        return "";
    }
}

function renderLogoImg(tool, className = "") {
    const src = getToolLogoUrl(tool.officialUrl);
    return `<img src="${src}" alt="${tool.name} logo" class="${className}" loading="lazy" onerror="this.style.display='none'">`;
}

// ===== DOM Elements =====
const myToolsDockGrid = document.getElementById("myToolsDockGrid");
const editDockBtn = document.getElementById("editDockBtn");
const quickFiltersRow = document.getElementById("quickFiltersRow");
const viewAllTrendingJumpBtn = document.getElementById("viewAllTrendingJumpBtn");
const categoryWinnersGrid = document.getElementById("categoryWinnersGrid");
const trendingGrid = document.getElementById("trendingGrid");
const toggleTrendingBtn = document.getElementById("toggleTrendingBtn");
const toolsGrid = document.getElementById("toolsGrid");
const searchInput = document.getElementById("searchInput");
const searchSubmitBtn = document.getElementById("searchSubmitBtn");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryBar = document.getElementById("categoryBar");
const freeOnlyToggle = document.getElementById("freeOnlyToggle");
const resultsCount = document.getElementById("resultsCount");
const directoryPagination = document.getElementById("directoryPagination");
const detailModal = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
const toastMsg = document.getElementById("toastMsg");

// Collapsible Directory & Compare Elements
const directoryToggleBtn = document.getElementById("directoryToggleBtn");
const directoryBody = document.getElementById("directoryBody");
const directoryChevron = document.getElementById("directoryChevron");
const compareToggleBtn = document.getElementById("compareToggleBtn");
const compareBodyWrap = document.getElementById("compareBodyWrap");
const compareChevron = document.getElementById("compareChevron");

// Comparison Selectors
const compareSelect1 = document.getElementById("compareSelect1");
const compareSelect2 = document.getElementById("compareSelect2");
const compareSelect3 = document.getElementById("compareSelect3");
const compareHead = document.getElementById("compareHead");
const compareBody = document.getElementById("compareBody");

// ===== App State =====
const DEFAULT_PINNED = [
    "chatgpt",
    "claude",
    "gemini",
    "deepseek",
    "cursor",
    "leonardo-ai",
    "kling-ai",
    "elevenlabs",
    "suno",
    "notebooklm"
];

let pinnedToolIds = JSON.parse(localStorage.getItem("nexora_pinned_tools") || "null") || [...DEFAULT_PINNED];
let isEditDockMode = false;
let currentCategory = "All";
let searchQuery = "";
let freeOnly = false;
let showAllTrending = false;
const TOOLS_PER_PAGE = 15;
let currentDirectoryPage = 1;
let toastTimer = null;

function showToast(message) {
    toastMsg.textContent = message;
    toastMsg.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastMsg.classList.remove("show");
    }, 2400);
}

function savePinnedTools() {
    localStorage.setItem("nexora_pinned_tools", JSON.stringify(pinnedToolIds));
}

function togglePinTool(toolId, event) {
    if (event) event.stopPropagation();
    const tool = AI_TOOLS.find(t => t.id === toolId);
    if (!tool) return;

    if (pinnedToolIds.includes(toolId)) {
        pinnedToolIds = pinnedToolIds.filter(id => id !== toolId);
        showToast(`Removed ${tool.name} from My Tools`);
    } else {
        pinnedToolIds.push(toolId);
        showToast(`Pinned ${tool.name} to My Tools ♥`);
    }
    savePinnedTools();
    renderMyToolsDock();
    renderTrending();
}

// ===== Render MY TOOLS App-Icon Dock =====
function renderMyToolsDock() {
    const pinnedTools = pinnedToolIds
        .map(id => AI_TOOLS.find(t => t.id === id))
        .filter(Boolean);

    const remainingCount = Math.max(0, AI_TOOLS.length - pinnedTools.length);

    const tilesHtml = pinnedTools
        .map(tool => {
            const removeBadge = isEditDockMode ? `<span class="dock-remove-badge">✕</span>` : "";
            const clickAction = isEditDockMode
                ? `togglePinTool('${tool.id}', event)`
                : `openToolModal('${tool.id}')`;

            return `
                <button type="button" class="dock-tile" onclick="${clickAction}" title="${isEditDockMode ? 'Remove ' + tool.name : 'Open ' + tool.name}">
                    ${removeBadge}
                    <div class="app-icon-box">
                        ${renderLogoImg(tool)}
                    </div>
                    <span class="dock-label">${tool.name}</span>
                </button>
            `;
        })
        .join("");

    const showAllTile = `
        <button type="button" class="dock-tile show-all-tile" onclick="jumpToDirectory('All')">
            <div class="app-icon-box" style="font-size: 1.1rem; color: var(--accent-cyan);">+</div>
            <span class="dock-label">Show All (${remainingCount})</span>
        </button>
    `;

    myToolsDockGrid.innerHTML = tilesHtml + showAllTile;
}

editDockBtn.addEventListener("click", () => {
    isEditDockMode = !isEditDockMode;
    editDockBtn.classList.toggle("active", isEditDockMode);
    editDockBtn.textContent = isEditDockMode ? "Done" : "Edit";
    renderMyToolsDock();
});

// ===== Quick Filters & Jump Helper =====
function jumpToDirectory(category) {
    currentCategory = category;
    currentDirectoryPage = 1;
    document.querySelectorAll(".cat-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });
    document.querySelectorAll(".qf-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.qf === category);
    });
    setDirectoryOpen(true);
    renderDirectory();
    document.getElementById("directory").scrollIntoView({ behavior: "smooth" });
}

quickFiltersRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".qf-pill");
    if (!btn) return;
    jumpToDirectory(btn.dataset.qf);
});

viewAllTrendingJumpBtn.addEventListener("click", () => {
    jumpToDirectory("All");
});

// ===== Render Featured Trending Cards (Split Left) =====
function renderTrending() {
    const trendingTools = AI_TOOLS.filter(tool => tool.trending);
    const visibleTools = showAllTrending ? trendingTools : trendingTools.slice(0, 6);

    trendingGrid.innerHTML = visibleTools
        .map(tool => {
            const isPinned = pinnedToolIds.includes(tool.id);
            const badgeClass = tool.hasFreePlan ? "pricing-free" : "pricing-paid";
            const badgeText = tool.hasFreePlan ? "Free Tier" : "Paid";
            const shortCat = tool.category.replace("AI ", "");

            return `
                <article class="featured-tool-card" onclick="openToolModal('${tool.id}')">
                    <div class="ft-top">
                        <div class="ft-brand">
                            <div class="app-icon-box">${renderLogoImg(tool)}</div>
                            <div style="min-width:0;">
                                <h3>${tool.name}</h3>
                                <span class="ft-cat">${shortCat}</span>
                            </div>
                        </div>
                        <button type="button" class="pin-icon-btn ${isPinned ? "pinned" : ""}" onclick="togglePinTool('${tool.id}', event)" title="${isPinned ? "Pinned in My Tools" : "Pin to My Tools"}">
                            ${isPinned ? "♥" : "♡"}
                        </button>
                    </div>
                    <p class="ft-desc">${tool.description}</p>
                    <div class="ft-tags">
                        <span class="pricing-badge ${badgeClass}">${badgeText}</span>
                        <span class="mini-tag">${shortCat}</span>
                    </div>
                </article>
            `;
        })
        .join("");

    if (trendingTools.length <= 6) {
        toggleTrendingBtn.style.display = "none";
    } else {
        toggleTrendingBtn.style.display = "inline-flex";
        toggleTrendingBtn.textContent = showAllTrending
            ? "Show Less ▲"
            : `Show More Trending Tools (${trendingTools.length - 6} more) ▼`;
    }
}

toggleTrendingBtn.addEventListener("click", () => {
    showAllTrending = !showAllTrending;
    renderTrending();
});

// ===== Render Category-Wise Top #1 & #2 AI Tools =====
function renderCategoryWinners() {
    const categories = [
        "AI Chatbots",
        "AI Image Generation",
        "AI Video Generation",
        "AI Audio & Music",
        "AI Coding",
        "AI Writing",
        "AI Productivity & Design"
    ];

    categoryWinnersGrid.innerHTML = categories
        .map(cat => {
            const catTools = AI_TOOLS.filter(t => t.category === cat);
            const top1 = catTools.find(t => t.categoryRank === 1) || catTools[0];
            const top2 = catTools.find(t => t.categoryRank === 2) || catTools[1];
            const picks = [top1, top2].filter(Boolean);

            return `
                <div class="winner-card">
                    <div class="winner-cat-title">${cat}</div>
                    ${picks
                        .map((tool, idx) => {
                            const rank = idx + 1;
                            const badgeClass = tool.hasFreePlan ? "pricing-free" : "pricing-paid";
                            const badgeText = tool.hasFreePlan ? "Free" : "Paid";
                            return `
                                <button type="button" class="winner-item" onclick="openToolModal('${tool.id}')">
                                    <span class="winner-left">
                                        <span class="rank-tag rank-${rank}">#${rank}</span>
                                        ${renderLogoImg(tool, "mini-logo")}
                                        <span class="winner-name">${tool.name}</span>
                                    </span>
                                    <span class="pricing-badge ${badgeClass}">${badgeText}</span>
                                </button>
                            `;
                        })
                        .join("")}
                </div>
            `;
        })
        .join("");
}

// ===== Create Compact Pill Card for Directory =====
function createToolPill(tool) {
    const badgeClass = tool.hasFreePlan ? "pricing-free" : "pricing-paid";
    const badgeText = tool.hasFreePlan ? "Free" : "Paid";
    return `
        <button type="button" class="tool-pill" onclick="openToolModal('${tool.id}')" title="Click to view ${tool.name} details">
            <span class="pill-left">
                ${renderLogoImg(tool, "mini-logo")}
                <span class="pill-name">${tool.name}</span>
            </span>
            <span class="pricing-badge ${badgeClass}">${badgeText}</span>
        </button>
    `;
}

// ===== Render Collapsible Directory Grid (15 Tools Per Page) =====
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

    const totalPages = Math.max(1, Math.ceil(filtered.length / TOOLS_PER_PAGE));
    if (currentDirectoryPage > totalPages) currentDirectoryPage = 1;

    const startIndex = (currentDirectoryPage - 1) * TOOLS_PER_PAGE;
    const endIndex = startIndex + TOOLS_PER_PAGE;
    const pageTools = filtered.slice(startIndex, endIndex);

    if (filtered.length === 0) {
        resultsCount.textContent = `Showing 0 of ${AI_TOOLS.length} verified AI tools`;
        toolsGrid.innerHTML = `
            <div class="empty-state">
                <h3>No matching AI tools found</h3>
                <p>Try clearing your search term or switching back to "All Tools".</p>
            </div>
        `;
        if (directoryPagination) directoryPagination.innerHTML = "";
        return;
    }

    const showingFrom = startIndex + 1;
    const showingTo = Math.min(endIndex, filtered.length);
    resultsCount.textContent = `Showing ${showingFrom}–${showingTo} of ${filtered.length} tools (Page ${currentDirectoryPage} of ${totalPages})`;

    toolsGrid.innerHTML = pageTools.map(createToolPill).join("");
    renderDirectoryPagination(totalPages);
}

function renderDirectoryPagination(totalPages) {
    if (!directoryPagination) return;
    if (totalPages <= 1) {
        directoryPagination.innerHTML = "";
        return;
    }

    let buttonsHtml = `
        <button type="button" class="page-btn" onclick="changeDirectoryPage(${currentDirectoryPage - 1})" ${currentDirectoryPage === 1 ? "disabled" : ""}>← Prev</button>
    `;

    for (let page = 1; page <= totalPages; page++) {
        buttonsHtml += `
            <button type="button" class="page-btn ${page === currentDirectoryPage ? "active" : ""}" onclick="changeDirectoryPage(${page})">${page}</button>
        `;
    }

    buttonsHtml += `
        <button type="button" class="page-btn" onclick="changeDirectoryPage(${currentDirectoryPage + 1})" ${currentDirectoryPage === totalPages ? "disabled" : ""}>Next →</button>
    `;

    directoryPagination.innerHTML = buttonsHtml;
}

function changeDirectoryPage(page) {
    currentDirectoryPage = page;
    renderDirectory();
    document.getElementById("directory").scrollIntoView({ behavior: "smooth" });
}

function setDirectoryOpen(isOpen) {
    directoryBody.hidden = !isOpen;
    directoryToggleBtn.setAttribute("aria-expanded", String(isOpen));
    directoryChevron.textContent = isOpen ? "▲" : "▼";
}

directoryToggleBtn.addEventListener("click", () => {
    setDirectoryOpen(directoryBody.hidden);
});

// ===== Toggle / Minimize Comparison Section =====
compareToggleBtn.addEventListener("click", () => {
    const willOpen = compareBodyWrap.hidden;
    compareBodyWrap.hidden = !willOpen;
    compareToggleBtn.setAttribute("aria-expanded", String(willOpen));
    compareChevron.textContent = willOpen ? "▲" : "▼";
});

// ===== Interactive Comparison Logic =====
function initCompareSelectors() {
    const sortedTools = [...AI_TOOLS].sort((a, b) => a.name.localeCompare(b.name));
    const optionsHtml = sortedTools
        .map(t => `<option value="${t.id}">${t.name} (${t.hasFreePlan ? "Free" : "Paid"})</option>`)
        .join("");

    compareSelect1.innerHTML = optionsHtml;
    compareSelect2.innerHTML = optionsHtml;
    compareSelect3.innerHTML = `<option value="">-- None (Compare 2 Tools) --</option>` + optionsHtml;

    compareSelect1.value = "chatgpt";
    compareSelect2.value = "claude";
    compareSelect3.value = "gemini";

    compareSelect1.addEventListener("change", renderComparisonTable);
    compareSelect2.addEventListener("change", renderComparisonTable);
    compareSelect3.addEventListener("change", renderComparisonTable);

    renderComparisonTable();
}

function renderComparisonTable() {
    const selectedIds = [compareSelect1.value, compareSelect2.value, compareSelect3.value].filter(Boolean);
    const selectedTools = selectedIds
        .map(id => AI_TOOLS.find(t => t.id === id))
        .filter(Boolean);

    if (selectedTools.length === 0) return;

    compareHead.innerHTML = `
        <tr>
            <th>Feature</th>
            ${selectedTools.map(t => `<th>${t.name}</th>`).join("")}
        </tr>
    `;

    compareBody.innerHTML = `
        <tr>
            <td><strong>Category</strong></td>
            ${selectedTools.map(t => `<td>${t.category}</td>`).join("")}
        </tr>
        <tr>
            <td><strong>Free Plan?</strong></td>
            ${selectedTools
                .map(t => {
                    const cls = t.hasFreePlan ? "pricing-free" : "pricing-paid";
                    const label = t.hasFreePlan ? "Yes (Free)" : "Paid Only";
                    return `<td><span class="pricing-badge ${cls}">${label}</span></td>`;
                })
                .join("")}
        </tr>
        <tr>
            <td><strong>Pricing</strong></td>
            ${selectedTools.map(t => `<td><strong>${t.pricingLabel}</strong></td>`).join("")}
        </tr>
        <tr>
            <td><strong>Free Limit</strong></td>
            ${selectedTools.map(t => `<td>${t.freeLimit}</td>`).join("")}
        </tr>
        <tr>
            <td><strong>Overview</strong></td>
            ${selectedTools.map(t => `<td>${t.description}</td>`).join("")}
        </tr>
        <tr>
            <td><strong>Highlights</strong></td>
            ${selectedTools
                .map(t => `<td><ul class="compare-list">${t.features.map(f => `<li>${f}</li>`).join("")}</ul></td>`)
                .join("")}
        </tr>
        <tr>
            <td><strong>Official Link</strong></td>
            ${selectedTools
                .map(t => `<td><a href="${t.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open ${t.name} ↗</a></td>`)
                .join("")}
        </tr>
    `;
}

function addToCompareFromModal(toolId) {
    if (compareSelect1.value !== toolId && compareSelect2.value !== toolId && compareSelect3.value !== toolId) {
        if (!compareSelect3.value) {
            compareSelect3.value = toolId;
        } else {
            compareSelect1.value = compareSelect2.value;
            compareSelect2.value = compareSelect3.value;
            compareSelect3.value = toolId;
        }
    }
    compareBodyWrap.hidden = false;
    compareToggleBtn.setAttribute("aria-expanded", "true");
    compareChevron.textContent = "▲";

    renderComparisonTable();
    closeModal();
    document.getElementById("compare").scrollIntoView({ behavior: "smooth" });
    showToast("Added tool to Comparison Table");
}

function copyStarterPrompt(toolId) {
    const tool = AI_TOOLS.find(t => t.id === toolId);
    if (!tool || !tool.starterPrompt) return;
    navigator.clipboard.writeText(tool.starterPrompt).then(() => {
        showToast(`Copied ${tool.name} starter prompt!`);
    });
}

// ===== Open Tool Detail Modal =====
function renderToolModalContent(toolId) {
    const tool = AI_TOOLS.find(t => t.id === toolId);
    if (!tool) return;

    const isPinned = pinnedToolIds.includes(tool.id);
    const badgeClass = tool.hasFreePlan ? "pricing-free" : "pricing-paid";
    const featuresList = tool.features.map(f => `<li>${f}</li>`).join("");
    const promptSection = tool.starterPrompt
        ? `
            <div class="modal-section">
                <h4>⚡ Ready-to-Use Starter Prompt</h4>
                <div class="prompt-copy-box">
                    <code>${tool.starterPrompt}</code>
                    <button type="button" class="btn btn-outline btn-sm" onclick="copyStarterPrompt('${tool.id}')">Copy</button>
                </div>
            </div>
        `
        : "";

    modalBody.innerHTML = `
        <div class="modal-body">
            <div class="modal-header-brand">
                <div class="app-icon-box">${renderLogoImg(tool)}</div>
                <div>
                    <span class="tool-category" style="margin-bottom:0;">${tool.category}</span>
                    <h2>${tool.name}</h2>
                </div>
            </div>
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
            ${promptSection}
            <div class="modal-btn-row">
                <a href="${tool.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit ${tool.name} ↗</a>
                <button type="button" class="btn btn-outline" onclick="togglePinTool('${tool.id}'); renderToolModalContent('${tool.id}');">
                    ${isPinned ? "♥ Pinned" : "♡ Pin Tool"}
                </button>
                <button type="button" class="btn btn-outline" onclick="addToCompareFromModal('${tool.id}')">⚖️ Compare</button>
            </div>
        </div>
    `;
    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
}

function openToolModal(toolId) {
    renderToolModalContent(toolId);
    const tool = AI_TOOLS.find(t => t.id === toolId);
    if (tool) {
        const newUrl = `${window.location.pathname}?tool=${tool.id}`;
        window.history.pushState({ toolId: tool.id }, "", newUrl);
        document.title = `${tool.name} — Pricing, Free Plan & Review | Nexora AI`;
    }
}

// ===== Open Guide Modal =====
function openGuideModal(guideKey) {
    const guide = GUIDES_CONTENT[guideKey];
    if (!guide) return;

    modalBody.innerHTML = `
        <div class="modal-body">
            <span class="pricing-badge pricing-free">${guide.tag}</span>
            <h2 style="margin-top: 8px;">${guide.title}</h2>
            <div style="margin-top: 14px;">${guide.body}</div>
        </div>
    `;
    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
}

// ===== Close Modal =====
function closeModal(skipHistory = false) {
    detailModal.classList.remove("open");
    detailModal.setAttribute("aria-hidden", "true");
    if (!skipHistory) {
        window.history.pushState({}, "", window.location.pathname);
        document.title = "Nexora AI — Find Your Perfect AI Tool | 56+ Verified Tools";
    }
}

// ===== Search & Filter Listeners =====
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    currentDirectoryPage = 1;
    clearSearchBtn.style.display = searchQuery.length > 0 ? "block" : "none";
    if (searchQuery.trim().length > 0 && directoryBody.hidden) {
        setDirectoryOpen(true);
    }
    renderDirectory();
});

searchSubmitBtn.addEventListener("click", () => {
    currentDirectoryPage = 1;
    setDirectoryOpen(true);
    renderDirectory();
    document.getElementById("directory").scrollIntoView({ behavior: "smooth" });
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    currentDirectoryPage = 1;
    clearSearchBtn.style.display = "none";
    renderDirectory();
    searchInput.focus();
});

categoryBar.addEventListener("click", (e) => {
    if (!e.target.classList.contains("cat-btn")) return;
    document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
    e.target.classList.add("active");
    currentCategory = e.target.dataset.category;
    currentDirectoryPage = 1;
    renderDirectory();
});

freeOnlyToggle.addEventListener("change", (e) => {
    freeOnly = e.target.checked;
    currentDirectoryPage = 1;
    renderDirectory();
});

closeModalBtn.addEventListener("click", () => closeModal(false));
detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeModal(false);
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal(false);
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
            renderToolModalContent(matchedTool.id);
            document.title = `${matchedTool.name} — Pricing, Free Plan & Review | Nexora AI`;
        }
    }
}

window.addEventListener("popstate", () => {
    const params = new URLSearchParams(window.location.search);
    const toolParam = params.get("tool");
    if (toolParam) {
        renderToolModalContent(toolParam);
    } else {
        closeModal(true);
    }
});

// ===== Initialize App =====
renderMyToolsDock();
renderTrending();
renderCategoryWinners();
renderDirectory();
initCompareSelectors();
handleInitialUrl();