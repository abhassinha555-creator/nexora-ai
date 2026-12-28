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
handleInitialUrl();// ===== BATCH 1: 50 NEW VERIFIED AI TOOLS (Auto-Appended to AI_TOOLS) =====
AI_TOOLS.push(
    // --- Additional AI Chatbots & Search (14) ---
    {
        id: "pi-inflection",
        name: "Pi (Inflection AI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free personal AI companion on web and mobile with natural voice conversations.",
        description: "Supportive, conversational personal AI designed for brainstorming, coaching, and natural voice chats.",
        features: ["Empathetic conversational style", "Multiple natural voice options", "Free web, iOS, and Android apps"],
        officialUrl: "https://pi.ai",
        trending: false
    },
    {
        id: "you-com",
        name: "You.com",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free tier offers web-grounded AI answers and limited daily premium model queries.",
        description: "AI search engine and multi-model research assistant with live citations and custom agents.",
        features: ["Real-time web search citations", "Switch between GPT, Claude, and Llama models", "Research and Genius modes"],
        officialUrl: "https://you.com",
        trending: false
    },
    {
        id: "phind",
        name: "Phind",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free instant developer search answers with code snippets and documentation links.",
        description: "AI answer engine built specifically for developers to debug errors and search technical docs.",
        features: ["Developer-focused technical web search", "Runnable code examples and citations", "Fast answers without login required"],
        officialUrl: "https://www.phind.com",
        trending: false
    },
    {
        id: "qwen-chat",
        name: "Qwen Chat (Alibaba)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free web access to Qwen reasoning, coding, vision, and artifact generation models.",
        description: "Powerful open-weights AI assistant excelling in coding, math, multilingual tasks, and web search.",
        features: ["Strong coding and math reasoning", "Built-in web search and image understanding", "Supports dozens of global languages"],
        officialUrl: "https://chat.qwen.ai",
        trending: false
    },
    {
        id: "kimi-moonshot",
        name: "Kimi AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free long-context AI assistant capable of reading massive documents and searching the web.",
        description: "Long-context conversational AI designed for analyzing lengthy files, research papers, and web queries.",
        features: ["Ultra-long context document reading", "Live web search and summarization", "Clean web and mobile interface"],
        officialUrl: "https://kimi.ai",
        trending: false
    },
    {
        id: "huggingface-chat",
        name: "HuggingChat",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Completely free access to open-source models like Llama, Mistral, and Qwen.",
        description: "Open-source AI chat platform hosted by Hugging Face with web search and custom assistants.",
        features: ["Access top open-source LLMs for free", "Built-in web search toggle", "Community-built custom assistants"],
        officialUrl: "https://huggingface.co/chat",
        trending: false
    },
    {
        id: "character-ai",
        name: "Character.ai",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / c.ai+ ~$9.99/mo",
        freeLimit: "Free unlimited messaging with community-created AI characters and language tutors.",
        description: "Interactive AI platform for roleplay, creative storytelling, and practicing foreign languages with AI personas.",
        features: ["Millions of user-created AI personas", "Voice call feature with characters", "Great for language practice and creative writing"],
        officialUrl: "https://character.ai",
        trending: false
    },
    {
        id: "duckduckgo-ai-chat",
        name: "Duck.ai (DuckDuckGo)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Private)",
        freeLimit: "Free anonymized access to popular AI models without creating an account.",
        description: "Privacy-first AI chat portal by DuckDuckGo that anonymizes your prompts before sending them to models.",
        features: ["No account or login required", "IP address anonymized for privacy", "Choose between multiple popular models"],
        officialUrl: "https://duck.ai",
        trending: false
    },
    {
        id: "brave-leo",
        name: "Brave Leo AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$14.99/mo",
        freeLimit: "Built free into Brave Browser for summarizing webpages, PDFs, and YouTube videos.",
        description: "Privacy-focused browser AI assistant that summarizes active tabs and answers questions without logging chats.",
        features: ["Summarizes current webpage or YouTube video", "Zero chat logging or account needed", "Built right into Brave sidebar"],
        officialUrl: "https://brave.com/leo/",
        trending: false
    },
    {
        id: "consensus",
        name: "Consensus",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.99/mo",
        freeLimit: "Free unlimited standard searches across 200M+ peer-reviewed scientific research papers.",
        description: "Academic AI search engine that extracts evidence-backed answers directly from scientific studies.",
        features: ["Searches peer-reviewed scientific papers", "Consensus Meter shows yes/no evidence split", "Auto-generates APA/MLA citations"],
        officialUrl: "https://consensus.app",
        trending: false
    },
    {
        id: "elicit",
        name: "Elicit",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$10/mo",
        freeLimit: "Free signup grants 5,000 one-time credits for literature reviews and paper data extraction.",
        description: "AI research assistant that automates literature reviews and extracts findings from academic PDFs into tables.",
        features: ["Finds relevant papers without exact keyword matches", "Extracts methodology and sample size into columns", "Summarizes multiple papers at once"],
        officialUrl: "https://elicit.com",
        trending: false
    },
    {
        id: "scispace",
        name: "SciSpace",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$12/mo",
        freeLimit: "Free tier allows reading and asking AI Copilot questions on research papers with daily limits.",
        description: "AI research companion that explains complex scientific papers, math equations, and tables in simple language.",
        features: ["Highlight any equation or paragraph for instant explanation", "Literature review matrix builder", "Supports 75+ languages"],
        officialUrl: "https://typeset.io",
        trending: false
    },
    {
        id: "liner-ai",
        name: "Liner",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Essential ~$11.99/mo",
        freeLimit: "Free web search assistant and browser highlighter with daily AI Copilot queries.",
        description: "AI research workspace and web highlighter that provides line-by-line cited answers.",
        features: ["Line-by-line source citations", "Web and PDF text highlighter extension", "Mobile and desktop sync"],
        officialUrl: "https://getliner.com",
        trending: false
    },
    {
        id: "cohere-coral",
        name: "Cohere Coral",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Playground",
        freeLimit: "Free web playground access to Cohere's Command R+ enterprise reasoning and RAG models.",
        description: "Enterprise-grade AI assistant built for grounded document Q&A, summarization, and multilingual tasks.",
        features: ["Strong retrieval-augmented generation (RAG)", "Grounded citations from uploaded docs", "Supports 10+ major business languages"],
        officialUrl: "https://coral.cohere.com",
        trending: false
    },

    // --- Additional AI Image Generation & Editing (14) ---
    {
        id: "magnific-ai",
        name: "Magnific AI",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$39/mo)",
        freeLimit: "No free trial; paid subscription required for high-detail creative image upscaling.",
        description: "High-end AI image upscaler and enhancer that hallucinates realistic skin, fabric, and landscape details.",
        features: ["Creative upscaling up to 16x resolution", "Creativity and HDR detail sliders", "Relight and style transfer tools"],
        officialUrl: "https://magnific.ai",
        trending: false
    },
    {
        id: "krea-ai",
        name: "Krea AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$10/mo",
        freeLimit: "Free daily compute units for real-time canvas generation and image upscaling.",
        description: "Real-time AI creative suite where images generate instantaneously as you draw shapes or move sliders.",
        features: ["Instant real-time canvas generation", "AI image and video upscaler", "Logo illusions and pattern generator"],
        officialUrl: "https://www.krea.ai",
        trending: false
    },
    {
        id: "clipdrop",
        name: "Clipdrop",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9/mo",
        freeLimit: "Free tier includes watermarked or standard-resolution background removal, cleanup, and relighting.",
        description: "Suite of fast AI photo editing utilities including background remover, object cleanup, and image uncrop.",
        features: ["One-click background and object removal", "AI Relight and Uncrop canvas expansion", "Available on Web, iOS, and Android"],
        officialUrl: "https://clipdrop.co",
        trending: false
    },
    {
        id: "remove-bg",
        name: "remove.bg",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$9/mo",
        freeLimit: "Unlimited free preview downloads (up to 0.25 megapixels); HD downloads use paid credits.",
        description: "Fastest dedicated AI background removal tool for portraits, product photos, and graphic design.",
        features: ["5-second automatic background cutout", "Clean hair and edge detection", "Plugins for Photoshop, Figma, and Shopify"],
        officialUrl: "https://www.remove.bg",
        trending: false
    },
    {
        id: "photoroom",
        name: "Photoroom",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free plan includes background removal and basic templates with Photoroom watermark.",
        description: "AI product photography app that places e-commerce items into studio-lit scenes automatically.",
        features: ["AI studio backgrounds for product listings", "Batch background remover for sellers", "Magic Retouch object eraser"],
        officialUrl: "https://www.photoroom.com",
        trending: false
    },
    {
        id: "upscayl",
        name: "Upscayl",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Completely free and offline desktop app for Windows, macOS, and Linux with no limits.",
        description: "Free open-source AI image upscaler that sharpens blurry photos locally on your computer.",
        features: ["100% free with zero watermarks or credits", "Runs offline locally on your GPU", "Multiple AI upscaling models included"],
        officialUrl: "https://upscayl.org",
        trending: false
    },
    {
        id: "nightcafe",
        name: "NightCafe Studio",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$5.99/mo",
        freeLimit: "Free daily credits upon login plus unlimited free base model generations.",
        description: "Community-driven AI art generator offering Stable Diffusion, FLUX, and DALL-E models with daily challenges.",
        features: ["Earn free credits via daily check-ins and challenges", "Access multiple image models in one studio", "Active AI art community"],
        officialUrl: "https://creator.nightcafe.studio",
        trending: false
    },
    {
        id: "seaart-ai",
        name: "SeaArt AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$9.99/mo",
        freeLimit: "Free daily stamina credits for generating anime, realistic, and 3D illustrations.",
        description: "Versatile AI art generator featuring thousands of community LoRA styles, controlnets, and filters.",
        features: ["Huge library of fine-tuned art styles", "ControlNet pose and depth guidance", "Daily replenishing free stamina"],
        officialUrl: "https://www.seaart.ai",
        trending: false
    },
    {
        id: "civitai",
        name: "Civitai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Supporter ~$10/mo",
        freeLimit: "Free account earns daily Buzz credits to generate images or download open-source models.",
        description: "Largest open-source AI image model hub and online generator for Stable Diffusion and FLUX.",
        features: ["Download thousands of open-source checkpoints and LoRAs", "Browser-based image generator", "Active creator community and tutorials"],
        officialUrl: "https://civitai.com",
        trending: false
    },
    {
        id: "lexica",
        name: "Lexica",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$8/mo",
        freeLimit: "Free prompt search engine and limited initial image generations with Aperture model.",
        description: "AI image gallery and prompt search engine helping creators discover high-performing visual prompts.",
        features: ["Search millions of AI images with exact prompts", "Lexica Aperture photorealistic generator", "Clean, fast visual inspiration grid"],
        officialUrl: "https://lexica.art",
        trending: false
    },
    {
        id: "bing-image-creator",
        name: "Microsoft Designer (Image Creator)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free Microsoft account provides daily fast boosts for generating images and social graphics.",
        description: "Free AI graphic design and image generation tool by Microsoft for posters, invitations, and art.",
        features: ["Free high-quality image generation", "Auto-generates editable social media layouts", "Brand kit and background remover included"],
        officialUrl: "https://designer.microsoft.com",
        trending: false
    },
    {
        id: "cleanup-pictures",
        name: "Cleanup.pictures",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$3/mo",
        freeLimit: "Unlimited free object and blemish removal up to 720px resolution without signup.",
        description: "Simple brush-based AI retouching tool to erase unwanted people, text, or defects from photos.",
        features: ["No signup required for instant editing", "Fast brush-based object removal", "Great for cleaning up real estate and travel photos"],
        officialUrl: "https://cleanup.pictures",
        trending: false
    },
    {
        id: "fotor-ai",
        name: "Fotor AI Photo Editor",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.99/mo",
        freeLimit: "Free web photo editor with basic AI enhancement, filters, and limited AI art credits.",
        description: "Online photo editor combining one-tap AI photo enhancer, headshot generator, and collage tools.",
        features: ["One-tap photo quality enhancer", "AI headshot and avatar styles", "Browser-based collage and graphic templates"],
        officialUrl: "https://www.fotor.com",
        trending: false
    },
    {
        id: "pixelcut",
        name: "Pixelcut",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free background remover, magic eraser, and image upscaler on web and mobile.",
        description: "Mobile-first AI graphic design and product photo studio for creators and online sellers.",
        features: ["Fast background cutout and AI shadows", "AI image upscaler and uncrop", "iOS, Android, and Web apps"],
        officialUrl: "https://www.pixelcut.ai",
        trending: false
    },

    // --- Additional AI Video Generation & Editing (12) ---
    {
        id: "synthesia",
        name: "Synthesia",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$18/mo",
        freeLimit: "Free plan includes 3 minutes of AI avatar video per month with 9 stock avatars.",
        description: "Enterprise AI video platform turning training scripts into presenter-led videos in 140+ languages.",
        features: ["230+ diverse studio AI avatars", "140+ languages and realistic voiceovers", "Built-in screen recorder and slide importer"],
        officialUrl: "https://www.synthesia.io",
        trending: false
    },
    {
        id: "invideo-ai",
        name: "InVideo AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$25/mo",
        freeLimit: "Free plan grants 10 minutes/week of AI video generation with InVideo watermark.",
        description: "Generates complete YouTube videos, voiceovers, scripts, and stock footage from a single topic prompt.",
        features: ["Full script-to-video creation with voiceover", "Edit video scenes by typing text commands", "Stock media library included"],
        officialUrl: "https://invideo.io",
        trending: false
    },
    {
        id: "descript",
        name: "Descript",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Hobbyist ~$16/mo",
        freeLimit: "Free tier includes 1 hour of transcription and 720p watermarked video exports.",
        description: "Edit videos and podcasts as easily as editing a Word document by deleting words from the transcript.",
        features: ["Text-based video and audio editing", "One-click filler word ('um', 'uh') removal", "Studio Sound audio cleanup and Eye Contact fix"],
        officialUrl: "https://www.descript.com",
        trending: false
    },
    {
        id: "opus-clip",
        name: "OpusClip",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$15/mo",
        freeLimit: "Free plan processes 60 minutes of video per month into viral short clips with watermark.",
        description: "AI video repurposing tool that turns long YouTube podcasts into vertical Shorts and Reels with captions.",
        features: ["AI Virality Score ranks best moments", "Animated dynamic captions and auto-reframing", "Direct YouTube link import"],
        officialUrl: "https://www.opus.pro",
        trending: false
    },
    {
        id: "viggle-ai",
        name: "Viggle AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free tier offers daily credits for animating character images with dance or motion templates.",
        description: "Controllable AI character animation tool that transfers human motion onto any static character image.",
        features: ["Mix any character photo with motion templates", "Green screen background export", "Popular for memes and 3D character animation"],
        officialUrl: "https://viggle.ai",
        trending: false
    },
    {
        id: "pixverse",
        name: "PixVerse",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$10/mo",
        freeLimit: "Free daily credits on web and mobile for generating short AI video clips and effects.",
        description: "Fast AI video creation platform featuring viral transition effects, lip-sync, and keyframe controls.",
        features: ["Trending social video effects and transitions", "Image-to-video and character consistency", "Web, iOS, and Android apps"],
        officialUrl: "https://pixverse.ai",
        trending: false
    },
    {
        id: "vidu-ai",
        name: "Vidu AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$9.99/mo",
        freeLimit: "Free tier grants monthly credits for reference-to-video and anime/realistic clip generation.",
        description: "AI video studio specializing in multi-subject reference consistency and fast 4-to-8 second clip rendering.",
        features: ["Combine multiple character and object references", "Strong anime and cinematic realism", "Fast generation speed"],
        officialUrl: "https://www.vidu.com",
        trending: false
    },
    {
        id: "d-id",
        name: "D-ID",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Lite ~$5.90/mo",
        freeLimit: "Free 14-day trial includes 5 minutes of talking avatar video generation.",
        description: "Animates still portraits and avatars into speaking video presenters from text or uploaded audio.",
        features: ["Turn any portrait photo into a talking presenter", "Multi-language text-to-speech support", "Canva and PowerPoint integrations"],
        officialUrl: "https://www.d-id.com",
        trending: false
    },
    {
        id: "veed-io",
        name: "VEED.IO",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$12/mo",
        freeLimit: "Free browser video editor with auto-subtitles (under 10 mins) and 720p watermarked export.",
        description: "Browser-based video editor with AI auto-subtitles, dubbing, eye-contact correction, and background removal.",
        features: ["One-click auto-subtitles and translation", "AI Eye Contact correction for webcam videos", "Clean browser timeline editor"],
        officialUrl: "https://www.veed.io",
        trending: false
    },
    {
        id: "fliki",
        name: "Fliki",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$21/mo",
        freeLimit: "Free plan includes 5 minutes of credits per month for text-to-video with realistic AI voices.",
        description: "Converts blog posts and scripts into narrated videos with AI voiceovers and rich stock visuals.",
        features: ["2,000+ ultra-realistic voices in 75+ languages", "Blog-to-video URL converter", "Auto-synced subtitles and B-roll"],
        officialUrl: "https://fliki.ai",
        trending: false
    },
    {
        id: "kapwing-ai",
        name: "Kapwing AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$16/mo",
        freeLimit: "Free collaborative online editor allows 4-minute exports at 720p with watermark.",
        description: "Collaborative cloud video editor with AI Smart Cut silence removal, auto-subtitles, and script generator.",
        features: ["Smart Cut automatically removes awkward pauses", "Real-time team collaboration in browser", "Auto-resize for YouTube, TikTok, and Instagram"],
        officialUrl: "https://www.kapwing.com",
        trending: false
    },
    {
        id: "pictory",
        name: "Pictory",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$19/mo",
        freeLimit: "14-day free trial lets you create up to 3 video projects (up to 10 minutes each).",
        description: "AI video maker that extracts highlights from Zoom webinars and converts scripts into branded videos.",
        features: ["Script-to-video and article-to-video automation", "Auto-captioning and highlight reel creator", "Royalty-free music and footage included"],
        officialUrl: "https://pictory.ai",
        trending: false
    },

    // --- Additional AI Audio, Voice & Music (10) ---
    {
        id: "murf-ai",
        name: "Murf AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$19/mo",
        freeLimit: "Free plan includes 10 minutes of voice generation across 120+ voices (no downloads on free tier).",
        description: "Studio-grade AI voiceover generator for e-learning, presentations, commercials, and YouTube videos.",
        features: ["Pitch, speed, emphasis, and pause controls", "120+ voices across 20+ languages", "Sync voiceovers directly with slides and video"],
        officialUrl: "https://murf.ai",
        trending: false
    },
    {
        id: "speechify",
        name: "Speechify",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$11.58/mo",
        freeLimit: "Free tier reads PDFs, articles, and docs aloud using standard voices at up to 1x–1.5x speed.",
        description: "Text-to-speech reader that turns books, PDFs, and web articles into natural audio on desktop and mobile.",
        features: ["Listen to PDFs, Chrome tabs, and Kindle books", "OCR photo-to-audio scanning on mobile", "High-speed listening up to 4.5x"],
        officialUrl: "https://speechify.com",
        trending: false
    },
    {
        id: "aiva",
        name: "AIVA",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$11/mo",
        freeLimit: "Free plan allows 3 downloads per month (up to 3 minutes) with AIVA copyright attribution.",
        description: "AI music composer specializing in cinematic orchestral scores, game soundtracks, and ambient music.",
        features: ["250+ musical style presets", "Full MIDI and stem editing control", "Ideal for game devs and filmmakers"],
        officialUrl: "https://www.aiva.ai",
        trending: false
    },
    {
        id: "soundraw",
        name: "SOUNDRAW",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Creator ~$16.99/mo",
        freeLimit: "Free unlimited track generation and previewing; paid plan required to download royalty-free audio.",
        description: "Royalty-free AI background music generator where you customize energy levels per bar of the song.",
        features: ["Customize intro, chorus, and beat intensity", "100% copyright-safe for YouTube monetization", "Unlimited custom track variations"],
        officialUrl: "https://soundraw.io",
        trending: false
    },
    {
        id: "lalal-ai",
        name: "LALAL.AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Lite ~$18 one-time",
        freeLimit: "Free plan lets you split and preview up to 10 minutes of audio stems without downloading.",
        description: "High-precision AI vocal remover and stem splitter separating vocals, drums, bass, and guitar.",
        features: ["Extract clean vocals and instrumentals", "Echo and background noise cancellation", "Supports MP3, WAV, FLAC, and MP4"],
        officialUrl: "https://www.lalal.ai",
        trending: false
    },
    {
        id: "moises-ai",
        name: "Moises AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$3.99/mo",
        freeLimit: "Free tier includes 5 track uploads per month with vocal/instrument separation and chord detection.",
        description: "AI musician app for isolating instruments, detecting chords in real time, and changing song tempo/key.",
        features: ["Real-time chord detection and smart metronome", "Pitch changer and speed control for practice", "Available on iOS, Android, and Web"],
        officialUrl: "https://moises.ai",
        trending: false
    },
    {
        id: "krisp",
        name: "Krisp",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8/mo",
        freeLimit: "Free plan includes 60 minutes/day of AI noise cancellation plus unlimited meeting transcription.",
        description: "Real-time AI noise cancellation app that mutes background traffic, fans, and echoes on any call.",
        features: ["Two-way background noise and echo removal", "Works with Zoom, Meet, Teams, and Discord", "Built-in AI meeting note taker"],
        officialUrl: "https://krisp.ai",
        trending: false
    },
    {
        id: "play-ht",
        name: "PlayHT",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$31.20/mo",
        freeLimit: "Free plan provides 12,500 characters/month and 1 instant voice clone for non-commercial testing.",
        description: "Conversational AI voice generator offering low-latency speech synthesis and multi-voice podcast mode.",
        features: ["800+ natural AI voices across 140+ languages", "Multi-speaker dialogue mode", "Ultra-low latency voice API"],
        officialUrl: "https://play.ht",
        trending: false
    },
    {
        id: "podcastle",
        name: "Podcastle",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Essentials ~$11.99/mo",
        freeLimit: "Free plan includes unlimited audio recording, Magic Dust sound enhancer, and 3 hours of video.",
        description: "All-in-one AI podcast recording and editing studio with remote multi-track capture and voice cleanup.",
        features: ["Magic Dust one-click studio voice leveling", "Remote multi-track podcast recording", "AI silence removal and transcription"],
        officialUrl: "https://podcastle.ai",
        trending: false
    },
    {
        id: "riffusion",
        name: "Riffusion",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free web music studio for generating songs, vocals, and instrumentals from text prompts.",
        description: "Interactive AI music creation platform for generating custom songs, lyrics, and audio riffs.",
        features: ["Fast song and instrumental generation", "Custom lyrics and vibe controls", "Easy sharing and remixing"],
        officialUrl: "https://www.riffusion.com",
        trending: false
    }
);

// Refresh UI with all 106 tools
const totalBadge = document.getElementById("totalToolsBadge");
if (totalBadge) totalBadge.textContent = `${AI_TOOLS.length} Tools`;
renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 2: 50 NEW VERIFIED AI TOOLS (Auto-Appended -> Total 156 Tools) =====
AI_TOOLS.push(
    // --- Additional AI Coding & Developer Tools (17) ---
    {
        id: "amazon-q-developer",
        name: "Amazon Q Developer",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19/mo",
        freeLimit: "Free tier includes monthly code suggestions and AWS chat queries inside VS Code and JetBrains.",
        description: "AWS-backed AI coding assistant for code generation, security scanning, and cloud architecture help.",
        features: ["Inline code completions and chat in IDEs", "Built-in code security vulnerability scans", "Deep AWS cloud troubleshooting"],
        officialUrl: "https://aws.amazon.com/q/developer/",
        trending: false
    },
    {
        id: "jetbrains-ai",
        name: "JetBrains AI Assistant",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$10/mo",
        freeLimit: "Free plan includes unlimited local code completion and limited cloud AI credits in IntelliJ/PyCharm.",
        description: "Deeply integrated AI assistant across IntelliJ IDEA, PyCharm, WebStorm, and Android Studio.",
        features: ["Context-aware refactoring inside JetBrains IDEs", "One-click commit message and unit test generation", "Multi-file Junie coding agent support"],
        officialUrl: "https://www.jetbrains.com/ai/",
        trending: false
    },
    {
        id: "sourcegraph-cody",
        name: "Sourcegraph Cody",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9/mo",
        freeLimit: "Free tier grants autocomplete and monthly chat prompts with multi-repo codebase context.",
        description: "AI coding assistant powered by Sourcegraph's code graph to answer questions across large repositories.",
        features: ["Understands large multi-file repositories", "Choose between Claude, GPT, and Gemini models", "Works in VS Code and JetBrains"],
        officialUrl: "https://sourcegraph.com/cody",
        trending: false
    },
    {
        id: "continue-dev",
        name: "Continue",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source VS Code and JetBrains extension; connect your own API keys or local Ollama models.",
        description: "Open-source AI code assistant letting developers connect any LLM or run models locally with full privacy.",
        features: ["100% open-source IDE extension", "Works with local models via Ollama", "Custom slash commands and context providers"],
        officialUrl: "https://www.continue.dev",
        trending: false
    },
    {
        id: "cline",
        name: "Cline",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free Extension (BYOK)",
        freeLimit: "Free open-source VS Code autonomous coding agent; pay only for your chosen API provider usage.",
        description: "Autonomous coding agent inside VS Code that creates/edits files, runs terminal commands, and tests in browser.",
        features: ["Step-by-step approval for every file edit and command", "Supports OpenRouter, Anthropic, OpenAI, and local models", "Browser automation for testing web UI"],
        officialUrl: "https://cline.bot",
        trending: false
    },
    {
        id: "aider",
        name: "Aider",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source CLI)",
        freeLimit: "Free open-source command-line AI pair programmer; bring your own API key or free DeepSeek/Gemini tiers.",
        description: "Terminal-based AI pair programming tool that edits multiple files and auto-commits changes cleanly to Git.",
        features: ["Automatic clean Git commits for every change", "Maps entire codebase structure automatically", "Works with almost every LLM API"],
        officialUrl: "https://aider.chat",
        trending: false
    },
    {
        id: "firebase-studio",
        name: "Firebase Studio (Project IDX)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free cloud-based AI workspace by Google for building, previewing, and deploying full-stack apps.",
        description: "Google's cloud development environment with Gemini AI agents, emulators, and one-click Firebase hosting.",
        features: ["Full cloud IDE in browser with zero local setup", "Gemini app prototyping agent", "Built-in Android/Web previews and Firebase deploy"],
        officialUrl: "https://firebase.studio",
        trending: false
    },
    {
        id: "trae-ai",
        name: "Trae IDE",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free adaptive AI IDE with Builder mode and chat assistance.",
        description: "AI-native code editor featuring Builder mode to scaffold and modify multi-file projects from prompts.",
        features: ["Builder mode generates complete project files", "VS Code extension and settings compatibility", "Inline diff previews"],
        officialUrl: "https://www.trae.ai",
        trending: false
    },
    {
        id: "blackbox-ai",
        name: "Blackbox AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$7.99/mo",
        freeLimit: "Free web chat, VS Code extension, and code extraction from videos/images.",
        description: "AI coding companion featuring real-time code search, repo chat, and image-to-code conversion.",
        features: ["Convert screenshots of UI into HTML/React code", "VS Code extension and web builder", "Real-time developer search"],
        officialUrl: "https://www.blackbox.ai",
        trending: false
    },
    {
        id: "pieces-app",
        name: "Pieces for Developers",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free desktop copilot with on-device memory and local LLM support.",
        description: "AI developer productivity tool that saves code snippets and remembers your workflow context across apps.",
        features: ["Long-term memory across browser, IDE, and terminal", "Run local offline LLMs or cloud models", "Automatic snippet tagging and enrichment"],
        officialUrl: "https://pieces.app",
        trending: false
    },
    {
        id: "qodo-codium",
        name: "Qodo (CodiumAI)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Teams ~$19/mo",
        freeLimit: "Free Developer plan includes test generation and AI code reviews inside VS Code and JetBrains.",
        description: "AI code integrity tool that analyzes functions and generates meaningful edge-case unit tests automatically.",
        features: ["Automated unit test suite generation", "AI pull-request review agent", "Finds hidden edge cases before deployment"],
        officialUrl: "https://www.qodo.ai",
        trending: false
    },
    {
        id: "coderabbit",
        name: "CodeRabbit",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Open Source / Pro ~$12/mo",
        freeLimit: "Completely free AI pull-request reviews on all public GitHub/GitLab repositories.",
        description: "Automated AI code reviewer that posts line-by-line bug fixes and summaries on every GitHub pull request.",
        features: ["Line-by-line pull request code review", "One-click commit suggestions on GitHub", "Free forever for public repositories"],
        officialUrl: "https://www.coderabbit.ai",
        trending: false
    },
    {
        id: "warp-terminal",
        name: "Warp Terminal",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan includes modern terminal features plus monthly AI command lookups and debugging.",
        description: "Modern AI-powered terminal that translates plain English into shell commands and debugs CLI errors.",
        features: ["Type '#' in terminal to ask AI for any Git/Linux command", "IDE-style text editing inside terminal", "Available on macOS, Linux, and Windows"],
        officialUrl: "https://www.warp.dev",
        trending: false
    },
    {
        id: "supabase-ai",
        name: "Supabase SQL Assistant",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier",
        freeLimit: "Included free inside Supabase's free database tier for generating SQL schemas and policies.",
        description: "Built-in AI database assistant that writes PostgreSQL queries, RLS security policies, and schemas.",
        features: ["Natural language to PostgreSQL query generator", "Writes Row-Level Security (RLS) rules", "Explains and optimizes slow queries"],
        officialUrl: "https://supabase.com",
        trending: false
    },
    {
        id: "locofy-ai",
        name: "Locofy.ai",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Beta / Paid plans",
        freeLimit: "Free tier lets designers convert Figma screens into responsive React, HTML/CSS, and Next.js code.",
        description: "Frontend AI tool that converts Figma and Adobe XD designs into clean, componentized frontend code.",
        features: ["Figma to React, Next.js, Vue, and HTML/CSS", "Auto-responsive flexbox layouts", "GitHub export and live preview"],
        officialUrl: "https://www.locofy.ai",
        trending: false
    },
    {
        id: "galileo-ai",
        name: "Galileo AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$19/mo",
        freeLimit: "Free plan grants initial credits to generate editable UI designs from text prompts.",
        description: "Generative UI design platform that creates multi-screen mobile and web interfaces exportable to Figma.",
        features: ["Text-to-UI and image-to-UI generation", "Direct copy-paste into Figma layers", "Generates cohesive color and typography systems"],
        officialUrl: "https://www.usegalileo.ai",
        trending: false
    },
    {
        id: "relume-ai",
        name: "Relume AI Site Builder",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$18/mo",
        freeLimit: "Free plan allows building 1 full website sitemap and wireframe exportable to Figma or Webflow.",
        description: "AI website planner that generates complete sitemaps, wireframes, and copy in minutes.",
        features: ["Instant sitemap and wireframe generation", "1,000+ responsive component library", "Exports to Figma, Webflow, and React"],
        officialUrl: "https://www.relume.io",
        trending: false
    },

    // --- Additional AI Writing, SEO & Content Tools (16) ---
    {
        id: "wordtune",
        name: "Wordtune",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Advanced ~$6.99/mo",
        freeLimit: "Free plan provides 10 daily sentence rewrites and AI summaries.",
        description: "AI writing companion that rephrases sentences to sound more casual, formal, concise, or persuasive.",
        features: ["Instant sentence tone and length rewrites", "Summarizes long articles and YouTube videos", "Chrome extension and web editor"],
        officialUrl: "https://www.wordtune.com",
        trending: false
    },
    {
        id: "hemingway-editor",
        name: "Hemingway Editor Plus",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Classic / Plus ~$8.33/mo",
        freeLimit: "Classic readability highlighter is 100% free forever; AI rewrite credits include a free trial.",
        description: "Distraction-free writing editor that highlights complex sentences, passive voice, and readability grade.",
        features: ["Color-coded readability and passive voice highlights", "AI sentence simplification assistant", "Clean formatting and WordPress export"],
        officialUrl: "https://hemingwayapp.com",
        trending: false
    },
    {
        id: "surfer-seo",
        name: "Surfer SEO",
        category: "AI Writing",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$79/mo)",
        freeLimit: "No permanent free plan; offers a 7-day money-back guarantee on SEO content optimization plans.",
        description: "Data-driven SEO content editor that scores articles against top Google search competitors in real time.",
        features: ["Real-time Content Score and NLP keyword suggestions", "Surfer AI full article generator", "Google Docs and WordPress integrations"],
        officialUrl: "https://surferseo.com",
        trending: false
    },
    {
        id: "frase-io",
        name: "Frase",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Solo ~$15/mo",
        freeLimit: "Free trial lets you test SERP research briefs and SEO content optimization on 1 document.",
        description: "SEO research and AI writing tool that analyzes top search results to build structured article outlines.",
        features: ["Automated SERP competitor outline builder", "Topic gap and keyword optimization score", "AI draft writer"],
        officialUrl: "https://www.frase.io",
        trending: false
    },
    {
        id: "anyword",
        name: "Anyword",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$39/mo",
        freeLimit: "7-day free trial with predictive performance scoring for ad copy, landing pages, and emails.",
        description: "Performance copywriting AI that predicts which ad headline or email subject line will convert best.",
        features: ["Predictive Engagement Score before publishing ads", "Custom brand voice training", "Templates for Meta, Google Ads, and LinkedIn"],
        officialUrl: "https://www.anyword.com",
        trending: false
    },
    {
        id: "sudowrite",
        name: "Sudowrite",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Hobby ~$10/mo",
        freeLimit: "Free trial includes starter credits to test story plotting, character arcs, and sensory descriptions.",
        description: "AI writing partner built specifically for fiction authors, novelists, and screenwriters.",
        features: ["Story Engine for chapters, plot beats, and characters", "Describe tool enriches sensory details", "Brainstorming and rewrite tools for fiction"],
        officialUrl: "https://www.sudowrite.com",
        trending: false
    },
    {
        id: "novelai",
        name: "NovelAI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Tablet ~$10/mo",
        freeLimit: "Free trial lets you test AI storytelling and text adventure modes without an account.",
        description: "AI-assisted creative writing and storytelling sandbox with customizable Lorebook worldbuilding.",
        features: ["Lorebook tracks characters, places, and story rules", "Encrypted private story storage", "Built-in anime-style illustration generator"],
        officialUrl: "https://novelai.net",
        trending: false
    },
    {
        id: "jenni-ai",
        name: "Jenni AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Unlimited ~$12/mo",
        freeLimit: "Free plan provides 200 AI words per day with real academic in-text citations.",
        description: "Academic AI writing assistant that helps students and researchers draft essays with APA/MLA citations.",
        features: ["Auto-completes academic paragraphs sentence by sentence", "Generates real APA, MLA, IEEE, and Harvard citations", "Upload PDFs to cite your own sources"],
        officialUrl: "https://jenni.ai",
        trending: false
    },
    {
        id: "languagetool",
        name: "LanguageTool",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$4.99/mo",
        freeLimit: "Free grammar, spelling, and punctuation checker across 30+ languages with browser extensions.",
        description: "Multilingual AI grammar and style checker supporting English, Hindi, Spanish, German, French, and more.",
        features: ["Checks grammar and style in 30+ languages", "AI sentence rephrasing tool", "Extensions for Chrome, Edge, Docs, and Word"],
        officialUrl: "https://languagetool.org",
        trending: false
    },
    {
        id: "prowritingaid",
        name: "ProWritingAid",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$10/mo",
        freeLimit: "Free plan analyzes up to 500 words at a time with grammar, style, and readability reports.",
        description: "In-depth writing coach and style editor providing 25+ reports on pacing, dialogue, and overused words.",
        features: ["25+ detailed writing style and structure reports", "AI Sparks for rephrasing and expanding text", "Integrates with Scrivener, Word, and Google Docs"],
        officialUrl: "https://prowritingaid.com",
        trending: false
    },
    {
        id: "scalenut",
        name: "Scalenut",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Essential ~$19/mo",
        freeLimit: "7-day free trial includes Cruise Mode SEO blog writer and keyword planner.",
        description: "AI SEO and content marketing platform that takes a keyword from research to ranked blog draft.",
        features: ["Cruise Mode generates SEO blog drafts in 5 minutes", "Topic cluster and keyword planner", "Real-time NLP optimization"],
        officialUrl: "https://www.scalenut.com",
        trending: false
    },
    {
        id: "hyperwrite",
        name: "HyperWrite",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$19.99/mo",
        freeLimit: "Free tier offers limited monthly AI writing generations and Chrome extension assistance.",
        description: "Personal AI writing assistant and browser agent that helps draft emails, essays, and research.",
        features: ["Hundreds of specialized writing tools", "Flexible AutoWrite and Rewrite modes", "Chrome extension works on any website"],
        officialUrl: "https://www.hyperwriteai.com",
        trending: false
    },
    {
        id: "simplified-ai",
        name: "Simplified AI Writer",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free forever plan includes basic AI copywriting templates and social media scheduling.",
        description: "All-in-one content creation app combining AI copywriting, graphic templates, and social scheduling.",
        features: ["80+ AI templates for blogs, ads, and captions", "Built-in graphic design and social scheduler", "Team workspace collaboration"],
        officialUrl: "https://simplified.com",
        trending: false
    },
    {
        id: "grammar-check-sapling",
        name: "Sapling AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$25/mo",
        freeLimit: "Free Chrome extension for grammar checking and AI detector tools.",
        description: "AI writing assistant and autocomplete tool designed for customer support and sales teams.",
        features: ["Real-time grammar and autocomplete in CRM/email", "Free AI content detector utility", "Snippet library for fast replies"],
        officialUrl: "https://sapling.ai",
        trending: false
    },
    {
        id: "gptzero",
        name: "GPTZero",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Essential ~$8.33/mo",
        freeLimit: "Free plan allows scanning up to 10,000 words per month for AI-generated text detection.",
        description: "AI text detector and writing feedback tool used by educators and editors to check sentence-level AI probability.",
        features: ["Sentence-by-sentence AI detection highlights", "Chrome extension for Google Docs", "Batch file upload scanning"],
        officialUrl: "https://gptzero.me",
        trending: false
    },
    {
        id: "bearly-ai",
        name: "Bearly AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free tier grants daily credits for summarizing articles, PDFs, and drafting notes.",
        description: "Desktop shortcut app for instant reading summaries, grammar fixes, and multi-model AI writing.",
        features: ["Global keyboard shortcut on Windows and Mac", "Instant article and PDF executive summaries", "Access multiple AI models in one app"],
        officialUrl: "https://bearly.ai",
        trending: false
    },

    // --- Additional AI Productivity, Automation & Design (17) ---
    {
        id: "n8n",
        name: "n8n",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (Self-Hosted) / Cloud ~$20/mo",
        freeLimit: "100% free and unlimited when self-hosted; 14-day free trial on n8n Cloud.",
        description: "Visual workflow automation platform with native AI agent nodes to connect apps, APIs, and LLMs.",
        features: ["Build custom AI agents with LangChain nodes", "400+ app integrations (Gmail, Sheets, Slack, Telegram)", "Self-host for free with unlimited executions"],
        officialUrl: "https://n8n.io",
        trending: false
    },
    {
        id: "zapier-ai",
        name: "Zapier Central & AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19.99/mo",
        freeLimit: "Free plan includes 100 tasks/month and basic AI workflow generation across 7,000+ apps.",
        description: "No-code automation platform with AI bots that trigger actions across Gmail, Slack, Notion, and Sheets.",
        features: ["Connects 7,000+ web apps without code", "Build custom AI bots trained on your spreadsheets", "Natural language workflow builder"],
        officialUrl: "https://zapier.com/ai",
        trending: false
    },
    {
        id: "make-com",
        name: "Make (Integromat)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Core ~$9/mo",
        freeLimit: "Free plan includes 1,000 operations per month with visual drag-and-drop AI scenario builder.",
        description: "Visual automation canvas for connecting OpenAI, Claude, and Gemini APIs with business apps.",
        features: ["Visual flowchart-style automation builder", "1,000 free monthly operations", "Native OpenAI, Anthropic, and Google AI modules"],
        officialUrl: "https://www.make.com",
        trending: false
    },
    {
        id: "fireflies-ai",
        name: "Fireflies.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free plan offers unlimited transcription on calls with 800 minutes of storage per seat.",
        description: "AI meeting recorder and note-taker that transcribes, summarizes, and searches voice conversations.",
        features: ["Auto-joins Google Meet, Zoom, and MS Teams", "AI action items, sentiment, and topic trackers", "AskFred AI assistant answers questions about past meetings"],
        officialUrl: "https://fireflies.ai",
        trending: false
    },
    {
        id: "tldv",
        name: "tl;dv",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$18/mo",
        freeLimit: "Free forever plan includes unlimited Zoom and Google Meet recordings and transcriptions.",
        description: "AI meeting recorder that creates timestamped highlights and multi-meeting summaries across 30+ languages.",
        features: ["Unlimited free meeting recordings on Zoom & Meet", "AI summaries in 30+ languages including Hindi", "Share video clips of key meeting moments"],
        officialUrl: "https://tldv.io",
        trending: false
    },
    {
        id: "fathom-video",
        name: "Fathom AI Notetaker",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Forever / Premium ~$15/mo",
        freeLimit: "Free plan offers unlimited recordings, transcriptions, and basic AI summaries.",
        description: "Fast AI meeting assistant that generates structured call summaries within 30 seconds of hanging up.",
        features: ["Unlimited free call recordings and transcripts", "Instant copy-paste summaries to Notion or Google Docs", "Works with Zoom, Google Meet, and Teams"],
        officialUrl: "https://fathom.video",
        trending: false
    },
    {
        id: "reclaim-ai",
        name: "Reclaim.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$8/mo",
        freeLimit: "Free Lite plan auto-schedules habits, tasks, and focus time on 1 Google Calendar.",
        description: "Smart AI calendar assistant that automatically blocks focus time and reschedules tasks around meetings.",
        features: ["Defends daily deep-work focus blocks automatically", "Smart habit and task time-blocking", "Syncs with Google Calendar, Todoist, and Asana"],
        officialUrl: "https://reclaim.ai",
        trending: false
    },
    {
        id: "motion-app",
        name: "Motion",
        category: "AI Productivity & Design",
        hasFreePlan: false,
        pricingLabel: "Paid (7-Day Free Trial)",
        freeLimit: "7-day free trial; paid plans start around $19/month (billed annually) for AI calendar scheduling.",
        description: "AI calendar and project manager that builds your daily schedule automatically based on task deadlines.",
        features: ["Auto-prioritizes and reschedules tasks when meetings shift", "Combines calendar, to-do list, and project management", "Meeting booking links built in"],
        officialUrl: "https://www.usemotion.com",
        trending: false
    },
    {
        id: "mem-ai",
        name: "Mem",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.33/mo",
        freeLimit: "Free tier lets you capture notes and search them with AI organization.",
        description: "Self-organizing AI note-taking app that links related ideas and surfaces relevant notes automatically.",
        features: ["Zero-folder AI note organization", "Chat with your personal knowledge base", "Fast capture from web and mobile"],
        officialUrl: "https://get.mem.ai",
        trending: false
    },
    {
        id: "taskade",
        name: "Taskade",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8/mo",
        freeLimit: "Free plan includes AI task outlines, mind maps, and custom AI agents with monthly credits.",
        description: "Collaborative workspace combining AI agents, mind maps, task lists, and real-time team chat.",
        features: ["Switch between list, board, and mind-map views", "Build custom AI agents for research and planning", "Available on Web, Desktop, iOS, and Android"],
        officialUrl: "https://www.taskade.com",
        trending: false
    },
    {
        id: "chatpdf",
        name: "ChatPDF",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$15/mo",
        freeLimit: "Free tier lets you upload 2 PDFs per day (up to 120 pages each) and ask questions with page citations.",
        description: "Instant AI PDF reader that lets students and researchers chat with textbooks, contracts, and papers.",
        features: ["Clickable citations jump straight to the exact PDF page", "Supports PDFs in any language", "No signup required to test"],
        officialUrl: "https://www.chatpdf.com",
        trending: false
    },
    {
        id: "humata-ai",
        name: "Humata AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Student ~$1.99/mo",
        freeLimit: "Free plan allows analyzing up to 60 PDF pages with highlighted citation answers.",
        description: "AI document assistant that summarizes technical papers and highlights exact source paragraphs.",
        features: ["Highlighted source verification in documents", "Compare answers across multiple uploaded files", "Affordable student pricing tier"],
        officialUrl: "https://www.humata.ai",
        trending: false
    },
    {
        id: "slidesai",
        name: "SlidesAI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.33/mo",
        freeLimit: "Free Basic plan generates 3 presentations per month directly inside Google Slides.",
        description: "Google Slides add-on that transforms long text or notes into formatted presentation slides.",
        features: ["Works natively inside Google Slides", "Supports 100+ languages", "Auto-suggests layouts and icons"],
        officialUrl: "https://www.slidesai.io",
        trending: false
    },
    {
        id: "pitch-ai",
        name: "Pitch",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$17/mo",
        freeLimit: "Free plan includes unlimited presentations and AI pitch deck generation.",
        description: "Collaborative presentation platform with an AI deck generator built for startups and sales teams.",
        features: ["Generate editable startup pitch decks in seconds", "Real-time team collaboration and analytics", "Exports to PowerPoint and PDF"],
        officialUrl: "https://pitch.com",
        trending: false
    },
    {
        id: "whimsical-ai",
        name: "Whimsical AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free Starter workspace includes AI mind maps, flowcharts, and wireframes with 100 AI actions.",
        description: "Visual thinking workspace that uses AI to generate mind maps, flowcharts, and sequence diagrams.",
        features: ["One-click AI mind-map expansion", "Instant flowchart and wireframe creation", "Clean, fast multiplayer canvas"],
        officialUrl: "https://whimsical.com",
        trending: false
    },
    {
        id: "miro-ai",
        name: "Miro AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$8/mo",
        freeLimit: "Free plan includes 3 editable infinite whiteboards with AI sticky-note clustering and diagrams.",
        description: "Infinite collaborative whiteboard with AI tools to group sticky notes, generate diagrams, and summarize boards.",
        features: ["AI clusters hundreds of brainstorming sticky notes by theme", "Generate flowcharts and mind maps from prompts", "Infinite collaborative canvas"],
        officialUrl: "https://miro.com/ai/",
        trending: false
    },
    {
        id: "goblin-tools",
        name: "Goblin.tools",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "100% Free (Web)",
        freeLimit: "Completely free on the web with Magic ToDo task breakdown, Formalizer, and Tone Judge.",
        description: "Collection of simple, free AI micro-tools designed to break overwhelming tasks into tiny actionable steps.",
        features: ["Magic ToDo breaks big goals into step-by-step checklists", "Tone Judge checks how your message sounds", "100% free web app with zero ads"],
        officialUrl: "https://goblin.tools",
        trending: false
    }
);

// Refresh UI with all 156 verified tools!
const finalTotalBadge = document.getElementById("totalToolsBadge");
if (finalTotalBadge) finalTotalBadge.textContent = `${AI_TOOLS.length} Tools`;
renderMyToolsDock();
renderDirectory();
initCompareSelectors();// Auto-update all "56" text labels on page to 156
document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace("56", AI_TOOLS.length);
});// ===== BATCH 3: 50 NEW VERIFIED AI TOOLS (Tools #157 to #206) =====
AI_TOOLS.push(
    // --- Additional AI Chatbots, Agents & Search (14) ---
    {
        id: "manus-ai",
        name: "Manus AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$19/mo",
        freeLimit: "Free daily task credits to run autonomous multi-step web research and file creation.",
        description: "Autonomous general AI agent capable of browsing websites, analyzing data, and building reports end-to-end.",
        features: ["Autonomous multi-step web browsing and execution", "Generates spreadsheets, websites, and research reports", "Cloud sandbox environment"],
        officialUrl: "https://manus.im",
        trending: false
    },
    {
        id: "genspark-ai",
        name: "Genspark",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$24.99/mo",
        freeLimit: "Free daily credits for AI Sparkpages, Super Agent tasks, and multi-model answers.",
        description: "AI search and workspace agent that synthesizes live web sources into custom Sparkpage briefs.",
        features: ["Generates custom Sparkpage research summaries", "Mixture-of-Agents cross-checking", "AI Slides and Sheets generation"],
        officialUrl: "https://www.genspark.ai",
        trending: false
    },
    {
        id: "felo-ai",
        name: "Felo Search",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$14.99/mo",
        freeLimit: "Free real-time multilingual AI search with mind-map generation and standard model queries.",
        description: "Multilingual AI search engine that searches global sources in any language and turns answers into mind maps.",
        features: ["Searches non-English sources and translates answers", "One-click mind map and presentation export", "Academic and social search modes"],
        officialUrl: "https://felo.ai",
        trending: false
    },
    {
        id: "andi-search",
        name: "Andi Search",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free, ad-free conversational search assistant with no login required.",
        description: "Clean, privacy-focused AI search engine combining chatbot answers with visual link cards.",
        features: ["Zero ads and zero tracking", "Instant visual summaries of articles", "No account needed"],
        officialUrl: "https://andisearch.com",
        trending: false
    },
    {
        id: "exa-websets",
        name: "Exa AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro plans",
        freeLimit: "Free web search playground and Websets trial for finding exact companies, papers, and people.",
        description: "Neural semantic search engine built to find exact web entities, startups, and research papers.",
        features: ["Meaning-based neural web search", "Websets table builder for lead and research lists", "Developer search API"],
        officialUrl: "https://exa.ai",
        trending: false
    },
    {
        id: "notebook-julius",
        name: "Julius AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$20/mo",
        freeLimit: "Free plan includes 15 monthly AI data analysis messages for CSV, Excel, and Python charts.",
        description: "AI data analyst that turns uploaded Excel/CSV files into clean charts, statistical tests, and forecasts.",
        features: ["Instant charts and graphs from spreadsheets", "Runs Python and R analysis automatically", "Exports cleaned datasets and PNG charts"],
        officialUrl: "https://julius.ai",
        trending: false
    },
    {
        id: "wolfram-alpha",
        name: "Wolfram|Alpha",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$5/mo",
        freeLimit: "Free computational knowledge engine for math, physics, chemistry, and data queries.",
        description: "Computational intelligence engine delivering exact step-by-step math, science, and engineering calculations.",
        features: ["Exact symbolic math and calculus solver", "Verified scientific and financial datasets", "Step-by-step solution breakdowns (Pro)"],
        officialUrl: "https://www.wolframalpha.com",
        trending: false
    },
    {
        id: "photomath",
        name: "Photomath",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$9.99/mo",
        freeLimit: "Free iOS and Android camera math solver with step-by-step explanations for core problems.",
        description: "Mobile AI math tutor that scans handwritten or printed equations and explains every solving step.",
        features: ["Camera scan for handwritten math problems", "Multiple solving methods explained clearly", "Interactive graphing calculator"],
        officialUrl: "https://photomath.com",
        trending: false
    },
    {
        id: "socratic-google",
        name: "Google Socratic",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free mobile learning app powered by Google AI for students.",
        description: "Student homework companion that explains science, math, literature, and history concepts visually.",
        features: ["Photo and voice question lookup", "Curated visual concept guides", "100% free with no subscriptions"],
        officialUrl: "https://socratic.org",
        trending: false
    },
    {
        id: "grok-grokipedia",
        name: "Kagi Assistant",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$5/mo",
        freeLimit: "100 free ad-free searches on signup; paid plans unlock multi-model AI assistant and FastGPT.",
        description: "Ad-free, privacy-respecting search and AI assistant offering FastGPT and document summarizer tools.",
        features: ["Zero ads or sponsored search results", "Universal Summarizer for long articles and PDFs", "Access multiple LLMs in one clean UI"],
        officialUrl: "https://kagi.com",
        trending: false
    },
    {
        id: "openrouter-chat",
        name: "OpenRouter",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Models / Pay-Per-Use",
        freeLimit: "Offers dozens of ':free' AI models in its web chat room with zero credit card required.",
        description: "Unified AI model gateway and chat room letting you test 200+ open and frontier models side-by-side.",
        features: ["Free tier models available right in browser chat", "Compare responses from multiple models simultaneously", "Single API key for 200+ LLMs"],
        officialUrl: "https://openrouter.ai",
        trending: false
    },
    {
        id: "groq-chat",
        name: "GroqCloud Playground",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier",
        freeLimit: "Free developer and web playground powered by LPU chips for near-instant AI responses.",
        description: "Ultra-low-latency AI inference platform running Llama, DeepSeek, and Whisper at hundreds of tokens/sec.",
        features: ["Near-instantaneous text and voice transcription", "Free web chat playground", "Fastest open-model inference speeds"],
        officialUrl: "https://groq.com",
        trending: false
    },
    {
        id: "together-ai",
        name: "Together AI Chat",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Playground / API Credits",
        freeLimit: "Free web chat access to open-source Llama, Qwen, and DeepSeek models.",
        description: "Open-source AI cloud platform providing fast chat and image generation playgrounds.",
        features: ["Test leading open-weights models in browser", "Fast inference and code generation", "Developer API credits on signup"],
        officialUrl: "https://www.together.ai",
        trending: false
    },
    {
        id: "venice-ai",
        name: "Venice.ai",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$18/mo",
        freeLimit: "Free tier lets you chat and generate images without creating an account, storing history locally.",
        description: "Privacy-first, uncensored open-source AI assistant that stores all conversations locally in your browser.",
        features: ["No account required for basic chat", "Zero server-side conversation logging", "Text, code, and image generation in one interface"],
        officialUrl: "https://venice.ai",
        trending: false
    },

    // --- Additional AI Image Generation & Design (14) ---
    {
        id: "tensor-art",
        name: "Tensor.Art",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free plan grants 100 daily credits (resets every 24 hours) for online model generation.",
        description: "Online AI image generator and model hosting hub with daily free credits and LoRA mixing.",
        features: ["100 free daily generation credits", "Thousands of community checkpoints and LoRAs", "ControlNet and upscaling built in"],
        officialUrl: "https://tensor.art",
        trending: false
    },
    {
        id: "dzine-stylar",
        name: "Dzine (Stylar AI)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Beginner ~$8.99/mo",
        freeLimit: "Free tier offers daily credits for layered AI image composition and style transfer.",
        description: "Controllable AI graphic design tool with layer-based editing, face swap, and product mockups.",
        features: ["Layer-by-layer canvas control over AI elements", "Consistent character and style transfer", "One-click text effects and logo stylizer"],
        officialUrl: "https://www.dzine.ai",
        trending: false
    },
    {
        id: "piclumen",
        name: "PicLumen",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free online AI image generator with realistic, anime, and line-art models.",
        description: "Fast, accessible AI art generator offering background removal, upscaling, and multiple art styles.",
        features: ["Free text-to-image and image-to-image", "Built-in background remover and upscaler", "Supports FLUX and anime models"],
        officialUrl: "https://www.piclumen.com",
        trending: false
    },
    {
        id: "getimg-ai",
        name: "getimg.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$12/mo",
        freeLimit: "Free plan includes 100 monthly image credits across FLUX and Stable Diffusion tools.",
        description: "All-in-one AI creative suite for image generation, outpainting, custom model training, and image-to-video.",
        features: ["Infinite canvas outpainting editor", "Train custom DreamBooth style models", "Fast batch image generation"],
        officialUrl: "https://getimg.ai",
        trending: false
    },
    {
        id: "artbreeder",
        name: "Artbreeder",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$8.99/mo",
        freeLimit: "Free tier includes monthly credits for mixing portraits, landscapes, and collage shapes.",
        description: "Collaborative AI art platform where users blend images and adjust gene sliders for characters and worlds.",
        features: ["Mixer tool blends multiple images smoothly", "Poser and Collage shape-to-image tools", "Great for character portraits and concept art"],
        officialUrl: "https://www.artbreeder.com",
        trending: false
    },
    {
        id: "magnific-headshot",
        name: "Remini AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (Ad-Supported) / Pro ~$9.99/wk",
        freeLimit: "Free mobile app lets you unblur and enhance old low-res photos with ads.",
        description: "Popular AI photo enhancer that restores blurry, pixelated, or vintage portraits into sharp HD.",
        features: ["Restores old and blurry family photos", "AI portrait and professional headshot filters", "Available on iOS, Android, and Web"],
        officialUrl: "https://remini.ai",
        trending: false
    },
    {
        id: "vanceai",
        name: "VanceAI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid from ~$4.95",
        freeLimit: "Free signup grants 3 image processing credits for upscaling, denoising, and sharpening.",
        description: "Automated AI photo enhancement suite for sharpening, colorizing black-and-white photos, and upscaling.",
        features: ["AI photo colorizer and old photo restoration", "Noise reduction and motion blur sharpening", "Batch image processing"],
        officialUrl: "https://vanceai.com",
        trending: false
    },
    {
        id: "lets-enhance",
        name: "Let's Enhance",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid from ~$9/mo",
        freeLimit: "Free account includes 10 complimentary credits to upscale images up to 16x without losing quality.",
        description: "AI image upscaler and print-resolution enhancer for e-commerce, real estate, and digital artists.",
        features: ["Upscales images up to 16x for high-DPI printing", "Fixes JPEG compression artifacts automatically", "Batch e-commerce photo enhancement"],
        officialUrl: "https://letsenhance.io",
        trending: false
    },
    {
        id: "looka",
        name: "Looka",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Logo Kit ~$20+",
        freeLimit: "Free unlimited logo design generation and previewing; one-time fee to download high-res files.",
        description: "AI-powered logo maker and brand identity kit generator for startups and creators.",
        features: ["Generates hundreds of custom logo variations", "Complete brand kit with social media templates", "Vector SVG and transparent PNG exports"],
        officialUrl: "https://looka.com",
        trending: false
    },
    {
        id: "brandmark",
        name: "Brandmark",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / One-Time ~$25+",
        freeLimit: "Free logo concept generation and customization in browser; paid package for export files.",
        description: "Minimalist AI logo and brand identity designer creating clean modern icons and typography pairings.",
        features: ["Clean modern startup logo aesthetics", "Instant color palette and font pairing suggestions", "Business card and social asset mockups"],
        officialUrl: "https://brandmark.io",
        trending: false
    },
    {
        id: "kittl-ai",
        name: "Kittl",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free plan includes 20 one-time AI credits, templates, and browser vector design tools.",
        description: "Browser-based graphic design platform with AI vector generator, text warping, and merch mockups.",
        features: ["Generates editable vector illustrations and logos", "Advanced typography distortion and shading tools", "Built-in t-shirt and poster mockups"],
        officialUrl: "https://www.kittl.com",
        trending: false
    },
    {
        id: "stockimg-ai",
        name: "Stockimg AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$19/mo",
        freeLimit: "Free trial credits available for generating book covers, wallpapers, logos, and stock photos.",
        description: "Specialized AI design generator tailored for book covers, posters, QR codes, and UI assets.",
        features: ["Dedicated modes for book covers, logos, and wallpapers", "AI artistic QR code generator", "Simple beginner-friendly interface"],
        officialUrl: "https://stockimg.ai",
        trending: false
    },
    {
        id: "vectorizer-ai",
        name: "Vectorizer.AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Web ~$9.99/mo",
        freeLimit: "Free online preview traces PNG/JPG logos into crisp geometric vector curves.",
        description: "Deep-learning bitmap-to-vector converter that turns raster logos and sketches into clean SVG paths.",
        features: ["Converts blurry PNG logos into crisp SVGs", "Clean geometric curve fitting", "Exports SVG, PDF, EPS, and DXF"],
        officialUrl: "https://vectorizer.ai",
        trending: false
    },
    {
        id: "autodraw",
        name: "Google AutoDraw",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free web drawing tool by Google with no login or limits.",
        description: "Fast AI sketching tool that recognizes rough doodles and replaces them with clean vector icons.",
        features: ["Turns rough mouse/finger doodles into clean icons", "Works on phone, tablet, and laptop browsers", "Instant PNG download with zero signup"],
        officialUrl: "https://www.autodraw.com",
        trending: false
    },

    // --- Additional AI Video Generation & Animation (12) ---
    {
        id: "wan-alibaba",
        name: "Wan Video (Alibaba)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (Open-Weights / Web)",
        freeLimit: "Free web access and open-weights video models for text-to-video and image-to-video.",
        description: "High-quality AI video generation suite offering smooth motion, visual effects, and bilingual text rendering.",
        features: ["Text-to-video and image-to-video synthesis", "Strong visual consistency and camera control", "Available via web studio and open weights"],
        officialUrl: "https://wan.video",
        trending: false
    },
    {
        id: "heda-ai",
        name: "Hedra",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$10/mo",
        freeLimit: "Free plan provides daily/monthly credits for creating singing and talking character videos.",
        description: "Expressive AI character video generator that animates portraits to speak, sing, or rap with emotion.",
        features: ["Lifelike facial expressions and lip-syncing", "Works with custom voice recordings or text-to-speech", "Great for animated stories and music videos"],
        officialUrl: "https://www.hedra.com",
        trending: false
    },
    {
        id: "liveportrait",
        name: "LivePortrait (Hugging Face)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free to run online via Hugging Face Spaces or locally with full expression retargeting.",
        description: "Open-source portrait animation model that transfers head movements and smiles from a driving video.",
        features: ["Precise eye-gaze and lip expression control", "Works on realistic photos, anime, and pets", "Free open-source community demos"],
        officialUrl: "https://huggingface.co/spaces/KwaiVGI/LivePortrait",
        trending: false
    },
    {
        id: "kaiber-ai",
        name: "Kaiber",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Creator ~$15/mo",
        freeLimit: "Free trial credits to generate audio-reactive music visualizers and style-transfer videos.",
        description: "AI creative video studio loved by musicians for audio-reactive animations and video restyling.",
        features: ["Audio-reactive visuals synced to music beats", "Video-to-video style transformation", "Canvas storyboard workflow"],
        officialUrl: "https://www.kaiber.ai",
        trending: false
    },
    {
        id: "domo-ai",
        name: "DomoAI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$9.99/mo",
        freeLimit: "Free signup credits to convert real videos into anime, comic, or 3D claymation styles.",
        description: "AI video-to-video style transfer tool turning live-action clips into anime and stylized animations.",
        features: ["30+ anime, illustration, and 3D animation styles", "Talking avatar and image-to-video tools", "Smooth frame consistency"],
        officialUrl: "https://domoai.app",
        trending: false
    },
    {
        id: "hypernatural",
        name: "Hypernatural",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$12/mo",
        freeLimit: "Free plan lets you turn podcasts or scripts into illustrated short videos with captions.",
        description: "Turns audio podcasts, blogs, or ideas into visually illustrated videos with custom style themes.",
        features: ["Converts podcast audio into engaging visual videos", "Consistent custom visual styles", "Auto-generated dynamic captions"],
        officialUrl: "https://hypernatural.ai",
        trending: false
    },
    {
        id: "submagic",
        name: "Submagic",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$14/mo",
        freeLimit: "Free trial lets you generate animated Hormozi-style captions and B-roll on short clips.",
        description: "Short-form video editing tool specialized in viral animated captions, zoom cuts, and auto B-roll.",
        features: ["Trendy animated word-by-word captions with emojis", "Automatic B-roll and sound effects insertion", "Magic Clips turns long videos into Shorts"],
        officialUrl: "https://www.submagic.co",
        trending: false
    },
    {
        id: "captions-app",
        name: "Captions (Mirage)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free mobile and web features for teleprompter recording and basic auto-captions.",
        description: "AI creator studio for talking-head videos featuring Eye Contact correction, AI dubbing, and avatars.",
        features: ["Fixes eye contact so you look straight at the camera", "AI lip-sync dubbing into 28+ languages", "Available on iOS, Android, and Web"],
        officialUrl: "https://www.captions.ai",
        trending: false
    },
    {
        id: "vidyo-ai",
        name: "Quso.ai (vidyo.ai)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$24/mo",
        freeLimit: "Free plan includes 75 monthly minutes of long-to-short video clipping at 720p.",
        description: "AI social media video editor that turns webinars and podcasts into ready-to-post Shorts and Reels.",
        features: ["Automatic chaptering and viral clip detection", "Multi-platform auto-resizing (9:16, 1:1, 16:9)", "Direct social media scheduling"],
        officialUrl: "https://quso.ai",
        trending: false
    },
    {
        id: "colossyan",
        name: "Colossyan",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$19/mo",
        freeLimit: "14-day free trial includes 5 minutes of AI presenter training video generation.",
        description: "Workplace learning AI video platform that turns PDFs and PPT decks into interactive presenter videos.",
        features: ["PDF and PowerPoint to avatar video converter", "Side-by-side multi-avatar conversations", "Auto-translation into 70+ languages"],
        officialUrl: "https://www.colossyan.com",
        trending: false
    },
    {
        id: "elai-io",
        name: "Elai.io",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$23/mo",
        freeLimit: "Free plan allows creating 1 minute of test avatar video without a credit card.",
        description: "Text-to-video presenter platform with 80+ avatars, voice cloning, and URL-to-video templates.",
        features: ["80+ digital presenters and custom avatars", "Article URL-to-video storyboard generator", "Supports 75+ languages"],
        officialUrl: "https://elai.io",
        trending: false
    },
    {
        id: "steve-ai",
        name: "Steve.AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$15/mo",
        freeLimit: "Free plan includes 3 watermarked animated or live-action video downloads per month.",
        description: "AI animation and live-action video maker that turns scripts into cartoon explainer videos.",
        features: ["2D animated character explainer generator", "Blog-to-video and voice-to-video modes", "Huge library of animated characters and props"],
        officialUrl: "https://www.steve.ai",
        trending: false
    },

    // --- Additional AI Audio, Music & Voice Tools (10) ---
    {
        id: "fish-audio",
        name: "Fish Audio",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$9.99/mo",
        freeLimit: "Free tier offers monthly voice generation credits and access to thousands of community voices.",
        description: "Expressive open-weights text-to-speech and voice cloning platform with emotion tags.",
        features: ["15-second instant voice cloning", "Supports emotion and tone markers in text", "Multilingual speech across English, Hindi, Japanese, and more"],
        officialUrl: "https://fish.audio",
        trending: false
    },
    {
        id: "cartesia-sonic",
        name: "Cartesia (Sonic)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$5/mo",
        freeLimit: "Free tier grants 10,000 monthly credits for ultra-low-latency voice generation.",
        description: "Ultra-fast, natural voice AI designed for real-time voice agents and responsive narration.",
        features: ["Sub-100ms ultra-low-latency voice synthesis", "Instant voice cloning from short clips", "Clean web playground and developer API"],
        officialUrl: "https://cartesia.ai",
        trending: false
    },
    {
        id: "resemble-ai",
        name: "Resemble AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pay-As-You-Go",
        freeLimit: "Free trial credits for testing voice cloning, speech-to-speech, and deepfake audio detection.",
        description: "Enterprise AI voice cloning and audio security platform with emotion control and localization.",
        features: ["Speech-to-speech emotion transfer", "Localize voices across 60+ languages", "Built-in AI audio watermark and deepfake detector"],
        officialUrl: "https://www.resemble.ai",
        trending: false
    },
    {
        id: "voicemod",
        name: "Voicemod AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free desktop app includes rotating daily AI voices and custom soundboard slots.",
        description: "Real-time AI voice changer and soundboard for gaming, streaming, Discord, and content creation.",
        features: ["Real-time low-latency AI voice filters", "Text-to-song musical meme generator", "Works on Windows and macOS"],
        officialUrl: "https://www.voicemod.net",
        trending: false
    },
    {
        id: "kits-ai",
        name: "Kits AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Converter ~$9.99/mo",
        freeLimit: "Free plan includes royalty-free AI singing voices and basic vocal separation.",
        description: "AI vocal studio for musicians offering royalty-free singing voices, vocal remover, and instrument cloning.",
        features: ["Royalty-free licensed AI singing voice models", "Train custom singing voice models", "Built-in vocal and instrumental separator"],
        officialUrl: "https://www.kits.ai",
        trending: false
    },
    {
        id: "boomy",
        name: "Boomy",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$9.99/mo",
        freeLimit: "Free account lets you create and save original AI songs in seconds.",
        description: "Instant AI song maker that lets beginners compose original beats and release them to streaming platforms.",
        features: ["Creates complete beats in under 30 seconds", "Add custom vocals and rearrange sections", "Distribution tools for Spotify and Apple Music"],
        officialUrl: "https://boomy.com",
        trending: false
    },
    {
        id: "beatoven-ai",
        name: "Beatoven.ai",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Paid from ~$3/min",
        freeLimit: "Free unlimited track generation and previewing; pay per minute or subscribe for commercial downloads.",
        description: "Mood-based royalty-free AI background music composer tailored for video editors and podcasters.",
        features: ["Select moods (calm, tense, uplifting) per video section", "100% perpetual royalty-free license on downloads", "Indian and global instrument styles included"],
        officialUrl: "https://www.beatoven.ai",
        trending: false
    },
    {
        id: "loudly",
        name: "Loudly AI Music",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Personal ~$5.99/mo",
        freeLimit: "Free plan allows generating and downloading limited monthly royalty-free AI tracks.",
        description: "AI music generator with genre blending, energy controls, and royalty-free catalog for creators.",
        features: ["Blend two music genres together", "Customize tempo, energy, and instruments", "100% royalty-free for YouTube and Reels"],
        officialUrl: "https://www.loudly.com",
        trending: false
    },
    {
        id: "cleanvoice-ai",
        name: "Cleanvoice AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pay-As-You-Go ~$10",
        freeLimit: "Free 30-minute trial without credit card to remove filler words, mouth sounds, and dead air.",
        description: "Automated AI podcast editor that removes 'ums', stuttering, mouth clicks, and long silences.",
        features: ["Removes filler words across multiple languages", "Fixes mouth clicks and breathing noise", "Exports clean audio or timeline markers"],
        officialUrl: "https://cleanvoice.ai",
        trending: false
    },
    {
        id: "riverside-fm",
        name: "Riverside.fm AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$15/mo",
        freeLimit: "Free plan includes 2 hours of local multi-track recording plus AI transcriptions.",
        description: "Studio-quality remote podcast and video recorder with Magic Audio cleanup and AI Magic Clips.",
        features: ["Uncompressed local 4K video and WAV audio recording", "Magic Audio removes echo and background noise", "AI transcriptions in 100+ languages"],
        officialUrl: "https://riverside.fm",
        trending: false
    }
);

// Refresh UI with 206 tools
const batch3Badge = document.getElementById("totalToolsBadge");
if (batch3Badge) batch3Badge.textContent = `${AI_TOOLS.length} Tools`;
renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 4: 50 NEW VERIFIED AI TOOLS (Auto-Appended -> Total 256 Tools) =====
AI_TOOLS.push(
    // --- Additional AI Coding & Developer Tools (17) ---
    {
        id: "devin-ai",
        name: "Devin (Cognition AI)",
        category: "AI Coding",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$20/mo Core)",
        freeLimit: "Pay-as-you-go Core plan starts around $20 with autonomous sandbox, browser, and GitHub PR execution.",
        description: "Autonomous AI software engineer with its own cloud shell, code editor, and browser to solve GitHub issues.",
        features: ["Autonomous end-to-end pull request creation", "Built-in cloud terminal, browser, and planner", "Integrates directly with Slack and GitHub"],
        officialUrl: "https://devin.ai",
        trending: false
    },
    {
        id: "roocode",
        name: "Roo Code",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free Extension (BYOK)",
        freeLimit: "Free open-source VS Code autonomous coding agent; connect OpenRouter, Anthropic, OpenAI, or local models.",
        description: "Customizable multi-mode VS Code AI agent with Architect, Code, Ask, and Debug modes.",
        features: ["Specialized Architect, Code, and Debug agent modes", "Supports MCP servers and browser actions", "Bring your own API keys or local models"],
        officialUrl: "https://roocode.com",
        trending: false
    },
    {
        id: "openhands",
        name: "OpenHands",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source / Cloud)",
        freeLimit: "Free open-source autonomous coding agent you can run locally via Docker or try on OpenHands Cloud.",
        description: "Open-source AI software development agent capable of modifying code, running commands, and browsing docs.",
        features: ["Open-source autonomous engineering agent", "Executes bash commands, tests, and Git workflows", "Works with Claude, GPT, DeepSeek, and local LLMs"],
        officialUrl: "https://www.all-hands.dev",
        trending: false
    },
    {
        id: "zed-editor",
        name: "Zed AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free open-source ultra-fast code editor with built-in AI assistant and free hosted credits.",
        description: "High-performance Rust-built code editor featuring multiplayer collaboration and inline AI agent workflows.",
        features: ["Blazing-fast native performance written in Rust", "Built-in inline edit predictions and agent panel", "Supports Claude, GPT, Gemini, and Ollama"],
        officialUrl: "https://zed.dev",
        trending: false
    },
    {
        id: "augment-code",
        name: "Augment Code",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Community / Paid plans",
        freeLimit: "Free Community tier for individual developers and open-source maintainers in VS Code and JetBrains.",
        description: "Deep codebase-context AI coding assistant built for navigating massive multi-repo engineering projects.",
        features: ["Fast real-time indexing of large repositories", "Autonomous agent edits and next-edit suggestions", "Works in VS Code, JetBrains, and Vim"],
        officialUrl: "https://www.augmentcode.com",
        trending: false
    },
    {
        id: "gemini-code-assist",
        name: "Gemini Code Assist",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Individuals",
        freeLimit: "Free individual tier offers up to 180,000 code completions/month inside VS Code and JetBrains.",
        description: "Google's AI coding companion with generous free usage limits and large-context codebase understanding.",
        features: ["Extremely high free monthly completion quota", "Multi-file code generation and unit testing", "Available in VS Code, JetBrains, and GitHub"],
        officialUrl: "https://codeassist.google",
        trending: false
    },
    {
        id: "supermaven",
        name: "Supermaven",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free tier offers ultra-low-latency inline code autocomplete with a large context window.",
        description: "Ultra-fast AI code autocomplete engine known for sub-10ms suggestions and 1M-token context.",
        features: ["Near-instant inline autocomplete", "1-million-token context window remembers full codebase", "Supports VS Code, JetBrains, and Neovim"],
        officialUrl: "https://supermaven.com",
        trending: false
    },
    {
        id: "stackblitz-webcontainers",
        name: "StackBlitz",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$18/mo",
        freeLimit: "Free instant browser dev environments for React, Next.js, Vue, and Node.js repositories.",
        description: "Instant browser-based IDE powered by WebContainers that boots full-stack Node.js environments in milliseconds.",
        features: ["Boots full-stack repos in 1 click inside browser", "GitHub repo URL instant preview", "Zero local Node/npm installation needed"],
        officialUrl: "https://stackblitz.com",
        trending: false
    },
    {
        id: "codesandbox",
        name: "CodeSandbox",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free tier includes cloud dev sandboxes, live previews, and AI code assistance.",
        description: "Cloud development environment for rapid prototyping, collaborative coding, and instant PR previews.",
        features: ["Instant cloud microVM sandboxes", "Live collaborative coding and preview URLs", "GitHub pull-request branch previews"],
        officialUrl: "https://codesandbox.io",
        trending: false
    },
    {
        id: "val-town",
        name: "Val Town",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free plan lets you write, run, and deploy TypeScript APIs, cron jobs, and webhooks in browser.",
        description: "Social coding platform and AI assistant for deploying serverless TypeScript functions and APIs instantly.",
        features: ["Turn a TypeScript snippet into a live HTTPS endpoint", "Built-in Townie AI agent builds full web apps", "Scheduled cron jobs and email triggers"],
        officialUrl: "https://www.val.town",
        trending: false
    },
    {
        id: "mintlify",
        name: "Mintlify",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$150/mo",
        freeLimit: "Free Hobby plan hosts clean MDX developer documentation synced with GitHub.",
        description: "AI-native documentation platform that generates API references, guides, and an AI docs chatbot.",
        features: ["Built-in AI chat trained on your documentation", "Interactive OpenAPI / Swagger playground", "Auto-deploys from GitHub markdown commits"],
        officialUrl: "https://mintlify.com",
        trending: false
    },
    {
        id: "greptile",
        name: "Greptile",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "14-day free trial for AI pull-request reviews and natural language codebase search.",
        description: "AI codebase expert that reviews pull requests with full repository context to catch subtle bugs.",
        features: ["Context-aware GitHub and GitLab PR reviews", "Learns from team feedback over time", "API for querying entire codebases"],
        officialUrl: "https://www.greptile.com",
        trending: false
    },
    {
        id: "sourcery-ai",
        name: "Sourcery",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Open Source / Pro ~$10/mo",
        freeLimit: "Free for all open-source repositories with instant AI code reviews and refactoring tips.",
        description: "AI code reviewer and refactoring assistant for Python, JavaScript, TypeScript, and 30+ languages.",
        features: ["Instant PR summaries and bug detection", "Inline refactoring suggestions in VS Code and PyCharm", "Free forever on public GitHub repos"],
        officialUrl: "https://sourcery.ai",
        trending: false
    },
    {
        id: "dora-ai",
        name: "Dora AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$14/mo",
        freeLimit: "Free plan allows designing and publishing interactive 3D animated websites on a Dora subdomain.",
        description: "No-code 3D website builder that generates animated, scroll-reactive landing pages from prompts.",
        features: ["Generates 3D scenes and scroll-driven animations", "Visual drag-and-drop responsive editor", "One-click web publishing"],
        officialUrl: "https://www.dora.run",
        trending: false
    },
    {
        id: "webflow-ai",
        name: "Webflow AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Site plans ~$14/mo",
        freeLimit: "Free Starter workspace includes 2 staging sites with AI layout and copy assistant.",
        description: "Visual web development platform with AI assistant for building responsive sites, CMS, and SEO tags.",
        features: ["AI-assisted section generation and copywriting", "Visual CSS grid and flexbox control", "Built-in CMS and fast CDN hosting"],
        officialUrl: "https://webflow.com",
        trending: false
    },
    {
        id: "bubble-ai",
        name: "Bubble AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$29/mo",
        freeLimit: "Free plan lets you build and test full-stack no-code web apps with AI page generation.",
        description: "No-code full-stack app builder with AI generation for database workflows, UI pages, and SaaS logic.",
        features: ["Generates complete app UI and database structure", "Visual workflow logic without writing code", "Built-in user authentication and Stripe plugins"],
        officialUrl: "https://bubble.io",
        trending: false
    },
    {
        id: "flutterflow-ai",
        name: "FlutterFlow AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$30/mo",
        freeLimit: "Free plan lets you build cross-platform iOS, Android, and Web apps with AI page and theme gen.",
        description: "Visual mobile app builder with AI Gen that creates Flutter screens, color schemes, and Firebase logic.",
        features: ["Generates native iOS and Android screens from prompts", "Exports clean Dart / Flutter source code", "Direct Firebase and Supabase integration"],
        officialUrl: "https://www.flutterflow.io",
        trending: false
    },

    // --- Additional AI Writing, SEO & Content Tools (16) ---
    {
        id: "koala-writer",
        name: "KoalaWriter",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Essentials ~$9/mo",
        freeLimit: "Free trial grants 5,000 words without requiring a credit card to test SEO blog generation.",
        description: "One-click SEO article writer powered by real-time SERP data, internal linking, and Amazon affiliate modes.",
        features: ["Live Google SERP analysis for SEO ranking", "Automatic internal linking across your domain", "Dedicated Amazon product roundup writer"],
        officialUrl: "https://koala.sh",
        trending: false
    },
    {
        id: "seowriting-ai",
        name: "SEOwriting.ai",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$14/mo",
        freeLimit: "Free plan includes 5 articles (up to 5,000 words) with AI images and WordPress auto-posting.",
        description: "Bulk SEO blog generator that creates structured articles with AI-generated images, tables, and FAQs.",
        features: ["1-click SEO blog posts with headings and tables", "Auto-generates relevant article images", "Direct WordPress publishing integration"],
        officialUrl: "https://seowriting.ai",
        trending: false
    },
    {
        id: "neuronwriter",
        name: "NeuronWriter",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Bronze ~$19/mo",
        freeLimit: "Free trial lets you test semantic NLP content optimization and competitor SERP scoring.",
        description: "Semantic SEO editor that analyzes top-ranking Google pages to recommend NLP terms and outlines.",
        features: ["NLP term recommendations and Content Score", "Competitor structure and heading analysis", "AI draft generator and plagiarism check"],
        officialUrl: "https://neuronwriter.com",
        trending: false
    },
    {
        id: "byword-ai",
        name: "Byword",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pay-Per-Article",
        freeLimit: "Free trial generates 5 sample SEO articles to test programmatic content quality.",
        description: "Programmatic SEO writing platform built to generate hundreds of search-optimized articles from keywords.",
        features: ["Batch article generation from keyword lists", "Auto-generated custom featured images", "Integrates with WordPress, Webflow, and Ghost"],
        officialUrl: "https://byword.ai",
        trending: false
    },
    {
        id: "gravitywrite",
        name: "GravityWrite",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$15/mo",
        freeLimit: "Free plan includes 1,000 words per month across 250+ marketing, YouTube, and blog templates.",
        description: "Creator-friendly AI writing suite with templates for YouTube scripts, SEO blogs, and social ads.",
        features: ["250+ templates for YouTube, blogs, and ads", "Website copy and landing page generator", "Multi-language support including Hindi"],
        officialUrl: "https://gravitywrite.com",
        trending: false
    },
    {
        id: "typeshare-typefully",
        name: "Typefully",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$12.50/mo",
        freeLimit: "Free plan lets you write, preview, and schedule posts for X (Twitter), LinkedIn, and Threads.",
        description: "Distraction-free social writing and scheduling studio with AI hook rewrites and thread formatting.",
        features: ["AI rewrite suggestions for better social hooks", "Cross-post to X, LinkedIn, Threads, and Bluesky", "Clean thread preview and analytics"],
        officialUrl: "https://typefully.com",
        trending: false
    },
    {
        id: "taplio",
        name: "Taplio",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Tools / Starter ~$39/mo",
        freeLimit: "Offers free LinkedIn carousel generator, post formatter, and headline tools alongside a 7-day trial.",
        description: "All-in-one AI LinkedIn growth tool for drafting viral posts, carousels, and scheduling content.",
        features: ["AI LinkedIn post and carousel generator", "Viral post inspiration library by niche", "Scheduling and engagement analytics"],
        officialUrl: "https://taplio.com",
        trending: false
    },
    {
        id: "tweethunter",
        name: "Tweet Hunter",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Tools / Discover ~$29/mo",
        freeLimit: "Free X bio generator, thread maker, and video downloader tools plus a 7-day full trial.",
        description: "AI-powered X (Twitter) content creation and scheduling platform with a 2M+ viral tweet library.",
        features: ["AI tweet and thread writer trained on viral posts", "Auto-DM and thread scheduling", "Searchable database of high-performing tweets"],
        officialUrl: "https://tweethunter.io",
        trending: false
    },
    {
        id: "lavender-ai",
        name: "Lavender",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$27/mo",
        freeLimit: "Free Basic plan analyzes and scores 5 cold emails per month inside Gmail and Outlook.",
        description: "AI sales email coach that scores your emails in real time and suggests edits to boost reply rates.",
        features: ["Real-time email reply-rate score (0–100)", "Mobile preview and tone checker", "Works inside Gmail, Outlook, and HubSpot"],
        officialUrl: "https://www.lavender.ai",
        trending: false
    },
    {
        id: "flowrite",
        name: "Flowrite",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Light ~$4/mo",
        freeLimit: "Free trial credits to turn short bullet instructions into full professional emails.",
        description: "Chrome extension that turns a few quick bullet points into polished emails and LinkedIn messages.",
        features: ["Generates 3 email variations from short bullet notes", "Works inside Gmail, Outlook, and LinkedIn", "Adapts to your personal sign-off style"],
        officialUrl: "https://www.flowrite.com",
        trending: false
    },
    {
        id: "beehiiv-ai",
        name: "beehiiv AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free (Up to 2,500 Subscribers)",
        freeLimit: "Free Launch plan supports up to 2,500 subscribers with built-in AI newsletter writing and translation.",
        description: "Modern newsletter publishing platform with built-in AI writer, spell-checker, and image generator.",
        features: ["AI newsletter drafting and tone adjustment", "One-click newsletter translation", "Built-in web hosting, SEO, and monetization"],
        officialUrl: "https://www.beehiiv.com",
        trending: false
    },
    {
        id: "paperpal",
        name: "Paperpal",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Prime ~$11.50/mo",
        freeLimit: "Free plan includes 200 monthly AI writing suggestions and academic grammar checks.",
        description: "Academic AI writing and editing assistant trained on millions of published scholarly articles.",
        features: ["Academic tone and manuscript readiness checks", "Paraphrasing without changing technical meaning", "Plugins for MS Word and Google Docs"],
        officialUrl: "https://paperpal.com",
        trending: false
    },
    {
        id: "trinka-ai",
        name: "Trinka AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$6.67/mo",
        freeLimit: "Free Basic plan includes 10,000 words/month of academic and technical grammar checking.",
        description: "Grammar and language correction AI built specifically for academic, scientific, and technical writing.",
        features: ["Checks technical terminology and formal academic tone", "Consistency check for hyphens, numbers, and citations", "LaTeX and Word document support"],
        officialUrl: "https://www.trinka.ai",
        trending: false
    },
    {
        id: "originality-ai",
        name: "Originality.ai",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Extension / Pay-As-You-Go ~$30",
        freeLimit: "Free Chrome extension shows Google Docs writing history and basic AI scan checks.",
        description: "Enterprise AI content detector, plagiarism checker, and fact-checking suite for web publishers.",
        features: ["High-accuracy AI text and plagiarism detection", "Fact-checking aid for verifying claims", "Full-site scan for website owners"],
        officialUrl: "https://originality.ai",
        trending: false
    },
    {
        id: "winston-ai",
        name: "Winston AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Essential ~$12/mo",
        freeLimit: "14-day free trial includes 2,000 credits for AI text, image detection, and plagiarism scanning.",
        description: "AI detection tool for educators and publishers supporting DOCX, PDF, and OCR image scans.",
        features: ["Sentence-by-sentence AI probability map", "OCR scans text from images and scanned PDFs", "AI image and deepfake detection"],
        officialUrl: "https://gowinston.ai",
        trending: false
    },
    {
        id: "paragraphai",
        name: "ParagraphAI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Student ~$9.99/mo",
        freeLimit: "Free daily uses on mobile keyboard, Chrome extension, and web for drafting replies and paragraphs.",
        description: "AI writing keyboard and browser assistant for instant replies, essays, and tone adjustments.",
        features: ["iOS and Android AI keyboard app", "Instant email and message reply generator", "Tone sliders (formal, friendly, persuasive)"],
        officialUrl: "https://paragraphai.com",
        trending: false
    },

    // --- Additional AI Productivity, Automation & Design (17) ---
    {
        id: "dify-ai",
        name: "Dify",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Sandbox / Pro ~$59/mo",
        freeLimit: "Free Sandbox plan includes 200 message credits to build visual AI workflows and RAG chatbots.",
        description: "Open-source LLM app development platform to visually build AI agents, RAG pipelines, and chatbots.",
        features: ["Visual drag-and-drop AI workflow builder", "Upload PDFs/Notion docs for instant RAG knowledge bots", "Open-source self-hosting option"],
        officialUrl: "https://dify.ai",
        trending: false
    },
    {
        id: "flowise",
        name: "FlowiseAI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source / Cloud Starter)",
        freeLimit: "100% free open-source visual UI for building LangChain AI agents and RAG flows.",
        description: "Low-code drag-and-drop tool for developers to build customized LLM orchestration flows and chatbots.",
        features: ["Visual node-based AI agent builder", "Connects vector databases, PDFs, and APIs", "Embeddable chat widget for websites"],
        officialUrl: "https://flowiseai.com",
        trending: false
    },
    {
        id: "relay-app",
        name: "Relay.app",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19/mo",
        freeLimit: "Free plan includes 200 monthly steps and 500 AI credits with human-in-the-loop approvals.",
        description: "Modern workflow automation tool combining AI agents with one-click human approval steps.",
        features: ["Built-in AI steps for summarizing and classifying data", "Human-in-the-loop pause before sending emails", "Clean visual builder for Gmail, Notion, and Slack"],
        officialUrl: "https://www.relay.app",
        trending: false
    },
    {
        id: "bardeen-ai",
        name: "Bardeen",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$10/mo",
        freeLimit: "Free plan includes unlimited non-AI browser automations and monthly AI scraper credits.",
        description: "Browser automation extension that scrapes websites and sends structured data to Google Sheets or Notion.",
        features: ["No-code AI web scraper in Chrome", "One-click transfer from LinkedIn/web to Google Sheets", "Natural language Magic Box automation builder"],
        officialUrl: "https://www.bardeen.ai",
        trending: false
    },
    {
        id: "harpa-ai",
        name: "HARPA AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free Chrome extension with web-aware AI sidebar, page monitoring, and YouTube summaries.",
        description: "Hybrid AI browser agent that summarizes webpages, tracks price drops, and drafts replies on any site.",
        features: ["Monitors webpages for price drops or content changes", "Summarizes YouTube videos and long articles", "Works with ChatGPT, Claude, and Gemini sessions"],
        officialUrl: "https://harpa.ai",
        trending: false
    },
    {
        id: "monica-ai",
        name: "Monica AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.30/mo",
        freeLimit: "Free daily usage quota across browser sidebar, PDF chat, YouTube summary, and translation.",
        description: "All-in-one Chrome and desktop AI sidebar giving instant access to GPT, Claude, Gemini, and DeepSeek.",
        features: ["Side-by-side parallel webpage translation", "YouTube video and PDF instant summarizer", "Quick-action popup on any highlighted text"],
        officialUrl: "https://monica.im",
        trending: false
    },
    {
        id: "sider-ai",
        name: "Sider",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.33/mo",
        freeLimit: "Free daily credits for browser sidebar chat, OCR screenshot translation, and PDF reading.",
        description: "Multi-model browser sidebar assistant with Wisebase knowledge management and OCR tools.",
        features: ["Chat with multiple AI models in one sidebar", "Screenshot OCR text extraction and math solver", "Organize research notes in Wisebase"],
        officialUrl: "https://sider.ai",
        trending: false
    },
    {
        id: "granola-ai",
        name: "Granola",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Individual ~$18/mo",
        freeLimit: "Free trial includes 25 meetings with bot-free system audio transcription on Mac and Windows.",
        description: "Bot-free AI notepad that transcribes your computer's audio and enhances your rough meeting notes.",
        features: ["No awkward meeting bot joins your call", "Blends your typed bullet notes with full transcript", "Clean templates for 1:1s, sales, and interviews"],
        officialUrl: "https://www.granola.ai",
        trending: false
    },
    {
        id: "read-ai",
        name: "Read.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan includes 5 meeting reports per month with summaries, action items, and engagement scores.",
        description: "AI meeting copilot providing cross-platform summaries across Zoom, Teams, Meet, Slack, and email.",
        features: ["Automated meeting recaps and action items", "Speaker talk-time and engagement metrics", "Unified search across meetings and emails"],
        officialUrl: "https://www.read.ai",
        trending: false
    },
    {
        id: "tactiq",
        name: "Tactiq",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8/mo",
        freeLimit: "Free plan includes 10 live meeting transcriptions per month via Chrome extension without a bot.",
        description: "Lightweight Chrome extension that captures live transcripts and AI summaries during Google Meet & Zoom.",
        features: ["Live real-time captions and speaker tags", "Bot-free Chrome extension workflow", "One-click export to Google Docs and Notion"],
        officialUrl: "https://tactiq.io",
        trending: false
    },
    {
        id: "formulabot",
        name: "Formulabot",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9/mo",
        freeLimit: "Free plan includes monthly AI Excel/Google Sheets formula generations and data analysis chats.",
        description: "AI spreadsheet assistant that turns plain English instructions into complex Excel and Google Sheets formulas.",
        features: ["Generates VLOOKUP, INDEX-MATCH, and Regex formulas", "Explains complex spreadsheets in plain English", "Add-ons for Excel and Google Sheets"],
        officialUrl: "https://formulabot.com",
        trending: false
    },
    {
        id: "rows-ai",
        name: "Rows AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$8/mo",
        freeLimit: "Free plan includes unlimited spreadsheets, AI Analyst, and live social/web data integrations.",
        description: "Modern cloud spreadsheet with built-in AI Analyst that cleans data, builds charts, and runs prompts in cells.",
        features: ["AI Analyst generates pivot tables and charts automatically", "Native OpenAI functions inside spreadsheet cells", "Live integrations with Google Analytics, Notion, and APIs"],
        officialUrl: "https://rows.com",
        trending: false
    },
    {
        id: "decktopus",
        name: "Decktopus AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro ~$14.99/mo",
        freeLimit: "Free trial credits to generate full AI presentation decks with speaker notes and icons.",
        description: "AI presentation builder that generates slide layouts, speaker notes, and Q&A talking points from a title.",
        features: ["Auto-generates slide content, images, and speaker notes", "One-click layout and color theme switcher", "Exports to PDF and PowerPoint"],
        officialUrl: "https://www.decktopus.com",
        trending: false
    },
    {
        id: "plus-ai",
        name: "Plus AI (for Google Slides & PPT)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Basic ~$10/mo",
        freeLimit: "7-day free trial lets you generate and remix slides natively inside Google Slides and PowerPoint.",
        description: "Native AI add-in for Google Slides and PowerPoint that turns prompts or Word/PDF docs into slide decks.",
        features: ["Works directly inside Google Slides and PowerPoint", "Convert PDF or Word documents into slides", "Remix existing slide layouts with one click"],
        officialUrl: "https://plusai.com",
        trending: false
    },
    {
        id: "mapify",
        name: "Mapify (ChatMind)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$5.99/mo",
        freeLimit: "Free signup grants starter credits to convert YouTube videos, PDFs, and web links into mind maps.",
        description: "AI mind-mapping tool that transforms YouTube lectures, PDFs, and articles into visual tree diagrams.",
        features: ["YouTube video to structured mind map in seconds", "PDF, webpage, and audio file summarization", "Exports as PNG, SVG, PDF, and Markdown"],
        officialUrl: "https://mapify.so",
        trending: false
    },
    {
        id: "xmind-ai",
        name: "Xmind AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.25/mo",
        freeLimit: "Free tier includes unlimited mind-map topics and starter AI brainstorming credits.",
        description: "Popular cross-platform mind-mapping software enhanced with AI brainstorming and task breakdown.",
        features: ["AI Brainstorming Hub expands ideas automatically", "Converts mind maps into structured task lists", "Available on Windows, Mac, iOS, Android, and Web"],
        officialUrl: "https://xmind.ai",
        trending: false
    },
    {
        id: "wispr-flow",
        name: "Wispr Flow",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free Basic tier includes 2,000 words per week of AI voice dictation across any desktop app.",
        description: "System-wide AI voice dictation tool that turns natural speech into cleanly formatted text in any app.",
        features: ["Automatically removes filler words and fixes punctuation", "Works inside Slack, Gmail, VS Code, and Docs", "3x faster than typing on Mac and Windows"],
        officialUrl: "https://wisprflow.ai",
        trending: false
    }
);

// Refresh UI with all 256 verified tools & auto-update page labels!
const final256Badge = document.getElementById("totalToolsBadge");
if (final256Badge) final256Badge.textContent = `${AI_TOOLS.length} Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b(56|156|206)\b/, AI_TOOLS.length);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// Step 36: Display "256+ Tools" across badge and headings
const plusBadge = document.getElementById("totalToolsBadge");
if (plusBadge) plusBadge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b256(?!\+)\b/g, `${AI_TOOLS.length}+`);
});// ===== BATCH 5: 50 NEW VERIFIED AI TOOLS (Tools #257 to #306) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents & Research (14) ---
    {
        id: "langchain-langsmith",
        name: "LangChain",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Cloud",
        freeLimit: "Open-source Python & JS framework is free; LangSmith includes a free developer tier.",
        description: "Leading open-source framework for building context-aware LLM agents, RAG pipelines, and tool-using bots.",
        features: ["Modular chains, memory, and agent orchestration", "Supports OpenAI, Anthropic, Gemini, and Ollama", "LangGraph for stateful multi-agent workflows"],
        officialUrl: "https://www.langchain.com",
        trending: false
    },
    {
        id: "llamaindex",
        name: "LlamaIndex",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / LlamaCloud",
        freeLimit: "Open-source data framework is completely free; LlamaParse offers 1,000 free pages/day.",
        description: "Data framework for connecting private documents, PDFs, and databases to large language models.",
        features: ["High-accuracy PDF and table parsing with LlamaParse", "Vector indexing and hybrid search connectors", "Python and TypeScript SDKs"],
        officialUrl: "https://www.llamaindex.ai",
        trending: false
    },
    {
        id: "ollama",
        name: "Ollama",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source Local)",
        freeLimit: "Completely free and offline local LLM runner for macOS, Windows, and Linux.",
        description: "Run Llama, DeepSeek, Qwen, Gemma, and Mistral models privately on your own computer with one command.",
        features: ["100% offline privacy with zero cloud API fees", "One-line terminal model downloads", "Local OpenAI-compatible REST API"],
        officialUrl: "https://ollama.com",
        trending: false
    },
    {
        id: "lm-studio",
        name: "LM Studio",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Desktop App)",
        freeLimit: "Free desktop application for downloading and chatting with local GGUF/MLX AI models offline.",
        description: "User-friendly desktop app to discover, download, and run open-source LLMs locally on Mac, Windows, and Linux.",
        features: ["Clean ChatGPT-style interface for offline models", "Built-in Hugging Face model browser", "Local API server for coding extensions"],
        officialUrl: "https://lmstudio.ai",
        trending: false
    },
    {
        id: "jan-ai",
        name: "Jan AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source)",
        freeLimit: "Free open-source local AI desktop assistant storing all threads and files locally on your PC.",
        description: "Open-source offline alternative to ChatGPT that runs local models or connects to cloud APIs.",
        features: ["Local-first storage with zero telemetry", "Supports offline GGUF models and cloud keys", "Windows, macOS, and Linux apps"],
        officialUrl: "https://jan.ai",
        trending: false
    },
    {
        id: "anythingllm",
        name: "AnythingLLM",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source Desktop)",
        freeLimit: "Free all-in-one desktop RAG app for chatting with local PDFs, Word docs, and codebases.",
        description: "Private desktop AI workspace that turns any folder of documents into a searchable RAG chatbot.",
        features: ["Built-in local vector database and embedder", "Zero-code AI agents and web scraper", "Works with Ollama, OpenAI, Claude, and Gemini"],
        officialUrl: "https://anythingllm.com",
        trending: false
    },
    {
        id: "open-webui",
        name: "Open WebUI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source)",
        freeLimit: "Free self-hosted ChatGPT-style interface for Ollama and OpenAI-compatible APIs.",
        description: "Feature-rich self-hosted AI web interface with RAG document upload, web search, and voice mode.",
        features: ["Full ChatGPT-like UI for local Ollama models", "Built-in document RAG and web search integration", "Multi-user role permissions"],
        officialUrl: "https://openwebui.com",
        trending: false
    },
    {
        id: "botpress",
        name: "Botpress",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pay-As-You-Go",
        freeLimit: "Free tier includes visual bot builder, 5 bots, and monthly AI spend credits.",
        description: "Visual AI agent platform for building and deploying customer support bots on websites, WhatsApp, and Telegram.",
        features: ["Drag-and-drop conversation flow studio", "Auto-syncs knowledge base from website URLs", "One-click deploy to WhatsApp, Web, and Slack"],
        officialUrl: "https://botpress.com",
        trending: false
    },
    {
        id: "chatbase",
        name: "Chatbase",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Hobby ~$19/mo",
        freeLimit: "Free plan lets you train 1 custom AI chatbot on website links or PDFs with 100 monthly messages.",
        description: "No-code custom ChatGPT builder that trains a support widget on your website pages and documents.",
        features: ["Crawl any website URL to train a bot in 2 minutes", "Embeddable chat bubble for any website", "Integrates with WhatsApp, Zapier, and Slack"],
        officialUrl: "https://www.chatbase.co",
        trending: false
    },
    {
        id: "tidio-lyro",
        name: "Tidio Lyro AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$29/mo",
        freeLimit: "Free plan includes live chat widget plus 50 complimentary Lyro AI support conversations.",
        description: "Conversational AI customer service agent that resolves common buyer questions from your FAQ page.",
        features: ["Answers customer queries automatically from your FAQs", "Seamless handoff to human live chat agents", "Easy plugins for Shopify and WordPress"],
        officialUrl: "https://www.tidio.com",
        trending: false
    },
    {
        id: "intercom-fin",
        name: "Intercom Fin AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pay-Per-Resolution",
        freeLimit: "14-day free trial for testing Fin AI support agent trained on help center articles.",
        description: "Enterprise AI customer support agent that resolves complex multi-step user tickets accurately.",
        features: ["Cites help center articles in every answer", "Works across web chat, email, and mobile SDKs", "Strict guardrails to prevent hallucinated policies"],
        officialUrl: "https://www.intercom.com/fin",
        trending: false
    },
    {
        id: "notebook-notebooklm-plus",
        name: "Connected Papers",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Academic ~$5/mo",
        freeLimit: "Free tier lets researchers build 5 visual citation graphs per month.",
        description: "Visual research discovery tool that builds interactive graphs of related academic papers.",
        features: ["Visual map of prior and derivative research papers", "Quickly spot seminal papers in any field", "Exports BibTeX references"],
        officialUrl: "https://www.connectedpapers.com",
        trending: false
    },
    {
        id: "semantic-scholar",
        name: "Semantic Scholar",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free AI-powered scientific literature search engine by the Allen Institute for AI.",
        description: "Free academic search engine featuring AI-generated TLDR one-sentence summaries for millions of papers.",
        features: ["AI-generated TL;DR single-sentence paper summaries", "Citation velocity and influential citation tracking", "200M+ open-access and indexed research papers"],
        officialUrl: "https://www.semanticscholar.org",
        trending: false
    },
    {
        id: "perplexity-labs",
        name: "Perplexity Labs Playground",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free web playground to test Perplexity Sonar online models and open-source LLMs.",
        description: "Live model testing sandbox by Perplexity AI with real-time web-connected Sonar models.",
        features: ["Free access without login required", "Test live web-search Sonar models", "Ultra-fast streaming responses"],
        officialUrl: "https://labs.perplexity.ai",
        trending: false
    },

    // --- AI Image Generation, 3D & Design (14) ---
    {
        id: "meshy-ai",
        name: "Meshy AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$16/mo",
        freeLimit: "Free plan includes 200 monthly credits for text-to-3D and image-to-3D model generation.",
        description: "AI 3D model generator that turns text prompts or 2D images into textured 3D assets for games and Blender.",
        features: ["Text-to-3D and Image-to-3D mesh generation", "Auto-rigging and PBR texture maps", "Exports GLB, FBX, OBJ, and STL files"],
        officialUrl: "https://www.meshy.ai",
        trending: false
    },
    {
        id: "tripo-3d",
        name: "Tripo AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19.90/mo",
        freeLimit: "Free plan grants monthly credits to generate downloadable 3D models in seconds.",
        description: "Fast AI 3D asset studio generating clean game-ready 3D meshes from single images or prompts.",
        features: ["Generates 3D geometry in under 10 seconds", "Auto-retopology and animation presets", "Exports to Blender, Unity, and Unreal Engine"],
        officialUrl: "https://www.tripo3d.ai",
        trending: false
    },
    {
        id: "luma-genie",
        name: "Luma Genie (3D)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free web and iOS tool for generating 3D objects from text prompts with quad-mesh export.",
        description: "Text-to-3D generator by Luma AI creating game-ready 3D assets with realistic materials.",
        features: ["Generates 4 3D variations per prompt", "Clean quad retopology for game engines", "Exports GLTF, FBX, OBJ, and USDZ"],
        officialUrl: "https://lumalabs.ai/genie",
        trending: false
    },
    {
        id: "spline-ai",
        name: "Spline AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Super ~$9/mo",
        freeLimit: "Free browser 3D design tool with basic AI 3D object and texture generation.",
        description: "Collaborative web-based 3D design tool with AI prompts for 3D objects, animations, and web embeds.",
        features: ["Generate 3D objects and seamless textures from text", "Embed interactive 3D scenes directly into websites", "Real-time multiplayer 3D editing"],
        officialUrl: "https://spline.design",
        trending: false
    },
    {
        id: "scenario-gg",
        name: "Scenario",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$18/mo",
        freeLimit: "Free tier grants starter credits to generate style-consistent game art, sprites, and icons.",
        description: "AI game asset studio enabling developers to train custom art-style generators for consistent game visuals.",
        features: ["Train custom style models on your game's art", "Generate consistent props, characters, and tiles", "Background removal and pixel-art modes"],
        officialUrl: "https://www.scenario.com",
        trending: false
    },
    {
        id: "layer-ai",
        name: "Layer.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial credits for generating 2D game environments, UI icons, and character sheets.",
        description: "Enterprise AI art platform built for mobile and PC game studios to produce cohesive 2D assets.",
        features: ["Style-locked asset generation for game teams", "Layered PSD and transparent PNG exports", "Batch asset variations"],
        officialUrl: "https://www.layer.ai",
        trending: false
    },
    {
        id: "artflow-ai",
        name: "Artflow.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$9.99/mo",
        freeLimit: "Free plan includes monthly credits for creating consistent AI characters and illustrated story scenes.",
        description: "AI character and story studio where you train an actor face and place them in consistent scenes.",
        features: ["Consistent character actor creation", "Scene builder with dialogue and camera angles", "Great for graphic novels and storyboards"],
        officialUrl: "https://app.artflow.ai",
        trending: false
    },
    {
        id: "openart-ai",
        name: "OpenArt",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$7/mo",
        freeLimit: "Free signup grants trial credits plus access to millions of searchable AI art prompts.",
        description: "AI art creation platform offering FLUX, SDXL, consistent character tools, and sketch-to-image.",
        features: ["Sketch-to-image and pose control tools", "Train custom character models", "10M+ searchable prompt gallery"],
        officialUrl: "https://openart.ai",
        trending: false
    },
    {
        id: "shakker-ai",
        name: "Shakker AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$9.99/mo",
        freeLimit: "Free daily tokens for online AI image generation, upscaling, and LoRA style mixing.",
        description: "Browser-based AI art studio featuring regional prompt control, collage-to-image, and model library.",
        features: ["Daily free generation tokens", "Regional prompt painting and ControlNet", "No local GPU installation needed"],
        officialUrl: "https://www.shakker.ai",
        trending: false
    },
    {
        id: "craiyon",
        name: "Craiyon",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (Ad-Supported) / Supporter ~$5/mo",
        freeLimit: "Unlimited free AI image generations in browser without requiring an account.",
        description: "Accessible free AI image generator that creates 9 variations per prompt with zero signup friction.",
        features: ["No login or signup required", "Unlimited free generations", "Art, drawing, and photo style presets"],
        officialUrl: "https://www.craiyon.com",
        trending: false
    },
    {
        id: "starryai",
        name: "starryai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$7.99/mo",
        freeLimit: "Free daily credits to generate watermark-free AI art on iOS, Android, and Web.",
        description: "Mobile and web AI art generator giving users full ownership of generated artwork.",
        features: ["Daily free credits without watermarks", "Full commercial ownership of generated art", "iOS, Android, and Web apps"],
        officialUrl: "https://starryai.com",
        trending: false
    },
    {
        id: "wombo-dream",
        name: "WOMBO Dream",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$9.99/mo",
        freeLimit: "Unlimited free standard image generations on mobile and web.",
        description: "Fast mobile-first AI art app known for vibrant painterly, comic, and surreal visual styles.",
        features: ["Unlimited free art generation", "Dozens of bold artistic style filters", "Quick remixing from reference photos"],
        officialUrl: "https://dream.ai",
        trending: false
    },
    {
        id: "promeai",
        name: "PromeAI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Base ~$16/mo",
        freeLimit: "Free plan includes monthly coins for sketch-to-render architecture and interior design visuals.",
        description: "AI visualization studio built for architects, interior designers, and product designers.",
        features: ["Turns rough architectural sketches into photorealistic renders", "Interior room restyling from photos", "AI relighting and background diffusion"],
        officialUrl: "https://www.promeai.pro",
        trending: false
    },
    {
        id: "roomgpt",
        name: "RoomGPT",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid Credits",
        freeLimit: "Free trial credits let you upload a room photo and redesign it in modern, minimalist, or tropical themes.",
        description: "Instant AI interior designer that transforms photos of bedrooms, living rooms, and offices.",
        features: ["Upload any room photo for instant redesign", "Multiple interior design themes", "Fast before-and-after comparison"],
        officialUrl: "https://www.roomgpt.io",
        trending: false
    },

    // --- AI Video Generation & Social Video Tools (12) ---
    {
        id: "kling-kolors-vid",
        name: "Higgsfield AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$9/mo",
        freeLimit: "Free signup credits for cinematic camera-control AI video generation and visual effects.",
        description: "Cinematic AI video platform featuring Hollywood-style camera moves like crash zoom, bullet time, and FPV.",
        features: ["50+ preset cinematic camera movements", "Consistent character selfie-to-video mode", "High-impact visual effects for creators"],
        officialUrl: "https://higgsfield.ai",
        trending: false
    },
    {
        id: "pollo-ai",
        name: "Pollo AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$10/mo",
        freeLimit: "Free credits on signup to test multiple AI video models and fun viral video templates.",
        description: "All-in-one AI video generator hub supporting Kling, Runway, Hailuo, Vidu, and viral effects.",
        features: ["Access multiple top video models in one dashboard", "Viral AI hug, kiss, and transformation templates", "Image-to-video and text-to-video"],
        officialUrl: "https://pollo.ai",
        trending: false
    },
    {
        id: "mochi-genmo",
        name: "Genmo (Mochi 1)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source / Web)",
        freeLimit: "Free web playground and open-weights Mochi 1 model for fluid AI video generation.",
        description: "Open-source AI video generation model focused on smooth motion dynamics and prompt adherence.",
        features: ["Open-weights Mochi 1 video model", "Smooth 30fps motion synthesis", "Free browser playground"],
        officialUrl: "https://www.genmo.ai",
        trending: false
    },
    {
        id: "animated-drawings",
        name: "Meta Animated Drawings",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free web tool by Meta AI Research with no login required.",
        description: "Fun AI animation tool that brings children's sketches and character doodles to life with dance and walk cycles.",
        features: ["Animates any hand-drawn character sketch", "Dozens of funny dance, jump, and walk animations", "100% free with zero signup"],
        officialUrl: "https://sketch.metademolab.com",
        trending: false
    },
    {
        id: "rask-ai",
        name: "Rask AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Creator ~$50/mo",
        freeLimit: "Free trial lets you translate and dub a short video clip into 130+ languages with voice cloning.",
        description: "AI video localization and dubbing studio with lip-syncing for global YouTube creators and educators.",
        features: ["Translates and dubs videos into 130+ languages", "Preserves original speaker's voice tone", "Multi-speaker detection and lip-sync"],
        officialUrl: "https://www.rask.ai",
        trending: false
    },
    {
        id: "akool",
        name: "AKOOL",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$21/mo",
        freeLimit: "Free plan includes trial credits for talking avatars, video translation, and background changes.",
        description: "Generative AI video suite for realistic talking avatars, live streaming avatars, and video localization.",
        features: ["4K realistic talking avatars", "Multi-language video dubbing with lip-sync", "AI background replacement for videos"],
        officialUrl: "https://akool.com",
        trending: false
    },
    {
        id: "tavus",
        name: "Tavus",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$39/mo",
        freeLimit: "Free developer/creator trial credits to clone your face and voice for personalized videos.",
        description: "AI digital twin platform that generates personalized outreach videos using a clone of your face and voice.",
        features: ["Hyper-realistic personal digital twin", "Conversational real-time video agent API", "Automates personalized sales and onboarding videos"],
        officialUrl: "https://www.tavus.io",
        trending: false
    },
    {
        id: "hour-one",
        name: "Hour One",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Lite ~$25/mo",
        freeLimit: "Free trial lets you test virtual human presenters with brand templates.",
        description: "AI presenter video studio converting scripts and documents into corporate training and news videos.",
        features: ["100+ lifelike virtual presenters", "Script-to-video wizard with brand templates", "Supports 100+ languages"],
        officialUrl: "https://hourone.ai",
        trending: false
    },
    {
        id: "wisecut",
        name: "Wisecut",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$10/mo",
        freeLimit: "Free plan processes up to 30 minutes of video per month with auto-cut silences and subtitles.",
        description: "Automatic AI video editor designed for talking-head vlogs, courses, and YouTube videos.",
        features: ["Automatically cuts awkward silences", "Smart background music auto-ducking", "Auto-generated subtitles and punch-in zooms"],
        officialUrl: "https://www.wisecut.ai",
        trending: false
    },
    {
        id: "munch-ai",
        name: "GetMunch",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro ~$49/mo",
        freeLimit: "Free trial lets you extract trending short-form clips from long YouTube videos.",
        description: "AI video repurposing platform that matches long-form video moments with live social search trends.",
        features: ["Extracts high-retention Shorts and Reels", "Auto-captions, reframing, and social post copy", "Trend analysis powered by marketing data"],
        officialUrl: "https://www.getmunch.com",
        trending: false
    },
    {
        id: "klap-app",
        name: "Klap",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Basic ~$23/mo",
        freeLimit: "Free trial lets you paste a YouTube link and preview AI-generated vertical Shorts.",
        description: "Turns YouTube videos into viral vertical Shorts, Reels, and TikToks with auto-zoom and captions.",
        features: ["1-click YouTube link to vertical Shorts", "Dynamic face-tracking auto-crop", "Customizable animated captions"],
        officialUrl: "https://klap.app",
        trending: false
    },
    {
        id: "vizard-ai",
        name: "Vizard.ai",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$14.50/mo",
        freeLimit: "Free plan includes 60 upload minutes/month and 720p exports for turning podcasts into Shorts.",
        description: "AI video editor and clipper that turns webinars and podcasts into ready-to-publish social clips.",
        features: ["AI speaker layout templates for two-person podcasts", "Animated captions and emoji highlights", "Built-in social media scheduler"],
        officialUrl: "https://vizard.ai",
        trending: false
    },

    // --- AI Audio, Music & Voice Tools (10) ---
    {
        id: "elevenlabs-reader",
        name: "ElevenReader App",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free iOS and Android app to listen to articles, PDFs, and ePub books in ultra-realistic AI voices.",
        description: "Mobile AI audio reader by ElevenLabs that narrates books, newsletters, and PDFs on the go.",
        features: ["Narrates PDFs, ePubs, and web links in 32 languages", "Hundreds of expressive narrator voices", "Available free on iOS and Android"],
        officialUrl: "https://elevenreader.io",
        trending: false
    },
    {
        id: "naturalreaders",
        name: "NaturalReader",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Personal ~$9.99/mo",
        freeLimit: "Free tier offers unlimited reading with free voices and 20 minutes/day of Plus AI voices.",
        description: "Versatile text-to-speech reader for students, dyslexia support, and commercial voiceover downloads.",
        features: ["Reads PDFs, Word docs, and webpages aloud", "Chrome extension and mobile app sync", "Commercial voiceover studio mode"],
        officialUrl: "https://www.naturalreaders.com",
        trending: false
    },
    {
        id: "listnr-ai",
        name: "Listnr AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Student ~$5/mo",
        freeLimit: "Free plan includes 1,000 words/month across 1,000+ voices in 142 languages.",
        description: "AI voice generator and podcast hosting platform with embeddable audio players for blogs.",
        features: ["1,000+ voices in 142 languages including Hindi", "Convert blog URLs into audio articles", "Exports MP3 and WAV files"],
        officialUrl: "https://listnr.ai",
        trending: false
    },
    {
        id: "lovo-genny",
        name: "LOVO (Genny)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$24/mo",
        freeLimit: "Free plan offers 20 minutes of voice generation and basic video timeline editing.",
        description: "AI voiceover and video production studio featuring 500+ emotional voices and sound effects.",
        features: ["Emotional voice styles (excited, serious, whisper)", "Built-in online video and subtitle editor", "Voice cloning and pronunciation editor"],
        officialUrl: "https://lovo.ai",
        trending: false
    },
    {
        id: "wellsaid-labs",
        name: "WellSaid Labs",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Maker ~$44/mo",
        freeLimit: "7-day free trial for testing studio-grade corporate training and e-learning voiceovers.",
        description: "Studio-quality AI voice generation platform trusted by instructional designers and enterprises.",
        features: ["Consistent, broadcast-clear voice avatars", "Phonetic spelling and pacing controls", "Team workspace collaboration"],
        officialUrl: "https://wellsaidlabs.com",
        trending: false
    },
    {
        id: "finevoice",
        name: "FineShare FineVoice",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$8.99/mo",
        freeLimit: "Free tier includes basic text-to-speech, voice changer, and audio extractor tools.",
        description: "All-in-one AI voice studio with text-to-speech, voice cloning, and real-time voice effects.",
        features: ["Multi-voice dialogue script editor", "Real-time voice changer for PC", "Audio transcription and vocal remover"],
        officialUrl: "https://www.fineshare.com",
        trending: false
    },
    {
        id: "fadr",
        name: "Fadr",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$10/mo",
        freeLimit: "Free plan offers unlimited MP3 stem separation (vocals, drums, bass, melody) and key/BPM detection.",
        description: "AI music remixing platform that splits songs into stems, detects MIDI chords, and creates DJ mashups.",
        features: ["Unlimited free vocal and instrument stem splits", "Automatic BPM, key, and MIDI chord extraction", "One-click AI remix and mashup maker"],
        officialUrl: "https://fadr.com",
        trending: false
    },
    {
        id: "splitter-ai",
        name: "VocalRemover.org",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free browser audio tools for vocal removal, pitch shifting, and BPM analysis.",
        description: "Fast, free browser-based AI audio toolkit for separating vocals from music and editing tracks.",
        features: ["Instant karaoke and acapella track splitter", "Audio pitch and tempo changer", "No account or installation required"],
        officialUrl: "https://vocalremover.org",
        trending: false
    },
    {
        id: "auphonic",
        name: "Auphonic",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$11/mo",
        freeLimit: "Free plan processes 2 hours of audio per month with automatic leveling and noise reduction.",
        description: "Automatic AI audio post-production web service that balances loudness and cleans podcast audio.",
        features: ["Broadcast-standard loudness normalization (-16 LUFS)", "Automatic noise, hum, and filler-word removal", "Direct publishing to YouTube and podcast hosts"],
        officialUrl: "https://auphonic.com",
        trending: false
    },
    {
        id: "stable-audio",
        name: "Stable Audio (Stability AI)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$11.99/mo",
        freeLimit: "Free tier grants 20 monthly credits for generating stereo music tracks and sound effects.",
        description: "Generative AI audio studio by Stability AI creating stereo instrumental music and custom SFX.",
        features: ["Generates 44.1kHz stereo music and sound effects", "Precise track length control up to 3 minutes", "Audio-to-audio style variation"],
        officialUrl: "https://stableaudio.com",
        trending: false
    }
);

// Refresh UI with 306+ verified tools
const batch5Badge = document.getElementById("totalToolsBadge");
if (batch5Badge) batch5Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 6: 50 NEW VERIFIED AI TOOLS (Tools #307 to #356) =====
AI_TOOLS.push(
    // --- AI Coding, Cloud & DevOps Tools (17) ---
    {
        id: "lovable-bolt-replit-v0",
        name: "Create.xyz",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19/mo",
        freeLimit: "Free tier lets you generate full-stack React web apps, APIs, and pages from text prompts.",
        description: "AI app builder that turns plain English descriptions and screenshots into live web applications.",
        features: ["Generates frontend and backend integrations from text", "Built-in database and AI model connectors", "One-click live web deployment"],
        officialUrl: "https://www.create.xyz",
        trending: false
    },
    {
        id: "softgen-ai",
        name: "Softgen",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$20/mo",
        freeLimit: "Free trial credits to generate Next.js web applications with Firebase auth and Stripe payments.",
        description: "Full-stack AI web app generator specialized in Next.js, Tailwind CSS, Firebase, and Stripe SaaS apps.",
        features: ["Generates Next.js apps with auth and payments", "Real-time code preview and editing", "GitHub export support"],
        officialUrl: "https://softgen.ai",
        trending: false
    },
    {
        id: "marblism",
        name: "Marblism",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$29/mo",
        freeLimit: "Free plan lets you generate a complete SaaS codebase with frontend, backend, and database.",
        description: "AI SaaS boilerplate generator that builds full-stack React and Node.js apps from a single prompt.",
        features: ["Generates database schema, API routes, and UI", "Built-in authentication and role permissions", "Downloadable full source code"],
        officialUrl: "https://marblism.com",
        trending: false
    },
    {
        id: "databutton",
        name: "Databutton",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$20/mo",
        freeLimit: "Free trial credits to build and deploy Python + React data and AI web applications.",
        description: "AI app builder combining a React frontend with a Python backend for data-heavy web apps.",
        features: ["Python backend + React frontend generation", "Reasoning AI developer agent", "One-click cloud deployment"],
        officialUrl: "https://databutton.com",
        trending: false
    },
    {
        id: "trickle-ai",
        name: "Trickle AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan includes AI credits for building and hosting websites, forms, and mini web apps.",
        description: "All-in-one AI website and app builder with built-in database, hosting, and visual design controls.",
        features: ["Built-in database and instant publishing", "Visual canvas for iterating on app screens", "Zero external hosting setup needed"],
        officialUrl: "https://www.trickle.so",
        trending: false
    },
    {
        id: "same-dev",
        name: "Same.new",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free daily credits to clone, remix, and deploy responsive web UIs from prompts or URLs.",
        description: "AI web UI builder that generates clean, responsive frontends and deploys them with one click.",
        features: ["Fast responsive UI generation", "Live browser sandbox preview", "One-click Netlify/web deployment"],
        officialUrl: "https://same.new",
        trending: false
    },
    {
        id: "tempo-labs",
        name: "Tempo Labs",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$30/mo",
        freeLimit: "Free tier lets you visually edit React codebases alongside AI generation.",
        description: "Visual React editor and AI builder allowing designers and developers to edit Tailwind code visually.",
        features: ["Figma-like visual editing directly on React components", "Two-way GitHub sync", "Generates PRDs and user flows automatically"],
        officialUrl: "https://www.tempo.new",
        trending: false
    },
    {
        id: "magic-patterns",
        name: "Magic Patterns",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Hobby ~$19/mo",
        freeLimit: "Free plan includes monthly AI UI generations exportable to React, Tailwind, and Figma.",
        description: "AI UI prototyping tool for product teams to generate interactive components and export to Figma.",
        features: ["Generates interactive React and Tailwind prototypes", "One-click export to Figma layers", "Custom component library support"],
        officialUrl: "https://www.magicpatterns.com",
        trending: false
    },
    {
        id: "uizard",
        name: "Uizard",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free plan includes 2 projects and monthly AI UI generation credits.",
        description: "AI UI design tool that converts hand-drawn wireframe sketches and screenshots into editable mockups.",
        features: ["Screenshot-to-editable-mockup converter", "Autodesigner generates multi-screen app flows", "Interactive click-through prototypes"],
        officialUrl: "https://uizard.io",
        trending: false
    },
    {
        id: "visily",
        name: "Visily",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$11/mo",
        freeLimit: "Free Starter plan includes unlimited boards and monthly AI wireframe credits.",
        description: "AI-powered wireframing and app UI design tool built for non-designers and product managers.",
        features: ["Text-to-diagram and screenshot-to-wireframe AI", "1,500+ UI component templates", "Exports designs to Figma"],
        officialUrl: "https://www.visily.ai",
        trending: false
    },
    {
        id: "banani-app",
        name: "Banani",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan lets you generate multi-screen mobile and web UI prototypes from text.",
        description: "Fast AI UI/UX generator creating cohesive multi-screen app flows exportable to Figma and HTML.",
        features: ["Generates complete multi-screen user flows", "Direct copy-paste to Figma", "Clean HTML/CSS code export"],
        officialUrl: "https://www.banani.co",
        trending: false
    },
    {
        id: "ellipsis-dev",
        name: "Ellipsis",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial for automated GitHub pull-request code reviews and bug fixes.",
        description: "AI code reviewer and bug-fixing bot that comments on GitHub PRs and writes tested fixes.",
        features: ["Automated logical bug detection on pull requests", "Generates working commit fixes in comments", "Custom team coding style rules"],
        officialUrl: "https://www.ellipsis.dev",
        trending: false
    },
    {
        id: "sweep-ai",
        name: "Sweep AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Open Source / Pro",
        freeLimit: "Free for open-source repositories; JetBrains autocomplete and refactoring assistant.",
        description: "AI coding assistant for JetBrains IDEs providing fast next-edit predictions and codebase search.",
        features: ["Next-edit prediction inside JetBrains IDEs", "Natural language multi-file refactoring", "Fast local codebase indexing"],
        officialUrl: "https://sweep.dev",
        trending: false
    },
    {
        id: "gitkraken-ai",
        name: "GitKraken AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$4.95/mo",
        freeLimit: "Free Git client tier includes AI commit message generation and pull request summaries.",
        description: "Visual Git client and VS Code extension with AI commit messages, merge conflict help, and PR summaries.",
        features: ["Auto-generates clear Git commit messages from diffs", "AI merge conflict explanation", "Visual commit graph across VS Code and Desktop"],
        officialUrl: "https://www.gitkraken.com",
        trending: false
    },
    {
        id: "komodor-k8s",
        name: "K8sGPT",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source CLI and Kubernetes operator for diagnosing cluster errors with AI.",
        description: "Open-source DevOps tool that scans Kubernetes clusters and explains pod/node issues in plain English.",
        features: ["Diagnoses Kubernetes cluster errors automatically", "Works with OpenAI, Azure, Anthropic, and local Ollama", "CNCF Sandbox open-source project"],
        officialUrl: "https://k8sgpt.ai",
        trending: false
    },
    {
        id: "sqlai-ai",
        name: "AI2SQL",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Start ~$9/mo",
        freeLimit: "7-day free trial for converting plain English into optimized SQL, MongoDB, and Pandas queries.",
        description: "Natural language to SQL generator supporting PostgreSQL, MySQL, BigQuery, and Snowflake.",
        features: ["Translates English questions into complex SQL joins", "SQL query formatter and performance optimizer", "Supports custom table schema uploads"],
        officialUrl: "https://www.ai2sql.io",
        trending: false
    },
    {
        id: "regex-ai",
        name: "AutoRegex",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free web tool for generating and explaining regular expressions using AI.",
        description: "Simple AI utility that converts plain English pattern descriptions into working Regex strings.",
        features: ["English-to-Regex and Regex-to-English translator", "Zero signup or login required", "Instant copy-paste for JS, Python, and PHP"],
        officialUrl: "https://www.autoregex.xyz",
        trending: false
    },

    // --- AI Writing, Marketing & Content Tools (16) ---
    {
        id: "content-at-scale",
        name: "BrandWell (Content at Scale)",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Tools / Paid plans",
        freeLimit: "Offers a free AI detector and paraphrasing tools alongside long-form SEO writer plans.",
        description: "Long-form SEO blog and brand content platform designed to publish research-backed articles.",
        features: ["Generates 2,000+ word SEO articles from keywords", "Free built-in AI content detector", "WordPress and Shopify direct sync"],
        officialUrl: "https://brandwell.ai",
        trending: false
    },
    {
        id: "neuroflash",
        name: "neuroflash",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$30/mo",
        freeLimit: "Free plan includes 2,000 words and 5 AI images per month across 100+ text templates.",
        description: "European AI content creation suite with brand voice, SEO optimization, and AI image generation.",
        features: ["100+ marketing and blog text templates", "Brand Hub for consistent company tone", "Strong German and English writing quality"],
        officialUrl: "https://neuroflash.com",
        trending: false
    },
    {
        id: "textcortex",
        name: "TextCortex",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$5.59/mo",
        freeLimit: "Free plan provides 20 daily creations with browser extension and custom knowledge bases.",
        description: "Customizable AI writing assistant that connects to your personal files and works across 30,000+ websites.",
        features: ["ZenoChat assistant trained on your uploaded docs", "Works inside Gmail, Notion, Docs, and LinkedIn", "Custom persona and tone presets"],
        officialUrl: "https://textcortex.com",
        trending: false
    },
    {
        id: "longshot-ai",
        name: "LongShot AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19/mo",
        freeLimit: "Free plan includes daily credits for fact-checked blog writing and semantic SEO checks.",
        description: "Fact-checked AI blog writer that verifies claims with citations and optimizes content for Google.",
        features: ["FactGPT verifies claims with real-time sources", "Semantic SEO score and headline generator", "WordPress and Ghost integrations"],
        officialUrl: "https://www.longshot.ai",
        trending: false
    },
    {
        id: "ink-for-all",
        name: "INK Editor",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$39/mo",
        freeLimit: "Free trial includes 10,000 AI words and SEO optimization scoring.",
        description: "AI writing and SEO optimization assistant built to help articles rank higher while sounding natural.",
        features: ["Real-time SEO optimization checklist", "AI keyword clustering and research", "AI image generator built into editor"],
        officialUrl: "https://inkforall.com",
        trending: false
    },
    {
        id: "frase-outline-hypotenuse",
        name: "Hypotenuse AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Entry ~$19/mo",
        freeLimit: "7-day free trial for bulk e-commerce product descriptions and SEO blog articles.",
        description: "AI content platform tailored for e-commerce brands to generate bulk product descriptions and category copy.",
        features: ["Bulk product description generator from CSV/Shopify", "SEO attribute and keyword enrichment", "Brand voice style enforcement"],
        officialUrl: "https://www.hypotenuse.ai",
        trending: false
    },
    {
        id: "copysmith-describely",
        name: "Describely",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Core ~$9/mo",
        freeLimit: "Free plan lets e-commerce sellers generate AI product descriptions and SEO tags for 5 products.",
        description: "AI product content management platform for Shopify, Amazon, and WooCommerce stores.",
        features: ["Direct Shopify and WooCommerce catalog sync", "Bulk product title, bullet, and meta tag generation", "SEO keyword optimization for product pages"],
        officialUrl: "https://describely.ai",
        trending: false
    },
    {
        id: "adcreative-ai",
        name: "AdCreative.ai",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$25/mo",
        freeLimit: "7-day free trial grants 10 credits to generate conversion-scored ad banners and ad copy.",
        description: "AI advertising platform that generates high-converting social ad creatives, headlines, and product photos.",
        features: ["Conversion score prediction on every ad banner", "Auto-resizes creatives for Meta, Google, and LinkedIn", "Competitor ad insights"],
        officialUrl: "https://www.adcreative.ai",
        trending: false
    },
    {
        id: "predis-ai",
        name: "Predis.ai",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$27/mo",
        freeLimit: "Free plan includes 15 AI-generated social posts/carousels per month with scheduling.",
        description: "AI social media manager that creates Instagram carousels, Reels, captions, and hashtags from one prompt.",
        features: ["Generates ready-to-post carousels, videos, and captions", "Built-in content calendar and auto-posting", "Competitor social media analysis"],
        officialUrl: "https://predis.ai",
        trending: false
    },
    {
        id: "buffer-ai",
        name: "Buffer AI Assistant",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free (Up to 3 Channels)",
        freeLimit: "Free forever plan includes 3 social channels and unlimited AI post ideas and rewrites.",
        description: "Social media scheduling platform with built-in AI assistant to repurpose posts across platforms.",
        features: ["Repurposes one post for LinkedIn, X, Instagram, and Threads", "Brainstorms post hooks and hashtags", "Free scheduling for 3 social accounts"],
        officialUrl: "https://buffer.com/ai-assistant",
        trending: false
    },
    {
        id: "hootsuite-owlywriter",
        name: "Hootsuite OwlyWriter AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Tools / Paid plans",
        freeLimit: "Offers free AI caption, bio, and hashtag generators on the web without signup.",
        description: "Social media AI copywriter that turns top-performing posts and web links into fresh social captions.",
        features: ["Free web caption and hashtag generators", "Turns blog URLs into social posts automatically", "Repurposes your best-performing past posts"],
        officialUrl: "https://www.hootsuite.com/social-media-tools/ai-caption-generator",
        trending: false
    },
    {
        id: "quill-wordvice",
        name: "Wordvice AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.95/mo",
        freeLimit: "Free tier includes AI proofreader, paraphraser, summarizer, and translator with word limits.",
        description: "Academic and business writing suite featuring AI proofreading, paraphrasing, and plagiarism checks.",
        features: ["Academic, admissions, and business editing modes", "Built-in paraphraser and text summarizer", "MS Word add-in available"],
        officialUrl: "https://wordvice.ai",
        trending: false
    },
    {
        id: "scribbr-ai",
        name: "Scribbr AI Tools",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Tools / Paid Checks",
        freeLimit: "Free grammar checker, citation generator, summarizer, and basic AI detector for students.",
        description: "Student-focused academic toolkit offering free APA/MLA citation generators, grammar checks, and summarizer.",
        features: ["100% free APA, MLA, and Chicago citation generator", "Free grammar checker and text summarizer", "Academic proofreading tools"],
        officialUrl: "https://www.scribbr.com",
        trending: false
    },
    {
        id: "citationsy",
        name: "Citationsy",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free plan lets students organize references and generate citations in 9,000+ styles.",
        description: "Clean, ad-free citation and bibliography manager for research papers, books, and websites.",
        features: ["Supports 9,000+ citation styles (APA, MLA, IEEE, Harvard)", "Chrome extension cites webpages in 1 click", "Exports bibliographies to Word and BibTeX"],
        officialUrl: "https://citationsy.com",
        trending: false
    },
    {
        id: "copyleaks",
        name: "Copyleaks",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Personal ~$7.99/mo",
        freeLimit: "Free daily AI content detection scans in browser and Chrome extension.",
        description: "Enterprise AI text detector and plagiarism scanner supporting 30+ languages and source code checks.",
        features: ["Detects AI text across 30+ languages", "Source code plagiarism and AI detection", "Chrome extension and LMS integrations"],
        officialUrl: "https://copyleaks.com",
        trending: false
    },
    {
        id: "undetectable-ai",
        name: "Undetectable AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Detector / Paid Rewriter",
        freeLimit: "Free multi-detector check shows how multiple AI detectors score your text.",
        description: "AI content analyzer and readability rewriter that checks text against major detection models.",
        features: ["Simultaneous multi-detector score preview", "Adjustable readability levels (High School to PhD)", "API and web editor"],
        officialUrl: "https://undetectable.ai",
        trending: false
    },

    // --- AI Productivity, Career, Learning & Design (17) ---
    {
        id: "teal-hq",
        name: "Teal AI Resume Builder",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Teal+ ~$9/wk",
        freeLimit: "Free forever plan includes unlimited resumes, job tracker, and basic AI resume bullet improvements.",
        description: "AI resume builder and job application tracker that tailors your resume keywords to any job description.",
        features: ["Matches resume keywords against job descriptions", "AI bullet-point and professional summary writer", "Built-in job application tracker Chrome extension"],
        officialUrl: "https://www.tealhq.com",
        trending: false
    },
    {
        id: "kickresume",
        name: "Kickresume",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$7/mo",
        freeLimit: "Free plan includes 4 resume templates, basic AI writer, and ATS resume checker.",
        description: "AI resume and cover letter builder featuring recruiter-approved templates and ATS score analysis.",
        features: ["AI resume and cover letter generator", "ATS readability and score checker", "Turns your resume into a personal website"],
        officialUrl: "https://www.kickresume.com",
        trending: false
    },
    {
        id: "rezi-ai",
        name: "Rezi",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$29/mo",
        freeLimit: "Free plan includes 1 ATS-optimized resume, AI keyword targeting, and PDF download.",
        description: "ATS-focused AI resume builder engineered to pass automated corporate applicant tracking filters.",
        features: ["Real-time Rezi Score grades ATS compatibility", "AI bullet point writer and keyword targeting", "Instant PDF and DOCX exports"],
        officialUrl: "https://www.rezi.ai",
        trending: false
    },
    {
        id: "final-round-ai",
        name: "Final Round AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial includes mock interview practice sessions and AI resume revision tools.",
        description: "AI interview preparation copilot offering role-specific mock interviews and real-time feedback.",
        features: ["Role-specific AI mock interviews", "Resume-to-interview question generator", "Post-interview performance scorecard"],
        officialUrl: "https://www.finalroundai.com",
        trending: false
    },
    {
        id: "yoodli-ai",
        name: "Yoodli",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8/mo",
        freeLimit: "Free plan includes 5 private AI speech coaching sessions with pacing and filler-word analytics.",
        description: "Private AI communication coach that analyzes your speaking pace, filler words, and clarity on calls.",
        features: ["Tracks filler words ('like', 'um') and speaking speed", "Roleplay practice for job interviews and pitches", "Private real-time nudges during Zoom/Meet calls"],
        officialUrl: "https://yoodli.ai",
        trending: false
    },
    {
        id: "quizlet-qchat",
        name: "Quizlet AI (Magic Notes)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$7.99/mo",
        freeLimit: "Free tier lets students upload class notes to auto-generate flashcards and practice quizzes.",
        description: "AI study platform that transforms lecture notes and PDFs into flashcards, study guides, and practice tests.",
        features: ["Auto-generates flashcards from uploaded notes", "Adaptive practice tests and spaced repetition", "Web, iOS, and Android apps"],
        officialUrl: "https://quizlet.com",
        trending: false
    },
    {
        id: "anki-gpt-gizmo",
        name: "Gizmo AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$5.99/mo",
        freeLimit: "Free plan lets students import YouTube videos, PDFs, and notes into gamified AI flashcards.",
        description: "Gamified AI flashcard and active-recall tutor that turns study materials into bite-sized quizzes.",
        features: ["Converts YouTube lectures and PDFs into flashcards", "Spaced repetition memory scheduler", "AI tutor explains wrong answers step-by-step"],
        officialUrl: "https://gizmo.ai",
        trending: false
    },
    {
        id: "knowt",
        name: "Knowt",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$4.99/mo",
        freeLimit: "Free forever plan includes unlimited Learn mode, flashcards, and AI lecture note summaries.",
        description: "Free Quizlet alternative with AI note-taker that turns lecture videos and PDFs into study sets.",
        features: ["Free unlimited Learn mode and practice tests", "AI lecture recorder and PDF summarizer", "1-click Quizlet flashcard importer"],
        officialUrl: "https://knowt.com",
        trending: false
    },
    {
        id: "caktus-study",
        name: "StudyFetch",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$8/mo",
        freeLimit: "Free plan lets students upload course materials to generate flashcards, quizzes, and Spark.E tutor chat.",
        description: "AI study suite that turns PowerPoints, lectures, and PDFs into interactive study guides and audio recaps.",
        features: ["Spark.E AI tutor trained on your class slides", "Auto-generates practice exams and flashcards", "Live lecture audio note-taker"],
        officialUrl: "https://www.studyfetch.com",
        trending: false
    },
    {
        id: "duolingo-max",
        name: "Duolingo AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Super & Max",
        freeLimit: "Free gamified lessons across 40+ languages; Max adds AI Explain My Answer and Roleplay.",
        description: "World's most popular gamified language learning app enhanced with AI personalized lessons and roleplay.",
        features: ["Bite-sized daily lessons in 40+ languages", "AI Roleplay conversations and mistake explanations", "Available on iOS, Android, and Web"],
        officialUrl: "https://www.duolingo.com",
        trending: false
    },
    {
        id: "speak-app",
        name: "Speak (AI Language Tutor)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Premium ~$16/mo",
        freeLimit: "7-day free trial for real-time AI voice conversation practice with instant pronunciation feedback.",
        description: "AI speaking-first language tutor that lets you practice real conversations aloud with instant corrections.",
        features: ["Real-time spoken conversation practice", "Instant grammar and pronunciation feedback", "Custom roleplay scenarios for travel and work"],
        officialUrl: "https://www.speak.com",
        trending: false
    },
    {
        id: "my-mind",
        name: "mymind",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Student ~$5.99/mo",
        freeLimit: "Free tier lets you save up to 100 cards (images, links, notes) with automatic AI visual tagging.",
        description: "Private visual bookmarking and note space that auto-tags every saved link, quote, and image with AI.",
        features: ["Zero folders or manual tagging required", "Search saved screenshots by text or color inside image", "100% private with no social feeds or ads"],
        officialUrl: "https://mymind.com",
        trending: false
    },
    {
        id: "raindrop-ai",
        name: "Raindrop.io AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$2.50/mo",
        freeLimit: "Free forever bookmark manager across all devices; Pro adds AI tag/folder suggestions and full-text search.",
        description: "All-in-one bookmark organizer with AI suggestions to auto-sort saved articles, videos, and links.",
        features: ["AI suggests folders and tags for every saved link", "Full-text search across saved webpages and PDFs", "Apps for Chrome, Firefox, iOS, Android, and Mac"],
        officialUrl: "https://raindrop.io",
        trending: false
    },
    {
        id: "todoist-ai",
        name: "Todoist AI Assistant",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$4/mo",
        freeLimit: "Free plan includes 5 active projects and natural language task scheduling; Pro adds AI task breakdown.",
        description: "Clean task manager with AI Assistant that breaks complex goals into actionable sub-tasks.",
        features: ["Natural language due dates ('every Monday at 9am')", "AI breaks big projects into actionable steps", "Cross-platform sync across all devices"],
        officialUrl: "https://todoist.com",
        trending: false
    },
    {
        id: "clickup-brain",
        name: "ClickUp Brain",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Forever / AI Add-on ~$7/mo",
        freeLimit: "Free forever workspace includes tasks, docs, and trial AI responses across your projects.",
        description: "All-in-one project management workspace with AI knowledge manager, standup summaries, and doc writer.",
        features: ["Answers questions across tasks, docs, and wikis", "Automated project progress updates and standups", "AI task and subtask generator"],
        officialUrl: "https://clickup.com/ai",
        trending: false
    },
    {
        id: "asana-ai",
        name: "Asana AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Personal / Starter ~$10.99/mo",
        freeLimit: "Free Personal plan supports up to 10 teammates; paid tiers unlock AI Studio workflow automation.",
        description: "Team project management platform with AI smart goals, status updates, and no-code workflow rules.",
        features: ["AI Smart Status drafts project updates automatically", "AI Studio builds rule-based task automations", "Timeline, board, and list views"],
        officialUrl: "https://asana.com",
        trending: false
    },
    {
        id: "linear-ai",
        name: "Linear",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$8/mo",
        freeLimit: "Free plan includes unlimited members and 250 active issues with AI duplicate detection and triage.",
        description: "High-speed product and issue tracker built for modern software teams with AI triage and summaries.",
        features: ["Keyboard-first ultra-fast interface", "AI detects duplicate issues and suggests labels", "Deep GitHub, GitLab, and Slack integration"],
        officialUrl: "https://linear.app",
        trending: false
    }
);

// Refresh UI with 356+ verified tools
const batch6Badge = document.getElementById("totalToolsBadge");
if (batch6Badge) batch6Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 7: 50 NEW VERIFIED AI TOOLS (Tools #357 to #406) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents & Research (14) ---
    {
        id: "chatgpt-deep-research",
        name: "Deep Research (OpenAI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Limited / Plus ~$20/mo",
        freeLimit: "Free ChatGPT accounts receive lightweight monthly Deep Research queries with cited reports.",
        description: "Autonomous web research agent inside ChatGPT that reads dozens of sources to compile cited reports.",
        features: ["Multi-step web browsing and source synthesis", "Generates structured reports with inline citations", "Built directly into ChatGPT"],
        officialUrl: "https://chatgpt.com",
        trending: false
    },
    {
        id: "google-ai-studio",
        name: "Google AI Studio",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pay-As-You-Go",
        freeLimit: "Generous free developer playground with 1M+ token context window and multimodal Gemini access.",
        description: "Google's developer prototyping studio for testing Gemini models, live screen sharing, and structured prompts.",
        features: ["Massive context window for long videos and codebases", "Stream Realtime screen/voice assistant mode", "One-click API key and SDK code export"],
        officialUrl: "https://aistudio.google.com",
        trending: false
    },
    {
        id: "anthropic-console",
        name: "Anthropic Console (Workbench)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial Credits / Pay-As-You-Go",
        freeLimit: "Free prompt generator and evaluator tools with initial developer API test credits.",
        description: "Developer prompt engineering workbench with built-in AI prompt optimizer and test-case generator.",
        features: ["Auto-generates structured XML prompts from rough ideas", "Side-by-side prompt version testing", "Exports Python and TypeScript API snippets"],
        officialUrl: "https://console.anthropic.com",
        trending: false
    },
    {
        id: "replicate-playground",
        name: "Replicate",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pay-Per-Second",
        freeLimit: "Free starter credits to run thousands of open-source image, video, audio, and LLM models in browser.",
        description: "Cloud platform and web playground for running thousands of open-source AI models via browser or API.",
        features: ["Test FLUX, Whisper, Llama, and video models in browser", "Zero GPU setup required", "Simple REST API for developers"],
        officialUrl: "https://replicate.com",
        trending: false
    },
    {
        id: "fal-ai",
        name: "fal.ai",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pay-As-You-Go",
        freeLimit: "Free starter credits on signup to run ultra-fast generative media and LLM models.",
        description: "High-speed generative media inference cloud offering browser playgrounds for image, video, and audio models.",
        features: ["Sub-second image and video model inference", "Interactive browser model playgrounds", "Developer-friendly APIs and webhooks"],
        officialUrl: "https://fal.ai",
        trending: false
    },
    {
        id: "fireworks-ai",
        name: "Fireworks AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Credits / Pay-As-You-Go",
        freeLimit: "Free trial credits on signup for testing ultra-fast open-weights text and vision models.",
        description: "Fast generative AI inference platform running DeepSeek, Llama, Qwen, and FLUX models at scale.",
        features: ["High-throughput OpenAI-compatible API", "Browser chat and function-calling playground", "Fine-tuning and vision model support"],
        officialUrl: "https://fireworks.ai",
        trending: false
    },
    {
        id: "cerebras-inference",
        name: "Cerebras Inference",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier",
        freeLimit: "Free web chat and developer tier running Llama and Qwen at over 2,000 tokens per second.",
        description: "Wafer-scale AI inference engine delivering near-instantaneous LLM responses for coding and chat.",
        features: ["2,000+ tokens/sec ultra-fast response generation", "Free web playground with zero waiting", "OpenAI-compatible developer API"],
        officialUrl: "https://inference.cerebras.ai",
        trending: false
    },
    {
        id: "sambanova-cloud",
        name: "SambaNova Cloud",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Developer Tier",
        freeLimit: "Free cloud playground and API access for fast DeepSeek and Llama model inference.",
        description: "High-speed AI inference cloud offering free browser access to large open-weights reasoning models.",
        features: ["Fast inference for large open-source models", "Browser chat and developer API", "Zero local hardware required"],
        officialUrl: "https://cloud.sambanova.ai",
        trending: false
    },
    {
        id: "crewai",
        name: "CrewAI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Enterprise",
        freeLimit: "Free open-source Python framework for orchestrating role-playing autonomous AI agent teams.",
        description: "Popular multi-agent orchestration framework where specialized AI agents collaborate to complete workflows.",
        features: ["Assign distinct roles (Researcher, Writer, Reviewer) to agents", "Works with OpenAI, Anthropic, Gemini, and Ollama", "Visual CrewAI Studio available"],
        officialUrl: "https://www.crewai.com",
        trending: false
    },
    {
        id: "autogen-microsoft",
        name: "Microsoft AutoGen",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source framework and AutoGen Studio no-code UI by Microsoft Research.",
        description: "Multi-agent conversation framework enabling multiple AI agents to write and execute code together.",
        features: ["Multi-agent collaborative problem solving", "AutoGen Studio visual drag-and-drop builder", "Supports local and cloud LLMs"],
        officialUrl: "https://microsoft.github.io/autogen/",
        trending: false
    },
    {
        id: "danswer-onyx",
        name: "Onyx (Danswer)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source Self-Hosted)",
        freeLimit: "Free open-source enterprise search and chat assistant connecting Slack, Google Drive, and Notion.",
        description: "Open-source workplace AI assistant that answers team questions from internal docs with citations.",
        features: ["Connects Google Drive, Notion, Slack, and GitHub", "Grounded answers with clickable document citations", "Self-hostable with privacy controls"],
        officialUrl: "https://www.onyx.app",
        trending: false
    },
    {
        id: "glean-ai",
        name: "Glean",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Enterprise (Custom Demo)",
        freeLimit: "Enterprise workplace AI search platform; request demo for company-wide deployment.",
        description: "Enterprise AI work assistant that searches across all company apps while respecting user permissions.",
        features: ["Unified search across 100+ SaaS workplace apps", "Respects existing file access permissions", "Custom AI agents for HR, IT, and sales"],
        officialUrl: "https://www.glean.com",
        trending: false
    },
    {
        id: "research-rabbit",
        name: "ResearchRabbit",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free for Researchers",
        freeLimit: "Completely free forever for academic researchers and students to map literature networks.",
        description: "Interactive citation-mapping and literature discovery app often called 'Spotify for research papers'.",
        features: ["Interactive network graphs of papers and co-authors", "Personalized new paper alerts", "Syncs directly with Zotero"],
        officialUrl: "https://www.researchrabbit.ai",
        trending: false
    },
    {
        id: "scite-ai",
        name: "scite.ai",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Individual ~$12/mo",
        freeLimit: "7-day free trial and free browser extension showing supporting vs. contrasting paper citations.",
        description: "Smart citation platform that shows whether subsequent scientific studies support or dispute a claim.",
        features: ["Smart Citations show supporting vs. contrasting evidence", "AI Assistant backed by peer-reviewed full texts", "Chrome extension for Google Scholar and PubMed"],
        officialUrl: "https://scite.ai",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (14) ---
    {
        id: "magnific-skin-enhancer",
        name: "Krea Enhancer & Upscaler",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Pro ~$10/mo",
        freeLimit: "Free daily compute credits to upscale and add realistic detail to blurry or AI-generated images.",
        description: "High-detail AI image upscaler and texture enhancer with prompt-guided detail control.",
        features: ["Upscales images with realistic skin and surface textures", "Resemblance and AI strength sliders", "Fast browser-based processing"],
        officialUrl: "https://www.krea.ai/apps/image/enhancer",
        trending: false
    },
    {
        id: "topaz-photo-ai",
        name: "Topaz Photo AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / One-Time ~$199",
        freeLimit: "Free downloadable trial lets you test AI denoising, sharpening, and face recovery locally.",
        description: "Professional desktop AI photo restoration software for photographers to denoise, sharpen, and upscale RAWs.",
        features: ["Local GPU processing with zero cloud uploads", "RAW denoising, motion-blur sharpening, and face recovery", "Plugin for Adobe Lightroom and Photoshop"],
        officialUrl: "https://www.topazlabs.com/topaz-photo-ai",
        trending: false
    },
    {
        id: "luminar-neo",
        name: "Luminar Neo (Skylum)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "7-day free trial with AI Sky Replacement, Relight AI, and Generative Erase tools.",
        description: "AI-powered creative photo editor for landscape and portrait photographers.",
        features: ["One-click AI Sky Replacement and Relight AI", "GenErase and GenExpand generative photo tools", "Works standalone or as Lightroom/Photoshop plugin"],
        officialUrl: "https://skylum.com/luminar",
        trending: false
    },
    {
        id: "evoto-ai",
        name: "Evoto AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Pay-Per-Export",
        freeLimit: "Free unlimited editing and previews; pay only per exported high-resolution photo.",
        description: "AI portrait retouching studio for photographers that automates skin smoothing, stray hair removal, and color grading.",
        features: ["Natural skin retouching and stray hair cleanup", "Batch sync edits across hundreds of wedding/event photos", "Tethered shooting support"],
        officialUrl: "https://www.evoto.ai",
        trending: false
    },
    {
        id: "imagen-google-whisk",
        name: "Google Whisk (Labs)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free experimental AI image remixing tool by Google Labs powered by Imagen.",
        description: "Visual prompt-free AI image mixer where you combine Subject, Scene, and Style reference images.",
        features: ["Remix images visually without writing long prompts", "Combine subject, background, and art style cards", "Powered by Google Imagen"],
        officialUrl: "https://labs.google/fx/tools/whisk",
        trending: false
    },
    {
        id: "imagefx-google",
        name: "Google ImageFX",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free AI image generator by Google Labs with expressive prompt chips and photorealistic output.",
        description: "Google's creative image generator featuring interactive keyword chips to easily explore visual variations.",
        features: ["Photorealistic Imagen image generation", "Interactive prompt chips for fast style tweaking", "Free with a standard Google account"],
        officialUrl: "https://labs.google/fx/tools/image-fx",
        trending: false
    },
    {
        id: "reve-image",
        name: "Reve Image",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Paid top-ups",
        freeLimit: "Free signup credits plus daily refreshing credits for high-adherence text-to-image generation.",
        description: "High-precision AI image generator prized for strict prompt adherence, typography, and aesthetic composition.",
        features: ["Follows complex multi-object prompts accurately", "Clean text rendering inside images", "Fast browser generation"],
        officialUrl: "https://preview.reve.art",
        trending: false
    },
    {
        id: "ideogram-canvas",
        name: "Visual Electric",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$16/mo",
        freeLimit: "Free plan includes monthly image generations on an infinite moodboard canvas.",
        description: "Infinite moodboard-style AI image generator designed for art directors, brand designers, and creatives.",
        features: ["Infinite canvas built for visual moodboarding", "Curated aesthetic photography and color presets", "Remixing and upscaling right on canvas"],
        officialUrl: "https://visualelectric.com",
        trending: false
    },
    {
        id: "flair-ai",
        name: "Flair.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8/mo",
        freeLimit: "Free plan allows creating up to 10 product photography designs per month.",
        description: "AI product photoshoot generator where you drag-and-drop 3D props around your product bottle or box.",
        features: ["Drag-and-drop stage builder for product photography", "Consistent brand lighting and reflections", "Ideal for skincare, beverage, and e-commerce brands"],
        officialUrl: "https://flair.ai",
        trending: false
    },
    {
        id: "pebblely",
        name: "Pebblely",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$15/mo",
        freeLimit: "Free plan includes 40 AI product photos per month across 40+ curated studio themes.",
        description: "One-click AI product background generator that turns plain phone photos into studio product shots.",
        features: ["40 free monthly product renders", "Automatic realistic shadows and reflections", "Resize images for Instagram, Amazon, and Shopify"],
        officialUrl: "https://pebblely.com",
        trending: false
    },
    {
        id: "mokker-ai",
        name: "Mokker AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$13/mo",
        freeLimit: "Free trial credits to replace product photo backgrounds with realistic studio scenes.",
        description: "AI product photography tool designed for e-commerce teams to generate high-res catalog images.",
        features: ["Preserves exact product labels and logos", "Hundreds of lifestyle and studio templates", "High-resolution print and web exports"],
        officialUrl: "https://mokker.ai",
        trending: false
    },
    {
        id: "headshotpro",
        name: "HeadshotPro",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (One-Time from ~$29)",
        freeLimit: "One-time package pricing (no recurring subscription) to generate 40+ studio LinkedIn headshots.",
        description: "AI corporate headshot generator that turns casual selfies into studio-lit LinkedIn and team portraits.",
        features: ["40 to 120+ studio-quality headshots per shoot", "Multiple outfits and office/studio backdrops", "No monthly subscription—one-time payment"],
        officialUrl: "https://www.headshotpro.com",
        trending: false
    },
    {
        id: "aragon-ai",
        name: "Aragon AI",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (One-Time from ~$35)",
        freeLimit: "One-time payment generates dozens of realistic professional headshots in under 30 minutes.",
        description: "Fast AI headshot studio transforming everyday selfies into realistic executive and resume portraits.",
        features: ["High-realism skin texture and lighting", "Built-in AI photo editor for outfit/background tweaks", "Money-back guarantee if unsatisfied"],
        officialUrl: "https://www.aragon.ai",
        trending: false
    },
    {
        id: "magic-eraser-io",
        name: "Magic Studio (Magic Eraser)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$14.99/mo",
        freeLimit: "Free browser tools for removing objects and backgrounds without creating an account.",
        description: "Collection of simple browser AI image tools including Magic Eraser, Background Remover, and Image Enlarger.",
        features: ["Instant brush-based object removal in browser", "No login required for standard downloads", "Bulk image background removal"],
        officialUrl: "https://magicstudio.com",
        trending: false
    },

    // --- AI Video Generation & Editing (12) ---
    {
        id: "veo-google-flow",
        name: "Google Flow (Veo)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Limited / Google AI Pro",
        freeLimit: "Available via Google Labs / Gemini AI Pro tiers for cinematic Veo video generation and scene building.",
        description: "Google's AI filmmaking tool powered by Veo for generating cinematic clips with consistent characters and camera moves.",
        features: ["Cinematic 1080p+ video generation powered by Veo", "Scene builder for chaining multiple shots together", "Native audio and camera angle controls"],
        officialUrl: "https://labs.google/fx/tools/flow",
        trending: false
    },
    {
        id: "seedance-bytedance",
        name: "Jimeng / Dreamina AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Paid plans",
        freeLimit: "Free daily login credits for generating AI images, talking avatars, and smooth video clips.",
        description: "Creative AI image and video studio by CapCut/ByteDance featuring lip-sync avatars and video generation.",
        features: ["Daily free generation credits", "AI lip-sync and talking portrait animation", "Image-to-video and text-to-image in one studio"],
        officialUrl: "https://dreamina.capcut.com",
        trending: false
    },
    {
        id: "hunyuan-video",
        name: "Tencent HunyuanVideo",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source / Web)",
        freeLimit: "Open-source video generation model accessible free via web demos and Hugging Face.",
        description: "Leading open-weights AI video model delivering realistic motion, lighting, and cinematic framing.",
        features: ["Open-source high-realism video synthesis", "Strong human motion and physical coherence", "Run locally or on cloud playgrounds"],
        officialUrl: "https://hunyuan.tencent.com",
        trending: false
    },
    {
        id: "skyreels",
        name: "SkyReels",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free tier credits for generating AI short dramas, scripts, storyboards, and video scenes.",
        description: "AI short-drama and storytelling video studio generating scripts, consistent characters, and scenes.",
        features: ["End-to-end script, storyboard, and video generation", "Consistent character casting across scenes", "Built-in lip-sync and voiceovers"],
        officialUrl: "https://www.skyreels.ai",
        trending: false
    },
    {
        id: "morph-studio",
        name: "Morph Studio",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$10/mo",
        freeLimit: "Free starter credits to storyboard and generate multi-shot AI videos on a visual canvas.",
        description: "Node-based AI filmmaking storyboard studio combining image and video generation models.",
        features: ["Visual storyboard canvas for multi-scene videos", "Connects multiple image and video models", "Frame interpolation and camera motion controls"],
        officialUrl: "https://www.morphstudio.com",
        trending: false
    },
    {
        id: "decart-oasis",
        name: "Decart (Oasis AI)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free Demo",
        freeLimit: "Free interactive browser demo generating real-time playable video worlds frame-by-frame.",
        description: "Real-time interactive AI world model that renders playable video environments instantaneously as you move.",
        features: ["Playable real-time AI video world generation", "Zero installation—runs directly in browser", "Demonstrates next-gen interactive video AI"],
        officialUrl: "https://oasis.decart.ai",
        trending: false
    },
    {
        id: "wondershare-filmora",
        name: "Wondershare Filmora AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid from ~$9.99/mo",
        freeLimit: "Free trial version includes AI Copilot, auto-captions, and smart cutout with export watermark.",
        description: "Beginner-friendly desktop and mobile video editor packed with AI Copilot, text-to-video, and voice cloning.",
        features: ["AI Smart Cutout and motion tracking", "Auto-captions, AI music generator, and vocal remover", "Windows, Mac, iOS, and Android apps"],
        officialUrl: "https://filmora.wondershare.com",
        trending: false
    },
    {
        id: "clipchamp-microsoft",
        name: "Microsoft Clipchamp",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Essentials ~$11.99/mo",
        freeLimit: "Free unlimited 1080p watermark-free video exports with AI auto-captions and text-to-speech.",
        description: "Free browser and Windows video editor by Microsoft featuring AI voiceovers, auto-captions, and auto-compose.",
        features: ["Free 1080p exports with zero watermark", "Built-in realistic AI text-to-speech voiceovers", "Automatic caption generator and silence remover"],
        officialUrl: "https://clipchamp.com",
        trending: false
    },
    {
        id: "gling-ai",
        name: "Gling AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Creator ~$10/mo",
        freeLimit: "Free trial lets YouTubers auto-cut bad takes, silences, and filler words from raw video.",
        description: "AI video editing assistant built specifically for talking-head YouTubers to cut rough footage in minutes.",
        features: ["Automatically removes bad takes, silences, and 'ums'", "Exports clean timelines directly to Premiere, DaVinci, and Final Cut", "Auto-captions and zoom cuts"],
        officialUrl: "https://www.gling.ai",
        trending: false
    },
    {
        id: "autopod",
        name: "AutoPod",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free 30-Day Trial / ~$29/mo",
        freeLimit: "30-day free trial for automated multi-camera podcast editing inside Adobe Premiere Pro.",
        description: "Premiere Pro plugin that automatically cuts multi-camera video podcasts based on who is speaking.",
        features: ["Instant multi-camera speaker switching in Premiere Pro", "Social clip creator and jump-cut editor", "Saves hours on 2-to-4 person video podcasts"],
        officialUrl: "https://www.autopod.fm",
        trending: false
    },
    {
        id: "unscreen",
        name: "Unscreen",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free online video background remover for short GIF and MP4 clips without a green screen.",
        description: "Automatic AI video background remover that works on any footage without needing a physical green screen.",
        features: ["100% automatic green-screen-free background removal", "Browser-based drag-and-drop workflow", "Supports MP4, WebM, and GIF formats"],
        officialUrl: "https://www.unscreen.com",
        trending: false
    },
    {
        id: "remaker-ai",
        name: "Remaker AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Credits / Paid top-ups",
        freeLimit: "Free signup credits for AI portrait tools, background removal, and video/photo upscaling.",
        description: "Web-based AI media toolkit offering image upscaling, background replacement, and talking photos.",
        features: ["Fast browser-based photo and video tools", "Batch image background remover and upscaler", "No software installation required"],
        officialUrl: "https://remaker.ai",
        trending: false
    },

    // --- AI Audio, Music & Voice Tools (10) ---
    {
        id: "sesame-csm",
        name: "Sesame Voice AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Web Demo",
        freeLimit: "Free interactive browser voice demo showcasing emotional, natural conversational speech.",
        description: "Conversational speech AI research demo famous for lifelike pauses, laughter, and emotional warmth.",
        features: ["Ultra-natural conversational cadence and emotion", "Real-time interactive voice chat in browser", "Open-weights CSM speech model"],
        officialUrl: "https://www.sesame.com",
        trending: false
    },
    {
        id: "hume-ai",
        name: "Hume AI (EVI)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Creator ~$3/mo",
        freeLimit: "Free plan includes 10,000 monthly characters for emotionally expressive text-to-speech and voice chat.",
        description: "Empathic voice AI platform that detects vocal tone and generates speech with nuanced emotion.",
        features: ["Empathic Voice Interface (EVI) responds to user tone", "Octave expressive text-to-speech engine", "Low-latency voice API and web studio"],
        officialUrl: "https://www.hume.ai",
        trending: false
    },
    {
        id: "kokoro-tts",
        name: "Kokoro TTS",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free lightweight open-source text-to-speech model runnable in browser or locally.",
        description: "Compact, high-quality open-weights text-to-speech model delivering fast natural voices on any device.",
        features: ["Apache 2.0 open-source license for free commercial use", "Runs fast even on CPU and browser WebGPU", "Multiple natural English and international voices"],
        officialUrl: "https://huggingface.co/hexgrad/Kokoro-82M",
        trending: false
    },
    {
        id: "tts-maker",
        name: "TTSMaker",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Commercial Allowed)",
        freeLimit: "Free weekly character quota across 300+ voices in 50+ languages including Hindi with commercial rights.",
        description: "Free online text-to-speech tool supporting Hindi, English, and 50+ languages with instant MP3 download.",
        features: ["Supports Hindi, Indian English, and 50+ languages", "Free commercial usage rights included", "No registration required"],
        officialUrl: "https://ttsmaker.com",
        trending: false
    },
    {
        id: "narakeet",
        name: "Narakeet",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pay-As-You-Go ~$6",
        freeLimit: "Free trial allows creating 20 audio/video files without registration across 700+ voices.",
        description: "Text-to-speech and narrated PowerPoint-to-video tool supporting 100 languages and 700+ voices.",
        features: ["Converts PowerPoint slides with speaker notes into narrated videos", "700+ voices in 100 languages including Indian languages", "No signup needed for initial test exports"],
        officialUrl: "https://www.narakeet.com",
        trending: false
    },
    {
        id: "vocali-se",
        name: "Gaudio Studio",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Paid plans",
        freeLimit: "Free monthly credits for high-precision vocal/instrument separation and karaoke track creation.",
        description: "AI audio separation and lyric-sync studio engineered for clean vocal isolation and remixing.",
        features: ["Clean vocal, drum, bass, and piano stem separation", "Automatic synced lyrics generator", "Supports direct YouTube link or audio upload"],
        officialUrl: "https://studio.gaudiolab.io",
        trending: false
    },
    {
        id: "ace-studio",
        name: "ACE Studio",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Artist ~$15/mo",
        freeLimit: "Free trial lets music producers synthesize realistic singing vocals from MIDI notes and lyrics.",
        description: "AI singing voice synthesizer workstation where producers draw MIDI melodies and type lyrics.",
        features: ["Synthesizes expressive singing vocals from MIDI + lyrics", "80+ royalty-free AI singer voicebanks", "Control vibrato, breath, falsetto, and tension"],
        officialUrl: "https://acestudio.ai",
        trending: false
    },
    {
        id: "synthesizer-v",
        name: "Synthesizer V Studio",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Basic Edition / Pro ~$89",
        freeLimit: "Free Basic edition with lite voicebanks lets musicians test AI vocal synthesis locally.",
        description: "Industry-standard AI vocal synthesis software for realistic singing in English, Japanese, Mandarin, and Spanish.",
        features: ["Cross-lingual singing synthesis", "Fine pitch and vocal mode parameter editing", "Runs offline as standalone app or VST plugin"],
        officialUrl: "https://dreamtonics.com/synthesizerv/",
        trending: false
    },
    {
        id: "landr-mastering",
        name: "LANDR AI Mastering",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Studio ~$11.99/mo",
        freeLimit: "Free unlimited AI mastering previews for WAV/MP3 tracks before downloading.",
        description: "Automated AI audio mastering engine that gives independent tracks streaming-ready loudness and clarity.",
        features: ["Instant AI mastering tailored to track genre", "Reference track matching", "Distribution to Spotify, Apple Music, and YouTube"],
        officialUrl: "https://www.landr.com",
        trending: false
    },
    {
        id: "bandlab-splitter",
        name: "BandLab Splitter & SongStarter",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free web and mobile DAW with AI stem splitter, mastering, and SongStarter beat generator.",
        description: "Free cloud music studio with AI tools to split stems, generate royalty-free song ideas, and master tracks.",
        features: ["Free 4-stem AI audio splitter (vocals, drums, bass, other)", "SongStarter generates royalty-free musical loops", "100% free on Web, iOS, and Android"],
        officialUrl: "https://www.bandlab.com",
        trending: false
    }
);

// Refresh UI with 406+ verified tools
const batch7Badge = document.getElementById("totalToolsBadge");
if (batch7Badge) batch7Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 8: 50 NEW VERIFIED AI TOOLS (Tools #407 to #456) =====
AI_TOOLS.push(
    // --- AI Coding, Data, Testing & Cloud Tools (17) ---
    {
        id: "coderabbit-cli",
        name: "Codeium (Windsurf Plugin)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Forever for Individuals",
        freeLimit: "Unlimited free AI code autocomplete and in-editor chat across 40+ IDEs including VS Code and JetBrains.",
        description: "Free AI coding acceleration plugin delivering rapid inline completions and repository-aware chat.",
        features: ["Unlimited free autocomplete across 70+ languages", "Supports VS Code, JetBrains, Vim, Eclipse, and Xcode", "Zero training on private user code option"],
        officialUrl: "https://windsurf.com/editor/extensions",
        trending: false
    },
    {
        id: "refact-ai",
        name: "Refact.ai",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Pro ~$10/mo",
        freeLimit: "Free open-source coding agent extension; self-host or use cloud free tier in VS Code and JetBrains.",
        description: "Open-source autonomous AI coding agent that refactors code, fixes bugs, and runs terminal tools.",
        features: ["Open-source IDE extension with autonomous agent mode", "Supports local Ollama models and cloud LLMs", "Integrated Docker, Git, and terminal tool calling"],
        officialUrl: "https://refact.ai",
        trending: false
    },
    {
        id: "plandex",
        name: "Plandex",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source CLI)",
        freeLimit: "Free open-source terminal coding engine capable of planning large multi-file tasks across 2M+ tokens.",
        description: "Terminal-based AI coding engine built for complex multi-file features with sandboxed diff review.",
        features: ["Handles large multi-file coding plans safely", "Sandboxed cumulative diff review before applying changes", "Works with Claude, OpenAI, DeepSeek, and Ollama"],
        officialUrl: "https://plandex.ai",
        trending: false
    },
    {
        id: "mentat-ai",
        name: "Mentat",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source CLI)",
        freeLimit: "Free open-source CLI coding assistant; bring your own API key to edit multi-file Git repositories.",
        description: "Command-line AI coding assistant that coordinates edits across multiple files directly from your terminal.",
        features: ["Multi-file coordinated edits from terminal", "Clean Git diff previews", "Supports multiple LLM providers"],
        officialUrl: "https://mentat.ai",
        trending: false
    },
    {
        id: "pythagora-gpt-pilot",
        name: "Pythagora (GPT Pilot)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Cloud",
        freeLimit: "Free open-source VS Code extension that scaffolds, debugs, and tests full-stack Node/Python apps.",
        description: "Step-by-step AI app developer extension that writes code, runs tests, and debugs errors interactively.",
        features: ["Builds full-stack apps step-by-step inside VS Code", "Automatically reads error logs and fixes bugs", "Open-source core available on GitHub"],
        officialUrl: "https://www.pythagora.ai",
        trending: false
    },
    {
        id: "sweep-jetbrains",
        name: "Bito AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Team ~$15/mo",
        freeLimit: "Free plan includes AI code chat, explain code, and pull-request summaries inside VS Code and JetBrains.",
        description: "AI developer assistant and automated Git pull-request reviewer trained on your codebase context.",
        features: ["AI code review agent on GitHub and GitLab PRs", "Generate unit tests and security checks in IDE", "Understands full workspace architecture"],
        officialUrl: "https://bito.ai",
        trending: false
    },
    {
        id: "korbit-ai",
        name: "Korbit AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Open Source / Pro",
        freeLimit: "Free for public repositories; automated PR bug detection and architecture-aware code reviews.",
        description: "AI pull-request reviewer that detects security flaws, performance bottlenecks, and logic bugs.",
        features: ["Automated PR review comments with instant fixes", "Interactive chat with the AI reviewer on GitHub", "Free for open-source projects"],
        officialUrl: "https://www.korbit.ai",
        trending: false
    },
    {
        id: "mabl-testing",
        name: "Testim (Tricentis)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Community / Paid plans",
        freeLimit: "Free Community plan includes monthly browser test runs with self-healing AI locators.",
        description: "AI-powered end-to-end web UI test automation tool that automatically adapts when UI elements change.",
        features: ["Self-healing AI selectors prevent flaky UI tests", "Record browser user flows without writing boilerplate", "Integrates with GitHub Actions and CI/CD"],
        officialUrl: "https://www.testim.io",
        trending: false
    },
    {
        id: "applitools",
        name: "Applitools Eyes",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Paid plans",
        freeLimit: "Free plan includes 100 monthly visual AI checkpoints across browsers and mobile viewports.",
        description: "Visual AI testing platform that detects unintended CSS, layout, and responsive UI regressions.",
        features: ["Visual AI spots layout bugs across Chrome, Safari, and mobile", "Integrates with Playwright, Cypress, and Selenium", "Cross-browser ultrafast test grid"],
        officialUrl: "https://applitools.com",
        trending: false
    },
    {
        id: "snyk-deepcode",
        name: "Snyk Code (DeepCode AI)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Developers / Team",
        freeLimit: "Free tier scans codebases and dependencies for security vulnerabilities directly in VS Code.",
        description: "AI-powered static application security testing (SAST) tool that finds and fixes code vulnerabilities.",
        features: ["Real-time security vulnerability scanning in IDE", "One-click AI autofix suggestions for security flaws", "Scans open-source npm, Python, and Docker packages"],
        officialUrl: "https://snyk.io/product/snyk-code/",
        trending: false
    },
    {
        id: "semgrep-ai",
        name: "Semgrep",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source / Community)",
        freeLimit: "Free open-source static analysis engine with AI-assisted security triage and custom rules.",
        description: "Fast static code analysis and security scanner helping developers catch bugs and vulnerabilities in CI.",
        features: ["Supports 30+ programming languages", "AI-assisted false-positive filtering", "Runs locally via CLI or in GitHub Actions"],
        officialUrl: "https://semgrep.dev",
        trending: false
    },
    {
        id: "railway-ai",
        name: "Railway",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Hobby ~$5/mo",
        freeLimit: "Free trial credits to deploy full-stack apps, PostgreSQL databases, and AI agents from GitHub.",
        description: "Cloud deployment platform with AI-assisted configuration for instant GitHub-to-production hosting.",
        features: ["One-click deploy from GitHub repositories", "Built-in PostgreSQL, Redis, and MySQL templates", "Automatic SSL, logs, and scaling"],
        officialUrl: "https://railway.com",
        trending: false
    },
    {
        id: "render-cloud",
        name: "Render",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Starter ~$7/mo",
        freeLimit: "Free tier hosts static sites, web services, and PostgreSQL databases directly from GitHub.",
        description: "Unified cloud hosting platform for deploying static websites, Python/Node APIs, and cron jobs.",
        features: ["Auto-deploys on every GitHub push", "Free static site hosting with global CDN", "Managed PostgreSQL and Redis databases"],
        officialUrl: "https://render.com",
        trending: false
    },
    {
        id: "vercel-v0-hosting",
        name: "Vercel",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Hobby / Pro ~$20/mo",
        freeLimit: "Free Hobby tier includes global edge hosting, automatic preview URLs, and serverless functions.",
        description: "Frontend cloud platform optimized for Next.js, React, and AI-generated web apps with instant Git previews.",
        features: ["Instant preview URL for every Git commit", "Global edge network and serverless APIs", "Native integration with v0 and AI SDK"],
        officialUrl: "https://vercel.com",
        trending: false
    },
    {
        id: "netlify-ai",
        name: "Netlify",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Pro ~$19/mo",
        freeLimit: "Free Starter plan includes 100GB bandwidth, serverless functions, and instant drag-and-drop deploy.",
        description: "Web hosting and serverless platform loved by AI app builders like Bolt.new for 1-click live deployments.",
        features: ["Drag-and-drop folder deploy or GitHub auto-deploy", "Built-in forms, edge functions, and split testing", "Free custom domain HTTPS"],
        officialUrl: "https://www.netlify.com",
        trending: false
    },
    {
        id: "cloudflare-pages",
        name: "Cloudflare Pages & Workers",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Unlimited Bandwidth / Paid ~$5/mo",
        freeLimit: "Free tier includes unlimited static site bandwidth, global CDN, and 100,000 daily Worker requests.",
        description: "Ultra-fast global edge hosting and serverless AI inference platform powering modern static and full-stack sites.",
        features: ["Unlimited free static bandwidth on global CDN", "Workers AI runs serverless LLMs at the edge", "Automatic GitHub CI/CD deployments"],
        officialUrl: "https://pages.cloudflare.com",
        trending: false
    },
    {
        id: "expo-snack",
        name: "Expo (React Native)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Paid plans",
        freeLimit: "Free tier lets developers build, preview, and test iOS and Android React Native apps in browser.",
        description: "Cross-platform mobile app framework and browser playground widely used with AI coding tools.",
        features: ["Instant iOS & Android preview via QR code", "Browser-based Snack code editor", "Cloud build service for App Store and Google Play"],
        officialUrl: "https://expo.dev",
        trending: false
    },

    // --- AI Writing, SEO, Copywriting & Localization (16) ---
    {
        id: "frase-ai-writer",
        name: "Outranking",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$19/mo",
        freeLimit: "Free trial lets you generate an SEO-optimized content brief and first draft from SERP data.",
        description: "AI SEO content strategy and writing platform combining SERP research, outlines, and internal linking.",
        features: ["Automated SEO content briefs and outlines", "Real-time on-page SEO optimization score", "Internal link recommendations"],
        officialUrl: "https://www.outranking.io",
        trending: false
    },
    {
        id: "marketmuse",
        name: "MarketMuse",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Plan / Optimize ~$99/mo",
        freeLimit: "Free plan includes 10 monthly queries for topic modeling and competitor content gap analysis.",
        description: "AI content planning and topic authority software that identifies content gaps across your website.",
        features: ["Personalized topic difficulty scores", "Competitor SERP content heatmap", "AI-generated SEO content briefs"],
        officialUrl: "https://www.marketmuse.com",
        trending: false
    },
    {
        id: "clearscope",
        name: "Clearscope",
        category: "AI Writing",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$189/mo)",
        freeLimit: "Paid enterprise SEO content optimization suite with Google Docs and WordPress add-ons.",
        description: "High-precision SEO content grading platform used by editorial teams to optimize search rankings.",
        features: ["A++ to F real-time content relevance grading", "Google Docs and WordPress live plugins", "Keyword discovery and content inventory tracking"],
        officialUrl: "https://www.clearscope.io",
        trending: false
    },
    {
        id: "article-forge",
        name: "Article Forge",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 5-Day Trial / ~$13/mo",
        freeLimit: "5-day free trial lets you generate complete 1,500+ word SEO articles from a single keyword.",
        description: "Automated long-form article generator that researches, plans, and writes structured posts with headings.",
        features: ["Generates 1,500+ word structured articles automatically", "Auto-inserts relevant images, videos, and links", "Bulk article generation and WordPress scheduling"],
        officialUrl: "https://www.articleforge.com",
        trending: false
    },
    {
        id: "wordai",
        name: "WordAi",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 3-Day Trial / ~$9/mo",
        freeLimit: "3-day free trial for restructuring and rewriting articles while preserving original meaning.",
        description: "AI text rewriter that restructures sentences and paragraphs for clarity and uniqueness.",
        features: ["Sentence-level structural rewriting", "Bulk article rewriting support", "Improves readability and flow"],
        officialUrl: "https://wordai.com",
        trending: false
    },
    {
        id: "spinbot",
        name: "Spinbot",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free web text paraphrasing tool up to 10,000 characters per submission with zero signup.",
        description: "Fast, free online text paraphraser for quickly rewording paragraphs and essays.",
        features: ["No registration or login required", "Supports up to 10,000 characters per run", "100% free browser tool"],
        officialUrl: "https://spinbot.com",
        trending: false
    },
    {
        id: "smodin",
        name: "Smodin",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Essentials ~$12/mo",
        freeLimit: "Free tier includes daily credits for AI essay writer, rewriter, summarizer, and citation tool.",
        description: "Multi-language AI writing and homework assistant supporting over 100 languages.",
        features: ["AI research paper and essay drafter", "Multi-language rewriter and summarizer", "Automatic MLA and APA bibliography builder"],
        officialUrl: "https://smodin.io",
        trending: false
    },
    {
        id: "textero-ai",
        name: "Textero AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.33/mo",
        freeLimit: "Free daily AI word quota for generating academic outlines, summaries, and cited drafts.",
        description: "Academic AI writing assistant that searches scholarly sources to help structure essays and papers.",
        features: ["Finds academic references for essay arguments", "Outline and thesis statement generator", "PDF summarizer for study notes"],
        officialUrl: "https://textero.io",
        trending: false
    },
    {
        id: "stealthwriter",
        name: "StealthWriter",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$20/mo",
        freeLimit: "Free plan lets you rewrite short drafts with multiple interactive sentence variations.",
        description: "AI text rewriting tool offering clickable sentence-by-sentence alternatives for natural prose.",
        features: ["Click any sentence to swap between multiple rewrites", "Adjustable style and readability levels", "Built-in text quality analyzer"],
        officialUrl: "https://stealthwriter.ai",
        trending: false
    },
    {
        id: "humbot",
        name: "Humbot",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$7.99/mo",
        freeLimit: "Free tier allows rewriting short paragraphs for smoother, natural-sounding phrasing.",
        description: "AI readability and paraphrasing editor that polishes stiff robotic phrasing into natural English.",
        features: ["Quickly smooths awkward AI-generated phrasing", "Preserves original context and keywords", "Fast browser-based editor"],
        officialUrl: "https://humbot.ai",
        trending: false
    },
    {
        id: "smartcat-ai",
        name: "Smartcat AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$99/mo",
        freeLimit: "Free trial lets teams translate documents, websites, and subtitles across 280+ languages.",
        description: "Enterprise AI translation and localization platform combining neural translation with glossary memory.",
        features: ["Translates DOCX, PDF, PPTX, and SRT files preserving layout", "Custom brand terminology glossaries", "Supports 280+ languages and dialects"],
        officialUrl: "https://www.smartcat.com",
        trending: false
    },
    {
        id: "lokalise-ai",
        name: "Lokalise AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / ~$120/mo",
        freeLimit: "14-day free trial for translating software UI strings, mobile apps, and help docs with AI.",
        description: "AI localization platform built for software and product teams translating apps into multiple markets.",
        features: ["Context-aware UI string translation", "Integrates with Figma, GitHub, and Jira", "Automated tone and character-length checks"],
        officialUrl: "https://lokalise.com",
        trending: false
    },
    {
        id: "subtxt-story",
        name: "Subtxt",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Writer ~$20/mo",
        freeLimit: "Free trial lets novelists and screenwriters outline story arcs using Dramatica narrative theory.",
        description: "AI story outlining and narrative structure coach for novelists, game writers, and screenwriters.",
        features: ["Structured character arc and plot beat outlining", "Identifies plot holes and pacing issues", "Step-by-step scene treatment builder"],
        officialUrl: "https://subtxt.app",
        trending: false
    },
    {
        id: "squibler",
        name: "Squibler",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$16/mo",
        freeLimit: "Free plan includes 6,000 AI words per month and project corkboard organization for books.",
        description: "AI book and screenplay writing workspace with chapter outlines, character profiles, and corkboard view.",
        features: ["Generates full book outlines and chapter drafts", "Visual corkboard and split-screen notes", "Exports to Kindle, PDF, and Word"],
        officialUrl: "https://www.squibler.io",
        trending: false
    },
    {
        id: "mailmeteor-ai",
        name: "Mailmeteor AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$9.99/mo",
        freeLimit: "Free Gmail add-on includes personalized email campaigns and free web AI email writer tools.",
        description: "Privacy-first Gmail mail-merge and AI email drafting assistant for personalized outreach.",
        features: ["Free web AI email and subject-line generator", "Sends personalized mass emails directly from Gmail", "Built-in follow-up scheduling"],
        officialUrl: "https://mailmeteor.com",
        trending: false
    },
    {
        id: "warmer-ai",
        name: "Smartwriter.ai",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / ~$49/mo",
        freeLimit: "7-day free trial for generating personalized cold email icebreakers from LinkedIn profiles.",
        description: "AI sales outreach writer that researches prospects and writes personalized cold email intros.",
        features: ["Generates personalized icebreakers from prospect URLs", "Backlink outreach and LinkedIn message templates", "Integrates with major cold email tools"],
        officialUrl: "https://www.smartwriter.ai",
        trending: false
    },

    // --- AI Productivity, Business, Finance & Design (17) ---
    {
        id: "superhuman-ai",
        name: "Superhuman AI",
        category: "AI Productivity & Design",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$25/mo)",
        freeLimit: "Paid high-speed email client for Gmail and Outlook with AI triage, auto-drafts, and instant summaries.",
        description: "Blazing-fast keyboard-first email client with AI that summarizes threads and drafts replies in your voice.",
        features: ["Auto-summarizes long email threads in 1 line", "Matches your personal writing voice in drafts", "Split inbox and instant keyboard shortcuts"],
        officialUrl: "https://superhuman.com",
        trending: false
    },
    {
        id: "shortwave-ai",
        name: "Shortwave",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Personal ~$7/mo",
        freeLimit: "Free plan includes AI email search, thread summaries, and smart inbox bundling for Gmail.",
        description: "AI-powered Gmail client that turns your inbox into an organized to-do list with an AI assistant.",
        features: ["Ask AI questions across years of past emails", "Automatic thread summaries and smart bundles", "Available on Web, Mac, Windows, iOS, and Android"],
        officialUrl: "https://www.shortwave.com",
        trending: false
    },
    {
        id: "sanebox",
        name: "SaneBox",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / Snack ~$7/mo",
        freeLimit: "14-day free trial; AI automatically filters unimportant newsletters and noise out of your inbox.",
        description: "AI email organizer that works with any email provider to keep only important messages in your inbox.",
        features: ["Works with Gmail, Outlook, Yahoo, and Apple Mail", "Automatically sorts newsletters into SaneLater", "One-click Snooze and Do Not Disturb folders"],
        officialUrl: "https://www.sanebox.com",
        trending: false
    },
    {
        id: "magical-ai",
        name: "Magical",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Core ~$6.50/mo",
        freeLimit: "Free Chrome extension for AI text expansion, message templates, and autofilling forms.",
        description: "No-code Chrome automation and AI text expander that eliminates repetitive typing across tabs.",
        features: ["Type '//' anywhere to insert AI-personalized templates", "Auto-transfers data between web tabs and Google Sheets", "Works across Gmail, LinkedIn, Zendesk, and Salesforce"],
        officialUrl: "https://www.getmagical.com",
        trending: false
    },
    {
        id: "textblaze",
        name: "Text Blaze",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$2.99/mo",
        freeLimit: "Free forever plan includes 20 dynamic text shortcuts and AI-assisted snippet templates.",
        description: "Smart text expansion and automation extension for Chrome, Windows, and Mac with dynamic AI prompts.",
        features: ["Create keyboard shortcuts for frequently typed responses", "Dynamic forms and live date/math calculations inside snippets", "AI snippet generator and rewriter"],
        officialUrl: "https://blaze.today",
        trending: false
    },
    {
        id: "browse-ai",
        name: "Browse AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$19/mo",
        freeLimit: "Free plan includes 50 monthly credits to train a no-code web scraping and monitoring robot.",
        description: "No-code AI web scraper that extracts structured data from any website into Google Sheets or Airtable.",
        features: ["Point-and-click web data extractor in 2 minutes", "Monitors websites for price or listing changes", "Direct sync to Google Sheets, Zapier, and Make"],
        officialUrl: "https://www.browse.ai",
        trending: false
    },
    {
        id: "firecrawl",
        name: "Firecrawl",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Hobby ~$16/mo",
        freeLimit: "Free plan includes 500 one-time page credits to convert any website into clean LLM-ready Markdown.",
        description: "Developer web-crawling API that turns entire websites into clean Markdown and structured JSON for AI agents.",
        features: ["Crawls all subpages of a website into clean Markdown", "Structured JSON data extraction from URLs", "Integrates with LangChain, LlamaIndex, and Dify"],
        officialUrl: "https://www.firecrawl.dev",
        trending: false
    },
    {
        id: "jina-ai-reader",
        name: "Jina AI Reader",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Tier",
        freeLimit: "Prepend 'r.jina.ai/' before any URL in browser for free instant LLM-ready Markdown conversion.",
        description: "Zero-setup URL-to-Markdown reader and search API built specifically for RAG and AI workflows.",
        features: ["Add 'https://r.jina.ai/' before any link for instant clean text", "Handles JavaScript-rendered pages and PDFs", "Free tier with high rate limits"],
        officialUrl: "https://jina.ai/reader/",
        trending: false
    },
    {
        id: "chartgpt-zingdata",
        name: "Polymer Search",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$25/mo",
        freeLimit: "14-day free trial to turn spreadsheets and CSVs into interactive AI-generated dashboards.",
        description: "No-code BI tool that automatically transforms raw spreadsheets into interactive visual dashboards.",
        features: ["Auto-generates charts and KPI cards from CSV/Excel", "Ask plain-English questions about your spreadsheet", "Embeddable interactive dashboards"],
        officialUrl: "https://www.polymersearch.com",
        trending: false
    },
    {
        id: "akkio",
        name: "Akkio",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Basic ~$49/mo",
        freeLimit: "14-day free trial for building no-code predictive AI models and chat-with-data reports.",
        description: "No-code AI data analytics and forecasting platform for marketing agencies and business analysts.",
        features: ["Chat Explore builds charts and insights from datasets", "No-code predictive lead scoring and churn forecasting", "Connects to HubSpot, Snowflake, and Google Sheets"],
        officialUrl: "https://www.akkio.com",
        trending: false
    },
    {
        id: "tome-app",
        name: "Chronicle",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan includes interactive presentation blocks and AI outline-to-slide formatting.",
        description: "Modern AI storytelling and presentation format with interactive cards, embeds, and polished layouts.",
        features: ["Interactive widget-based slides instead of static boxes", "AI turns rough notes into structured visual narratives", "Responsive presentation viewing on mobile and laptop"],
        officialUrl: "https://chroniclehq.com",
        trending: false
    },
    {
        id: "prezi-ai",
        name: "Prezi AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Basic / Plus ~$7/mo",
        freeLimit: "Free Basic account lets you create dynamic zooming presentations with AI layout assistance.",
        description: "Zoomable canvas presentation software enhanced with AI to turn outlines into visual stories.",
        features: ["Signature zooming canvas presentation style", "AI turns prompts into structured visual frames", "Imports existing PowerPoint decks"],
        officialUrl: "https://prezi.com",
        trending: false
    },
    {
        id: "coda-ai",
        name: "Coda AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Maker / Pro ~$10/mo",
        freeLimit: "Free tier includes collaborative docs, tables, and starter AI credits for summaries and table columns.",
        description: "All-in-one doc and database workspace where AI columns automatically summarize and categorize rows.",
        features: ["AI column autofills summaries, sentiment, and tags in tables", "Combines documents, spreadsheets, and apps in one page", "Integrates with Slack, Jira, and Google Calendar"],
        officialUrl: "https://coda.io/product/ai",
        trending: false
    },
    {
        id: "craft-docs-ai",
        name: "Craft Docs AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$8/mo",
        freeLimit: "Free plan includes structured documents, daily notes, and starter AI writing assistant credits.",
        description: "Aesthetic document and note-taking app with built-in AI assistant for summarizing, translating, and drafting.",
        features: ["Beautiful card-based document styling", "Inline AI assistant for rewriting and brainstorming", "Native apps for Mac, iOS, Windows, and Web"],
        officialUrl: "https://www.craft.do",
        trending: false
    },
    {
        id: "obsidian-copilot",
        name: "Obsidian (with Smart Connections)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "100% Free for Personal Use",
        freeLimit: "Free local-first Markdown knowledge base; connect free Smart Connections AI plugin or Ollama.",
        description: "Private, local-first Markdown note-taking and second-brain app extensible with AI plugins.",
        features: ["100% local Markdown files you own forever", "AI plugins link related notes and enable RAG chat", "Interactive knowledge graph view"],
        officialUrl: "https://obsidian.md",
        trending: false
    },
    {
        id: "logseq",
        name: "Logseq",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source outliner and knowledge graph supporting local AI and GPT plugins.",
        description: "Open-source privacy-first outliner and personal knowledge base with flashcards and PDF annotation.",
        features: ["Block-based daily journaling and bidirectional links", "Built-in PDF highlighter and spaced-repetition flashcards", "Open-source AI plugin ecosystem"],
        officialUrl: "https://logseq.com",
        trending: false
    },
    {
        id: "raycast-ai",
        name: "Raycast AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Launcher / Pro ~$8/mo",
        freeLimit: "Free desktop launcher for Mac & Windows with Quick AI commands; Pro unlocks unlimited multi-model chat.",
        description: "Keyboard-driven productivity launcher giving instant system-wide access to AI chat, commands, and snippets.",
        features: ["Summon AI anywhere on your desktop with a hotkey", "Custom AI commands to fix grammar or explain selected code", "Thousands of community extensions"],
        officialUrl: "https://www.raycast.com",
        trending: false
    }
);

// Refresh UI with 456+ verified tools
const batch8Badge = document.getElementById("totalToolsBadge");
if (batch8Badge) batch8Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 9 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #457 to #506) =====
AI_TOOLS.push(
    // --- AI Chatbots, Research & Support Agents (14) ---
    {
        id: "askyourpdf",
        name: "AskYourPDF",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$11.99/mo",
        freeLimit: "Free plan lets you upload PDFs and ask daily questions with exact page citations.",
        description: "AI document chat assistant and Chrome extension for summarizing PDFs, Word docs, and research papers.",
        features: ["Page-referenced answers from uploaded PDFs", "Chrome extension and Zotero plugin", "Multi-document chat workspace"],
        officialUrl: "https://askyourpdf.com",
        trending: false
    },
    {
        id: "sharly-ai",
        name: "Sharly AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free tier lets you summarize long PDFs and contracts with highlighted source citations.",
        description: "AI document reading assistant built for summarizing lengthy legal, academic, and business files.",
        features: ["Cross-document Q&A and instant summaries", "Highlighted source verification", "Supports PDF, DOCX, TXT, and CSV"],
        officialUrl: "https://sharly.ai",
        trending: false
    },
    {
        id: "lightpdf",
        name: "LightPDF AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$13.99/mo",
        freeLimit: "Free daily AI PDF chat, OCR, and document conversion tools in browser.",
        description: "All-in-one PDF editor and AI chatbot for summarizing, translating, and converting PDF files.",
        features: ["AI PDF summarizer and translator", "OCR text recognition for scanned PDFs", "Web, Windows, Mac, iOS, and Android apps"],
        officialUrl: "https://lightpdf.com",
        trending: false
    },
    {
        id: "updf-ai",
        name: "UPDF AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / AI Add-on ~$79/yr",
        freeLimit: "Free trial lets you analyze 5 PDF files and ask up to 100 AI questions.",
        description: "Cross-platform PDF editor with built-in AI assistant for summarizing, translating, and mind-mapping PDFs.",
        features: ["Converts long PDFs into visual mind maps", "Translate PDFs while preserving original layout", "Works on Windows, Mac, iOS, and Android"],
        officialUrl: "https://updf.com",
        trending: false
    },
    {
        id: "pdfgear",
        name: "PDFgear",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free desktop and mobile PDF editor with built-in AI Copilot.",
        description: "Free full-featured PDF editor and AI reader that summarizes, rewrites, and converts PDFs with zero fees.",
        features: ["100% free with no watermarks or paywalls", "Built-in AI Copilot to chat with PDFs", "Convert PDF to Word, Excel, and PPT"],
        officialUrl: "https://www.pdfgear.com",
        trending: false
    },
    {
        id: "explainpaper",
        name: "Explainpaper",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$12/mo",
        freeLimit: "Free plan lets you upload academic papers and highlight confusing sections for plain-English explanations.",
        description: "Academic reading tool where highlighting any jargon or math formula gives an instant simple explanation.",
        features: ["Highlight any sentence or equation for instant clarity", "Follow-up chat on complex methodology", "Built for students and researchers"],
        officialUrl: "https://www.explainpaper.com",
        trending: false
    },
    {
        id: "scholarcy",
        name: "Scholarcy",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$9.99/mo",
        freeLimit: "Free browser extension summarizes articles and papers into structured flashcard highlights.",
        description: "AI research summarizer that turns lengthy academic papers into digestible summary flashcards.",
        features: ["Extracts key findings, limitations, and references", "Chrome and Edge extension for instant article briefs", "Exports summary cards to Word and Markdown"],
        officialUrl: "https://www.scholarcy.com",
        trending: false
    },
    {
        id: "lateral-io",
        name: "Lateral",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Up to 500 Pages)",
        freeLimit: "Free tier lets researchers search concepts across up to 500 uploaded PDF pages in a comparison table.",
        description: "AI literature review tool that finds matching concepts across dozens of PDFs side-by-side.",
        features: ["Side-by-side concept extraction table across PDFs", "Semantic search finds ideas without exact keywords", "Exports findings to CSV and BibTeX"],
        officialUrl: "https://www.lateral.io",
        trending: false
    },
    {
        id: "litmaps",
        name: "Litmaps",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12.50/mo",
        freeLimit: "Free plan lets you create interactive citation maps and receive new paper alerts.",
        description: "Visual literature discovery tool that maps citation connections so you never miss key papers.",
        features: ["Interactive timeline and citation network maps", "Automated alerts when new papers cite your seed paper", "Syncs with Zotero, Mendeley, and EndNote"],
        officialUrl: "https://www.litmaps.com",
        trending: false
    },
    {
        id: "stack-ai",
        name: "Stack AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$199/mo",
        freeLimit: "Free tier lets you visually build and test no-code enterprise AI workflows and chatbots.",
        description: "No-code visual builder for deploying custom AI assistants, document processors, and chatbots.",
        features: ["Drag-and-drop LLM workflow canvas", "Connects SharePoint, Google Drive, Notion, and SQL", "Export as web chatbot, WhatsApp bot, or API"],
        officialUrl: "https://www.stack-ai.com",
        trending: false
    },
    {
        id: "voiceflow",
        name: "Voiceflow",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Sandbox / Pro ~$50/mo",
        freeLimit: "Free Sandbox plan includes 2 AI agents and starter monthly credits for web and voice bots.",
        description: "Collaborative visual platform for designing and launching AI chat and voice customer agents.",
        features: ["Visual conversation and knowledge-base builder", "Supports web widgets, Twilio voice, and APIs", "Team prototyping and analytics"],
        officialUrl: "https://www.voiceflow.com",
        trending: false
    },
    {
        id: "manychat-ai",
        name: "Manychat AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Up to 1,000 Contacts) / Pro ~$15/mo",
        freeLimit: "Free plan supports up to 1,000 contacts for Instagram, WhatsApp, and Messenger automation.",
        description: "Automates Instagram comment-to-DM replies and WhatsApp customer chats with AI intent recognition.",
        features: ["Instagram comment-to-DM automation", "AI Step recognizes customer intent in free-text replies", "Supports Instagram, WhatsApp, Messenger, and TikTok"],
        officialUrl: "https://manychat.com",
        trending: false
    },
    {
        id: "aisensy",
        name: "AiSensy",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Forever Plan / Basic ~$14/mo",
        freeLimit: "Free forever plan includes free WhatsApp Business API setup and basic chatbot flows.",
        description: "Official WhatsApp Business API marketing and AI chatbot platform built for businesses and creators.",
        features: ["No-code AI WhatsApp chatbot builder", "Broadcast campaigns, catalogs, and automated replies", "Integrates with Shopify, WooCommerce, and Razorpay"],
        officialUrl: "https://www.aisensy.com",
        trending: false
    },
    {
        id: "replika-ai",
        name: "Replika",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19.99/mo",
        freeLimit: "Free tier includes unlimited text conversations with a customizable 3D AI companion.",
        description: "Personal AI companion app designed for daily conversation, journaling, and emotional support.",
        features: ["Customizable 3D avatar and personality traits", "Voice calls and AR mode (Pro)", "Available on iOS, Android, and Web"],
        officialUrl: "https://replika.com",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (14) ---
    {
        id: "illusion-diffusion",
        name: "Illusion Diffusion (Hugging Face)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free web space to hide logos, QR codes, or patterns inside scenic AI artwork.",
        description: "Creates artistic optical illusions and scannable artistic QR codes from any pattern.",
        features: ["Hide logos or text subtly inside landscapes", "Free browser tool with zero signup", "Adjustable illusion strength slider"],
        officialUrl: "https://huggingface.co/spaces/AP123/IllusionDiffusion",
        trending: false
    },
    {
        id: "photopea",
        name: "Photopea (with Magic Replace)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Ad-Supported) / Premium ~$5/mo",
        freeLimit: "Completely free browser-based Photoshop alternative with AI Magic Replace and background removal.",
        description: "Full-featured browser Photoshop editor supporting PSD, XD, Sketch, and AI generative object replacement.",
        features: ["Opens and edits native Adobe PSD files in browser", "AI Magic Replace and one-click background remover", "No installation or account required"],
        officialUrl: "https://www.photopea.com",
        trending: false
    },
    {
        id: "pixlr-ai",
        name: "Pixlr AI Photo Editor",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$1.99/mo",
        freeLimit: "Free browser editor includes daily saves and AI background removal, generative fill, and image generator.",
        description: "Lightweight cloud photo editor and design suite with built-in AI generative tools.",
        features: ["AI Generative Fill, Expand, and Backdrop", "Fast browser-based layers editor", "Web, iOS, and Android apps"],
        officialUrl: "https://pixlr.com",
        trending: false
    },
    {
        id: "picwish",
        name: "PicWish",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$5.99/mo",
        freeLimit: "Free background remover, photo unblur, and image compressor tools on web and mobile.",
        description: "AI photo editing toolkit tailored for e-commerce sellers to clean up and upscale product images.",
        features: ["Batch background removal and white-background templates", "AI photo enhancer and retouch eraser", "Web, Windows, Mac, iOS, and Android apps"],
        officialUrl: "https://picwish.com",
        trending: false
    },
    {
        id: "cutout-pro",
        name: "Cutout.pro",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid Credits",
        freeLimit: "Free signup grants 5 credits for passport photo maker, photo enhancer, and background removal.",
        description: "Visual AI platform offering passport photo sizing, face cutout, photo colorizer, and video background removal.",
        features: ["Automatic ID and passport photo maker with suit changer", "Old photo colorizer and sharpener", "Batch product photo editing"],
        officialUrl: "https://www.cutout.pro",
        trending: false
    },
    {
        id: "bigjpg",
        name: "Bigjpg",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid from ~$6/2mo",
        freeLimit: "Free tier upscales anime and illustration images up to 4x without noise or pixelation.",
        description: "Deep convolutional neural network image enlarger specialized in anime, manga, and digital art.",
        features: ["Clean 2x and 4x upscaling for anime and illustrations", "Reduces JPEG noise and jagged edges", "Web, Windows, Mac, iOS, and Android apps"],
        officialUrl: "https://bigjpg.com",
        trending: false
    },
    {
        id: "palette-fm",
        name: "Palette.fm",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Standard Downloads / HD Credits",
        freeLimit: "Unlimited free standard-resolution colorizations of black-and-white photos with 20+ color filters.",
        description: "AI photo colorizer that brings black-and-white historical and family photos to life with natural colors.",
        features: ["Unlimited free standard downloads without signup", "20+ customizable color grading filters", "Text prompt refinement for specific clothing/sky colors"],
        officialUrl: "https://palette.fm",
        trending: false
    },
    {
        id: "deepai-image",
        name: "DeepAI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$4.99/mo",
        freeLimit: "Free browser access to AI image generator, photo colorizer, super-resolution, and chat.",
        description: "Accessible collection of browser-based AI image, chat, and music tools with no signup needed to test.",
        features: ["No login required for basic image generation", "100+ art, anime, and 3D style presets", "Includes image editor and super-resolution upscaler"],
        officialUrl: "https://deepai.org",
        trending: false
    },
    {
        id: "perchance-ai",
        name: "Perchance AI Image Generator",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free Unlimited",
        freeLimit: "Completely free, unlimited AI image generation in browser with zero login or daily caps.",
        description: "Free community-run AI image and character generator requiring no account or credits.",
        features: ["Truly unlimited free generations", "No account, signup, or credit card required", "Multiple art, anime, and cinematic styles"],
        officialUrl: "https://perchance.org/ai-text-to-image-generator",
        trending: false
    },
    {
        id: "dezgo",
        name: "Dezgo",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pay-As-You-Go",
        freeLimit: "Free browser-based FLUX and Stable Diffusion generator with inpainting and upscaling.",
        description: "Fast web-based AI image generator offering text-to-image, image-to-image, and background removal.",
        features: ["Free FLUX and SDXL generation without login", "Inpainting, upscaling, and background removal tools", "Simple developer API"],
        officialUrl: "https://dezgo.com",
        trending: false
    },
    {
        id: "mage-space",
        name: "Mage.space",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Unlimited Basic / Pro ~$15/mo",
        freeLimit: "Free unlimited generations on base models without requiring an account.",
        description: "Fast, accessible AI image platform offering free unlimited base generations and pro models.",
        features: ["Unlimited free base model generations", "No signup needed to start creating", "Pro tier unlocks 50+ custom models and LoRAs"],
        officialUrl: "https://www.mage.space",
        trending: false
    },
    {
        id: "homestyler-ai",
        name: "Homestyler AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$4.90/mo",
        freeLimit: "Free tier includes 3D floor planner, room templates, and starter AI interior design renders.",
        description: "3D home design and AI room decorator platform for visualizing floor plans and furniture layouts.",
        features: ["AI room photo restyler", "3D floor plan creator with real furniture catalog", "Photorealistic 3D interior rendering"],
        officialUrl: "https://www.homestyler.com",
        trending: false
    },
    {
        id: "khroma",
        name: "Khroma",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free AI color palette generator trained on your personal color preferences.",
        description: "AI color tool for designers that learns which colors you love and generates limitless accessible palettes.",
        features: ["Trains a personalized color algorithm on 50 colors you pick", "Previews palettes on typography, gradients, and images", "Includes WCAG accessibility contrast ratios"],
        officialUrl: "https://www.khroma.co",
        trending: false
    },
    {
        id: "fontjoy",
        name: "Fontjoy",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free AI font pairing tool for designers and web developers.",
        description: "Deep-learning typography tool that pairs complementary heading, subheading, and body fonts.",
        features: ["One-click AI font pairing generator", "Lock one font and generate matching companions", "Uses free Google Fonts ready for web CSS"],
        officialUrl: "https://fontjoy.com",
        trending: false
    },

    // --- AI Video, Audio, Coding & Productivity (22) ---
    {
        id: "topaz-video-ai",
        name: "Topaz Video AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / One-Time ~$299",
        freeLimit: "Free watermarked trial lets you test 4K video upscaling, 60fps interpolation, and denoising locally.",
        description: "Studio-grade desktop AI video enhancement software for upscaling footage to 4K/8K and slow-motion.",
        features: ["Upscales 720p/1080p footage to crisp 4K/8K", "60fps/120fps AI frame interpolation", "Runs locally on Windows and Mac GPUs"],
        officialUrl: "https://www.topazlabs.com/topaz-video-ai",
        trending: false
    },
    {
        id: "screen-studio",
        name: "Screen Studio",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial lets you record screen demos with automatic smooth cursor zooms and motion blur.",
        description: "Automatic screen recorder that turns raw product demos into polished, zoom-animated launch videos.",
        features: ["Automatic smooth zoom following your mouse clicks", "Auto-generated captions and cursor smoothing", "Loved by SaaS founders for launch videos"],
        officialUrl: "https://screen.studio",
        trending: false
    },
    {
        id: "guidde",
        name: "Guidde",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$16/mo",
        freeLimit: "Free plan includes up to 25 AI-narrated how-to video guides captured via Chrome extension.",
        description: "AI step-by-step video documentation tool that turns browser clicks into narrated how-to tutorials.",
        features: ["Records clicks and writes step-by-step instructions automatically", "Adds AI voiceover narration in 100+ voices", "Embeds cleanly into Notion, Confluence, and Zendesk"],
        officialUrl: "https://www.guidde.com",
        trending: false
    },
    {
        id: "loom-ai",
        name: "Loom AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Business ~$15/mo",
        freeLimit: "Free Starter plan includes 25 screen recordings (up to 5 mins each); Business adds AI titles & summaries.",
        description: "Async video messaging platform with AI auto-titles, chapter markers, filler-word removal, and Jira/Linear task creation.",
        features: ["Auto-generates video title, summary, and chapters", "Removes filler words and silences automatically", "Turns bug recordings into Jira/Linear tickets"],
        officialUrl: "https://www.loom.com",
        trending: false
    },
    {
        id: "dubverse-ai",
        name: "Dubverse.ai",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$18/mo",
        freeLimit: "Free plan grants monthly credits to dub videos and generate subtitles in 60+ languages including Indian languages.",
        description: "AI video dubbing and subtitle studio specializing in Hindi, Tamil, Telugu, Bengali, and global languages.",
        features: ["Supports Hindi, Tamil, Telugu, Marathi, Bengali, and 60+ languages", "Automatic SRT subtitle generation and translation", "Natural Indian and international AI voices"],
        officialUrl: "https://dubverse.ai",
        trending: false
    },
    {
        id: "altered-ai",
        name: "Altered Studio",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$30/mo",
        freeLimit: "Free tier offers real-time voice morphing and monthly speech-to-speech synthesis minutes.",
        description: "Transforms your voice into realistic actor performances while preserving emotion and cadence.",
        features: ["Speech-to-speech performance transfer", "Real-time voice changer for calls and streams", "Voice cleaner and audio editor"],
        officialUrl: "https://www.altered.ai",
        trending: false
    },
    {
        id: "audiocraft-meta",
        name: "Meta AudioCraft (MusicGen)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source models (MusicGen & AudioGen) runnable on Hugging Face or locally.",
        description: "Open-source audio generation suite by Meta AI for creating instrumental music and sound effects from text.",
        features: ["MusicGen creates stereo music conditioned on text or melody", "AudioGen generates realistic environmental sound effects", "Free open-weights models"],
        officialUrl: "https://audiocraft.metademolab.com",
        trending: false
    },
    {
        id: "audacity-openvino",
        name: "Audacity (with OpenVINO AI)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source desktop audio editor with local Intel OpenVINO AI music generation and stem splitting.",
        description: "Classic free audio editor enhanced with local AI noise suppression, stem separation, and music generation.",
        features: ["100% free and offline open-source audio workstation", "Local AI vocal/instrumental stem separation", "AI music generation and Whisper transcription plugins"],
        officialUrl: "https://www.audacityteam.org",
        trending: false
    },
    {
        id: "castmagic",
        name: "Castmagic",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Hobby ~$19/mo",
        freeLimit: "Free trial lets you upload a podcast or YouTube link to generate show notes, tweets, and blog posts.",
        description: "AI content repurposing engine that turns audio/video episodes into show notes, newsletters, and social posts.",
        features: ["Generates timestamps, show notes, quotes, and LinkedIn posts", "Custom Magic Chat trained on your episode transcript", "Integrates with YouTube, RSS feeds, and Zoom"],
        officialUrl: "https://www.castmagic.io",
        trending: false
    },
    {
        id: "deepgram",
        name: "Deepgram",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free $200 Credits / Pay-As-You-Go",
        freeLimit: "Free $200 signup credit (no credit card required) for ultra-fast speech-to-text and voice APIs.",
        description: "Enterprise speech-to-text and text-to-speech API delivering sub-300ms transcription accuracy.",
        features: ["Transcribes 1 hour of audio in under 15 seconds", "Speaker diarization, smart formatting, and summaries", "Generous $200 free developer credit"],
        officialUrl: "https://deepgram.com",
        trending: false
    },
    {
        id: "assemblyai",
        name: "AssemblyAI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free $50 Credits / Pay-As-You-Go",
        freeLimit: "Free $50 signup credit for speech-to-text, speaker labels, and LeMUR audio intelligence.",
        description: "Speech AI platform for transcribing calls, detecting speakers, and summarizing audio files.",
        features: ["High-accuracy speech recognition across 99+ languages", "Automatic PII redaction and sentiment analysis", "Ask LLM questions directly about audio recordings"],
        officialUrl: "https://www.assemblyai.com",
        trending: false
    },
    {
        id: "prisma-ai",
        name: "Prisma Postgres & AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier",
        freeLimit: "Free serverless PostgreSQL database tier with natural language schema and query generation.",
        description: "Modern TypeScript ORM and managed Postgres database with AI schema and query assistance.",
        features: ["Type-safe database queries for Next.js and Node.js", "AI schema designer and query assistant", "Generous free cloud database tier"],
        officialUrl: "https://www.prisma.io",
        trending: false
    },
    {
        id: "neon-postgres",
        name: "Neon Serverless Postgres",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Launch ~$19/mo",
        freeLimit: "Free plan includes 10 projects, database branching, and AI SQL Editor.",
        description: "Serverless PostgreSQL platform built for AI apps with pgvector support and AI SQL Editor.",
        features: ["Built-in pgvector for AI embeddings and RAG apps", "Instant database branching like Git", "AI SQL query generator and fixer"],
        officialUrl: "https://neon.tech",
        trending: false
    },
    {
        id: "pinecone",
        name: "Pinecone",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Standard",
        freeLimit: "Free Starter plan includes 2GB storage and serverless vector indexes for building RAG AI apps.",
        description: "Managed vector database powering semantic search, RAG chatbots, and AI memory systems.",
        features: ["Serverless vector search with millisecond latency", "Built-in embedding models and hybrid search", "Free starter tier with no credit card required"],
        officialUrl: "https://www.pinecone.io",
        trending: false
    },
    {
        id: "qdrant",
        name: "Qdrant",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free 1GB Cloud Cluster / Open Source",
        freeLimit: "Free forever 1GB managed vector database cluster plus open-source Docker self-hosting.",
        description: "High-performance open-source vector search engine written in Rust for AI and RAG applications.",
        features: ["Fast Rust-based vector similarity search", "Free 1GB cloud cluster forever", "Rich metadata filtering for RAG pipelines"],
        officialUrl: "https://qdrant.tech",
        trending: false
    },
    {
        id: "scribe-how",
        name: "Scribe",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Basic / Pro ~$12/mo",
        freeLimit: "Free Basic plan creates unlimited browser step-by-step SOP guides with auto-annotated screenshots.",
        description: "AI SOP and tutorial generator that captures your workflow and builds instant visual step-by-step guides.",
        features: ["Auto-captures screenshots and writes instructions as you click", "Redacts sensitive customer info automatically (Pro)", "Exports to PDF, HTML, and Markdown"],
        officialUrl: "https://scribehow.com",
        trending: false
    },
    {
        id: "tango-us",
        name: "Tango",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free plan includes up to 15 workflow guides with automatic blurred screenshots and walkthroughs.",
        description: "Interactive step-by-step guide creator and live on-screen guidance assistant for software training.",
        features: ["Instant annotated screenshot guides in Chrome", "Live interactive Guidance mode walks users through apps", "Easy sharing via link or Notion embed"],
        officialUrl: "https://www.tango.us",
        trending: false
    },
    {
        id: "capacities-io",
        name: "Capacities",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free plan includes unlimited object-based notes, daily notes, and basic AI assistant.",
        description: "Object-based note-taking studio that organizes books, meetings, people, and ideas cleanly.",
        features: ["Organizes notes by object type (Books, Meetings, Ideas)", "Built-in AI assistant for summarizing and tagging", "Web, Mac, Windows, iOS, and Android apps"],
        officialUrl: "https://capacities.io",
        trending: false
    },
    {
        id: "reflect-app",
        name: "Reflect Notes",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / ~$10/mo",
        freeLimit: "14-day free trial of end-to-end encrypted networked notes with GPT-4 voice transcription.",
        description: "Fast, encrypted networked note-taking app with Whisper voice notes and custom AI prompts.",
        features: ["Whisper-powered voice note transcription", "End-to-end encrypted backlinked notes", "Calendar integration for daily meeting notes"],
        officialUrl: "https://reflect.app",
        trending: false
    },
    {
        id: "heptabase",
        name: "Heptabase",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / ~$8.99/mo",
        freeLimit: "7-day free trial of visual whiteboard note-taking with AI PDF and video card synthesis.",
        description: "Visual note-taking tool designed for learning complex topics on spatial whiteboards.",
        features: ["Arrange note cards, PDFs, and mind maps on infinite boards", "AI chat across your selected whiteboard cards", "Offline-first desktop and mobile apps"],
        officialUrl: "https://heptabase.com",
        trending: false
    },
    {
        id: "saner-ai",
        name: "Saner.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$8/mo",
        freeLimit: "Free tier includes AI personal assistant for notes, emails, and task reminders.",
        description: "ADHD-friendly AI personal assistant that turns messy brain dumps into organized tasks and reminders.",
        features: ["Turns unstructured notes into scheduled to-do tasks", "Searches across your notes, Gmail, and Google Drive", "Chrome extension for saving web highlights"],
        officialUrl: "https://www.saner.ai",
        trending: false
    },
    {
        id: "supernormal",
        name: "Supernormal",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free plan includes 1,000 minutes of AI meeting notes across Google Meet, Zoom, and Teams.",
        description: "AI meeting note-taker that formats notes into customized templates for sales, interviews, and 1:1s.",
        features: ["Auto-formats notes based on meeting type", "Works with Google Meet, Zoom, and Microsoft Teams", "Syncs action items to HubSpot, Notion, and Slack"],
        officialUrl: "https://www.supernormal.com",
        trending: false
    }
);

// Refresh UI with 506+ verified tools (Halfway to 1,000!)
const batch9Badge = document.getElementById("totalToolsBadge");
if (batch9Badge) batch9Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 10 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #507 to #556) =====
AI_TOOLS.push(
    // --- AI Chatbots, Research & Customer Agents (14) ---
    {
        id: "genei-ai",
        name: "genei",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / ~$9.99/mo",
        freeLimit: "14-day free trial for summarizing research articles and extracting keywords automatically.",
        description: "AI-powered research workspace that summarizes webpages and PDFs for faster literature reviews.",
        features: ["Automatic keyword extraction and section summaries", "Multi-document research project folders", "Citation and note export"],
        officialUrl: "https://www.genei.io",
        trending: false
    },
    {
        id: "iris-ai",
        name: "Iris.ai",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Basic / Researcher plans",
        freeLimit: "Free basic access to explore scientific literature maps and smart search.",
        description: "AI research workspace for R&D teams and scientists to map and filter millions of research papers.",
        features: ["Visual topic exploration maps", "Automated screening and data extraction", "Built for scientific and engineering R&D"],
        officialUrl: "https://iris.ai",
        trending: false
    },
    {
        id: "inciteful",
        name: "Inciteful",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free academic citation graph tool with no account required.",
        description: "Free academic network analysis tool that finds the most important papers connecting two research studies.",
        features: ["Finds bridge papers between two studies", "Ranks top authors and institutions in a niche", "100% free with zero login"],
        officialUrl: "https://inciteful.xyz",
        trending: false
    },
    {
        id: "open-knowledge-maps",
        name: "Open Knowledge Maps",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free non-profit visual search engine for scientific knowledge.",
        description: "Visual research discovery interface that groups top scientific papers into topical bubbles.",
        features: ["Instant visual overview of any research topic", "Highlights open-access full-text papers", "Free and open-source"],
        officialUrl: "https://openknowledgemaps.org",
        trending: false
    },
    {
        id: "mendable-ai",
        name: "Mendable",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro plans",
        freeLimit: "Free tier lets developers train an AI support search bar on technical documentation.",
        description: "AI technical documentation search and chat widget built for developer products and open-source docs.",
        features: ["Trains on docs, GitHub issues, and API specs", "Embeddable search and chat modal", "Source-cited technical answers"],
        officialUrl: "https://www.mendable.ai",
        trending: false
    },
    {
        id: "kapa-ai",
        name: "Kapa.ai",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Paid (Custom Demo)",
        freeLimit: "Developer documentation AI assistant deployed on docs websites, Discord, and Slack.",
        description: "Enterprise technical AI assistant trained on SDK docs, GitHub repos, and community forums.",
        features: ["Answers developer questions directly in Discord and docs", "Tracks unanswered documentation gaps", "Strict citation grounding"],
        officialUrl: "https://www.kapa.ai",
        trending: false
    },
    {
        id: "landbot",
        name: "Landbot",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Sandbox / Starter ~$40/mo",
        freeLimit: "Free Sandbox plan includes 100 chats/month with no-code website chatbot builder.",
        description: "No-code conversational chatbot builder for websites and WhatsApp lead generation.",
        features: ["Visual drag-and-drop chat flow builder", "AI FAQ assistant and lead qualification", "WhatsApp Business API integration"],
        officialUrl: "https://landbot.io",
        trending: false
    },
    {
        id: "crisp-chat-ai",
        name: "Crisp AI Chatbot",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Basic / Pro ~$25/mo",
        freeLimit: "Free live chat widget for 2 agents; paid plans add MagicReply AI trained on your help docs.",
        description: "All-in-one customer messaging platform with AI support bot trained on your website content.",
        features: ["Trains AI support bot on your URLs and knowledge base", "Unified inbox for web chat, WhatsApp, and email", "Mobile apps for iOS and Android"],
        officialUrl: "https://crisp.chat",
        trending: false
    },
    {
        id: "ada-cx",
        name: "Ada",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Enterprise (Custom Demo)",
        freeLimit: "Enterprise AI customer service agent resolving complex multi-channel support tickets.",
        description: "Autonomous AI customer service platform designed to resolve high-volume support inquiries.",
        features: ["Connects to backend order and billing APIs", "Supports 50+ languages across web, voice, and SMS", "Automated coaching and safety guardrails"],
        officialUrl: "https://www.ada.cx",
        trending: false
    },
    {
        id: "forethought-ai",
        name: "Forethought",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Enterprise (Custom Demo)",
        freeLimit: "Enterprise generative AI suite for customer support ticket triage and automated resolution.",
        description: "Agentic AI customer support platform that triages, assists, and resolves support tickets.",
        features: ["Predicts ticket priority and routes automatically", "Resolves repetitive customer requests end-to-end", "Integrates with Zendesk, Salesforce, and Freshdesk"],
        officialUrl: "https://forethought.ai",
        trending: false
    },
    {
        id: "yellow-ai",
        name: "Yellow.ai",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Enterprise",
        freeLimit: "Free trial available for building multilingual voice and chat AI agents across 135+ languages.",
        description: "Conversational AI platform enabling enterprises to automate customer support on WhatsApp, web, and voice.",
        features: ["Supports 135+ languages including Indian regional languages", "Omnichannel deployment across WhatsApp, voice, and web", "Dynamic AI agent builder"],
        officialUrl: "https://yellow.ai",
        trending: false
    },
    {
        id: "haptik",
        name: "Jio Haptik",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Enterprise (Custom Demo)",
        freeLimit: "Enterprise conversational AI platform for WhatsApp commerce and customer support.",
        description: "Conversational AI assistant platform specializing in WhatsApp commerce, banking, and support bots.",
        features: ["End-to-end WhatsApp shopping and support flows", "Multilingual Indian language understanding", "Integrates with Shopify, Salesforce, and Zendesk"],
        officialUrl: "https://www.haptik.ai",
        trending: false
    },
    {
        id: "wati-ai",
        name: "Wati AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / Growth ~$39/mo",
        freeLimit: "7-day free trial for building WhatsApp AI support bots and team inboxes.",
        description: "WhatsApp Business team inbox and no-code AI support agent platform.",
        features: ["KnowBot trains on your PDFs and website to answer WhatsApp queries", "Shared team inbox for customer support", "Integrates with HubSpot, Zoho, and Shopify"],
        officialUrl: "https://www.wati.io",
        trending: false
    },
    {
        id: "chai-ai",
        name: "Chai AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$13.99/mo",
        freeLimit: "Free mobile app lets users chat with thousands of community-built AI characters.",
        description: "Mobile-first conversational AI platform for discovering and creating interactive chat bots.",
        features: ["Swipeable feed of community AI chatbots", "Build and publish your own custom AI bot in minutes", "iOS and Android apps"],
        officialUrl: "https://www.chai-research.com",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "quickqr-art",
        name: "QuickQR Art",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free tier lets you generate scannable artistic AI QR codes for brands and links.",
        description: "AI QR code generator that blends functional QR codes into custom artwork and brand visuals.",
        features: ["Generates scannable artistic QR codes", "Multiple art and anime style presets", "High-res PNG export for print and packaging"],
        officialUrl: "https://quickqr.art",
        trending: false
    },
    {
        id: "befunky-ai",
        name: "BeFunky AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$6.99/mo",
        freeLimit: "Free browser photo editor, collage maker, and basic AI image enhancer.",
        description: "Easy-to-use online photo editor featuring AI Cartoonizer, photo enhancer, and background remover.",
        features: ["One-click AI Photo Enhancer and Cartoonizer", "Collage maker and graphic design templates", "Clean browser interface"],
        officialUrl: "https://www.befunky.com",
        trending: false
    },
    {
        id: "slazzer",
        name: "Slazzer",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Paid from ~$11/mo",
        freeLimit: "Free preview cutouts and desktop/Photoshop plugins for instant background removal.",
        description: "Automated AI background removal service with desktop batch app, API, and e-commerce plugins.",
        features: ["Bulk desktop background remover for thousands of images", "Plugins for Photoshop, Figma, and WooCommerce", "Instant studio backdrop replacement"],
        officialUrl: "https://www.slazzer.com",
        trending: false
    },
    {
        id: "waifu2x",
        name: "Waifu2x",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Completely free web and open-source image upscaler and denoiser with zero signup.",
        description: "Classic free AI image upscaler and noise reducer for digital artwork, sprites, and photos.",
        features: ["100% free with no account or watermarks", "Noise reduction + 2x resolution upscaling", "Open-source web and desktop versions"],
        officialUrl: "https://www.waifu2x.net",
        trending: false
    },
    {
        id: "raphael-ai",
        name: "Raphael AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free Unlimited",
        freeLimit: "Free unlimited FLUX-powered AI image generation with no login required.",
        description: "Fast, free web AI image generator powered by FLUX models for instant text-to-image creation.",
        features: ["No registration or credit limits", "Fast FLUX image generation", "Multiple aspect ratios and style presets"],
        officialUrl: "https://raphael.app",
        trending: false
    },
    {
        id: "picfinder-ai",
        name: "PicFinder.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free infinite-scroll AI image generator that creates dozens of variations as you scroll.",
        description: "Infinite-feed AI image generator producing continuous visual variations instantaneously.",
        features: ["Infinite scroll generates endless variations", "Zero login required", "Fast landscape, square, and portrait generation"],
        officialUrl: "https://picfinder.ai",
        trending: false
    },
    {
        id: "dreamlike-art",
        name: "Dreamlike.art",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Core ~$12/mo",
        freeLimit: "Free signup credits plus daily refreshing credits for photorealistic and artistic images.",
        description: "Browser-based AI art studio featuring custom photorealistic, anime, and fantasy models.",
        features: ["Fast batch generation of up to 4 images", "Image-to-image remixing and upscaling", "Clean browser gallery"],
        officialUrl: "https://dreamlike.art",
        trending: false
    },
    {
        id: "interior-ai",
        name: "Interior AI",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$29/mo)",
        freeLimit: "Paid AI interior design and virtual staging platform for architects and real estate agents.",
        description: "AI interior design and virtual staging tool that furnishes empty rooms in 40+ architectural styles.",
        features: ["Virtual staging for real estate listings", "40+ interior styles (Minimalist, Japandi, Industrial, Boho)", "Sketch-to-interior render mode"],
        officialUrl: "https://interiorai.com",
        trending: false
    },
    {
        id: "planner-5d",
        name: "Planner 5D AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$4.99/mo",
        freeLimit: "Free 2D/3D home design app with AI floor-plan recognition and smart room wizard.",
        description: "AI-assisted home and floor plan design tool turning 2D blueprints into interactive 3D walkthroughs.",
        features: ["Uploads 2D floor plan image and converts to 3D automatically", "Smart Wizard auto-furnishes rooms", "Web, iOS, Android, Windows, and Mac apps"],
        officialUrl: "https://planner5d.com",
        trending: false
    },
    {
        id: "colormind",
        name: "Colormind",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free AI color scheme generator that extracts palettes from photos and UI designs.",
        description: "Deep-learning color palette generator for web designers, brand kits, and digital illustrations.",
        features: ["Generates cohesive 5-color UI palettes", "Extracts color schemes from uploaded photos", "Live website UI color preview"],
        officialUrl: "https://colormind.io",
        trending: false
    },
    {
        id: "mockitt-ai",
        name: "Wondershare Mockitt AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8/mo",
        freeLimit: "Free plan includes up to 3 prototype projects with AI component and screen generation.",
        description: "Fast browser-based UI/UX wireframing and prototyping suite with AI design assistant.",
        features: ["Generates mobile and web UI prototypes from prompts", "Interactive transitions and developer CSS inspection", "Real-time team collaboration"],
        officialUrl: "https://mockitt.com",
        trending: false
    },
    {
        id: "magician-figma",
        name: "Magician for Figma",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / One-Time License",
        freeLimit: "Free trial inside Figma for generating SVG icons, copywriting, and images directly on canvas.",
        description: "AI design plugin for Figma that generates custom vector icons, UI copy, and illustrations.",
        features: ["Text-to-SVG vector icon generator inside Figma", "Magic Copy suggests UI microcopy and button labels", "Works natively inside your Figma design file"],
        officialUrl: "https://magician.design",
        trending: false
    },

    // --- AI Video, Audio, Coding & Productivity (24) ---
    {
        id: "hitpaw-vikpea",
        name: "HitPaw VikPea (Video Enhancer)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Paid plans",
        freeLimit: "Free preview lets you test AI video upscaling, face restoration, and colorization.",
        description: "AI video quality enhancer for sharpening blurry videos, restoring faces, and colorizing black-and-white clips.",
        features: ["Dedicated face, anime, and low-light video models", "Batch video upscaling up to 4K/8K", "Windows and macOS desktop apps"],
        officialUrl: "https://www.hitpaw.com/video-enhancer.html",
        trending: false
    },
    {
        id: "rotato-3d",
        name: "Rotato",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / One-Time ~$59",
        freeLimit: "Free trial creates animated 3D iPhone, MacBook, and browser product mockup videos.",
        description: "3D device mockup animation tool for creating sleek SaaS and mobile app launch videos.",
        features: ["Drag-and-drop app screenshots onto 3D devices", "Smooth camera animation presets", "Transparent background 4K exports"],
        officialUrl: "https://rotato.app",
        trending: false
    },
    {
        id: "focusee",
        name: "FocuSee",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / One-Time ~$69.99",
        freeLimit: "Free trial on Windows & Mac for auto-zooming screen recordings and tutorial videos.",
        description: "Cross-platform automatic zoom screen recorder for Windows and Mac tutorials and product demos.",
        features: ["Auto-zooms on cursor clicks on Windows and Mac", "Customizable device frames and backgrounds", "Auto-captions and spotlight effects"],
        officialUrl: "https://gemoo.com/focusee/",
        trending: false
    },
    {
        id: "tella-tv",
        name: "Tella",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / ~$15/mo",
        freeLimit: "7-day free trial for recording multi-clip screen + camera videos with automatic layout switching.",
        description: "Browser-based screen and camera recorder with automatic zoom cuts, layouts, and transcript editing.",
        features: ["Edit screen recordings by deleting transcript text", "Automatic camera + screen layout switching", "4K exports with custom backgrounds"],
        officialUrl: "https://www.tella.com",
        trending: false
    },
    {
        id: "wavel-ai",
        name: "Wavel AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Basic ~$18/mo",
        freeLimit: "Free trial credits for AI video dubbing, voiceovers, and multilingual subtitles.",
        description: "AI video localization platform offering voice cloning, dubbing, and subtitle translation.",
        features: ["250+ AI voices across 70+ languages", "Automatic subtitle sync and translation", "Voice cloning for consistent creator branding"],
        officialUrl: "https://wavel.ai",
        trending: false
    },
    {
        id: "gan-ai",
        name: "Gan.ai",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Demo / Paid plans",
        freeLimit: "Interactive demo lets brands personalize video messages with custom names and lip-sync.",
        description: "AI personalized video platform that clones presenter voice and lip movements for custom customer videos.",
        features: ["Personalizes names and offers inside a single video recording", "High-accuracy lip-sync and voice cloning", "Integrates with WhatsApp, CRM, and email campaigns"],
        officialUrl: "https://www.gan.ai",
        trending: false
    },
    {
        id: "supertone-shift",
        name: "Supertone Shift",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Open Beta / Paid plans",
        freeLimit: "Free desktop app during open beta for ultra-low-latency real-time AI voice transformation.",
        description: "Real-time AI voice changer for streamers, VTubers, and voice actors with sub-50ms latency.",
        features: ["Ultra-low latency suitable for live streaming", "Blend and customize voice pitch and character", "Works with OBS, Discord, and Zoom"],
        officialUrl: "https://product.supertone.ai/shift",
        trending: false
    },
    {
        id: "bark-suno",
        name: "Bark (Suno Open Source)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source text-to-audio model generating speech, laughter, sighs, and sound effects.",
        description: "Open-weights transformer audio model capable of realistic speech with non-verbal expressions like laughter.",
        features: ["Generates speech plus [laughter], [sighs], and music notes", "Supports multiple languages including Hindi and English", "100% open-source MIT license"],
        officialUrl: "https://github.com/suno-ai/bark",
        trending: false
    },
    {
        id: "myedit-audio",
        name: "MyEdit Audio (CyberLink)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$4/mo",
        freeLimit: "Free browser audio tools for vocal removal, BPM detection, wind removal, and voice changing.",
        description: "Browser-based AI audio and image editing studio requiring zero software installation.",
        features: ["AI vocal remover and wind/noise reduction", "AI sound effects generator and voice changer", "Works directly in browser"],
        officialUrl: "https://myedit.online/en/audio-editor",
        trending: false
    },
    {
        id: "izotope-rx",
        name: "iZotope RX AI Audio Repair",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free 10-Day Trial / Elements ~$49",
        freeLimit: "10-day free trial of industry-standard AI audio dialogue isolation and spectral repair.",
        description: "Broadcast-standard AI audio cleanup suite for removing hum, reverb, clipping, and background noise.",
        features: ["AI Dialogue Isolate separates speech from loud crowds", "De-reverb, De-click, and De-hum modules", "Used in film, TV, and podcast post-production"],
        officialUrl: "https://www.izotope.com/en/products/rx.html",
        trending: false
    },
    {
        id: "squadcast-descript",
        name: "SquadCast by Descript",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Hobbyist ~$16/mo",
        freeLimit: "Free plan includes 1 hour/month of cloud-backed local WAV/4K remote podcast recording.",
        description: "Remote podcast and video interview studio integrated with Descript's AI transcript editor.",
        features: ["Progressive local recording prevents internet glitches", "One-click handoff to Descript AI editor", "Up to 10 remote guests per session"],
        officialUrl: "https://squadcast.fm",
        trending: false
    },
    {
        id: "podsqueeze",
        name: "Podsqueeze",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$12.99/mo",
        freeLimit: "Free plan includes 50 minutes/month of podcast transcription, show notes, and audiogram clips.",
        description: "All-in-one AI podcast growth tool creating show notes, chapters, newsletters, and social clips.",
        features: ["Automatic podcast chapters, titles, and SEO blog posts", "Generates shareable video audiogram clips", "Works from RSS feed, YouTube URL, or MP3 upload"],
        officialUrl: "https://podsqueeze.com",
        trending: false
    },
    {
        id: "gladia-io",
        name: "Gladia",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free 10 Hours/Month / Paid plans",
        freeLimit: "Free tier includes 10 hours of real-time or async multilingual audio transcription every month.",
        description: "Real-time speech-to-text API with code-switching support across 100+ languages including Hinglish.",
        features: ["10 free transcription hours every month", "Handles multilingual code-switching mid-sentence", "Sub-300ms real-time streaming transcription"],
        officialUrl: "https://www.gladia.io",
        trending: false
    },
    {
        id: "devika-ai",
        name: "Devika AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source agentic AI software engineer runnable locally with Ollama, Claude, or OpenAI.",
        description: "Open-source AI software engineer that breaks down high-level instructions, researches docs, and writes code.",
        features: ["Autonomous research, planning, and code generation", "Supports local Ollama models and cloud APIs", "100% open-source on GitHub"],
        officialUrl: "https://github.com/stitionai/devika",
        trending: false
    },
    {
        id: "gpt-engineer",
        name: "GPT Engineer",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source CLI)",
        freeLimit: "Free open-source CLI tool that generates an entire codebase from a single prompt file.",
        description: "Open-source CLI code generator that asks clarifying questions and scaffolds complete project repositories.",
        features: ["Scaffolds complete multi-file projects from a prompt", "Interactive clarifying questions before coding", "Open-source foundation behind Lovable"],
        officialUrl: "https://github.com/AntonOsika/gpt-engineer",
        trending: false
    },
    {
        id: "smol-developer",
        name: "Smol Developer",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source lightweight AI scaffolding agent for generating small apps from markdown specs.",
        description: "Minimalist open-source developer agent that turns a product spec into a working codebase.",
        features: ["Generates full repo structure from a single spec", "Easy to customize and extend in Python", "Open-source MIT license"],
        officialUrl: "https://github.com/smol-ai/developer",
        trending: false
    },
    {
        id: "weaviate",
        name: "Weaviate",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Sandbox / Open Source",
        freeLimit: "Free 14-day cloud sandbox and open-source vector database with built-in generative modules.",
        description: "Open-source AI-native vector database supporting hybrid keyword + vector search and RAG.",
        features: ["Combines vector search with BM25 keyword search", "Native integrations with OpenAI, Cohere, and Hugging Face", "Open-source self-hosted or managed cloud"],
        officialUrl: "https://weaviate.io",
        trending: false
    },
    {
        id: "chroma-db",
        name: "Chroma",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source AI-native embedding database runnable locally in Python or JS in 4 lines of code.",
        description: "Developer-friendly open-source embedding database for prototyping LLM memory and RAG apps.",
        features: ["Runs embedded in Python/Node or as a server", "Built-in default embedding function", "Apache 2.0 open-source license"],
        officialUrl: "https://www.trychroma.com",
        trending: false
    },
    {
        id: "bear-notes",
        name: "Bear Notes & AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$2.99/mo",
        freeLimit: "Free Markdown note app on Mac, iPhone, and iPad with Apple Intelligence writing tools.",
        description: "Fast, clean Markdown note-taking app for Apple devices with tag organization and export options.",
        features: ["Clean distraction-free Markdown editor", "Nested tags and instant search", "Exports to PDF, HTML, DOCX, and EPUB"],
        officialUrl: "https://bear.app",
        trending: false
    },
    {
        id: "akiflow",
        name: "Akiflow",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / ~$19/mo",
        freeLimit: "7-day free trial of unified calendar and task time-blocking inbox with AI task organizer.",
        description: "Executive time-blocking planner that pulls tasks from Slack, Gmail, Notion, and Asana into one calendar.",
        features: ["Universal inbox consolidates Slack, Gmail, and Notion tasks", "Fast keyboard command bar for time-blocking", "AI daily planning assistant"],
        officialUrl: "https://akiflow.com",
        trending: false
    },
    {
        id: "sunsama",
        name: "Sunsama",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / ~$16/mo",
        freeLimit: "14-day free trial without credit card for calm daily planning and workload balancing.",
        description: "Mindful daily planner that guides you through prioritizing tasks and realistic time-blocking.",
        features: ["Guided daily planning and end-of-day shutdown ritual", "Pulls tasks from Trello, Asana, Jira, Gmail, and GitHub", "Prevents overbooking with realistic time estimates"],
        officialUrl: "https://www.sunsama.com",
        trending: false
    },
    {
        id: "toggl-track",
        name: "Toggl Track AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (Up to 5 Users) / Starter ~$9/mo",
        freeLimit: "Free forever for up to 5 users with automatic time tracking and AI project insights.",
        description: "Simple time-tracking app with AI-assisted activity timeline and profitability reports for freelancers.",
        features: ["One-click timer across web, desktop, and mobile", "Automatic timeline captures app and browser usage", "Clean client billing and CSV/PDF reports"],
        officialUrl: "https://toggl.com",
        trending: false
    },
    {
        id: "clockify-ai",
        name: "Clockify AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Unlimited Users / Pro ~$5.49/mo",
        freeLimit: "Free forever for unlimited users and projects with time tracking and timesheet reports.",
        description: "Free team time-tracker and project hours reporting app for freelancers and agencies.",
        features: ["Unlimited free users and projects", "Browser extension timer for Jira, Trello, and Asana", "Detailed billable hours and PDF/Excel reports"],
        officialUrl: "https://clockify.me",
        trending: false
    },
    {
        id: "harvest-time",
        name: "Harvest",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (1 Seat, 2 Projects) / Pro ~$10.80/mo",
        freeLimit: "Free plan for solo freelancers tracking up to 2 active projects with invoicing.",
        description: "Time tracking and automated client invoicing software built for consultants and small studios.",
        features: ["Turns tracked project hours directly into client invoices", "Integrates with Stripe, PayPal, Slack, and Asana", "Visual project budget tracking"],
        officialUrl: "https://www.getharvest.com",
        trending: false
    }
);

// Refresh UI with 556+ verified tools!
const batch10Badge = document.getElementById("totalToolsBadge");
if (batch10Badge) batch10Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 11 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #557 to #606) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents, Search & Research (14) ---
    {
        id: "mistral-agents",
        name: "Mistral Agents & La Plateforme",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Experiment Tier / Pay-As-You-Go",
        freeLimit: "Free developer tier lets you build custom AI agents with web search, code execution, and RAG.",
        description: "Mistral's developer studio and agent builder for creating custom reasoning and multilingual assistants.",
        features: ["Custom system prompts and tool-calling agents", "Built-in web search and Python code interpreter", "Fast European-hosted Mistral Large & Codestral models"],
        officialUrl: "https://console.mistral.ai",
        trending: false
    },
    {
        id: "deepseek-platform",
        name: "DeepSeek API & Playground",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Web Chat / Low-Cost API",
        freeLimit: "Free unlimited chat on web/app; developer platform provides testing credits for DeepSeek-R1 and V3.",
        description: "Developer console and reasoning playground for DeepSeek's open-weights coding and math models.",
        features: ["Step-by-step Chain-of-Thought reasoning visibility", "Context caching for massive token cost reduction", "OpenAI-compatible REST API"],
        officialUrl: "https://platform.deepseek.com",
        trending: false
    },
    {
        id: "glasp-ai",
        name: "Glasp AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free Chrome/Safari extension for highlighting web articles and generating AI YouTube summaries.",
        description: "Social web highlighter and free YouTube transcript summarizer powered by ChatGPT, Claude, and Gemini.",
        features: ["1-click YouTube video transcript and summary generator", "Highlight and organize quotes across any webpage", "Export highlights to Notion, Obsidian, and Markdown"],
        officialUrl: "https://glasp.co",
        trending: false
    },
    {
        id: "eightify",
        name: "Eightify",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$4.95/mo",
        freeLimit: "Free tier summarizes up to 3 YouTube videos per week with timestamped key takeaways.",
        description: "YouTube AI summarizer extension that extracts 8 key ideas and clickable timestamps from long videos.",
        features: ["Timestamped bullet-point takeaways for long lectures", "Supports 40+ languages", "Available as Chrome extension and iOS app"],
        officialUrl: "https://eightify.app",
        trending: false
    },
    {
        id: "note-gpt",
        name: "NoteGPT",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$6.99/mo",
        freeLimit: "Free plan includes 15 monthly AI summaries for YouTube videos, PDFs, and podcasts.",
        description: "All-in-one AI learning assistant that turns YouTube videos and PDFs into structured notes and mind maps.",
        features: ["YouTube video summarizer with transcript and mind map", "AI flashcard and quiz generator for students", "Supports PDFs, audio files, and web articles"],
        officialUrl: "https://notegpt.io",
        trending: false
    },
    {
        id: "merlin-ai",
        name: "Merlin AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19/mo",
        freeLimit: "Free daily queries across Chrome sidebar giving access to GPT, Claude, Gemini, and web search.",
        description: "Browser AI assistant extension for summarizing YouTube, drafting Gmail/LinkedIn replies, and web search.",
        features: ["Shortcut Ctrl+M opens AI assistant on any webpage", "Summarizes YouTube videos and long blogs", "Multi-model chat inside Chrome"],
        officialUrl: "https://www.getmerlin.in",
        trending: false
    },
    {
        id: "maxai-me",
        name: "MaxAI.me",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free daily AI sidebar uses for rewriting, summarizing, and translating selected browser text.",
        description: "Context-menu browser AI copilot that lets you rewrite, explain, or reply to highlighted text in 1 click.",
        features: ["1-click popup menu on any selected webpage text", "Sidebar chat with PDFs and open tabs", "Works across Gmail, LinkedIn, X, and Docs"],
        officialUrl: "https://www.maxai.me",
        trending: false
    },
    {
        id: "pi-search-metaphor",
        name: "Tavily AI Search",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free 1,000 Searches/Mo / Paid plans",
        freeLimit: "Free Researcher tier includes 1,000 monthly real-time AI search API calls for RAG agents.",
        description: "Search engine built specifically for AI agents and LLMs to fetch clean, factual web context.",
        features: ["1,000 free monthly search queries", "Built-in integrations with LangChain, LlamaIndex, and CrewAI", "Clean JSON and Markdown web results"],
        officialUrl: "https://tavily.com",
        trending: false
    },
    {
        id: "serper-dev",
        name: "Serper.dev",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free 2,500 Queries / Pay-As-You-Go",
        freeLimit: "Free signup grants 2,500 Google Search API queries with no credit card required.",
        description: "Ultra-fast Google Search API designed for grounding AI chatbots and autonomous agents in live search data.",
        features: ["2,500 free Google Search queries on signup", "Sub-second JSON responses for web, news, and images", "Easy integration with Dify, n8n, and LangChain"],
        officialUrl: "https://serper.dev",
        trending: false
    },
    {
        id: "e2b-sandbox",
        name: "E2B (Code Interpreter SDK)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free $100 Credits / Pro plans",
        freeLimit: "Free Hobby tier includes $100 in cloud sandbox credits for AI agents executing Python/JS code.",
        description: "Open-source secure cloud sandbox runtime giving AI agents their own virtual computer and terminal.",
        features: ["Boots secure microVM sandboxes in ~150ms", "Lets AI agents run Python, bash, and data analysis safely", "Python and JavaScript SDKs"],
        officialUrl: "https://e2b.dev",
        trending: false
    },
    {
        id: "mem0-ai",
        name: "Mem0",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Hobby Tier / Open Source",
        freeLimit: "Free hosted tier includes 10,000 memories and 1,000 monthly retrievals plus open-source library.",
        description: "Universal memory layer for AI assistants that remembers user preferences across conversations.",
        features: ["Adds persistent long-term memory to any LLM app", "Open-source Python/JS package and managed cloud", "Reduces token usage by retrieving only relevant facts"],
        officialUrl: "https://mem0.ai",
        trending: false
    },
    {
        id: "zep-memory",
        name: "Zep",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro plans",
        freeLimit: "Free developer tier for temporal knowledge-graph memory in conversational AI agents.",
        description: "Long-term memory platform for AI agents that builds temporal knowledge graphs from chat and business data.",
        features: ["Temporal knowledge graph tracks changing user facts", "Low-latency memory retrieval for voice and chat bots", "Integrates with LangChain and LlamaIndex"],
        officialUrl: "https://www.getzep.com",
        trending: false
    },
    {
        id: "janitor-ai",
        name: "JanitorAI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Community LLM / BYOK)",
        freeLimit: "Free web chat with community-created AI characters using built-in free models or custom API keys.",
        description: "Customizable AI character chat platform supporting custom personas and external LLM API keys.",
        features: ["Create custom characters with detailed lore and memory", "Supports built-in free chat or OpenRouter/OpenAI keys", "Active community character library"],
        officialUrl: "https://janitorai.com",
        trending: false
    },
    {
        id: "poe-creator-bots",
        name: "Quora Poe Bot Studio",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Daily Points / Creator Monetization",
        freeLimit: "Free daily compute points to build and share custom prompt or server bots on Poe.",
        description: "No-code custom AI bot builder allowing creators to monetize specialized prompt and knowledge bots.",
        features: ["Build custom bots backed by PDFs and system prompts", "Earn creator payouts when subscribers use your bot", "Available across Web, iOS, Android, and Desktop"],
        officialUrl: "https://poe.com/create_bot",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "krea-mini-apps",
        name: "Krea Pattern & Logo Illusion",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Pro ~$10/mo",
        freeLimit: "Free daily compute units to turn brand logos or text into photorealistic architectural and nature scenes.",
        description: "Specialized visual illusion studio blending brand logos and typography naturally into photographic scenes.",
        features: ["Turns black-and-white logos into realistic 3D scenes", "Real-time guidance strength slider", "Fast browser rendering"],
        officialUrl: "https://www.krea.ai/apps/image/patterns",
        trending: false
    },
    {
        id: "magnific-style-transfer",
        name: "Prisma Labs (Lensa AI)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Basic Editor / Paid Avatars",
        freeLimit: "Free mobile photo editor with basic AI retouching filters; Magic Avatars use one-time packs.",
        description: "Mobile AI portrait editor and stylized avatar generator for iOS and Android.",
        features: ["One-tap portrait retouching and background blur", "Artistic Magic Avatar packs", "Available on iOS and Android"],
        officialUrl: "https://prisma-ai.com/lensa",
        trending: false
    },
    {
        id: "facetune-ai",
        name: "Facetune AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / VIP ~$7.99/mo",
        freeLimit: "7-day free trial for AI selfie retouching, outfit changer, and hairstyle previews.",
        description: "Popular mobile selfie and video portrait editor with AI lighting, wardrobe, and background tools.",
        features: ["AI outfit and hairstyle try-on filters", "Natural skin texture and lighting adjustments", "Works on both photos and selfie videos"],
        officialUrl: "https://www.facetuneapp.com",
        trending: false
    },
    {
        id: "meitu-ai",
        name: "Meitu AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / VIP ~$6.99/mo",
        freeLimit: "Free web and mobile tools for AI anime filters, photo enhancement, and background removal.",
        description: "Creative AI photo and video beautification suite featuring anime avatars and portrait restoration.",
        features: ["Popular AI anime and illustration filters", "AI photo enhancer and object eraser", "Web, iOS, and Android apps"],
        officialUrl: "https://www.meitu.com",
        trending: false
    },
    {
        id: "youcam-perfect",
        name: "YouCam AI Pro",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$7.99/mo",
        freeLimit: "Free daily credits on web and mobile for text-to-image, AI replace, and avatar generation.",
        description: "AI image generator and photo editing suite featuring AI replace, outpainting, and virtual try-on.",
        features: ["Brush-based AI object replace and background swap", "AI fashion and hairstyle visualizer", "Web, iOS, and Android apps"],
        officialUrl: "https://www.perfectcorp.com",
        trending: false
    },
    {
        id: "booth-ai",
        name: "Booth.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial credits to generate lifestyle product photography from sample product images.",
        description: "Generative AI product photography platform for furniture, fashion, and consumer brands.",
        features: ["Places your product into realistic lifestyle scenes", "Simple text-guided background staging", "Fast batch variations"],
        officialUrl: "https://www.booth.ai",
        trending: false
    },
    {
        id: "claid-ai",
        name: "Claid.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Essential ~$9/mo",
        freeLimit: "Free trial credits for AI product photo backgrounds, upscaling, and marketplace resizing.",
        description: "AI product image enhancement and scene generation suite built for online marketplaces.",
        features: ["Generates studio backgrounds with realistic shadows", "Smart frame resizing for Amazon, Shopify, and Etsy", "REST API for automated catalog processing"],
        officialUrl: "https://claid.ai",
        trending: false
    },
    {
        id: "caspa-ai",
        name: "Caspa AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$15/mo",
        freeLimit: "Free tier lets sellers generate AI product lifestyle scenes and custom brand models.",
        description: "AI product photoshoot tool creating lifestyle scenes and human models holding your products.",
        features: ["Generates realistic lifestyle scenes around products", "Custom AI brand models for apparel and accessories", "High-res exports"],
        officialUrl: "https://www.caspa.ai",
        trending: false
    },
    {
        id: "logodiffusion",
        name: "Logo Diffusion",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Basic ~$20/mo",
        freeLimit: "Free trial credits to generate custom logos, turn rough sketches into logos, and export vectors.",
        description: "Specialized AI logo design studio with sketch-to-logo, 2D-to-3D illustration, and SVG vector export.",
        features: ["Converts rough mouse sketches into polished logos", "Exports clean SVG vector files", "Turns flat 2D logos into 3D renders"],
        officialUrl: "https://logodiffusion.com",
        trending: false
    },
    {
        id: "turbologo",
        name: "Turbologo",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / One-Time ~$16+",
        freeLimit: "Free unlimited logo generation and color customization; one-time fee to download vector files.",
        description: "Fast AI logo maker generating custom brand icons, color palettes, and social media kits.",
        features: ["Unlimited free logo concept previews", "Instant business card and social cover mockups", "SVG and transparent PNG downloads"],
        officialUrl: "https://turbologo.com",
        trending: false
    },
    {
        id: "tailor-brands-ai",
        name: "Tailor Brands AI Logo Maker",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Paid plans",
        freeLimit: "Free logo design preview and customization wizard for small businesses.",
        description: "AI logo and brand identity builder creating icon, wordmark, and monogram logos in minutes.",
        features: ["Customizes fonts, icons, and layouts automatically", "Complete social media and print brand kit", "Vector EPS and PNG exports"],
        officialUrl: "https://www.tailorbrands.com/logo-maker",
        trending: false
    },
    {
        id: "huemint",
        name: "Huemint",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free machine-learning color palette generator with live brand and website mockups.",
        description: "AI color palette generator that shows exactly how colors look on websites, logos, and posters.",
        features: ["Previews palettes directly on real website and brand mockups", "Controls contrast and color relationships", "100% free with zero signup"],
        officialUrl: "https://huemint.com",
        trending: false
    },

    // --- AI Video, Audio, Coding, Writing & Productivity (24) ---
    {
        id: "vrew-ai",
        name: "Vrew",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Light ~$6.99/mo",
        freeLimit: "Free desktop plan includes 120 minutes/month of AI speech-to-text video editing and auto-captions.",
        description: "AI video editor that transcribes speech into editable text so you cut video by editing sentences.",
        features: ["Edit video clips just by deleting transcribed words", "Auto-removes silent pauses and generates subtitles", "Built-in AI voices and stock images for faceless videos"],
        officialUrl: "https://vrew.ai",
        trending: false
    },
    {
        id: "rawshorts",
        name: "Raw Shorts",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Essential ~$20/mo",
        freeLimit: "Free trial lets you convert blog articles and scripts into animated whiteboard explainer videos.",
        description: "AI text-to-video maker that turns scripts and blog posts into animated explainer presentations.",
        features: ["Script-to-animated-video storyboard builder", "Drag-and-drop animated charts, icons, and characters", "Built-in text-to-speech voiceovers"],
        officialUrl: "https://www.rawshorts.com",
        trending: false
    },
    {
        id: "animaker-ai",
        name: "Animaker AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$12.50/mo",
        freeLimit: "Free plan lets you create animated videos with AI character builder and auto-subtitles.",
        description: "Browser-based 2D animation and live-action video platform with AI script-to-animation generator.",
        features: ["Generates animated scenes and characters from prompts", "Auto lip-sync for animated avatars", "100M+ stock assets and templates"],
        officialUrl: "https://www.animaker.com",
        trending: false
    },
    {
        id: "powtoon-ai",
        name: "Powtoon Imagine AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$15/mo",
        freeLimit: "Free tier lets you create animated presentations and explainer videos with watermark.",
        description: "Visual communication and animated presentation platform with AI script and video generator.",
        features: ["Turns prompts into animated explainer decks", "Custom branded character builder", "Exports to MP4, PowerPoint, and PDF"],
        officialUrl: "https://www.powtoon.com",
        trending: false
    },
    {
        id: "vidnoz-ai",
        name: "Vidnoz AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Starter ~$19.99/mo",
        freeLimit: "Free plan includes 3 minutes/day of AI avatar video generation across 1,000+ avatars.",
        description: "Free-friendly AI avatar video generator offering talking photos, voice cloning, and video templates.",
        features: ["Free daily video generation minutes", "1,200+ realistic AI avatars and 1,300+ voices", "Free web tools for talking photos and vocal removal"],
        officialUrl: "https://www.vidnoz.com",
        trending: false
    },
    {
        id: "mubert",
        name: "Mubert",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$11.69/mo",
        freeLimit: "Free Ambassador plan allows 25 royalty-free AI music track downloads per month with attribution.",
        description: "Generative AI music platform creating custom-length royalty-free tracks for videos, streams, and apps.",
        features: ["Set exact track duration (e.g., 45 seconds) for Reels/ads", "Generate music from text prompts or reference images", "Royalty-free licensing for YouTube and podcasts"],
        officialUrl: "https://mubert.com",
        trending: false
    },
    {
        id: "amper-shutterstock-music",
        name: "Splash Pro",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$10/mo",
        freeLimit: "Free plan includes unlimited 60-second custom AI music tracks and custom singing vocals.",
        description: "AI music and custom singing vocal generator allowing creators to write lyrics and generate full songs.",
        features: ["Text-to-song generator with custom AI singing vocals", "Unlimited 60-second tracks on free tier", "Commercial rights available on paid plans"],
        officialUrl: "https://www.splashmusic.com",
        trending: false
    },
    {
        id: "songr-ai",
        name: "SongR",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free browser-based AI song generator that creates lyrics, music, and vocals in seconds.",
        description: "Simple, free web app that turns a short topic prompt into a complete song with AI singing vocals.",
        features: ["No login required to generate a song", "Auto-writes lyrics or lets you paste your own", "Pop, hip-hop, cafe, and piano genres"],
        officialUrl: "https://www.songr.ai",
        trending: false
    },
    {
        id: "uberduck",
        name: "Uberduck",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$4/mo",
        freeLimit: "Free plan grants 300 monthly credits for AI text-to-speech, rap generator, and voice cloning.",
        description: "AI vocal and music platform featuring AI rap generation, custom voice clones, and singing voices.",
        features: ["AI rap and song vocal generator", "Custom voice cloning and text-to-speech", "Developer voice API"],
        officialUrl: "https://www.uberduck.ai",
        trending: false
    },
    {
        id: "fakeyou",
        name: "FakeYou",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$7/mo",
        freeLimit: "Free community-powered text-to-speech and voice-to-voice platform with thousands of character voices.",
        description: "Community-driven AI voice synthesis platform offering thousands of fun character and announcer voices.",
        features: ["3,000+ community-trained character voices", "Text-to-speech and voice-to-voice conversion", "Free browser access"],
        officialUrl: "https://fakeyou.com",
        trending: false
    },
    {
        id: "tabby-ml",
        name: "Tabby (Self-Hosted Coding AI)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source self-hosted AI coding assistant alternative to GitHub Copilot.",
        description: "Self-hosted open-source AI coding assistant that runs on your own hardware for 100% code privacy.",
        features: ["100% self-hosted—zero code leaves your network", "Plugins for VS Code, JetBrains, and Vim", "Supports consumer GPUs and open models"],
        officialUrl: "https://tabby.tabbyml.com",
        trending: false
    },
    {
        id: "fauxpilot",
        name: "Twinny (Local VS Code AI)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source VS Code extension for local Ollama and LM Studio code autocomplete and chat.",
        description: "Privacy-first VS Code extension connecting directly to local Ollama/LM Studio models with zero cloud fees.",
        features: ["100% free and offline with Ollama", "Fill-in-the-middle inline code completions", "No telemetry or account required"],
        officialUrl: "https://twinnydotdev.github.io/twinny-docs/",
        trending: false
    },
    {
        id: "llama-coder",
        name: "LlamaCoder (Together AI)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source web app generator powered by Llama and Qwen models in browser.",
        description: "Open-source Claude Artifacts alternative that generates interactive React apps from prompts for free.",
        features: ["Generates live interactive React apps in browser", "100% free and open-source on GitHub", "Zero subscription needed"],
        officialUrl: "https://llamacoder.together.ai",
        trending: false
    },
    {
        id: "websim-ai",
        name: "WebSim.ai",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free daily generations to prototype interactive web apps, games, and simulations from prompts.",
        description: "Interactive AI web simulation sandbox where any prompt or fake URL renders a playable web app.",
        features: ["Generates playable browser games and interactive tools", "Iterate by typing follow-up instructions or clicking links", "Community remix gallery"],
        officialUrl: "https://websim.ai",
        trending: false
    },
    {
        id: "replit-ghostwriter-codeium",
        name: "CodePen AI (Prototype)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$8/mo",
        freeLimit: "Free browser HTML/CSS/JS sandbox for testing and sharing frontend code snippets.",
        description: "Social frontend development environment ideal for testing and previewing AI-generated HTML/CSS/JS.",
        features: ["Instant live preview for HTML, CSS, and JavaScript", "Supports Tailwind, React, and Three.js CDNs", "Shareable live demo links"],
        officialUrl: "https://codepen.io",
        trending: false
    },
    {
        id: "frase-seo-surfer-writerzen",
        name: "WriterZen",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Lite ~$27/mo",
        freeLimit: "Free trial includes keyword explorer, topic discovery, and AI SEO content creator.",
        description: "SEO workflow software combining Google keyword clustering, Golden Ratio filtering, and AI writing.",
        features: ["Finds low-competition high-traffic keywords", "Automatic keyword clustering", "AI-assisted SEO article editor"],
        officialUrl: "https://writerzen.net",
        trending: false
    },
    {
        id: "growthbar",
        name: "GrowthBar",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / ~$36/mo",
        freeLimit: "7-day free trial for generating SEO blog outlines, keyword research, and Chrome extension audits.",
        description: "AI SEO writing tool and Chrome extension for bloggers and content marketers.",
        features: ["Generates SEO outlines with headings, word counts, and links", "Chrome extension reveals competitor keywords on Google SERPs", "2-minute first-draft blog writer"],
        officialUrl: "https://www.growthbarseo.com",
        trending: false
    },
    {
        id: "closerscopy",
        name: "ClosersCopy",
        category: "AI Writing",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$49.99/mo)",
        freeLimit: "Paid copywriting suite featuring custom sales frameworks and long-form blog workflows.",
        description: "Sales-focused AI copywriting platform with 700+ direct-response marketing frameworks.",
        features: ["Dedicated sales, blog, and story AI models", "700+ proven copywriting frameworks", "SEO audit and planner built in"],
        officialUrl: "https://www.closerscopy.com",
        trending: false
    },
    {
        id: "peppertype-ai",
        name: "Peppertype.ai",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial credits to generate social media copy, blog ideas, and ad headlines.",
        description: "AI content marketing assistant built for marketing teams to ideate and scale brand copy.",
        features: ["40+ marketing copywriting templates", "SEO content scoring and readability insights", "Team collaboration workflow"],
        officialUrl: "https://www.peppercontent.io",
        trending: false
    },
    {
        id: "rytr-me-ai-checker",
        name: "ZeroGPT",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free web AI text detector, summarizer, and grammar checker up to 15,000 characters per check.",
        description: "Popular free browser utility for checking AI-generated text probability and summarizing paragraphs.",
        features: ["Free up to 15,000 characters per scan with no signup", "Highlights AI-detected sentences in yellow", "Includes free summarizer and word counter"],
        officialUrl: "https://www.zerogpt.com",
        trending: false
    },
    {
        id: "notion-calendar-ai",
        name: "Notion Calendar",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free calendar app on Web, Mac, Windows, iOS, and Android integrated with Notion & Google.",
        description: "Modern time-blocking calendar connecting your Google Calendar meetings with Notion project timelines.",
        features: ["Syncs Notion database deadlines directly onto your calendar", "Built-in scheduling links and time-zone toolbar", "100% free across all platforms"],
        officialUrl: "https://www.notion.com/product/calendar",
        trending: false
    },
    {
        id: "amie-so",
        name: "Amie",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Personal / Pro ~$10/mo",
        freeLimit: "Free personal plan combines calendar, to-dos, email, and AI meeting notes.",
        description: "Joyful productivity app combining calendar scheduling, task lists, email, and AI meeting summaries.",
        features: ["Drag-and-drop to-do tasks straight onto calendar slots", "Bot-free AI meeting summaries", "Available on Mac, Web, and iOS"],
        officialUrl: "https://amie.so",
        trending: false
    },
    {
        id: "clockwise-ai",
        name: "Clockwise",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Teams ~$6.75/mo",
        freeLimit: "Free plan automatically optimizes calendar meeting times to create uninterrupted Focus Time blocks.",
        description: "AI calendar optimization assistant that rearranges flexible meetings to open up deep-work blocks.",
        features: ["AI Scheduling Assistant via natural language chat", "Automatically protects team Focus Time", "Syncs with Google Calendar, Outlook, and Slack"],
        officialUrl: "https://www.getclockwise.com",
        trending: false
    },
    {
        id: "loom-fellow-app",
        name: "Fellow.app",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$7/mo",
        freeLimit: "Free plan includes AI meeting agendas, collaborative notes, and 5 AI recording credits/month.",
        description: "AI meeting assistant that prepares pre-meeting agendas, records calls, and tracks action items.",
        features: ["Generates collaborative meeting agendas before calls", "AI summaries and action-item tracking across meetings", "Integrates with Zoom, Meet, Teams, Slack, and Jira"],
        officialUrl: "https://fellow.app",
        trending: false
    }
);

// Refresh UI with 606+ verified tools!
const batch11Badge = document.getElementById("totalToolsBadge");
if (batch11Badge) batch11Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 12 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #607 to #656) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents & Trending 2026 Apps (14) ---
    {
        id: "z-ai-glm",
        name: "Z.ai (GLM Chat & Coding)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro Coding plans",
        freeLimit: "Free web chat with GLM reasoning, web research, file analysis, and slide/doc creation.",
        description: "Multi-modal AI assistant by Zhipu AI offering free chat, deep web research, and coding workflows.",
        features: ["Free GLM chat, web research, and file Q&A", "Document, spreadsheet, and slide generation", "Developer APIs and coding plans"],
        officialUrl: "https://z.ai",
        trending: false
    },
    {
        id: "easemate-ai",
        name: "EaseMate AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$6.99/mo",
        freeLimit: "Free online AI assistant for chatting with PDFs, summarizing articles, and solving math problems.",
        description: "Browser-based AI study and productivity assistant offering free document Q&A and summarization.",
        features: ["Chat with PDFs, Word docs, and webpages for free", "AI math solver and flashcard generator", "No signup required for basic tools"],
        officialUrl: "https://www.easemate.ai",
        trending: false
    },
    {
        id: "gauth-math-ai",
        name: "Gauth (Gauthmath AI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$9.99/mo",
        freeLimit: "Free mobile and web homework helper scanning math, physics, and chemistry problems.",
        description: "AI study companion that solves math and science questions step-by-step from photos or text.",
        features: ["Instant photo scan for algebra, calculus, and physics", "Step-by-step explanations with AI tutor follow-up", "Web, iOS, and Android apps"],
        officialUrl: "https://www.gauthmath.com",
        trending: false
    },
    {
        id: "wayground-quizizz",
        name: "Wayground (formerly Quizizz AI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Basic / School & Pro plans",
        freeLimit: "Free teacher and student tier with AI quiz generation from PDFs, YouTube links, and prompts.",
        description: "Interactive AI learning and quiz platform that turns study notes and videos into gamified assessments.",
        features: ["Generates quizzes from PDFs, slides, and YouTube links", "Adaptive student practice modes", "Real-time classroom and self-study analytics"],
        officialUrl: "https://wayground.com",
        trending: false
    },
    {
        id: "unstuck-ai",
        name: "Unstuck AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$8.99/mo",
        freeLimit: "Free tier lets students upload lecture recordings, PDFs, and slides for instant AI study guides.",
        description: "AI study workspace that transforms recorded lectures and course PDFs into notes and practice quizzes.",
        features: ["Transcribes and summarizes recorded lectures", "Side-by-side chat with textbooks and slides", "Auto-generates flashcards and mock tests"],
        officialUrl: "https://www.unstuckstudy.com",
        trending: false
    },
    {
        id: "openclaw-agent",
        name: "OpenClaw",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source personal AI agent running locally and connecting to WhatsApp, Telegram, and Slack.",
        description: "Open-source autonomous personal assistant that executes tasks, manages files, and replies via chat apps.",
        features: ["Connects to WhatsApp, Telegram, Discord, and Slack", "Runs local shell commands, browser tasks, and cron jobs", "Supports Claude, OpenAI, Gemini, and local Ollama models"],
        officialUrl: "https://openclaw.ai",
        trending: false
    },
    {
        id: "pabbly-agentic-ai",
        name: "Pabbly AgenticAI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Paid plans",
        freeLimit: "Free starter tasks to build multi-step AI automation workflows from plain-English instructions.",
        description: "No-code AI workflow builder that connects content generation with CRM, email, and sales apps.",
        features: ["Builds multi-step app workflows from written prompts", "Combines AI text/data analysis with 1,000+ app triggers", "No monthly per-step bloat on higher tiers"],
        officialUrl: "https://www.pabbly.com",
        trending: false
    },
    {
        id: "nuhq-connect",
        name: "NuHQ Connect",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Paid (Team Workspace)",
        freeLimit: "Paid team workspace combining chat, email, and calendar with Loop AI catch-up assistant.",
        description: "Unified team communication hub where Loop AI summarizes unread threads and drafts contextual replies.",
        features: ["Loop AI prepares instant catch-up briefs across channels", "Combines team chat, email, and calendar in one app", "Context-aware reply drafting"],
        officialUrl: "https://nuhq.com",
        trending: false
    },
    {
        id: "skillry-ai",
        name: "Skillry",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free library of reusable AI agent skills for Claude Code, Cursor, and Codex workflows.",
        description: "Directory of reusable agent skills for generating slides, websites, images, and launch videos.",
        features: ["Ready-to-use agent skill templates with setup guides", "Works with Claude Code, Cursor, and Codex", "Covers slides, web UIs, and video creation"],
        officialUrl: "https://skillry.ai",
        trending: false
    },
    {
        id: "datalab-datacamp",
        name: "DataCamp DataLab",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Plan / Pro ~$15/mo",
        freeLimit: "Free tier includes browser-based AI data notebook for SQL, Python, CSV analysis, and charts.",
        description: "Browser-based AI data notebook that turns natural language prompts into Python, SQL, and dashboards.",
        features: ["Zero local Python setup—runs in browser", "Generates SQL queries, Python charts, and interactive reports", "One-click shareable data dashboards"],
        officialUrl: "https://www.datacamp.com/datalab",
        trending: false
    },
    {
        id: "gptexcel",
        name: "GPTExcel",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$6.99/mo",
        freeLimit: "Free daily requests for generating Excel/Google Sheets formulas, SQL queries, and VBA scripts.",
        description: "AI spreadsheet helper that writes and explains Excel formulas, Google Apps Scripts, and regex.",
        features: ["Generates complex Excel & Google Sheets formulas from text", "Writes VBA macros, Apps Script, and SQL queries", "Explains nested formulas step by step"],
        officialUrl: "https://gptexcel.uk",
        trending: false
    },
    {
        id: "google-finance-ai",
        name: "Google Finance AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free AI-assisted stock, market, and earnings research built into Google Finance.",
        description: "AI-enhanced market research tool that summarizes earnings calls, stock movements, and financial news.",
        features: ["AI summaries of company earnings and market shifts", "Interactive stock charts and portfolio watchlists", "Free with any browser or Google account"],
        officialUrl: "https://www.google.com/finance",
        trending: false
    },
    {
        id: "intuit-assist",
        name: "Intuit Assist",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Included with QuickBooks / TurboTax",
        freeLimit: "Built-in generative AI financial assistant across QuickBooks, TurboTax, and Credit Karma.",
        description: "Financial AI assistant helping small businesses and individuals track cash flow, invoices, and taxes.",
        features: ["Automated cash-flow insights and invoice reminders", "Categorizes business expenses automatically", "Integrated across QuickBooks and Credit Karma"],
        officialUrl: "https://www.intuit.com/solutions/intuit-assist/",
        trending: false
    },
    {
        id: "roast-dating-ai",
        name: "ROAST Dating AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Profile Review / Paid plans",
        freeLimit: "Free initial profile analyzer giving AI feedback on dating bio and photo selection.",
        description: "AI profile optimization coach that scores dating app photos and suggests personalized bios.",
        features: ["Data-backed photo scoring and feedback", "Custom bio and conversation opener generator", "Supports Tinder, Hinge, and Bumble profiles"],
        officialUrl: "https://roast.dating",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "gostudio-ai",
        name: "GoStudio.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Credit Packs",
        freeLimit: "Free starter tools for AI headshots, product photography, and personal model training.",
        description: "AI portrait and product photography studio built for freelancers, creators, and small businesses.",
        features: ["Custom personal AI model training for consistent photos", "Studio headshots and e-commerce product scenes", "Built-in image-to-video animation"],
        officialUrl: "https://gostudio.ai",
        trending: false
    },
    {
        id: "the-new-black-ai",
        name: "The New Black AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$10/mo",
        freeLimit: "Free trial credits for generating fashion lookbooks, virtual try-ons, and ghost mannequin photos.",
        description: "AI fashion design and apparel photography studio for clothing brands and e-commerce sellers.",
        features: ["Virtual clothing try-on on diverse AI fashion models", "Ghost mannequin and flat-lay apparel photography", "Generates fashion tech packs and lookbooks"],
        officialUrl: "https://thenewblack.ai",
        trending: false
    },
    {
        id: "gendia-ai",
        name: "Gendia",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free tier credits to combine AI images, video, voice, and music on visual Canvas boards.",
        description: "Multi-modal creative studio combining image, video, voice, and music generation on infinite boards.",
        features: ["Canvas moodboards for product campaigns and social ads", "Combines image, video, voiceover, and music in one workspace", "Supports MCP access for AI agents"],
        officialUrl: "https://gendia.ai",
        trending: false
    },
    {
        id: "davinci-ai",
        name: "DaVinci AI",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (Credit Subscriptions)",
        freeLimit: "Subscription-based mobile and web studio combining multiple image and video generation models.",
        description: "Cross-platform AI art, photo editing, and video creation app available on Web, iOS, and Android.",
        features: ["Multiple image and video models under one subscription", "AI tattoo, avatar, and logo templates", "iOS, Android, and Web apps"],
        officialUrl: "https://davinci.ai",
        trending: false
    },
    {
        id: "postnitro-ai",
        name: "PostNitro",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Solo ~$10/mo",
        freeLimit: "Free plan lets you create branded Instagram and LinkedIn carousels with AI slide writing.",
        description: "AI social carousel generator that turns topics or article URLs into branded multi-slide posts.",
        features: ["Auto-writes and designs LinkedIn & Instagram carousels", "Custom brand colors, fonts, and logo presets", "Exports high-res PDF, PNG, and video slides"],
        officialUrl: "https://postnitro.ai",
        trending: false
    },
    {
        id: "postermywall-ai",
        name: "PosterMyWall AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$9.95/mo",
        freeLimit: "Free graphic design editor with AI background remover, AI writer, and thousands of flyer templates.",
        description: "Browser-based poster, flyer, and social media video maker enhanced with AI design tools.",
        features: ["1M+ customizable templates for posters, flyers, and Reels", "Built-in AI image generator and background remover", "One-click resize across social platforms"],
        officialUrl: "https://www.postermywall.com",
        trending: false
    },
    {
        id: "arvin-ai-logo",
        name: "Arvin AI Logo & Design",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free web tools for AI logo generation, background removal, and browser sidebar assistance.",
        description: "AI design and productivity suite featuring instant logo generation and brand visual kits.",
        features: ["Generates minimalist and mascot logos from prompts", "Built-in background remover and image upscaler", "Browser extension for quick creative tasks"],
        officialUrl: "https://arvin.chat",
        trending: false
    },
    {
        id: "hyper3d-rodin",
        name: "Hyper3D (Rodin Gen-1)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Creator ~$18/mo",
        freeLimit: "Free starter credits to generate high-detail 3D meshes and PBR textures from images or text.",
        description: "High-precision AI 3D asset generator producing clean geometry and 4K textures for 3D artists.",
        features: ["High-polygon and clean quad-mesh 3D generation", "Generates base color, roughness, and normal maps", "Exports GLB, OBJ, FBX, and USDZ"],
        officialUrl: "https://hyper3d.ai",
        trending: false
    },
    {
        id: "csm-3d",
        name: "Common Sense Machines (Cube 3D)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free tier lets creators turn 2D concept art and images into downloadable 3D models.",
        description: "3D generative AI studio converting 2D images and sketches into game-ready 3D assets.",
        features: ["Image-to-3D and text-to-3D generation", "Blender and Unity workflow integrations", "Animation and mesh retopology tools"],
        officialUrl: "https://www.csm.ai",
        trending: false
    },
    {
        id: "kaedim-3d",
        name: "Kaedim",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (Studio Plans)",
        freeLimit: "Production-grade 2D-to-3D model pipeline built for professional game development studios.",
        description: "AI 3D asset creation platform turning 2D concept art into UV-unwrapped, game-ready 3D meshes.",
        features: ["Clean quad topology and automatic UV unwrapping", "Direct plugins for Blender, Unity, and Unreal Engine", "Texturing and LOD generation"],
        officialUrl: "https://www.kaedim3d.com",
        trending: false
    },
    {
        id: "womp-3d",
        name: "Womp 3D",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free browser-based 3D modeling and rendering studio with AI material and prompt helpers.",
        description: "Beginner-friendly browser 3D creation tool using smooth liquid-like primitives and real-time raytracing.",
        features: ["Runs 100% in browser with real-time raytraced lighting", "Easy liquid-blending 3D modeling without complex meshes", "Exports 3D prints (STL) and high-res renders"],
        officialUrl: "https://womp.com",
        trending: false
    },
    {
        id: "recraft-mockup",
        name: "Mockuuups Studio",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free tier includes hundreds of device mockups and AI scene generation for app screenshots.",
        description: "Instant device mockup generator placing website and mobile screenshots into realistic scenes.",
        features: ["4,500+ iPhone, MacBook, and browser mockup scenes", "Plugins for Figma, Sketch, and web browser", "High-resolution transparent and lifestyle exports"],
        officialUrl: "https://mockuuups.studio",
        trending: false
    },

    // --- AI Video, Audio, Coding & Writing (24) ---
    {
        id: "chatcut-video",
        name: "ChatCut",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free tier lets creators edit videos through chat commands, transcript deletion, and auto-captions.",
        description: "Conversational AI video editor with editable timeline, motion graphics, and desktop apps.",
        features: ["Edit videos by chatting with an AI editing agent", "Transcript-based cutting and animated captions", "Connects to AI agents and desktop workflows"],
        officialUrl: "https://www.chatcut.io",
        trending: false
    },
    {
        id: "vmake-ai",
        name: "Vmake AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free daily credits for AI video quality enhancer, watermark/object remover, and talking avatars.",
        description: "AI e-commerce and social video studio offering video enhancement, background removal, and fashion models.",
        features: ["AI video quality enhancer and noise reducer", "Remove moving objects or captions from videos", "AI fashion model video generator"],
        officialUrl: "https://vmake.ai",
        trending: false
    },
    {
        id: "aura-ai-video",
        name: "Aura AI",
        category: "AI Video Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (Credit Subscriptions)",
        freeLimit: "Unified creative subscription giving access to 20+ image and video models including Veo and Kling.",
        description: "Multi-model AI image, video, and UGC ad creation studio under a single credit balance.",
        features: ["20+ image and video models in one workspace", "UGC ad generator and product video templates", "Supports MCP integration for AI agents"],
        officialUrl: "https://aura.ai",
        trending: false
    },
    {
        id: "flova-ai",
        name: "Flova AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Creator plans",
        freeLimit: "Free starter credits to storyboard, direct, and generate multi-shot AI videos.",
        description: "AI video direction and storyboarding workspace for planning cohesive short films and ads.",
        features: ["Visual shot-by-shot video storyboarder", "Consistent character and scene continuity", "Integrated voice and sound generation"],
        officialUrl: "https://flova.ai",
        trending: false
    },
    {
        id: "fliflik-transcriber",
        name: "FliFlik AI Video Transcriber",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free tier converts video and audio files into accurate text transcripts and SRT subtitles.",
        description: "Fast AI audio/video transcription and subtitle extraction tool supporting 100+ languages.",
        features: ["Converts MP4, MP3, and WAV into editable text or SRT", "Supports 100+ languages with speaker separation", "Desktop and web utilities"],
        officialUrl: "https://fliflik.com",
        trending: false
    },
    {
        id: "jammable-voicify",
        name: "Jammable (formerly Voicify)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Starter ~$7.99/mo",
        freeLimit: "Free preview lets users test community AI vocal models and duet covers in browser.",
        description: "Community AI vocal cover and duet platform featuring thousands of user-trained voice models.",
        features: ["Create AI vocal covers and multi-voice duets", "Thousands of community voice models", "Built-in vocal and instrumental separator"],
        officialUrl: "https://www.jammable.com",
        trending: false
    },
    {
        id: "cocomusic-ai",
        name: "CocoMusic AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free daily credits to generate full songs with lyrics, vocals, and instrumentals.",
        description: "Browser-based AI song generator creating custom tracks across pop, lo-fi, EDM, and acoustic styles.",
        features: ["Text-to-song and custom lyrics mode", "Vocal and instrumental stem downloads", "Fast browser generation"],
        officialUrl: "https://cocomusic.ai",
        trending: false
    },
    {
        id: "chatterbox-tts",
        name: "Chatterbox TTS (Resemble Open Source)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free MIT-licensed open-source text-to-speech model with emotion exaggeration control.",
        description: "Open-source expressive voice synthesis model rivaling closed commercial TTS systems.",
        features: ["Zero-shot voice cloning from a 5-second audio clip", "Unique emotion exaggeration slider", "100% open-source MIT license on GitHub & Hugging Face"],
        officialUrl: "https://github.com/resemble-ai/chatterbox",
        trending: false
    },
    {
        id: "sonauto-ai",
        name: "Sonauto",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free AI song generator with lyrics control, melody conditioning, and audio inpainting.",
        description: "Free AI music studio allowing creators to generate full songs and edit specific sections of a track.",
        features: ["100% free song generation with vocals and lyrics", "Inpaint and extend specific parts of a song", "Download high-quality WAV/MP3 files"],
        officialUrl: "https://sonauto.ai",
        trending: false
    },
    {
        id: "udio-music",
        name: "Udio",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$10/mo",
        freeLimit: "Free daily/monthly credits to compose high-fidelity AI music tracks with custom lyrics.",
        description: "High-fidelity AI music generation studio known for rich vocal harmonies and studio-grade production.",
        features: ["Custom lyrics, genre tags, and section extensions", "Stem separation and audio remixing tools", "Clean browser workstation"],
        officialUrl: "https://www.udio.com",
        trending: false
    },
    {
        id: "emergent-ai",
        name: "Emergent AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free starter credits where autonomous AI agents code, test, and deploy full-stack apps.",
        description: "Agentic vibe-coding platform that builds, tests, and deploys full-stack websites and mobile apps.",
        features: ["Multi-agent coding, testing, and deployment pipeline", "Builds full-stack apps without manual setup", "One-click cloud hosting"],
        officialUrl: "https://emergent.sh",
        trending: false
    },
    {
        id: "base44",
        name: "Base44",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$20/mo",
        freeLimit: "Free plan includes monthly messages to build full-stack apps with built-in database and auth.",
        description: "All-in-one AI app builder with built-in database, user authentication, and analytics out of the box.",
        features: ["Built-in database, user login, and role permissions", "Zero external backend wiring required", "Instant custom domain publishing"],
        officialUrl: "https://base44.com",
        trending: false
    },
    {
        id: "google-antigravity",
        name: "Google Antigravity",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Public Preview)",
        freeLimit: "Free AI agentic code editor by Google that plans, writes, runs terminal commands, and tests in browser.",
        description: "Agent-first IDE where autonomous AI agents execute multi-file edits, terminal commands, and browser tests.",
        features: ["Autonomous agent manager across editor, terminal, and browser", "Supports Gemini, Claude, and open models", "Free public preview for macOS, Windows, and Linux"],
        officialUrl: "https://antigravity.google",
        trending: false
    },
    {
        id: "openai-codex-cli",
        name: "OpenAI Codex CLI & Web Agent",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Open-Source CLI / ChatGPT Plus",
        freeLimit: "Open-source terminal coding agent is free (BYOK); cloud Codex agent included with ChatGPT plans.",
        description: "OpenAI's terminal and cloud software engineering agent for writing features, fixing bugs, and PRs.",
        features: ["Runs in terminal or parallel cloud sandboxes", "Reads repos, runs test suites, and proposes GitHub PRs", "Open-source CLI available via npm"],
        officialUrl: "https://github.com/openai/codex",
        trending: false
    },
    {
        id: "claude-code-cli",
        name: "Claude Code",
        category: "AI Coding",
        hasFreePlan: false,
        pricingLabel: "Paid (Claude Pro ~$20/mo or API)",
        freeLimit: "Included with Claude Pro/Max or Anthropic API; agentic coding assistant in terminal and IDEs.",
        description: "Anthropic's agentic coding tool living in your terminal, VS Code, and desktop app for deep codebase edits.",
        features: ["Understands entire repositories and executes multi-file refactors", "Runs terminal tests, Git commits, and MCP tools", "Available in CLI, VS Code, JetBrains, and Desktop"],
        officialUrl: "https://claude.com/product/claude-code",
        trending: false
    },
    {
        id: "hostinger-horizons",
        name: "Hostinger Horizons",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial lets you build and preview web apps via chat with 1-click Hostinger hosting.",
        description: "No-code AI web app creator integrated directly with Hostinger domains, email, and cloud hosting.",
        features: ["Chat-based web app builder with live preview", "One-click domain connection and SSL hosting", "Supports image uploads for UI inspiration"],
        officialUrl: "https://www.hostinger.com/horizons",
        trending: false
    },
    {
        id: "boat-dev-vm",
        name: "Boat (Agent Linux VMs)",
        category: "AI Coding",
        hasFreePlan: false,
        pricingLabel: "Paid (Metered Compute)",
        freeLimit: "Metered Linux VM sandboxes with Docker, browser, and desktop access for Claude Code and Codex.",
        description: "Cloud Linux virtual machines built specifically for running autonomous coding agents safely.",
        features: ["Full Linux VM with Docker, browser, and snapshot forks", "Built for Claude Code, Codex, and custom AI agents", "Pay-per-minute metered compute"],
        officialUrl: "https://boat.dev",
        trending: false
    },
    {
        id: "stealthgpt",
        name: "StealthGPT",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Detector / Paid plans",
        freeLimit: "Free short-passage AI text scanner; paid tiers unlock natural rewriting and essay tools.",
        description: "AI writing and readability rewriter designed to make AI drafts read smoothly and naturally.",
        features: ["Built-in AI text probability scanner", "Adjustable tone and readability rewriter", "Chrome extension available"],
        officialUrl: "https://www.stealthgpt.ai",
        trending: false
    },
    {
        id: "pangram-labs",
        name: "Pangram",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free scans for detecting AI-generated text, images, and video across 20+ languages.",
        description: "Multi-modal AI detection platform checking text, images, and video with Google Docs and Gmail plugins.",
        features: ["Passage-by-passage AI detection in 20+ languages", "Checks AI-generated images and deepfake videos", "Google Docs, Gmail, and API integrations"],
        officialUrl: "https://www.pangram.com",
        trending: false
    },
    {
        id: "ahrefs-ai-tools",
        name: "Ahrefs Free AI Writing Tools",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "100% Free Tools",
        freeLimit: "Completely free browser tools for AI paragraph rewriting, meta descriptions, outlines, and grammar.",
        description: "Suite of free SEO copywriting and AI text utilities by Ahrefs requiring no account.",
        features: ["Free AI Paragraph Generator, Rewriter, and Summarizer", "SEO Meta Title & Description generator", "No signup required"],
        officialUrl: "https://ahrefs.com/writing-tools",
        trending: false
    },
    {
        id: "semrush-content-toolkit",
        name: "Semrush AI Writing & SEO Tools",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Tools / Paid Suite",
        freeLimit: "Free browser AI title, paragraph, and summary generators alongside Semrush SEO suite.",
        description: "SEO-backed AI content creation and generative engine optimization (GEO) toolkit.",
        features: ["Free AI Title, Summary, and Paragraph generators", "Tracks brand visibility in ChatGPT and Google AI Overviews", "Keyword and competitor gap insights"],
        officialUrl: "https://www.semrush.com/goodcontent/",
        trending: false
    },
    {
        id: "grammarly-ai-detector",
        name: "Grammarly Free AI Checker & Paraphraser",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "100% Free Web Tools",
        freeLimit: "Free online AI text checker, citation generator, and paraphrasing tool with no login required.",
        description: "Browser-based writing utilities by Grammarly for checking AI text, paraphrasing, and citations.",
        features: ["Instant AI text probability percentage check", "Free paraphrasing and tone adjustment tool", "APA, MLA, and Chicago citation generator"],
        officialUrl: "https://www.grammarly.com/ai-detector",
        trending: false
    },
    {
        id: "quillbot-ai-detector",
        name: "QuillBot Free AI Tools Suite",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "100% Free Web Utilities",
        freeLimit: "Free AI detector, translator, summarizer, and citation generator accessible directly in browser.",
        description: "Collection of free student and writer utilities including AI detector, translator, and summarizer.",
        features: ["Free AI content detector with sentence breakdown", "Supports 45+ languages for instant translation", "No signup required for basic checks"],
        officialUrl: "https://quillbot.com/ai-content-detector",
        trending: false
    },
    {
        id: "resume-coach-ai",
        name: "ResumeCoach AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Trial ~$2.95",
        freeLimit: "Free resume builder with AI bullet suggestions and ATS-friendly templates.",
        description: "Guided AI resume and cover letter builder providing role-specific phrasing and formatting.",
        features: ["AI suggests tailored job duty bullet points", "ATS-compatible clean resume templates", "Matching cover letter generator"],
        officialUrl: "https://www.resumecoach.com",
        trending: false
    }
);

// Refresh UI with 656+ verified tools!
const batch12Badge = document.getElementById("totalToolsBadge");
if (batch12Badge) batch12Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 13 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #657 to #706) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents, Search & Enterprise AI (14) ---
    {
        id: "gemini-cli",
        name: "Gemini CLI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (1,000 Requests/Day)",
        freeLimit: "Free Google account login grants up to 1,000 model requests per day right inside your terminal.",
        description: "Open-source command-line AI agent by Google that integrates Gemini directly into local terminal workflows.",
        features: ["Up to 1,000 free daily requests with Google login", "Automates file edits, shell scripts, and sub-agents", "1M-token context window in terminal"],
        officialUrl: "https://github.com/google-gemini/gemini-cli",
        trending: false
    },
    {
        id: "google-notebooklm",
        name: "Gemini Notebook (NotebookLM)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Google AI Pro",
        freeLimit: "Free plan includes up to 100 notebooks, 50 sources per notebook, and Audio Overviews.",
        description: "Google's source-grounded AI research notebook that turns PDFs, YouTube videos, and docs into study guides and podcasts.",
        features: ["Interactive Audio Overviews turn notes into two-host podcasts", "Strict citations linked directly to your uploaded sources", "Supports PDFs, Google Docs, YouTube links, and audio"],
        officialUrl: "https://notebooklm.google.com",
        trending: false
    },
    {
        id: "hubspot-breeze",
        name: "HubSpot Breeze AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free CRM Tools / Paid Credits",
        freeLimit: "Free HubSpot CRM includes Breeze Copilot drafting and basic AI website/email helpers.",
        description: "Embedded AI copilot and specialized agents across HubSpot CRM for sales, marketing, and support.",
        features: ["Breeze Copilot summarizes CRM records and drafts outreach", "Customer, Prospecting, and Content AI agents", "Deep integration with HubSpot contacts and deals"],
        officialUrl: "https://www.hubspot.com/products/artificial-intelligence",
        trending: false
    },
    {
        id: "rework-crm",
        name: "Rework",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$69/mo)",
        freeLimit: "Paid unified CRM, lead operations, and multi-channel inbox platform with AI sales copilots.",
        description: "AI-native CRM and revenue workspace combining lead enrichment, multi-channel inbox, and sales copilots.",
        features: ["Unified email, chat, and CRM inbox with AI copilot", "Automated lead enrichment and follow-up workflows", "Built for modern sales and operations teams"],
        officialUrl: "https://www.rework.com",
        trending: false
    },
    {
        id: "lindie-ai",
        name: "Lindy AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro ~$49.99/mo",
        freeLimit: "Free trial credits to build no-code AI employees for email triage, scheduling, and CRM updates.",
        description: "No-code AI agent platform letting you create custom AI assistants ('Lindies') for inbox, meetings, and sales.",
        features: ["Connects Gmail, Slack, HubSpot, Notion, and Google Calendar", "Multi-agent collaboration for lead qualification and support", "Plain-English workflow instructions"],
        officialUrl: "https://www.lindy.ai",
        trending: false
    },
    {
        id: "relevance-ai",
        name: "Relevance AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19/mo",
        freeLimit: "Free plan includes 100 daily credits to build custom no-code AI agents and multi-agent teams.",
        description: "No-code AI workforce platform for building custom research, sales, and operations agents.",
        features: ["Visual tool builder connecting APIs, scrapers, and LLMs", "Multi-agent orchestration and human approval steps", "Supports OpenAI, Anthropic, and Google models"],
        officialUrl: "https://relevanceai.com",
        trending: false
    },
    {
        id: "mindstudio",
        name: "MindStudio",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$20/mo",
        freeLimit: "Free tier lets developers and creators build, test, and deploy custom AI agents across 100+ models.",
        description: "Visual AI agent IDE enabling fast creation of automated workflows, Chrome extensions, and web apps.",
        features: ["Access 100+ LLMs without managing separate API keys", "Deploy agents as web apps, Chrome extensions, or APIs", "Visual workflow logic and human-in-the-loop nodes"],
        officialUrl: "https://www.mindstudio.ai",
        trending: false
    },
    {
        id: "dust-tt",
        name: "Dust",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro ~$29/mo",
        freeLimit: "14-day free trial to build custom company AI assistants connected to Slack, Notion, and Google Drive.",
        description: "Secure workplace AI assistant platform connecting company knowledge bases with multi-model agents.",
        features: ["Syncs Notion, Google Drive, Slack, GitHub, and Intercom", "Build custom team agents with strict data permissions", "Supports Claude, GPT, Gemini, and Mistral"],
        officialUrl: "https://dust.tt",
        trending: false
    },
    {
        id: "typingmind",
        name: "TypingMind",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / One-Time License ~$39+",
        freeLimit: "Free browser UI for chatting with your own OpenAI, Claude, Gemini, or Ollama API keys.",
        description: "Power-user frontend UI for LLMs featuring folders, prompt library, artifacts, and local chat history.",
        features: ["Pay-once UI for OpenAI, Anthropic, Gemini, and OpenRouter keys", "Built-in prompt library, folders, and web search plugins", "100% local browser storage option for privacy"],
        officialUrl: "https://www.typingmind.com",
        trending: false
    },
    {
        id: "librechat",
        name: "LibreChat",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source self-hosted ChatGPT clone supporting OpenAI, Claude, Gemini, Ollama, and MCP.",
        description: "Open-source multi-provider AI chat platform with artifacts, code interpreter, and agent builder.",
        features: ["Unified UI for all major commercial and local LLMs", "Built-in Artifacts, web search, and MCP tool support", "Self-hostable with multi-user authentication"],
        officialUrl: "https://www.librechat.ai",
        trending: false
    },
    {
        id: "lobechat",
        name: "LobeChat",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source / Cloud Tier)",
        freeLimit: "Free open-source AI workspace with plugin ecosystem, TTS/STT voice chat, and knowledge base.",
        description: "Modern open-source AI chat framework featuring visual design, voice conversations, and agent market.",
        features: ["Hundreds of ready-to-use community agent personas", "Supports local Ollama and 30+ cloud model providers", "Built-in file upload RAG and voice conversation"],
        officialUrl: "https://lobechat.com",
        trending: false
    },
    {
        id: "chatbox-ai",
        name: "Chatbox AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Desktop App / Cloud Plans",
        freeLimit: "Free open-source desktop and mobile client for chatting with local Ollama or custom API keys.",
        description: "Cross-platform AI desktop client for Windows, Mac, Linux, iOS, and Android.",
        features: ["Connects to Ollama, OpenAI, Claude, DeepSeek, and Gemini", "Local chat storage, Markdown/LaTeX rendering, and artifacts", "Available on all desktop and mobile platforms"],
        officialUrl: "https://chatboxai.app",
        trending: false
    },
    {
        id: "msty-app",
        name: "Msty",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Desktop App / Studio Pro",
        freeLimit: "Free desktop app combining offline local AI models, online web search, and split-chat comparisons.",
        description: "Offline-first desktop AI workspace that runs local models alongside real-time web search and RAG.",
        features: ["Split-view compares responses from multiple models side-by-side", "Offline local Knowledge Stacks for PDFs and folders", "No Docker or terminal setup required"],
        officialUrl: "https://msty.app",
        trending: false
    },
    {
        id: "gpt4all",
        name: "GPT4All (Nomic)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Completely free offline desktop app to run open-source LLMs locally on Windows, Mac, and Linux.",
        description: "Privacy-focused local AI desktop software with built-in LocalDocs for chatting with private folders offline.",
        features: ["100% offline execution—works without internet", "LocalDocs indexes local PDFs and text files privately", "One-click download for curated open-weights models"],
        officialUrl: "https://www.nomic.ai/gpt4all",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "google-cloud-vision",
        name: "Google Cloud Vision AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (1,000 Units/Month)",
        freeLimit: "First 1,000 image analysis units per month are free with no expiration for OCR, labels, and logo detection.",
        description: "Enterprise computer vision API and demo tool for OCR text extraction, object detection, and landmark tagging.",
        features: ["High-accuracy handwriting and document OCR", "Detects objects, faces, logos, and explicit content", "First 1,000 units free every month"],
        officialUrl: "https://cloud.google.com/vision",
        trending: false
    },
    {
        id: "synthid-detector",
        name: "Google SynthID",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Imperceptible digital watermarking and verification technology built into Google Imagen, Veo, and Lyria.",
        description: "Google DeepMind's watermarking and identification system for verifying AI-generated images, audio, and video.",
        features: ["Embeds imperceptible watermarks resilient to cropping and filters", "Identifies AI-generated media across Google tools", "Helps verify content authenticity"],
        officialUrl: "https://deepmind.google/technologies/synthid/",
        trending: false
    },
    {
        id: "pixelbin-ai",
        name: "Pixelbin.io",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$9/mo",
        freeLimit: "Free tier includes monthly credits for watermark removal, background removal, and image upscaling.",
        description: "Real-time AI image transformation and e-commerce asset optimization platform with APIs.",
        features: ["Background remover, watermark eraser, and image upscaler", "Automated bulk URL image transformations", "Plugins for Shopify, Magento, and WordPress"],
        officialUrl: "https://www.pixelbin.io",
        trending: false
    },
    {
        id: "dewatermark-ai",
        name: "Dewatermark.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free online AI tool for removing watermarks, timestamps, and text overlays from photos.",
        description: "Browser-based AI image cleanup utility that removes unwanted text, stamps, and blemishes cleanly.",
        features: ["Automatic text and watermark detection", "Manual brush refinement for tricky areas", "Fast browser processing with zero installation"],
        officialUrl: "https://dewatermark.ai",
        trending: false
    },
    {
        id: "imgupscaler",
        name: "ImgUpscaler",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$9/mo",
        freeLimit: "Free browser tool lets you batch upscale JPG and PNG photos up to 4x resolution.",
        description: "Fast browser-based AI image enlarger and sharpener for portraits, anime, and product photos.",
        features: ["Batch upscale multiple images at once", "2x and 4x resolution enhancement", "No software download required"],
        officialUrl: "https://imgupscaler.com",
        trending: false
    },
    {
        id: "icons8-smart-upscaler",
        name: "Icons8 Smart Upscaler & Face Swapper",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Paid ~$9/mo",
        freeLimit: "Free low-res previews for AI image upscaling, background removal, and royalty-free AI human photos.",
        description: "Designer toolkit offering AI image upscaling, background removal, and 100,000+ royalty-free AI model photos.",
        features: ["Generated Photos library of diverse royalty-free faces", "AI image upscaler and background remover", "Figma and desktop app integrations"],
        officialUrl: "https://icons8.com/upscaler",
        trending: false
    },
    {
        id: "brandcrowd-ai",
        name: "BrandCrowd AI Logo Maker",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Paid Download",
        freeLimit: "Free unlimited logo generation and customization in browser; paid package for vector files.",
        description: "AI logo generator and social media kit designer with thousands of customizable industry templates.",
        features: ["Generates industry-tailored logos in seconds", "Matching Instagram, YouTube, and business card templates", "Vector SVG, EPS, and transparent PNG files"],
        officialUrl: "https://www.brandcrowd.com",
        trending: false
    },
    {
        id: "namelix",
        name: "Namelix",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free AI business name and brandable domain generator with logo previews.",
        description: "AI startup name generator that creates short, catchy brand names and checks domain availability.",
        features: ["Generates short, brandable startup and app names", "Filters by name style (compound, real words, short)", "Instant domain availability and logo previews"],
        officialUrl: "https://namelix.com",
        trending: false
    },
    {
        id: "visme-ai",
        name: "Visme AI Designer",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Basic / Starter ~$12.25/mo",
        freeLimit: "Free Basic plan includes presentation, infographic, and social graphic templates with AI writer.",
        description: "Visual content creation platform with AI presentation, infographic, and document generators.",
        features: ["AI Designer builds presentations, flyers, and infographics from prompts", "Built-in AI image generator and background remover", "Interactive charts, maps, and animations"],
        officialUrl: "https://www.visme.co",
        trending: false
    },
    {
        id: "venngage-ai",
        name: "Venngage AI Infographic Generator",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$10/mo",
        freeLimit: "Free plan lets you create up to 5 infographics and diagrams with AI layout suggestions.",
        description: "Infographic and report design platform powered by AI to turn text outlines into visual charts.",
        features: ["Turns prompts or notes into structured infographics", "10,000+ timeline, comparison, and flowchart templates", "Accessibility checker built in"],
        officialUrl: "https://venngage.com",
        trending: false
    },
    {
        id: "piktochart-ai",
        name: "Piktochart AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$14/mo",
        freeLimit: "Free plan includes AI infographic generator, banner templates, and PNG downloads.",
        description: "Visual storytelling platform that turns documents and topics into infographics, posters, and reports.",
        features: ["Document-to-infographic AI converter", "Clean templates for social media, pitches, and reports", "Easy drag-and-drop chart builder"],
        officialUrl: "https://piktochart.com",
        trending: false
    },
    {
        id: "autodraw-sketch2code",
        name: "Excalidraw AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Completely free open-source virtual whiteboard with text-to-diagram AI generation.",
        description: "Hand-drawn style collaborative whiteboard with built-in AI diagramming and wireframe-to-code tools.",
        features: ["Text-to-diagram generates flowcharts and architecture diagrams", "100% free, open-source, and works without signup", "End-to-end encrypted live collaboration"],
        officialUrl: "https://excalidraw.com",
        trending: false
    },

    // --- AI Video, Audio, Coding, Writing & Productivity (24) ---
    {
        id: "pipio-ai",
        name: "Pipio",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$25/mo",
        freeLimit: "Free trial lets creators generate talking-head AI avatar videos with custom voices.",
        description: "AI digital actor video platform for creating spokesperson videos, product explainers, and ads.",
        features: ["100+ expressive digital human actors", "Voice cloning and 40+ language dubbing", "Browser-based multi-scene video editor"],
        officialUrl: "https://www.pipio.ai",
        trending: false
    },
    {
        id: "bhuman-ai",
        name: "BHuman",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Plan / Growth ~$39/mo",
        freeLimit: "Free tier includes starter personalized AI video credits for outreach campaigns.",
        description: "AI personalized video platform that clones your face and voice to send custom videos at scale.",
        features: ["Personalizes names and company details inside video clips", "Connects to HubSpot, Zapier, and CSV spreadsheets", "High-realism lip-sync engine"],
        officialUrl: "https://www.bhuman.ai",
        trending: false
    },
    {
        id: "oxo-camo-studio",
        name: "Camo Studio AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$4.99/mo",
        freeLimit: "Free desktop & mobile app turns your iPhone/Android into a pro webcam with AI background blur & framing.",
        description: "AI camera studio app that upgrades laptop webcams and phones with studio lighting and auto-framing.",
        features: ["AI spotlight lighting, background replacement, and auto-framing", "Use iPhone or Android as a 4K wireless webcam", "Works with Zoom, Meet, OBS, and Loom"],
        officialUrl: "https://reincubate.com/camo/",
        trending: false
    },
    {
        id: "nvidia-broadcast",
        name: "NVIDIA Broadcast",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (RTX GPUs)",
        freeLimit: "Completely free Windows app for NVIDIA RTX users with AI Eye Contact, noise removal, and virtual green screen.",
        description: "Real-time AI audio and video enhancement app transforming any room into a home broadcast studio.",
        features: ["Real-time AI Eye Contact redirects your gaze to the camera", "Removes keyboard clicks, fans, and room echo", "Virtual background removal without a green screen"],
        officialUrl: "https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/",
        trending: false
    },
    {
        id: "descript-studio-sound",
        name: "CrumplePop Audio AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Starter Plugins / Pro ~$23/mo",
        freeLimit: "Free starter audio plugins for removing background noise and echo in Premiere, DaVinci, and Audacity.",
        description: "AI audio cleanup plugins for video editors and podcasters to fix echo, wind, and traffic noise.",
        features: ["PopRemover, RustleRemover, and EchoRemover plugins", "Works inside Premiere Pro, Final Cut, DaVinci Resolve, and Logic", "Local real-time audio processing"],
        officialUrl: "https://borisfx.com/products/crumplepop/",
        trending: false
    },
    {
        id: "stemroller",
        name: "Ultimate Vocal Remover (UVR5)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Completely free, offline open-source desktop app for studio-grade vocal and instrument separation.",
        description: "Industry-favorite open-source AI stem splitter running locally on Windows, Mac, and Linux.",
        features: ["100% free with zero file length or monthly caps", "Runs offline locally using MDX-Net and Demucs models", "Separates vocals, drums, bass, piano, and guitar"],
        officialUrl: "https://ultimatevocalremover.com",
        trending: false
    },
    {
        id: "whisper-jax-macwhisper",
        name: "MacWhisper",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Pro One-Time ~$29",
        freeLimit: "Free macOS app transcribes audio and video files offline locally using OpenAI Whisper models.",
        description: "Fast offline audio transcription app for Mac that converts meetings, podcasts, and videos into text.",
        features: ["100% private offline transcription on Apple Silicon", "Exports SRT, VTT, DOCX, PDF, and Markdown", "Supports 100+ languages including Hindi"],
        officialUrl: "https://goodsnooze.gumroad.com/l/macwhisper",
        trending: false
    },
    {
        id: "buzz-captions",
        name: "Buzz (Offline Whisper Transcriber)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source desktop app for Windows, Mac, and Linux to transcribe and translate audio offline.",
        description: "Open-source offline speech-to-text desktop app powered by Whisper for private local transcription.",
        features: ["Runs completely offline on Windows, macOS, and Linux", "Live microphone transcription and batch file processing", "Exports TXT, SRT, and VTT subtitle files"],
        officialUrl: "https://github.com/chidiwilliams/buzz",
        trending: false
    },
    {
        id: "grok-build",
        name: "Grok Build",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Plus ~$8/mo",
        freeLimit: "Free tier available to generate and preview full web coding projects powered by Grok models.",
        description: "AI-native code editor and project builder by xAI for scaffolding and running full web projects.",
        features: ["Fast full-project code generation powered by Grok", "Live preview and iterative chat editing", "Low-cost entry tier"],
        officialUrl: "https://grok.com",
        trending: false
    },
    {
        id: "kilo-code",
        name: "Kilo Code",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free Extension (BYOK + Free Credits)",
        freeLimit: "Free open-source VS Code AI coding agent combining Roo Code and Cline features with starter credits.",
        description: "Open-source autonomous coding agent for VS Code supporting Architect, Code, and Debug modes.",
        features: ["Open-source VS Code extension with multi-mode agent", "Supports OpenRouter, Anthropic, Gemini, and local Ollama", "Automated terminal execution and browser testing"],
        officialUrl: "https://kilocode.ai",
        trending: false
    },
    {
        id: "void-editor",
        name: "Void Editor",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source Cursor alternative built on VS Code where you connect any local or cloud model.",
        description: "Open-source AI code editor giving developers full privacy and direct API/Ollama model control.",
        features: ["Open-source drop-in alternative to Cursor", "Tab autocomplete, inline diffs, and multi-file agent edits", "Zero vendor lock-in—connect Ollama, Claude, or Gemini"],
        officialUrl: "https://voideditor.com",
        trending: false
    },
    {
        id: "pearai",
        name: "PearAI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Pro ~$15/mo",
        freeLimit: "Open-source AI code editor integrating Cline, Continue, Supermaven, and Perplexity search.",
        description: "Open-source AI-powered code editor bundling autocomplete, autonomous agents, and web search.",
        features: ["Combines top open-source AI coding tools in one IDE", "Built-in web docs search and inline code edits", "Supports bringing your own API keys"],
        officialUrl: "https://trypear.ai",
        trending: false
    },
    {
        id: "melty-editor",
        name: "OpenCode (CLI)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source CLI)",
        freeLimit: "Free open-source terminal coding agent built in Go/TypeScript supporting Claude, OpenAI, and local models.",
        description: "Fast terminal-based AI coding agent with LSP integration and multi-provider model switching.",
        features: ["Native Language Server Protocol (LSP) code intelligence", "Switch between Claude, GPT, Gemini, and Ollama mid-session", "100% open-source on GitHub"],
        officialUrl: "https://opencode.ai",
        trending: false
    },
    {
        id: "deepwiki-devin",
        name: "DeepWiki (by Cognition)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free for Public Repos",
        freeLimit: "Replace 'github.com' with 'deepwiki.com' in any public repo URL for free AI architecture docs and chat.",
        description: "Instant AI-generated wiki, architecture diagrams, and codebase Q&A for every public GitHub repository.",
        features: ["Change github.com to deepwiki.com in any repo URL", "Auto-generates Mermaid architecture diagrams and explanations", "Interactive AI chat over the entire codebase"],
        officialUrl: "https://deepwiki.com",
        trending: false
    },
    {
        id: "gitingest",
        name: "Gitingest",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Replace 'github.com' with 'gitingest.com' in any repo URL to turn the entire codebase into 1 LLM prompt.",
        description: "Developer utility that converts any GitHub repository into a clean, token-counted text digest for LLMs.",
        features: ["Swap 'hub' for 'ingest' in any GitHub URL", "Filters files by folder or extension and shows token count", "1-click copy into ChatGPT, Claude, or Gemini"],
        officialUrl: "https://gitingest.com",
        trending: false
    },
    {
        id: "repomix",
        name: "Repomix",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free CLI and web tool that packs an entire repository into a single AI-friendly XML/Markdown file.",
        description: "Open-source codebase packer designed to feed complete project context cleanly into AI models.",
        features: ["Packs local or remote Git repos into 1 structured file", "Respects .gitignore and strips secrets automatically", "Available as CLI (`npx repomix`) and web app"],
        officialUrl: "https://repomix.com",
        trending: false
    },
    {
        id: "context7-mcp",
        name: "Context7 (Upstash MCP)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free MCP server injecting up-to-date library documentation directly into Cursor, Claude Code, and Windsurf.",
        description: "MCP server that feeds live, version-specific library docs into AI coding editors to stop outdated code.",
        features: ["Eliminates hallucinated outdated API methods in AI editors", "Works with Cursor, Claude Code, Windsurf, and Cline", "Covers thousands of JS, Python, and cloud libraries"],
        officialUrl: "https://context7.com",
        trending: false
    },
    {
        id: "blazel-ai-writer",
        name: "Copymatic",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro ~$19/mo",
        freeLimit: "Free trial grants 1,500 words to test AI blog writer, landing page copy, and Google Ads generators.",
        description: "AI copywriting and content creation suite with 80+ tools for blogs, e-commerce, and digital ads.",
        features: ["Long-form blog writer and article rewriter", "WordPress plugin for 1-click content publishing", "Built-in plagiarism checker"],
        officialUrl: "https://copymatic.ai",
        trending: false
    },
    {
        id: "bertha-ai",
        name: "Bertha AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free plan includes 5,000 words/month inside WordPress and Chrome for website copywriting.",
        description: "AI copywriting assistant built specifically for WordPress websites, Elementor, and WooCommerce.",
        features: ["Works directly inside WordPress page builders", "Generates website headlines, product descriptions, and CTAs", "Chrome extension works across any CMS"],
        officialUrl: "https://bertha.ai",
        trending: false
    },
    {
        id: "frase-content-briefs",
        name: "Bramework",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Grow ~$19/mo",
        freeLimit: "7-day free trial for bloggers to generate SEO outlines, titles, and first-draft blog posts.",
        description: "AI blog writing assistant built for bloggers, freelancers, and content agencies.",
        features: ["Keyword analyzer and blog outline builder", "Generates SEO-friendly paragraphs and listicles", "WordPress direct publishing"],
        officialUrl: "https://www.bramework.com",
        trending: false
    },
    {
        id: "citation-checker-ai",
        name: "MyBib",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free citation and bibliography generator with zero ads or paywalls.",
        description: "Free academic citation generator supporting APA 7, MLA 9, Chicago, Harvard, and IEEE styles.",
        features: ["100% free with zero ads or hidden subscriptions", "Auto-cites books, journals, websites, and videos", "Exports directly to Word, Google Docs, and BibTeX"],
        officialUrl: "https://www.mybib.com",
        trending: false
    },
    {
        id: "motion-rewind-limitless",
        name: "Limitless (formerly Rewind AI)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$19/mo",
        freeLimit: "Free plan includes 10 hours/month of desktop meeting audio transcription and AI summaries.",
        description: "Personalized AI memory assistant that records meetings and browser context so you can search anything.",
        features: ["Bot-free meeting transcription and automatic summaries", "Search everything you've seen, said, or heard on your computer", "Optional wearable Pendant sync"],
        officialUrl: "https://www.limitless.ai",
        trending: false
    },
    {
        id: "pieces-screenpipe",
        name: "Screenpipe",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source 24/7 local screen and audio capture engine for building personal AI memory.",
        description: "Open-source local screen and mic history recorder that feeds context into local Ollama or Claude.",
        features: ["100% local storage—your screen data stays on your PC", "OCR and audio transcription running locally", "Extensible plugin ecosystem for automated summaries"],
        officialUrl: "https://screenpi.pe",
        trending: false
    },
    {
        id: "tana-ai",
        name: "Tana",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$8/mo",
        freeLimit: "Free tier includes AI-native outliner, voice memos, and Supertag structured workflows.",
        description: "AI-native outliner and knowledge workspace turning voice notes and daily thoughts into structured tasks.",
        features: ["Supertags turn plain bullet points into structured databases", "Voice capture transcribes and organizes tasks automatically", "Built-in AI meeting agent and autofill fields"],
        officialUrl: "https://tana.inc",
        trending: false
    }
);

// Refresh UI with 706+ verified tools!
const batch13Badge = document.getElementById("totalToolsBadge");
if (batch13Badge) batch13Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 14 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #707 to #756) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents, Cloud & Legal/Finance Assistants (14) ---
    {
        id: "fastio-ai",
        name: "Fast.io",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Team plans",
        freeLimit: "Free workspace includes cloud file storage with semantic AI search and remote MCP server access.",
        description: "Collaborative cloud file workspace built for humans and AI agents with semantic search and RAG.",
        features: ["Semantic search and Intelligence Mode chat over cloud folders", "Remote MCP server connecting Claude, Cursor, and agents", "Branded client portals and cloud drive sync"],
        officialUrl: "https://fast.io",
        trending: false
    },
    {
        id: "composio",
        name: "Composio",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Developer Tier / Pro plans",
        freeLimit: "Free tier connects AI agents to 250+ authenticated tools like Gmail, GitHub, Slack, and Notion.",
        description: "Tool-calling and authentication infrastructure layer connecting AI agents to external SaaS apps.",
        features: ["Managed OAuth for 250+ apps (GitHub, Gmail, Jira, Slack)", "Works with LangChain, CrewAI, Claude Code, and OpenAI", "Action-level permissions and triggers"],
        officialUrl: "https://composio.dev",
        trending: false
    },
    {
        id: "smithery-mcp",
        name: "Smithery (MCP Registry)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free Directory",
        freeLimit: "Free directory and CLI for discovering and installing Model Context Protocol (MCP) servers.",
        description: "Largest registry of MCP servers extending Claude, Cursor, and Windsurf with external tools and APIs.",
        features: ["Search thousands of MCP servers for databases, browsers, and APIs", "One-command CLI installation", "Hosted remote MCP server endpoints"],
        officialUrl: "https://smithery.ai",
        trending: false
    },
    {
        id: "browser-use",
        name: "Browser Use",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Cloud",
        freeLimit: "Free open-source Python library enabling AI agents to control web browsers and automate tasks.",
        description: "Open-source browser automation framework letting LLMs click, type, and extract data from any site.",
        features: ["Connects Playwright browser automation with any LLM", "Handles multi-tab navigation, forms, and scraping", "Open-source on GitHub plus hosted cloud option"],
        officialUrl: "https://browser-use.com",
        trending: false
    },
    {
        id: "skyvern",
        name: "Skyvern",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Cloud",
        freeLimit: "Free open-source vision-based browser agent that automates web workflows without brittle XPath selectors.",
        description: "Vision-LLM browser automation agent that navigates unfamiliar websites and fills forms reliably.",
        features: ["Uses computer vision instead of fragile CSS/XPath selectors", "Automates invoice downloads, form filling, and portal logins", "Self-hostable open-source core"],
        officialUrl: "https://www.skyvern.com",
        trending: false
    },
    {
        id: "multion-stagehand",
        name: "Stagehand (by Browserbase)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Browserbase Free Tier",
        freeLimit: "Free open-source AI web browsing SDK with free serverless browser minutes on Browserbase.",
        description: "Developer-first AI browser automation framework combining Playwright code with natural-language actions.",
        features: ["Mix deterministic Playwright code with AI act/extract steps", "Self-healing web selectors when websites update", "Open-source TypeScript & Python SDKs"],
        officialUrl: "https://www.stagehand.dev",
        trending: false
    },
    {
        id: "harvey-ai",
        name: "Harvey AI",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Enterprise (Law Firms)",
        freeLimit: "Enterprise legal AI platform built for contract analysis, due diligence, and legal research.",
        description: "Domain-specific generative AI assistant trusted by global law firms and corporate legal departments.",
        features: ["Multi-document contract review and due diligence tables", "Grounded legal research with verifiable citations", "Enterprise-grade zero-data-retention security"],
        officialUrl: "https://www.harvey.ai",
        trending: false
    },
    {
        id: "spellbook-legal",
        name: "Spellbook",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / Paid plans",
        freeLimit: "7-day free trial for drafting and redlining commercial contracts directly inside Microsoft Word.",
        description: "AI contract drafting and review assistant embedded natively inside Microsoft Word for lawyers.",
        features: ["Suggests redlines and missing clauses inside MS Word", "Benchmarks contract terms against market standards", "Detects aggressive or unusual legal language"],
        officialUrl: "https://www.spellbook.legal",
        trending: false
    },
    {
        id: "robin-ai",
        name: "Robin AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial available for AI contract review, summarization, and playbook redlining.",
        description: "AI legal copilot combining LLMs with contract playbooks to speed up NDA and vendor reviews.",
        features: ["Instant NDA and commercial contract summaries", "Microsoft Word add-in for automated redlines", "Searchable contract repository"],
        officialUrl: "https://www.robinai.com",
        trending: false
    },
    {
        id: "docusign-iam",
        name: "Docusign Intelligent Agreement Management",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Standard plans",
        freeLimit: "Free trial with AI-assisted agreement summaries, key-term extraction, and e-signatures.",
        description: "E-signature and agreement management platform with AI that summarizes contracts before signing.",
        features: ["AI summarizes key obligations, dates, and renewal terms", "Automated agreement preparation and routing", "Legally binding e-signatures"],
        officialUrl: "https://www.docusign.com",
        trending: false
    },
    {
        id: "finchat-fiscal",
        name: "Fiscal.ai (formerly FinChat)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$24/mo",
        freeLimit: "Free plan includes verified financial data, KPIs, and AI research queries on public companies.",
        description: "Institutional-grade AI equity research platform with verified SEC filings, transcripts, and KPIs.",
        features: ["Verified company-specific KPIs and earnings transcripts", "Source-cited financial answers with zero hallucinated numbers", "Custom stock screeners and charting"],
        officialUrl: "https://fiscal.ai",
        trending: false
    },
    {
        id: "alpha-sense",
        name: "AlphaSense",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Enterprise",
        freeLimit: "Free trial available for AI-powered market intelligence across earnings calls and broker research.",
        description: "AI market intelligence search engine analyzing earnings transcripts, SEC filings, and analyst reports.",
        features: ["Generative Search summarizes market themes across thousands of filings", "Smart Synonyms financial search engine", "Sentiment tracking across quarterly earnings calls"],
        officialUrl: "https://www.alpha-sense.com",
        trending: false
    },
    {
        id: "perplexity-finance",
        name: "Perplexity Finance",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free real-time stock quotes, earnings summaries, and financial Q&A built into Perplexity.",
        description: "Real-time AI financial research hub offering live market data, company comparisons, and earnings briefs.",
        features: ["Live stock charts, P/E ratios, and historical financials", "Instant AI earnings call summaries and peer comparisons", "Free web access with real-time citations"],
        officialUrl: "https://www.perplexity.ai/finance",
        trending: false
    },
    {
        id: "mendel-biomed-openevidence",
        name: "OpenEvidence",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free for Verified Clinicians",
        freeLimit: "Free medical AI search engine backed by NEJM, JAMA, and peer-reviewed clinical guidelines.",
        description: "Evidence-based clinical AI assistant synthesizing peer-reviewed medical literature with direct citations.",
        features: ["Grounded exclusively in peer-reviewed medical journals", "Inline citations linked to clinical studies", "Used by physicians and medical researchers"],
        officialUrl: "https://www.openevidence.com",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "facefusion-opensource",
        name: "FaceFusion",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source local face enhancer and studio tool runnable on Windows, Mac, and Linux.",
        description: "Industry-leading open-source facial enhancement, lip-sync, and expression restoration platform.",
        features: ["High-precision face restoration and frame enhancement", "Runs locally on CPU, NVIDIA, or Apple Silicon", "Active open-source community on GitHub"],
        officialUrl: "https://github.com/facefusion/facefusion",
        trending: false
    },
    {
        id: "invokeai",
        name: "InvokeAI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Cloud plans",
        freeLimit: "Free open-source professional studio UI for FLUX and Stable Diffusion with Unified Canvas.",
        description: "Professional creative engine for open-source image generation featuring layer-based Unified Canvas.",
        features: ["Unified Canvas for seamless inpainting and outpainting", "Supports FLUX, SDXL, ControlNet, and custom LoRAs", "Available locally for free or via managed cloud"],
        officialUrl: "https://www.invoke.com",
        trending: false
    },
    {
        id: "fooocus",
        name: "Fooocus",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Completely free offline Midjourney-style local image generator requiring minimal prompt tweaking.",
        description: "Streamlined open-source image generator automating prompt expansion and quality tuning locally.",
        features: ["Midjourney-level image quality with simple short prompts", "Built-in inpainting, image prompt mixing, and upscaling", "100% free and offline on Windows and Linux"],
        officialUrl: "https://github.com/lllyasviel/Fooocus",
        trending: false
    },
    {
        id: "automatic1111-forge",
        name: "Stable Diffusion WebUI Forge",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source local WebUI optimized for fast FLUX and SDXL generation on low-VRAM GPUs.",
        description: "High-speed open-source local AI image generation interface with extensive extension support.",
        features: ["30–75% faster inference on consumer GPUs", "Supports FLUX, SDXL, ControlNet, and IP-Adapter", "100% free and offline"],
        officialUrl: "https://github.com/lllyasviel/stable-diffusion-webui-forge",
        trending: false
    },
    {
        id: "upscale-media",
        name: "Upscale.media",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid Credits",
        freeLimit: "Free web and mobile tool to upscale and sharpen images up to 4x without signup.",
        description: "Fast browser and mobile AI image upscaler that enhances resolution while preserving edges.",
        features: ["2x and 4x resolution upscaling in seconds", "Automatic JPEG artifact removal", "Web, iOS, and Android apps"],
        officialUrl: "https://www.upscale.media",
        trending: false
    },
    {
        id: "erase-bg",
        name: "Erase.bg",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid Credits",
        freeLimit: "Free high-resolution background removal up to 5000x5000px on web and mobile.",
        description: "Free-friendly AI background remover supporting high-resolution PNG exports for designers and sellers.",
        features: ["Supports up to 5000x5000px image uploads", "Clean cutouts for portraits, logos, and products", "Web, iOS, and Android apps"],
        officialUrl: "https://www.erase.bg",
        trending: false
    },
    {
        id: "watermarkremover-io",
        name: "WatermarkRemover.io",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Paid Credits",
        freeLimit: "Free browser and mobile utility to remove translucent text and logo overlays from images.",
        description: "Automated AI tool that detects and erases text overlays and blemishes while reconstructing backgrounds.",
        features: ["Automatic multi-color watermark and text removal", "Preserves underlying image texture and details", "Web and Android apps"],
        officialUrl: "https://www.watermarkremover.io",
        trending: false
    },
    {
        id: "stylized-ai",
        name: "Stylized.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$19/mo",
        freeLimit: "Free plan includes monthly product photo renders with virtual studio lighting.",
        description: "Virtual product photography studio creating studio-lit e-commerce shots from smartphone photos.",
        features: ["Relights product photos to match new studio backgrounds", "Automatic background removal and shadow generation", "High-res exports for Shopify and Amazon"],
        officialUrl: "https://www.stylized.ai",
        trending: false
    },
    {
        id: "flair-design-soona",
        name: "soona AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free AI Tools / Paid Shoots",
        freeLimit: "Free AI background remover, listing optimizer, and product photo resizer tools for sellers.",
        description: "E-commerce content creation studio with free AI listing optimization and image editing tools.",
        features: ["AI Amazon & Shopify listing copy and image grader", "Instant background remover and marketplace resizer", "Virtual product staging"],
        officialUrl: "https://soona.co",
        trending: false
    },
    {
        id: "logopony",
        name: "Logopony",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / One-Time ~$20+",
        freeLimit: "Free unlimited AI logo generation and live mockup previews; one-time payment for full brand files.",
        description: "AI logo designer trained on award-winning minimalist logos to create timeless brand marks.",
        features: ["Generates clean, timeless icon and wordmark logos", "30+ ready-to-use social media, favicon, and print files", "One-time purchase with no recurring fee"],
        officialUrl: "https://www.logopony.com",
        trending: false
    },
    {
        id: "coolors-ai",
        name: "Coolors",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$3/mo",
        freeLimit: "Free super-fast color palette generator, contrast checker, and image palette extractor.",
        description: "Popular color scheme generator with AI palette suggestions, accessibility checks, and collage maker.",
        features: ["Press spacebar for instant harmonious color palettes", "Extract color palettes from any uploaded photo", "Plugins for Figma, Adobe, and Chrome"],
        officialUrl: "https://coolors.co",
        trending: false
    },
    {
        id: "tldraw-makereal",
        name: "tldraw (Make Real)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free Canvas (Open Source)",
        freeLimit: "Free infinite drawing canvas; Make Real turns rough wireframe sketches into working HTML/JS UIs.",
        description: "Open-source infinite whiteboard famous for 'Make Real' which converts sketches into live interactive code.",
        features: ["Draw a UI wireframe and convert it into live HTML/CSS/JS", "100% free infinite canvas with zero login required", "Open-source React whiteboard SDK"],
        officialUrl: "https://www.tldraw.com",
        trending: false
    },

    // --- AI Video, Audio, Coding, Writing & Productivity (24) ---
    {
        id: "lightx-ai",
        name: "LightX AI Studio",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$5.99/mo",
        freeLimit: "Free daily credits across web, iOS, and Android for AI video generation, avatars, and photo editing.",
        description: "All-in-one mobile and web AI creative editor for video generation, face swap, and graphic templates.",
        features: ["Text-to-video, image-to-video, and AI talking avatars", "AI outfit changer, background remover, and portrait retouch", "Web, iOS, and Android apps"],
        officialUrl: "https://www.lightxeditor.com",
        trending: false
    },
    {
        id: "any-video-converter-ai",
        name: "Any Video Converter AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free Windows and Mac toolkit for video format conversion, trimming, and basic AI enhancements.",
        description: "Desktop video processing suite featuring AI upscaling, frame interpolation, and vocal removal.",
        features: ["Supports 100+ video/audio formats with GPU acceleration", "AI video enhancer and speech-to-text subtitles", "Windows and macOS desktop apps"],
        officialUrl: "https://www.any-video-converter.com",
        trending: false
    },
    {
        id: "veed-eye-contact-nvidia-maxine",
        name: "Descript Eye Contact & Studio Sound",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Hobbyist ~$16/mo",
        freeLimit: "Free monthly credits to fix webcam eye contact and remove background echo from recordings.",
        description: "AI video polish tools that redirect off-camera eye gaze and upgrade laptop mic audio to studio quality.",
        features: ["AI Eye Contact lets you read scripts while looking at the lens", "Studio Sound removes room echo and background noise", "Green screen background replacement"],
        officialUrl: "https://www.descript.com/eye-contact",
        trending: false
    },
    {
        id: "bing-video-creator",
        name: "Bing Video Creator",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free short AI video generation inside Microsoft Bing mobile app with a free Microsoft account.",
        description: "Free mobile text-to-video generator by Microsoft turning short prompts into vertical social clips.",
        features: ["Free vertical 9:16 video clip generation", "Built directly into the Bing mobile app", "Easy download and social sharing"],
        officialUrl: "https://www.bing.com/create",
        trending: false
    },
    {
        id: "hailuo-audio",
        name: "MiniMax Audio (Speech-02)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pay-As-You-Go",
        freeLimit: "Free monthly credits to generate ultra-natural multilingual speech and voice clones.",
        description: "High-realism AI voice synthesis and voice cloning platform supporting 30+ languages and emotions.",
        features: ["Clone any voice from a 10-second audio sample", "Supports English, Hindi, Japanese, Korean, Spanish, and more", "Fine control over pitch, speed, and emotion"],
        officialUrl: "https://www.minimax.io/audio",
        trending: false
    },
    {
        id: "qwen-tts",
        name: "Qwen3-TTS (Alibaba Open Source)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source multilingual text-to-speech and voice-design model on Hugging Face and GitHub.",
        description: "Open-weights expressive speech synthesis model supporting voice cloning and natural-language voice design.",
        features: ["Design custom voices from text descriptions", "3-second rapid voice cloning", "Open-source Apache 2.0 license"],
        officialUrl: "https://huggingface.co/Qwen",
        trending: false
    },
    {
        id: "parler-tts",
        name: "Parler-TTS (Hugging Face)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source text-to-speech model controllable via plain-English style descriptions.",
        description: "Open-source speech generator where you describe speaker gender, pitch, pace, and recording clarity.",
        features: ["Control speaker tone and pace with simple text prompts", "100% open-source weights and training code", "Free web demo on Hugging Face"],
        officialUrl: "https://huggingface.co/parler-tts",
        trending: false
    },
    {
        id: "whisperx",
        name: "WhisperX",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source speech recognition tool with word-level timestamps and speaker diarization.",
        description: "Enhanced open-source Whisper pipeline providing accurate word-level subtitle timing and speaker labels.",
        features: ["Word-level timestamp alignment for karaoke/Reels captions", "Multi-speaker identification (diarization)", "70x realtime transcription speed on GPU"],
        officialUrl: "https://github.com/m-bain/whisperX",
        trending: false
    },
    {
        id: "decksy-ai",
        name: "Decksy AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free tier lets you generate structured presentation decks and speaker notes from topics or docs.",
        description: "Modern AI presentation generator creating executive slide decks with clean visual hierarchy.",
        features: ["Turns prompts or outlines into designed slide decks", "Auto-generates charts, layouts, and speaker notes", "Exports to PowerPoint and PDF"],
        officialUrl: "https://decksy.ai",
        trending: false
    },
    {
        id: "z-ai-glm-coding",
        name: "CodeGeeX",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free for Individuals",
        freeLimit: "Free AI coding extension for VS Code, JetBrains, and Vim with autocomplete and code translation.",
        description: "Free multilingual AI programming assistant supporting code completion, commenting, and translation.",
        features: ["Free unlimited code completion in VS Code & JetBrains", "Translates code between Python, C++, Java, Go, and JS", "Auto-generates line-by-line code comments"],
        officialUrl: "https://codegeex.cn",
        trending: false
    },
    {
        id: "fitten-code",
        name: "Fitten Code",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Individuals",
        freeLimit: "Free fast code completion, bug detection, and unit test generation extension for VS Code and JetBrains.",
        description: "Lightweight, high-speed AI coding assistant supporting 80+ programming languages.",
        features: ["Sub-second inline code completion", "Automatic unit test and docstring generation", "Supports VS Code, PyCharm, IntelliJ, and Vim"],
        officialUrl: "https://code.fittentech.com",
        trending: false
    },
    {
        id: "marscode-trae",
        name: "MarsCode",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free cloud IDE and VS Code/JetBrains extension with AI code completion and debugging.",
        description: "Cloud development environment and IDE extension with built-in AI assistant and instant templates.",
        features: ["Browser-based cloud IDE with zero environment setup", "Free AI autocomplete and error fix suggestions", "Supports Python, Node.js, Go, Rust, and C++"],
        officialUrl: "https://www.marscode.com",
        trending: false
    },
    {
        id: "pieces-mcp-server",
        name: "GitHub MCP Server",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free official open-source MCP server connecting AI editors directly to GitHub issues, PRs, and repos.",
        description: "Official GitHub Model Context Protocol server enabling AI agents to manage repos, PRs, and code search.",
        features: ["Create branches, read PR diffs, and manage issues via AI chat", "Works with VS Code, Cursor, Claude Code, and Windsurf", "Official open-source repository on GitHub"],
        officialUrl: "https://github.com/github/github-mcp-server",
        trending: false
    },
    {
        id: "playwright-mcp",
        name: "Playwright MCP (Microsoft)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free official MCP server by Microsoft letting AI coding agents test and inspect live web pages.",
        description: "Official Playwright Model Context Protocol server enabling LLMs to interact with browsers via accessibility trees.",
        features: ["Lets Claude Code and Cursor test live web apps automatically", "Fast structured accessibility-tree navigation without screenshots", "100% free open-source npm package"],
        officialUrl: "https://github.com/microsoft/playwright-mcp",
        trending: false
    },
    {
        id: "supabase-mcp",
        name: "Supabase MCP Server",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free official MCP server connecting Cursor and Claude Code directly to your Supabase Postgres database.",
        description: "Official Supabase MCP integration allowing AI editors to inspect schemas, run SQL, and generate types.",
        features: ["Query tables, create migrations, and check logs from IDE chat", "Auto-generates TypeScript types from database schema", "Works with Cursor, Claude Code, and Windsurf"],
        officialUrl: "https://supabase.com/docs/guides/getting-started/mcp",
        trending: false
    },
    {
        id: "convex-ai",
        name: "Convex (Reactive Backend for AI Apps)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Pro ~$25/mo",
        freeLimit: "Free Starter plan includes real-time TypeScript database, auth, file storage, and vector search.",
        description: "Open-source reactive backend platform widely used with Lovable, Bolt, and Cursor for real-time apps.",
        features: ["End-to-end TypeScript database, functions, and cron jobs", "Built-in vector search and AI agent components", "Real-time UI updates without manual WebSockets"],
        officialUrl: "https://www.convex.dev",
        trending: false
    },
    {
        id: "clerk-auth",
        name: "Clerk",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (Up to 10,000 Monthly Active Users)",
        freeLimit: "Free tier supports up to 10,000 monthly active users with pre-built sign-in, Google OAuth, and user UI.",
        description: "Drop-in authentication and user management platform favored by AI app builders and Next.js devs.",
        features: ["5-minute setup for Google, GitHub, and email/OTP login", "Pre-built <SignIn /> and <UserButton /> React components", "Free up to 10,000 MAUs"],
        officialUrl: "https://clerk.com",
        trending: false
    },
    {
        id: "resend-email",
        name: "Resend",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (3,000 Emails/Month) / Pro ~$20/mo",
        freeLimit: "Free plan includes 3,000 transactional emails per month with React Email templates and simple API.",
        description: "Modern developer email API built for sending transactional and AI-generated emails cleanly.",
        features: ["3,000 free emails/month with custom domain support", "Build responsive HTML emails using React components", "Clean SDKs for Node.js, Python, and Next.js"],
        officialUrl: "https://resend.com",
        trending: false
    },
    {
        id: "profound-geo",
        name: "Profound (AI Search Visibility)",
        category: "AI Writing",
        hasFreePlan: false,
        pricingLabel: "Paid (Enterprise / Growth)",
        freeLimit: "Generative Engine Optimization (GEO) platform tracking brand mentions across ChatGPT, Perplexity, and Gemini.",
        description: "AI visibility analytics platform helping brands monitor and improve citations in AI answer engines.",
        features: ["Tracks brand mentions in ChatGPT, Perplexity, and Google AI Overviews", "Identifies top sources cited by LLMs in your niche", "AI crawler traffic analytics"],
        officialUrl: "https://www.tryprofound.com",
        trending: false
    },
    {
        id: "peec-ai",
        name: "Peec AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter plans",
        freeLimit: "Free trial to track how often your brand appears in ChatGPT, Perplexity, and Claude answers.",
        description: "AI search analytics and GEO tracking tool for marketing teams monitoring LLM brand visibility.",
        features: ["Monitors prompt rankings across major AI assistants", "Competitor visibility benchmarking", "Tracks source citations driving AI recommendations"],
        officialUrl: "https://peec.ai",
        trending: false
    },
    {
        id: "otterly-ai",
        name: "Otterly.AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Lite ~$29/mo",
        freeLimit: "14-day free trial to monitor brand links and mentions across Google AI Overviews, ChatGPT, and Perplexity.",
        description: "Automated AI search monitoring platform tracking brand citations and link visibility across LLMs.",
        features: ["Weekly automated brand visibility audits on AI search engines", "Tracks exact URLs cited by ChatGPT and Perplexity", "GEO audit checklist for content optimization"],
        officialUrl: "https://otterly.ai",
        trending: false
    },
    {
        id: "acrobat-ai-assistant",
        name: "Adobe Acrobat AI Assistant",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Reader Tools / Add-on ~$4.99/mo",
        freeLimit: "Free trial inside Acrobat Reader & Web to summarize PDFs, answer questions, and generate citations.",
        description: "Built-in AI assistant inside Adobe Acrobat that summarizes multi-document PDFs with clickable citations.",
        features: ["Clickable citations jump to the exact PDF paragraph", "Compare insights across multiple PDFs and Word docs", "Works in Acrobat Desktop, Web, and Mobile"],
        officialUrl: "https://www.adobe.com/acrobat/generative-ai-pdf.html",
        trending: false
    },
    {
        id: "foxit-ai-pdf",
        name: "Foxit PDF Editor AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial with AI PDF summarizer, document rewriter, and smart redaction tools.",
        description: "Lightweight PDF suite with integrated AI assistant for summarizing, translating, and redacting documents.",
        features: ["Summarizes long PDF reports into concise bullet points", "AI smart redaction hides sensitive names and numbers", "Windows, Mac, Web, and Mobile apps"],
        officialUrl: "https://www.foxit.com",
        trending: false
    },
    {
        id: "smallpdf-ai",
        name: "Smallpdf AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9/mo",
        freeLimit: "Free daily browser PDF tools including AI PDF summarizer, chat with PDF, and PDF converter.",
        description: "Popular browser PDF toolkit offering instant AI PDF summarization, translation, and file conversion.",
        features: ["Instant browser-based AI PDF summarizer and chat", "Compress, merge, split, and convert PDFs in seconds", "No software installation needed"],
        officialUrl: "https://smallpdf.com/ai-pdf",
        trending: false
    }
);

// Refresh UI with 756+ verified tools!
const batch14Badge = document.getElementById("totalToolsBadge");
if (batch14Badge) batch14Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 15 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #757 to #806) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents, Search & Research (14) ---
    {
        id: "mistral-le-chat-agents",
        name: "Le Chat (Mistral AI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$14.99/mo",
        freeLimit: "Free tier includes ultra-fast Flash Answers, web search, Canvas editing, and image generation.",
        description: "European frontier AI assistant featuring Flash Answers, interactive Canvas, and document OCR.",
        features: ["Ultra-fast Flash Answers streaming up to 1,000 words/sec", "Interactive Canvas for code and document editing", "Built-in web search, image generation, and PDF OCR"],
        officialUrl: "https://chat.mistral.ai",
        trending: false
    },
    {
        id: "grok-xai-chat",
        name: "Grok (xAI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / SuperGrok ~$30/mo",
        freeLimit: "Free standalone web and mobile access with DeepSearch, reasoning mode, and Aurora image generation.",
        description: "Real-time AI assistant by xAI with live web & X insights, DeepSearch, and image generation.",
        features: ["Real-time web and X news synthesis", "DeepSearch multi-step research and Think reasoning modes", "Built-in Aurora photorealistic image generator"],
        officialUrl: "https://grok.com",
        trending: false
    },
    {
        id: "qwen-deep-research",
        name: "Qwen Deep Research",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free multi-step autonomous web research and podcast/webpage report generator inside Qwen Chat.",
        description: "Autonomous research mode in Qwen that explores dozens of sources to build comprehensive cited reports.",
        features: ["Generates structured research reports with inline citations", "Converts research findings into audio podcasts or webpages", "Completely free on chat.qwen.ai"],
        officialUrl: "https://chat.qwen.ai",
        trending: false
    },
    {
        id: "kimi-k2-research",
        name: "Kimi Researcher",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free autonomous deep-research agent capable of reading dozens of sources and generating detailed reports.",
        description: "Long-horizon AI research agent by Moonshot AI built for exhaustive multi-source investigation.",
        features: ["Executes multi-round web searches and cross-checks facts", "Handles massive PDF and document uploads", "Free web and mobile access"],
        officialUrl: "https://kimi.ai",
        trending: false
    },
    {
        id: "metaphor-exa-research",
        name: "Exa Websets",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro plans",
        freeLimit: "Free trial credits to build verified lists of startups, researchers, or papers using semantic web search.",
        description: "Agentic web-search spreadsheet builder that finds and verifies hundreds of exact entities automatically.",
        features: ["Finds lists of companies, people, or papers matching complex criteria", "Auto-enriches columns with verified website citations", "Exports clean CSV tables"],
        officialUrl: "https://websets.exa.ai",
        trending: false
    },
    {
        id: "parallel-web-search",
        name: "Parallel Web Systems",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Developer Tier / Pay-As-You-Go",
        freeLimit: "Free API tier for high-accuracy web search and deep research tasks built for AI agents.",
        description: "Web intelligence and search infrastructure designed to feed verified, citation-backed facts to LLMs.",
        features: ["Structured web search and deep research APIs", "High factual accuracy with source URLs", "Integrates with agent frameworks"],
        officialUrl: "https://parallel.ai",
        trending: false
    },
    {
        id: "linkup-search",
        name: "Linkup",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free €5 Credits / Pay-As-You-Go",
        freeLimit: "Free starter credits to ground AI assistants and RAG pipelines in real-time web search results.",
        description: "Real-time web search API connecting AI applications to trusted news, financial, and web sources.",
        features: ["Standard and Deep Search modes for AI agents", "Source-attributed factual grounding", "SDKs for Python, TypeScript, and LangChain"],
        officialUrl: "https://www.linkup.so",
        trending: false
    },
    {
        id: "gumloop",
        name: "Gumloop",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (1,000 Credits/Mo) / Solo ~$97/mo",
        freeLimit: "Free plan includes 1,000 monthly credits to build drag-and-drop AI web scraping and LLM workflows.",
        description: "No-code AI automation platform combining web scraping, LLMs, and SaaS integrations on a visual canvas.",
        features: ["Visual node builder with built-in AI scrapers and PDF readers", "Includes access to OpenAI, Anthropic, and Gemini without separate keys", "Chrome extension for recording browser workflows"],
        officialUrl: "https://www.gumloop.com",
        trending: false
    },
    {
        id: "activepieces",
        name: "Activepieces",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source / 1,000 Tasks/Mo)",
        freeLimit: "Free open-source self-hosting plus 1,000 free monthly tasks on Activepieces Cloud with AI agents.",
        description: "Open-source no-code automation alternative to Zapier with native AI agent and MCP support.",
        features: ["MIT-licensed open-source automation builder", "250+ app pieces including Gmail, Sheets, OpenAI, and Slack", "Built-in human-in-the-loop approval steps"],
        officialUrl: "https://www.activepieces.com",
        trending: false
    },
    {
        id: "pipedream-ai",
        name: "Pipedream",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Basic ~$29/mo",
        freeLimit: "Free developer tier includes serverless workflows, 2,500+ app APIs, and AI code generation.",
        description: "Developer-friendly workflow automation platform combining no-code triggers with Node.js/Python steps.",
        features: ["Connects 2,500+ APIs with managed OAuth", "AI generates custom Node.js and Python integration steps", "Free tier for personal automations"],
        officialUrl: "https://pipedream.com",
        trending: false
    },
    {
        id: "langflow",
        name: "Langflow",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source visual IDE for building and deploying multi-agent RAG workflows and MCP servers.",
        description: "Visual low-code builder for prototyping and deploying AI agents, vector stores, and RAG APIs.",
        features: ["Drag-and-drop canvas for LLMs, vector DBs, and tools", "One-click export as REST API or MCP server", "100% open-source Python package"],
        officialUrl: "https://www.langflow.org",
        trending: false
    },
    {
        id: "sim-studio",
        name: "Sim Studio",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source / Cloud Tier)",
        freeLimit: "Free open-source visual AI agent workflow builder with local Ollama and cloud LLM support.",
        description: "Lightweight open-source canvas for designing, testing, and deploying multi-step AI agent flows.",
        features: ["Clean visual node editor for AI workflows", "Supports OpenAI, Anthropic, Gemini, and local Ollama", "Self-hostable open-source codebase"],
        officialUrl: "https://www.sim.ai",
        trending: false
    },
    {
        id: "pokee-ai",
        name: "Pokee AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free starter credits to automate cross-app tasks across Google Workspace, Slack, and social media.",
        description: "Autonomous AI productivity agent that plans and executes multi-step tasks across connected apps.",
        features: ["Executes multi-step workflows across Docs, Sheets, Gmail, and Slack", "Reinforcement-trained tool planning", "Browser-based natural language interface"],
        officialUrl: "https://pokee.ai",
        trending: false
    },
    {
        id: "notebook-consensus-scispace-aminer",
        name: "AMiner",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free academic search and researcher knowledge-graph platform.",
        description: "AI-powered scientific literature search, scholar profiling, and research trend tracking engine.",
        features: ["Tracks emerging AI and computer science paper trends", "Detailed scholar citation networks and h-index analytics", "Free web access"],
        officialUrl: "https://www.aminer.org",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "recraft-v3-svg",
        name: "Recraft AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Basic ~$10/mo",
        freeLimit: "Free plan includes 50 daily credits for generating editable SVG vectors, icons, and brand illustrations.",
        description: "Professional AI graphic design studio capable of generating true scalable SVG vectors and brand sets.",
        features: ["Generates true editable SVG vector icons and illustrations", "Custom brand color palette locking across image sets", "Built-in mockup generator, background remover, and upscaler"],
        officialUrl: "https://www.recraft.ai",
        trending: false
    },
    {
        id: "ideogram-2-design",
        name: "Ideogram",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Weekly Credits / Basic ~$7/mo",
        freeLimit: "Free plan grants weekly slow-queue credits for posters, t-shirt graphics, and accurate typography.",
        description: "Leading AI image generator renowned for spelling text accurately inside logos, posters, and apparel.",
        features: ["Industry-best typography and legible text inside images", "Magic Prompt enhancer and custom color palette picker", "Canvas editor for remixing and extending designs"],
        officialUrl: "https://ideogram.ai",
        trending: false
    },
    {
        id: "leonardo-flow-state",
        name: "Leonardo.Ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (150 Daily Tokens) / Apprentice ~$10/mo",
        freeLimit: "Free plan provides 150 resetting daily tokens for Phoenix image generation, Flow State, and Canvas.",
        description: "Full-featured AI creative suite offering fine-tuned art models, Realtime Canvas, and texture generation.",
        features: ["150 free tokens resetting every 24 hours", "Flow State mode generates continuous visual variations as you scroll", "AI Canvas for inpainting, outpainting, and sketching"],
        officialUrl: "https://leonardo.ai",
        trending: false
    },
    {
        id: "playground-design",
        name: "Playground",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan lets you create logos, t-shirts, social posts, and stickers with editable templates.",
        description: "AI graphic design platform combining generative image models with editable designer templates.",
        features: ["One-click remixing of curated graphic design templates", "Creates logos, posters, stickers, and social media graphics", "Easy color and text adjustments"],
        officialUrl: "https://playground.com",
        trending: false
    },
    {
        id: "canva-magic-studio",
        name: "Canva Magic Studio",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12.99/mo",
        freeLimit: "Free Canva account includes Magic Write, Magic Media image generation, and basic AI design tools.",
        description: "All-in-one visual design suite with AI image generation, Magic Eraser, Magic Switch, and presentation tools.",
        features: ["Magic Media generates images and short video clips inside designs", "Magic Grab separates subjects from photos for easy repositioning", "Millions of templates for social media, resumes, and decks"],
        officialUrl: "https://www.canva.com/magic/",
        trending: false
    },
    {
        id: "adobe-firefly-boards",
        name: "Adobe Firefly",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Monthly Credits / Standard ~$9.99/mo",
        freeLimit: "Free Adobe account includes monthly generative credits for commercially safe images and text effects.",
        description: "Commercially safe generative AI suite by Adobe for text-to-image, Generative Fill, and style reference.",
        features: ["Trained on licensed Adobe Stock for commercial safety", "Structure and Style Reference controls", "Integrated with Photoshop, Illustrator, and Adobe Express"],
        officialUrl: "https://firefly.adobe.com",
        trending: false
    },
    {
        id: "pixelcut-retouch",
        name: "SnapEdit",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$5/mo",
        freeLimit: "Free browser and mobile photo editor for removing unwanted people, wires, and blemishes.",
        description: "Mobile and web AI photo cleanup tool that detects and erases distracting background objects automatically.",
        features: ["Auto-detects bystanders and power lines for 1-tap removal", "AI photo enhancer and anime filter", "Web, iOS, and Android apps"],
        officialUrl: "https://snapedit.app",
        trending: false
    },
    {
        id: "lightroom-ai",
        name: "Adobe Lightroom AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Mobile App / Photography ~$9.99/mo",
        freeLimit: "Free mobile app includes AI presets and basic edits; paid plans unlock Generative Remove & Lens Blur.",
        description: "Professional photo editing suite featuring AI Generative Remove, Lens Blur, and Adaptive Presets.",
        features: ["Generative Remove erases distractions seamlessly", "AI Lens Blur adds realistic DSLR bokeh to any photo", "AI Denoise cleans high-ISO RAW photos"],
        officialUrl: "https://www.adobe.com/products/photoshop-lightroom.html",
        trending: false
    },
    {
        id: "gamma-ai-presentations",
        name: "Gamma",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (400 Credits) / Plus ~$8/mo",
        freeLimit: "Free signup includes 400 AI credits to generate polished presentations, websites, and documents.",
        description: "Leading AI presentation, webpage, and document creator that turns notes into interactive slide decks.",
        features: ["Generates complete multi-card presentations in under 60 seconds", "One-click restyling, AI images, and interactive embeds", "Exports to PowerPoint (PPTX), PDF, and Google Slides"],
        officialUrl: "https://gamma.app",
        trending: false
    },
    {
        id: "beautiful-ai",
        name: "Beautiful.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / Pro ~$12/mo",
        freeLimit: "14-day free trial of Smart Slides that automatically adjust layout and spacing as you add content.",
        description: "AI presentation software with Smart Slide templates that enforce clean designer layouts automatically.",
        features: ["Smart Slides auto-adapt layouts as you type or add charts", "DesignerBot generates full pitch decks from prompts", "Exports editable PowerPoint files"],
        officialUrl: "https://www.beautiful.ai",
        trending: false
    },
    {
        id: "tome-pitch-napkin",
        name: "Napkin AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Pro ~$9/mo",
        freeLimit: "Free plan includes weekly AI credits to turn plain text paragraphs into clean diagrams and charts.",
        description: "Visual storytelling AI that transforms text notes into editable flowcharts, mind maps, and infographics.",
        features: ["Highlight any text paragraph to generate instant visual diagrams", "Fully editable icons, connectors, colors, and fonts", "Exports crisp SVG, PNG, and PDF visuals for slides and blogs"],
        officialUrl: "https://www.napkin.ai",
        trending: false
    },
    {
        id: "eraser-diagramgpt",
        name: "Eraser (DiagramGPT)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Starter ~$10/mo",
        freeLimit: "Free plan includes unlimited files and AI generation for cloud architecture, ERD, and sequence diagrams.",
        description: "Technical diagramming and documentation canvas for engineers with AI diagram-as-code generation.",
        features: ["Generates AWS/GCP architecture, ERD, and flowcharts from prompts", "Edit diagrams visually or via simple text syntax", "GitHub sync for living technical documentation"],
        officialUrl: "https://www.eraser.io",
        trending: false
    },

    // --- AI Video, Audio, Coding & Writing (24) ---
    {
        id: "sora-openai",
        name: "OpenAI Sora",
        category: "AI Video Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (ChatGPT Plus ~$20/mo or Pro)",
        freeLimit: "Included with ChatGPT Plus and Pro subscriptions for generating 1080p AI video clips and storyboards.",
        description: "OpenAI's flagship video generation model with Storyboard timeline, Remix, Blend, and Loop tools.",
        features: ["Storyboard editor controls frame-by-frame action", "Remix, Re-cut, Blend, and seamless Loop tools", "Up to 1080p resolution and multiple aspect ratios"],
        officialUrl: "https://sora.com",
        trending: false
    },
    {
        id: "runway-gen4",
        name: "Runway (Gen-4 & Act-One)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (125 One-Time Credits) / Standard ~$12/mo",
        freeLimit: "Free signup grants 125 one-time credits to test Gen-4 video generation and Act-One facial capture.",
        description: "Industry-leading AI filmmaking suite featuring Gen-4 consistent characters, Act-One, and Inpainting.",
        features: ["Consistent characters, locations, and objects across shots", "Act-One transfers webcam facial expressions onto AI characters", "Multi-motion brush, camera controls, and green screen"],
        officialUrl: "https://runwayml.com",
        trending: false
    },
    {
        id: "kling-ai-video",
        name: "Kling AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Standard ~$6.99/mo",
        freeLimit: "Free plan grants daily login credits for generating 1080p cinematic video clips and lip-sync.",
        description: "High-realism AI video studio known for fluid physics, camera movement controls, and lip-sync.",
        features: ["Daily free login credits for video and image generation", "Start-and-end keyframe interpolation and motion brush", "Built-in AI lip-sync and virtual try-on"],
        officialUrl: "https://klingai.com",
        trending: false
    },
    {
        id: "hailuo-minimax-video",
        name: "Hailuo AI (MiniMax Video)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Credits / Standard ~$9.99/mo",
        freeLimit: "Free signup and daily credits to generate expressive 6-to-10 second AI video clips.",
        description: "Fast, expressive AI video generator excelling at human facial emotion, dynamic action, and director camera moves.",
        features: ["Director mode with precise pan, tilt, and zoom controls", "Subject Reference keeps character faces consistent", "High-speed rendering"],
        officialUrl: "https://hailuoai.video",
        trending: false
    },
    {
        id: "luma-dream-machine",
        name: "Luma Dream Machine (Ray2)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$7.99/mo",
        freeLimit: "Free tier lets you generate and brainstorm AI video clips and keyframes in browser and iOS.",
        description: "Cinematic AI video and image platform powered by Ray2 for realistic motion and camera angles.",
        features: ["Start and end keyframe control for smooth transitions", "Modify Video restyling and camera angle presets", "Web and iOS apps"],
        officialUrl: "https://lumalabs.ai/dream-machine",
        trending: false
    },
    {
        id: "pika-art",
        name: "Pika",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (80 Monthly Credits) / Standard ~$8/mo",
        freeLimit: "Free plan includes 80 monthly credits for Pikaffects, Pikascenes, and image-to-video creation.",
        description: "Creative AI video platform famous for viral Pikaffects, object additions, and stylized animations.",
        features: ["Pikaffects (melt, squish, inflate, explode) on any photo", "Pikascenes blends multiple character and prop images", "Lip-sync and AI sound effects built in"],
        officialUrl: "https://pika.art",
        trending: false
    },
    {
        id: "heygen-avatars",
        name: "HeyGen",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (3 Videos/Mo) / Creator ~$24/mo",
        freeLimit: "Free plan includes 3 watermarked AI avatar videos per month (up to 3 minutes each).",
        description: "Realistic AI avatar and video translation studio for marketing, training, and multilingual videos.",
        features: ["Hyper-realistic talking avatars and custom digital twins", "Video Translate clones your voice and lip-sync into 175+ languages", "Avatar IV animates any single portrait photo"],
        officialUrl: "https://www.heygen.com",
        trending: false
    },
    {
        id: "capcut-ai-studio",
        name: "CapCut AI Video Editor",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free web, desktop, and mobile editor with auto-captions, script-to-video, and background removal.",
        description: "All-in-one video editing suite packed with AI auto-captions, script-to-video, and trending templates.",
        features: ["One-click auto-captions and bilingual subtitles", "AI background remover, stabilizer, and slow-motion", "Available on Web, Windows, Mac, iOS, and Android"],
        officialUrl: "https://www.capcut.com",
        trending: false
    },
    {
        id: "suno-ai-music",
        name: "Suno",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free (50 Daily Credits) / Pro ~$8/mo",
        freeLimit: "Free plan provides 50 daily credits (~10 songs/day) with custom lyrics, styles, and vocals.",
        description: "Leading AI song and music generator turning text prompts or custom lyrics into radio-quality songs.",
        features: ["50 free daily credits (~10 complete songs every day)", "Custom mode for your own lyrics, genres, and vocal styles", "Extend, remix, and split vocal/instrumental stems"],
        officialUrl: "https://suno.com",
        trending: false
    },
    {
        id: "elevenlabs-voice",
        name: "ElevenLabs",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free (10,000 Chars/Mo) / Starter ~$5/mo",
        freeLimit: "Free plan includes 10,000 characters/month of ultra-realistic text-to-speech and sound effects.",
        description: "Gold-standard AI voice synthesis, voice cloning, dubbing, and sound-effects platform.",
        features: ["Ultra-realistic voices with emotion, whispers, and accents", "Instant voice cloning and 29-language AI dubbing", "Text-to-Sound-Effects generator"],
        officialUrl: "https://elevenlabs.io",
        trending: false
    },
    {
        id: "notebooklm-audio-overview",
        name: "Wondercraft",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Creator ~$29/mo",
        freeLimit: "Free plan includes monthly credits to produce multi-voice AI podcasts, audiobooks, and audio ads.",
        description: "AI audio studio that turns scripts, blogs, or PDFs into studio-produced podcasts with music and voices.",
        features: ["Parrot Mode directs exact voice emotion and delivery", "Multi-speaker podcast script and voiceover timeline", "Built-in royalty-free background music and SFX"],
        officialUrl: "https://www.wondercraft.ai",
        trending: false
    },
    {
        id: "cursor-ai-editor",
        name: "Cursor",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Hobby / Pro ~$20/mo",
        freeLimit: "Free Hobby plan includes 2,000 completions and 50 slow premium requests in the AI-native code editor.",
        description: "AI-first code editor built on VS Code featuring Composer multi-file agent, Tab autocomplete, and codebase chat.",
        features: ["Cursor Tab predicts your next multi-line edit", "Agent mode writes, runs terminal commands, and fixes errors", "Indexes entire codebase for accurate context"],
        officialUrl: "https://www.cursor.com",
        trending: false
    },
    {
        id: "windsurf-editor",
        name: "Windsurf Editor",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free tier includes unlimited Tab completions and monthly Cascade agent credits.",
        description: "Agentic IDE featuring Cascade AI that deeply understands your codebase, terminal, and live previews.",
        features: ["Cascade autonomous agent edits multiple files and runs commands", "Supercomplete predicts intent and next cursor jumps", "Built-in live web preview and 1-click deploy"],
        officialUrl: "https://windsurf.com",
        trending: false
    },
    {
        id: "github-copilot-free",
        name: "GitHub Copilot",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$10/mo",
        freeLimit: "Free plan includes 2,000 code completions and 50 Copilot Chat / Agent messages per month.",
        description: "AI pair programmer integrated into VS Code, JetBrains, Xcode, and GitHub with multi-model agent mode.",
        features: ["Free tier for all GitHub users in VS Code", "Switch between Claude, Gemini, and OpenAI models", "Agent mode edits files and opens pull requests on GitHub"],
        officialUrl: "https://github.com/features/copilot",
        trending: false
    },
    {
        id: "v0-vercel",
        name: "v0 by Vercel",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Premium ~$20/mo",
        freeLimit: "Free plan grants monthly credits to generate interactive React, Tailwind, and shadcn/ui web apps.",
        description: "Generative UI and full-stack web app builder creating clean React/Next.js code with live preview.",
        features: ["Generates production-ready React, Tailwind CSS, and shadcn/ui", "Interactive visual preview and Figma import", "One-click deployment to Vercel"],
        officialUrl: "https://v0.dev",
        trending: false
    },
    {
        id: "bolt-new",
        name: "Bolt.new",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Daily Tokens / Pro ~$20/mo",
        freeLimit: "Free tier includes daily and monthly tokens to build, run, and deploy full-stack apps in browser.",
        description: "Browser-based AI full-stack app builder running a full Node.js environment inside WebContainers.",
        features: ["Prompt, run, edit, and deploy full-stack apps in browser", "Built-in Supabase database and Stripe payment integrations", "One-click Netlify deployment and GitHub export"],
        officialUrl: "https://bolt.new",
        trending: false
    },
    {
        id: "lovable-dev",
        name: "Lovable",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (5 Daily Credits) / Pro ~$25/mo",
        freeLimit: "Free plan includes 5 daily messages (up to 30/month) with two-way GitHub sync and Supabase support.",
        description: "AI full-stack product builder that turns plain-English ideas and screenshots into React + Supabase apps.",
        features: ["Two-way real-time GitHub repository sync", "Native Supabase auth and database wiring", "Visual element selector for targeted UI edits"],
        officialUrl: "https://lovable.dev",
        trending: false
    },
    {
        id: "replit-agent",
        name: "Replit Agent",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Core ~$20/mo",
        freeLimit: "Free Starter tier includes cloud IDE, hosting, and trial Replit Agent builds from natural language.",
        description: "Cloud development platform with autonomous Replit Agent that sets up databases, code, and live hosting.",
        features: ["Builds and deploys full-stack apps from your browser or phone", "Auto-configures PostgreSQL database and secrets", "Instant live URL hosting"],
        officialUrl: "https://replit.com",
        trending: false
    },
    {
        id: "grammarly-ai-writing",
        name: "Grammarly",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free forever plan includes grammar, spelling, punctuation checks, and 100 monthly generative AI prompts.",
        description: "Ubiquitous AI writing assistant improving clarity, tone, and grammar across browsers, docs, and desktop apps.",
        features: ["Real-time grammar, clarity, and tone suggestions everywhere", "Context-aware AI email and paragraph rewriter", "Works across Chrome, Word, Google Docs, Mac, and Windows"],
        officialUrl: "https://www.grammarly.com",
        trending: false
    },
    {
        id: "quillbot-paraphraser",
        name: "QuillBot",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$8.33/mo",
        freeLimit: "Free tier paraphrases up to 125 words at a time plus free grammar checker, summarizer, and citation tool.",
        description: "Popular AI paraphrasing, grammar checking, and summarizing suite for students and writers.",
        features: ["Multiple paraphrasing modes (Standard, Fluency, Formal, Academic)", "Built-in summarizer, AI detector, and citation generator", "Extensions for Chrome, Word, and macOS"],
        officialUrl: "https://quillbot.com",
        trending: false
    },
    {
        id: "jasper-ai",
        name: "Jasper AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / Creator ~$39/mo",
        freeLimit: "7-day free trial with Brand Voice memory, marketing campaign builder, and AI image suite.",
        description: "Enterprise AI marketing platform built to generate on-brand blog posts, ads, and multi-channel campaigns.",
        features: ["Learns your company Brand Voice, style guide, and product facts", "Turns one brief into blog posts, emails, and social ads", "Browser extension works across CMS and Google Docs"],
        officialUrl: "https://www.jasper.ai",
        trending: false
    },
    {
        id: "copy-ai",
        name: "Copy.ai",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free (2,000 Words/Mo) / Starter ~$36/mo",
        freeLimit: "Free forever plan includes 2,000 words/month in Chat and 90+ copywriting templates.",
        description: "GTM AI platform for automating marketing copy, sales outreach, and content workflows.",
        features: ["2,000 free monthly words with no credit card required", "90+ templates for social posts, emails, and product copy", "Automated GTM workflow builder"],
        officialUrl: "https://www.copy.ai",
        trending: false
    },
    {
        id: "rytr-me",
        name: "Rytr",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free (10,000 Chars/Mo) / Unlimited ~$7.50/mo",
        freeLimit: "Free plan includes 10,000 characters per month across 40+ use cases and 30+ languages.",
        description: "Affordable, fast AI writing assistant for blog outlines, emails, product descriptions, and YouTube ideas.",
        features: ["40+ writing templates and 20+ voice tones", "Supports 30+ languages including Hindi", "Built-in plagiarism checker and Chrome extension"],
        officialUrl: "https://rytr.me",
        trending: false
    },
    {
        id: "notion-ai-workspace",
        name: "Notion AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Workspace + AI Trial / Business ~$15/mo",
        freeLimit: "Free Notion workspace includes complimentary AI trial responses for drafting, summarizing, and Q&A.",
        description: "Connected workspace where Notion AI answers questions across your wikis, docs, and project databases.",
        features: ["Q&A searches across thousands of team docs and wikis", "Autofills database tables with summaries and action items", "Drafts, translates, and edits notes inline"],
        officialUrl: "https://www.notion.com/product/ai",
        trending: false
    }
);

// Refresh UI with 806+ verified tools!
const batch15Badge = document.getElementById("totalToolsBadge");
if (batch15Badge) batch15Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 16 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #807 to #856) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents, Search & Research (14) ---
    {
        id: "chatgpt-openai",
        name: "ChatGPT (OpenAI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$20/mo",
        freeLimit: "Free tier includes web search, file uploads, image generation, and voice mode with usage caps.",
        description: "Versatile conversational AI assistant by OpenAI for writing, coding, data analysis, web search, and voice chat.",
        features: ["Real-time web search with inline source links", "Canvas workspace for writing and coding side-by-side", "Advanced Voice Mode and image/file understanding"],
        officialUrl: "https://chatgpt.com",
        trending: false
    },
    {
        id: "claude-anthropic",
        name: "Claude (Anthropic)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free plan includes chat, PDF/document analysis, and interactive Artifacts with rolling 5-hour limits.",
        description: "Frontier AI assistant by Anthropic prized for nuanced writing, coding, and 200K-token document analysis.",
        features: ["Interactive Artifacts preview live code, charts, and docs", "Large context window for books and multi-file codebases", "Projects and Connectors for persistent workspace context"],
        officialUrl: "https://claude.ai",
        trending: false
    },
    {
        id: "gemini-google",
        name: "Google Gemini",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Google AI Plus ~$5/mo",
        freeLimit: "Free account includes everyday multimodal chat, image generation, Google Search grounding, and Gems.",
        description: "Google's multimodal AI assistant deeply integrated with Gmail, Docs, Drive, YouTube, and Maps.",
        features: ["1M-token context window for long PDFs, videos, and code", "Deep integration across Gmail, Google Docs, and Drive", "Gemini Live real-time voice and camera assistant"],
        officialUrl: "https://gemini.google.com",
        trending: false
    },
    {
        id: "perplexity-ai",
        name: "Perplexity AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free tier provides unlimited basic real-time web searches with clickable citations and limited Pro searches.",
        description: "Conversational AI answer engine that searches the live web and backs every claim with numbered citations.",
        features: ["Every answer cites verifiable web and academic sources", "Focus modes for Academic papers, Reddit, YouTube, and Finance", "Spaces for organizing research threads and files"],
        officialUrl: "https://www.perplexity.ai",
        trending: false
    },
    {
        id: "microsoft-copilot",
        name: "Microsoft Copilot",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free web, Windows, and mobile assistant with basic chat without even requiring sign-in.",
        description: "Microsoft's everyday AI companion integrated across Windows, Edge, Bing, and Microsoft 365.",
        features: ["Basic web queries work without signing in", "Copilot Voice and Vision screen-reading assistant", "Built into Windows 11, Edge browser, and Office apps"],
        officialUrl: "https://copilot.microsoft.com",
        trending: false
    },
    {
        id: "deepseek-chat",
        name: "DeepSeek",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Web & App)",
        freeLimit: "Completely free web and mobile chat with DeepThink (R1) reasoning and web search enabled.",
        description: "Open-weights reasoning and coding AI assistant famous for transparent step-by-step problem solving.",
        features: ["DeepThink mode shows step-by-step logical reasoning", "Strong math, programming, and file-reading capabilities", "Free unlimited access on Web, iOS, and Android"],
        officialUrl: "https://chat.deepseek.com",
        trending: false
    },
    {
        id: "qwen-chat",
        name: "Qwen Chat (Alibaba)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free web chat featuring Qwen reasoning models, Artifacts, web search, and image/video tools.",
        description: "Alibaba's multimodal AI assistant offering coding artifacts, deep research, and multilingual chat.",
        features: ["Interactive HTML/React Artifacts preview in browser", "Supports 100+ languages with strong coding benchmarks", "Free web access with zero paywalls"],
        officialUrl: "https://chat.qwen.ai",
        trending: false
    },
    {
        id: "kimi-moonshot",
        name: "Kimi AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free long-context AI assistant capable of reading massive PDFs, books, and dozens of files at once.",
        description: "Long-context conversational AI built for analyzing lengthy financial reports, codebases, and research papers.",
        features: ["Ultra-long context window reads entire books and multi-PDF batches", "Built-in web search and visual reasoning", "Free on Web, iOS, and Android"],
        officialUrl: "https://kimi.ai",
        trending: false
    },
    {
        id: "elicit-research",
        name: "Elicit",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Basic / Plus ~$10/mo",
        freeLimit: "Free tier searches over 125M academic papers and extracts structured data tables automatically.",
        description: "AI research assistant that automates systematic literature reviews and extracts findings into comparison tables.",
        features: ["Searches 125M+ peer-reviewed papers by research question", "Auto-builds structured tables of sample sizes, methods, and results", "Upload your own PDFs for bulk data extraction"],
        officialUrl: "https://elicit.com",
        trending: false
    },
    {
        id: "consensus-app",
        name: "Consensus",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8.99/mo",
        freeLimit: "Free plan includes unlimited basic scientific paper searches and monthly Consensus Meter syntheses.",
        description: "Evidence-based academic search engine that synthesizes peer-reviewed consensus on yes/no research questions.",
        features: ["Consensus Meter shows % of studies supporting or disputing a claim", "Filters by study design (RCT, Meta-Analysis, Observational)", "Citation export in APA, MLA, and BibTeX"],
        officialUrl: "https://consensus.app",
        trending: false
    },
    {
        id: "scispace-typeset",
        name: "SciSpace",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$12/mo",
        freeLimit: "Free tier includes AI Copilot for explaining highlighted math/tables in PDFs and literature search.",
        description: "All-in-one academic reading and writing suite that explains research papers, formulas, and tables in plain English.",
        features: ["Highlight any math formula or table in a PDF for instant explanation", "Literature review table across 200M+ papers", "Built-in academic paraphraser and citation generator"],
        officialUrl: "https://scispace.com",
        trending: false
    },
    {
        id: "you-com",
        name: "You.com",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan includes real-time AI web search and limited access to multiple frontier models.",
        description: "Multi-model AI search engine and research workspace offering Research, Genius, and Custom Agents.",
        features: ["Switch between GPT, Claude, Gemini, and DeepSeek in one thread", "Deep Research mode compiles multi-source reports", "Custom AI agents for coding and writing"],
        officialUrl: "https://you.com",
        trending: false
    },
    {
        id: "arc-search",
        name: "Arc Search",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free mobile browser on iOS and Android featuring 'Browse for Me' AI page synthesis.",
        description: "Mobile AI browser that reads multiple top search results and builds a clean custom summary page in seconds.",
        features: ["'Browse for Me' reads 6+ webpages and builds an instant briefing", "Built-in ad and tracker blocking", "Pinch-to-summarize any open webpage on mobile"],
        officialUrl: "https://arc.net",
        trending: false
    },
    {
        id: "phind-search",
        name: "Phind",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$20/mo",
        freeLimit: "Free developer AI search engine with instant code examples, diagrams, and documentation citations.",
        description: "AI answer engine tailored for software engineers that pairs live technical docs with runnable code snippets.",
        features: ["Searches live GitHub issues, StackOverflow, and official docs", "Generates interactive diagrams alongside code explanations", "Fast responses with zero login needed for basic queries"],
        officialUrl: "https://www.phind.com",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "midjourney",
        name: "Midjourney",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (From ~$10/mo Basic)",
        freeLimit: "Paid subscription platform (Web & Discord) renowned for artistic lighting, moodboards, and style personalization.",
        description: "Premier AI image generation studio known for cinematic aesthetics, personalization profiles, and web editor.",
        features: ["Personalization profiles and Moodboards learn your visual taste", "Web-based Canvas editor for inpainting, panning, and zoom-out", "Consistent Character (--cref) and Style (--sref) references"],
        officialUrl: "https://www.midjourney.com",
        trending: false
    },
    {
        id: "microsoft-designer",
        name: "Microsoft Designer",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free AI image generator, sticker maker, and social graphic designer with a free Microsoft account.",
        description: "Free AI graphic design and image generation web/mobile app by Microsoft.",
        features: ["Free text-to-image, avatar, and custom sticker generator", "Generative Erase and background replacement tools", "Ready-to-edit social media and invitation templates"],
        officialUrl: "https://designer.microsoft.com",
        trending: false
    },
    {
        id: "flux-black-forest",
        name: "FLUX.1 (Black Forest Labs)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (Open Weights / Playground)",
        freeLimit: "Open-weights FLUX.1 Schnell/Dev models are free to run locally or test on Hugging Face and fal.ai.",
        description: "State-of-the-art open-weights text-to-image model family excelling at anatomy, photorealism, and text.",
        features: ["Photorealistic lighting, hands, and typography rendering", "FLUX.1 Kontext supports instruction-based image editing", "Available open-source and via major cloud APIs"],
        officialUrl: "https://blackforestlabs.ai",
        trending: false
    },
    {
        id: "krea-ai",
        name: "Krea AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Pro ~$10/mo",
        freeLimit: "Free daily compute credits for real-time canvas painting, image upscaling, and video generation.",
        description: "Real-time AI creative canvas where your brushstrokes and shapes morph instantaneously into photorealistic art.",
        features: ["Real-time sub-second canvas generation as you draw", "High-detail image enhancer and upscaler", "Unified access to top image and video models"],
        officialUrl: "https://www.krea.ai",
        trending: false
    },
    {
        id: "freepik-pikaso",
        name: "Freepik AI Suite (Pikaso)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Essential ~$5.75/mo",
        freeLimit: "Free plan includes daily AI image generations, real-time sketch-to-image, and background removal.",
        description: "All-in-one creative platform combining FLUX/Imagen models, real-time sketching, mockups, and stock assets.",
        features: ["Real-time sketch-to-image and camera-to-image generator", "AI mockup generator and background remover", "Integrated with millions of Freepik vectors and icons"],
        officialUrl: "https://www.freepik.com/ai",
        trending: false
    },
    {
        id: "photoroom",
        name: "Photoroom",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free web and mobile editor includes instant background removal and basic AI product backdrops.",
        description: "E-commerce photo studio app that removes backgrounds and generates studio shadows for product listings.",
        features: ["Instant, ultra-clean background removal and AI shadows", "Batch edit hundreds of product photos at once (Pro)", "Web, iOS, and Android apps"],
        officialUrl: "https://www.photoroom.com",
        trending: false
    },
    {
        id: "remove-bg",
        name: "remove.bg",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Paid HD Credits",
        freeLimit: "Free unlimited standard-resolution background cutouts in 5 seconds with zero signup.",
        description: "Fastest one-click AI background removal tool with plugins for Photoshop, Figma, and Canva.",
        features: ["Removes backgrounds automatically in under 5 seconds", "No login required for standard downloads", "Desktop batch app, API, and Figma/Photoshop plugins"],
        officialUrl: "https://www.remove.bg",
        trending: false
    },
    {
        id: "cleanup-pictures",
        name: "Cleanup.pictures",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$3/mo",
        freeLimit: "Free unlimited object removal up to 720px resolution directly in browser with no account.",
        description: "Simple, fast browser brush tool to erase unwanted people, text, or blemishes from any photo.",
        features: ["Instant brush-over object and blemish removal", "Unlimited free 720p exports without signup", "High-res HD exports on Pro plan"],
        officialUrl: "https://cleanup.pictures",
        trending: false
    },
    {
        id: "upscayl",
        name: "Upscayl",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Completely free, offline open-source desktop AI image upscaler for Windows, macOS, and Linux.",
        description: "Free local AI image upscaler that enlarges low-resolution photos up to 16x using your computer's GPU.",
        features: ["100% free and offline with zero cloud upload limits", "Batch upscale entire folders of images", "Available for Windows, macOS, and Linux"],
        officialUrl: "https://upscayl.org",
        trending: false
    },
    {
        id: "clipdrop",
        name: "Clipdrop (by Jasper)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9/mo",
        freeLimit: "Free browser tools for image upscaling, background removal, object cleanup, and text removal.",
        description: "Suite of AI visual editing utilities including Relight, Uncrop, Cleanup, and Background Remover.",
        features: ["Relight tool adds custom 3D light sources to portraits", "Uncrop expands image borders seamlessly", "Fast browser and mobile tools"],
        officialUrl: "https://clipdrop.co",
        trending: false
    },
    {
        id: "photoshop-generative-ai",
        name: "Adobe Photoshop (Generative Fill)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / Photography ~$9.99/mo",
        freeLimit: "7-day free trial of Photoshop with Firefly-powered Generative Fill, Generative Expand, and Remove Tool.",
        description: "Industry-standard image editor supercharged with selection-based Generative Fill and Expand.",
        features: ["Select any area and type what to add, replace, or remove", "Generative Expand seamlessly extends cropped photos", "Non-destructive generative layers"],
        officialUrl: "https://www.adobe.com/products/photoshop.html",
        trending: false
    },
    {
        id: "figma-ai",
        name: "Figma AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Pro ~$15/mo",
        freeLimit: "Free Starter workspace includes collaborative UI design tools; paid plans unlock First Draft AI UI generation.",
        description: "Collaborative UI/UX design platform with AI First Draft screen generation, asset search, and prototyping.",
        features: ["First Draft generates editable mobile and web UI frames from prompts", "Visual search finds matching components across design files", "One-click background removal and text rewriting inside designs"],
        officialUrl: "https://www.figma.com/ai/",
        trending: false
    },

    // --- AI Video, Audio, Coding & Productivity (24) ---
    {
        id: "opusclip",
        name: "OpusClip",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (60 Mins/Mo) / Starter ~$15/mo",
        freeLimit: "Free forever plan processes 60 minutes of video per month into viral vertical Shorts with captions.",
        description: "AI video clipping studio that turns long podcasts and YouTube videos into high-retention Shorts and Reels.",
        features: ["AI Virality Score ranks the best moments in long videos", "Animated word-by-word captions, AI B-roll, and active speaker tracking", "Direct scheduling to YouTube Shorts, Instagram Reels, and TikTok"],
        officialUrl: "https://www.opus.pro",
        trending: false
    },
    {
        id: "synthesia",
        name: "Synthesia",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (3 Mins/Mo) / Starter ~$18/mo",
        freeLimit: "Free plan includes 3 minutes/month of AI avatar video generation with 9 expressive avatars.",
        description: "Enterprise AI video communications platform turning scripts and slides into studio-quality presenter videos.",
        features: ["230+ diverse studio-recorded AI avatars and custom twins", "Supports 140+ languages with 1-click video translation", "Screen recorder and interactive video player built in"],
        officialUrl: "https://www.synthesia.io",
        trending: false
    },
    {
        id: "invideo-ai",
        name: "invideo AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (10 Mins/Wk) / Plus ~$28/mo",
        freeLimit: "Free plan includes 10 minutes/week of AI script-to-video generation with watermark.",
        description: "Prompt-to-video creator that writes the script, generates voiceover, picks stock clips, and edits full YouTube videos.",
        features: ["Generates complete narrated YouTube videos from a single topic prompt", "Edit video scenes by typing simple text commands", "Voice cloning and multi-language dubbing"],
        officialUrl: "https://invideo.io",
        trending: false
    },
    {
        id: "descript-video",
        name: "Descript",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (1 Hr/Mo) / Hobbyist ~$16/mo",
        freeLimit: "Free plan includes 1 transcription hour/month, Underlord AI editing, and 720p watermark-free export.",
        description: "All-in-one video and podcast editor where editing the text transcript automatically edits the video.",
        features: ["Edit video and audio as easily as editing a Google Doc", "Studio Sound audio cleanup, Eye Contact fix, and Green Screen", "One-click filler-word ('um', 'uh') removal"],
        officialUrl: "https://www.descript.com",
        trending: false
    },
    {
        id: "veed-io",
        name: "VEED.IO",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Lite ~$9/mo",
        freeLimit: "Free browser video editor includes auto-subtitles (up to 30 mins/mo) and basic AI tools with watermark.",
        description: "Browser-based video editing suite with auto-subtitles, AI avatars, eye-contact correction, and translation.",
        features: ["High-accuracy auto-subtitles and translation in 100+ languages", "Clean Audio noise remover and Eye Contact correction", "Fast browser timeline editor with stock media"],
        officialUrl: "https://www.veed.io",
        trending: false
    },
    {
        id: "fliki-ai",
        name: "Fliki",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free (5 Mins/Mo) / Standard ~$21/mo",
        freeLimit: "Free plan includes 5 minutes/month of script-to-video generation across 2,000+ realistic voices.",
        description: "Text-to-video and blog-to-video platform turning scripts into narrated social clips with AI voices.",
        features: ["2,000+ ultra-realistic voices in 80+ languages including Hindi", "Converts blog URLs, tweets, and PowerPoints into videos", "Built-in stock media and AI image/video clips"],
        officialUrl: "https://fliki.ai",
        trending: false
    },
    {
        id: "pictory-ai",
        name: "Pictory",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / Starter ~$19/mo",
        freeLimit: "14-day free trial lets you create 3 video projects from scripts, blog URLs, or Zoom recordings.",
        description: "AI video creation tool that turns long-form blogs and webinar recordings into branded summary videos.",
        features: ["Script-to-video and URL-to-video automatic storyboarder", "Auto-captions and stock footage matching", "Custom brand kits with fonts, colors, and logos"],
        officialUrl: "https://pictory.ai",
        trending: false
    },
    {
        id: "d-id-studio",
        name: "D-ID",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / Lite ~$4.70/mo",
        freeLimit: "14-day free trial grants credits to animate portrait photos into talking AI presenters.",
        description: "AI digital human and talking-portrait platform for interactive avatars and training videos.",
        features: ["Animates any still portrait photo with realistic speech and head motion", "Real-time conversational AI Agents API", "Canva and PowerPoint integrations"],
        officialUrl: "https://www.d-id.com",
        trending: false
    },
    {
        id: "murf-ai",
        name: "Murf AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free (10 Mins Voice Gen) / Creator ~$19/mo",
        freeLimit: "Free tier includes 10 minutes of voice generation across 200+ studio voices in 20+ languages.",
        description: "Studio-grade AI voiceover platform with fine pitch, speed, pause, and emphasis controls for creators.",
        features: ["200+ realistic voices with Indian English, Hindi, and global accents", "Word-level pitch, speed, and pronunciation customization", "Canva and Google Slides add-ons"],
        officialUrl: "https://murf.ai",
        trending: false
    },
    {
        id: "adobe-podcast",
        name: "Adobe Podcast (Enhance Speech)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Express Premium ~$9.99/mo",
        freeLimit: "Free web tool enhances up to 30 minutes of voice recordings per day to sound like a studio mic.",
        description: "AI audio enhancement web tool that removes room echo and background noise from voice recordings.",
        features: ["Makes phone or laptop mic audio sound like a studio podcast", "Free daily uploads with zero complex sliders", "Mic Check tool diagnoses setup issues before recording"],
        officialUrl: "https://podcast.adobe.com",
        trending: false
    },
    {
        id: "aiva-music",
        name: "AIVA",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Standard ~$11/mo",
        freeLimit: "Free plan includes 3 music track downloads per month across 250+ orchestral, cinematic, and electronic styles.",
        description: "AI music composition assistant built for game developers, filmmakers, and content creators.",
        features: ["250+ genre and cinematic soundtrack styles", "Full MIDI and multi-track stem editing", "Pro plan grants full copyright ownership"],
        officialUrl: "https://www.aiva.ai",
        trending: false
    },
    {
        id: "soundraw",
        name: "SOUNDRAW",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Unlimited Generation / Creator ~$11.04/mo",
        freeLimit: "Free tier lets you generate and customize unlimited AI tracks; paid plans unlock commercial downloads.",
        description: "Royalty-free AI background music generator where creators customize track length, tempo, and energy bars.",
        features: ["Adjust intro, verse, chorus, and drop energy bar-by-bar", "100% royalty-free forever with zero copyright strikes", "Custom track durations tailored to video edits"],
        officialUrl: "https://soundraw.io",
        trending: false
    },
    {
        id: "lalal-ai",
        name: "LALAL.AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Preview (10 Mins) / One-Time ~$18+",
        freeLimit: "Free tier lets you preview vocal, drum, bass, and guitar separation on up to 10 minutes of audio.",
        description: "High-precision AI vocal remover and 10-stem audio splitter for musicians, DJs, and producers.",
        features: ["Separates vocals, drums, bass, piano, electric/acoustic guitar, and synth", "Built-in echo and reverb remover", "One-time minute packs with no recurring subscription"],
        officialUrl: "https://www.lalal.ai",
        trending: false
    },
    {
        id: "moises-ai",
        name: "Moises App",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free (5 Uploads/Mo) / Premium ~$3.99/mo",
        freeLimit: "Free web, iOS, and Android app includes 5 song stem separations per month, smart metronome, and chord detection.",
        description: "AI musician practice app that isolates vocals/instruments, detects chords, and shifts pitch or tempo.",
        features: ["Real-time AI chord detection synced to any song", "Smart Metronome and pitch/speed changer for practicing", "Web, iOS, Android, and Desktop apps"],
        officialUrl: "https://moises.ai",
        trending: false
    },
    {
        id: "tabnine",
        name: "Tabnine",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Basic / Dev ~$9/mo",
        freeLimit: "Free Basic plan includes short inline code completions inside VS Code, JetBrains, and Vim.",
        description: "Privacy-focused enterprise AI coding assistant with zero data retention and air-gapped deployment options.",
        features: ["Zero code retention and zero training on private code", "Supports VS Code, JetBrains, Visual Studio, Eclipse, and Vim", "Custom private model deployment options"],
        officialUrl: "https://www.tabnine.com",
        trending: false
    },
    {
        id: "google-colab-ai",
        name: "Google Colab (with Gemini AI)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$9.99/mo",
        freeLimit: "Free browser Jupyter notebooks with complimentary T4 GPU access and built-in Gemini code generation.",
        description: "Cloud Python notebook environment with free GPU access and Gemini AI coding assistance for ML and data science.",
        features: ["Free cloud GPU/TPU access in browser with zero setup", "Built-in Gemini AI generates and debugs Python code", "Direct Google Drive and GitHub integration"],
        officialUrl: "https://colab.research.google.com",
        trending: false
    },
    {
        id: "huggingface-hub",
        name: "Hugging Face",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Hub) / Pro ~$9/mo",
        freeLimit: "Free hosting and browser demos (Spaces) for 1M+ open-source AI models and datasets.",
        description: "The central open-source AI community hub hosting models, datasets, and interactive Spaces demos.",
        features: ["Run thousands of free AI demos directly in browser via Spaces", "Host and download open-weights LLMs, image, and audio models", "Transformers and Diffusers open-source libraries"],
        officialUrl: "https://huggingface.co",
        trending: false
    },
    {
        id: "kaggle-ai",
        name: "Kaggle",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free weekly GPU/TPU notebook hours, public datasets, and open-weights AI model hosting.",
        description: "Data science and machine learning platform offering free cloud GPUs, datasets, and AI competitions.",
        features: ["30 hours/week of free GPU and TPU cloud notebooks", "Hundreds of thousands of clean public datasets", "Free micro-courses on Python, ML, and GenAI"],
        officialUrl: "https://www.kaggle.com",
        trending: false
    },
    {
        id: "deepl-write-translator",
        name: "DeepL Translator & Write",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$8.74/mo",
        freeLimit: "Free web, desktop, and mobile translator plus DeepL Write AI style and grammar improver.",
        description: "Nuanced neural machine translator and AI writing refiner prized for natural phrasing across 30+ languages.",
        features: ["Industry-leading translation accuracy across 30+ languages", "DeepL Write suggests clearer, more natural sentence phrasing", "Translates full PDF, Word, and PowerPoint files"],
        officialUrl: "https://www.deepl.com",
        trending: false
    },
    {
        id: "writesonic",
        name: "Writesonic",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Individual ~$16/mo",
        freeLimit: "Free trial credits for Chatsonic web research, SEO article writer, and AI visibility tracking.",
        description: "AI SEO content and brand visibility platform combining real-time search writing with GEO analytics.",
        features: ["Fact-checked SEO article writer with internal linking", "Chatsonic real-time web research assistant", "AI search visibility tracking"],
        officialUrl: "https://writesonic.com",
        trending: false
    },
    {
        id: "otter-ai",
        name: "Otter.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (300 Mins/Mo) / Pro ~$8.33/mo",
        freeLimit: "Free Basic plan includes 300 monthly transcription minutes (up to 30 mins per call) and AI summaries.",
        description: "AI meeting assistant that records, transcribes, and summarizes Zoom, Google Meet, and Teams calls.",
        features: ["300 free transcription minutes every month", "Auto-joins calendar meetings and captures slide screenshots", "Otter AI Chat answers questions across past meetings"],
        officialUrl: "https://otter.ai",
        trending: false
    },
    {
        id: "trello-atlassian-ai",
        name: "Trello (Atlassian Intelligence)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Unlimited Cards / Standard ~$5/mo",
        freeLimit: "Free forever plan includes unlimited cards and up to 10 boards; Premium unlocks Atlassian AI.",
        description: "Visual Kanban board task manager with AI action-item extraction and card description summarization.",
        features: ["Turns messy notes into structured Kanban checklists", "Visual drag-and-drop boards, lists, and calendars", "Built-in Butler no-code card automation"],
        officialUrl: "https://trello.com",
        trending: false
    },
    {
        id: "slack-ai",
        name: "Slack AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Workspace / AI Add-on ~$10/mo",
        freeLimit: "Free team messaging workspace; paid plans unlock instant channel recaps, thread summaries, and AI search.",
        description: "Workplace messaging hub enhanced with AI thread summaries, daily recaps, and natural-language search.",
        features: ["One-click catch-up summaries for busy channels and threads", "Answers questions from your workspace message history", "Integrates with 2,600+ workplace apps"],
        officialUrl: "https://slack.com/features/ai",
        trending: false
    },
    {
        id: "zoom-ai-companion",
        name: "Zoom AI Companion",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Basic (40-Min Meetings) / Pro ~$13.33/mo",
        freeLimit: "Included at no extra cost with all paid Zoom accounts for meeting summaries, smart chapters, and catch-up.",
        description: "Built-in AI meeting assistant inside Zoom that summarizes calls, lists next steps, and drafts replies.",
        features: ["Included free with paid Zoom Workplace plans", "In-meeting 'Catch me up' questions without interrupting speakers", "Automatic meeting summary emails and action items"],
        officialUrl: "https://www.zoom.com/en/products/ai-assistant/",
        trending: false
    }
);

// Refresh UI with 856+ verified tools!
const batch16Badge = document.getElementById("totalToolsBadge");
if (batch16Badge) batch16Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 17 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #857 to #906) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents, Search & Research (14) ---
    {
        id: "zapier-agents",
        name: "Zapier Agents & Central",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$33.33/mo",
        freeLimit: "Free plan includes 400 monthly agent activities connecting AI bots to 7,000+ apps.",
        description: "No-code AI agent platform by Zapier that teaches AI assistants to take actions across Gmail, Slack, and Sheets.",
        features: ["Connects AI bots to 7,000+ SaaS integrations", "Trains agents on live Google Docs, Notion, and Sheets data", "Trigger agents from incoming emails, forms, or schedules"],
        officialUrl: "https://zapier.com/agents",
        trending: false
    },
    {
        id: "make-ai-agents",
        name: "Make AI Agents",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (1,000 Ops/Mo) / Core ~$9/mo",
        freeLimit: "Free plan includes 1,000 monthly operations and visual scenario builder with native AI agent modules.",
        description: "Visual workflow automation platform featuring autonomous AI agents and 2,000+ app connectors.",
        features: ["Visual drag-and-drop canvas for multi-step AI scenarios", "Connects OpenAI, Anthropic, Gemini, and Perplexity to CRMs", "1,000 free monthly operations"],
        officialUrl: "https://www.make.com",
        trending: false
    },
    {
        id: "n8n-ai-workflows",
        name: "n8n AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Self-Hosted) / Cloud ~$20/mo",
        freeLimit: "Free fair-code self-hosted edition with native LangChain AI agent nodes, MCP support, and local Ollama.",
        description: "Developer-favorite workflow automation tool with visual AI agent, memory, and tool-calling nodes.",
        features: ["Native visual LangChain and MCP agent builder", "Self-host for free with unlimited executions", "Supports local Ollama, OpenAI, Claude, and vector databases"],
        officialUrl: "https://n8n.io",
        trending: false
    },
    {
        id: "coze-bytedance",
        name: "Coze AI Bot Studio",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro plans",
        freeLimit: "Free tier lets creators build no-code AI chatbots with plugins and publish to Discord, Telegram, and Web.",
        description: "No-code AI bot and workflow development studio with 60+ built-in plugins and knowledge bases.",
        features: ["Visual bot workflow and knowledge-base builder", "One-click deploy to Telegram, Discord, Slack, and web widgets", "Built-in web search, image generation, and API plugins"],
        officialUrl: "https://www.coze.com",
        trending: false
    },
    {
        id: "character-ai",
        name: "Character.ai",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / c.ai+ ~$9.99/mo",
        freeLimit: "Free unlimited text and voice conversations with millions of community-created AI personas.",
        description: "Interactive AI character and roleplay platform for language practice, brainstorming, and storytelling.",
        features: ["Millions of custom characters for study, fiction, and roleplay", "Real-time voice calls with custom character voices", "Web, iOS, and Android apps"],
        officialUrl: "https://character.ai",
        trending: false
    },
    {
        id: "pi-inflection",
        name: "Pi (Inflection AI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free personal AI companion available on web, iOS, and Android with natural voice conversations.",
        description: "Empathetic, conversational personal AI built for brainstorming, coaching, and natural voice chat.",
        features: ["Warm, supportive conversational tone", "Natural real-time voice mode for hands-free brainstorming", "Free on Web, iOS, and Android"],
        officialUrl: "https://pi.ai",
        trending: false
    },
    {
        id: "poe-quora",
        name: "Poe (by Quora)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Daily Points / Standard ~$19.99/mo",
        freeLimit: "Free daily compute points to chat with GPT, Claude, Gemini, DeepSeek, and FLUX in one app.",
        description: "All-in-one multi-model AI platform giving instant access to frontier text, image, and video models.",
        features: ["Switch between Claude, GPT, Gemini, DeepSeek, and FLUX in one thread", "Create and share custom prompt bots", "Apps for Web, iOS, Android, Mac, and Windows"],
        officialUrl: "https://poe.com",
        trending: false
    },
    {
        id: "duckduckgo-ai-chat",
        name: "Duck.ai (DuckDuckGo AI Chat)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free anonymous AI chat with GPT, Claude, Llama, and Mistral models without an account or IP tracking.",
        description: "Privacy-first AI chat portal by DuckDuckGo that strips your IP address and prevents model training.",
        features: ["Zero account or login required", "Anonymizes your IP address before sending prompts", "Switch between OpenAI, Anthropic, Meta, and Mistral models"],
        officialUrl: "https://duck.ai",
        trending: false
    },
    {
        id: "brave-leo-ai",
        name: "Brave Leo AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$14.99/mo",
        freeLimit: "Free built-in browser AI assistant inside Brave for summarizing webpages, PDFs, and YouTube videos.",
        description: "Privacy-preserving AI assistant built directly into the Brave browser with zero conversation logging.",
        features: ["Summarizes open webpages, PDFs, and YouTube transcripts in 1 click", "No account required for free tier", "Desktop, iOS, and Android Brave browser integration"],
        officialUrl: "https://brave.com/leo/",
        trending: false
    },
    {
        id: "opera-aria-ai",
        name: "Opera Aria AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free built-in browser AI inside Opera and Opera GX with live web search and image generation.",
        description: "Free browser-native AI assistant offering real-time web answers, page summaries, and image generation.",
        features: ["Free built-in AI sidebar in Opera desktop and mobile", "Real-time web search and Imagen image generation", "Page context mode summarizes open articles"],
        officialUrl: "https://www.opera.com/features/aria",
        trending: false
    },
    {
        id: "chatpdf-so",
        name: "ChatPDF",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (2 PDFs/Day) / Plus ~$19.99/mo",
        freeLimit: "Free plan lets you upload 2 PDFs per day (up to 120 pages each) without creating an account.",
        description: "Fast, student-friendly PDF Q&A tool that summarizes textbooks and research papers with clickable page numbers.",
        features: ["No login required to upload and chat with your first PDF", "Clickable page references jump straight to the source", "Multi-file folder chat on Plus tier"],
        officialUrl: "https://www.chatpdf.com",
        trending: false
    },
    {
        id: "humata-ai",
        name: "Humata AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Up to 60 Pages) / Student ~$1.99/mo",
        freeLimit: "Free forever plan lets you upload up to 60 PDF pages and ask unlimited questions with citations.",
        description: "AI research and technical document analyzer built for comparing lengthy PDFs and reports.",
        features: ["Highlights exact source passages inside uploaded PDFs", "Compare findings across multiple documents", "Affordable student tier"],
        officialUrl: "https://www.humata.ai",
        trending: false
    },
    {
        id: "storm-stanford",
        name: "Stanford STORM",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free (Research Demo / Open Source)",
        freeLimit: "Free academic research demo by Stanford University that generates Wikipedia-style cited articles.",
        description: "Stanford University's open-source AI research system that synthesizes multi-perspective cited reports.",
        features: ["Simulates expert Q&A interviews to uncover deep subtopics", "Generates structured long-form articles with full bibliography", "Open-source codebase on GitHub"],
        officialUrl: "https://storm.genie.stanford.edu",
        trending: false
    },
    {
        id: "paper-digest",
        name: "Paper Digest",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free daily literature review and arXiv paper digest tools for researchers and students.",
        description: "AI scientific literature review platform summarizing latest arXiv and peer-reviewed papers.",
        features: ["Generates structured literature reviews from a topic prompt", "Daily email digests of newly published research papers", "Supports arXiv, PubMed, and IEEE papers"],
        officialUrl: "https://www.paperdigest.org",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "seaart-ai",
        name: "SeaArt AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Beginner ~$5.99/mo",
        freeLimit: "Free daily stamina credits for online FLUX/SDXL generation, ComfyUI workflows, and upscaling.",
        description: "Feature-rich online AI art studio with daily free credits, ComfyUI cloud workflows, and character tools.",
        features: ["Daily free generation stamina", "Cloud-hosted ComfyUI workflows without local GPU", "Background remover, face swap, and upscaler"],
        officialUrl: "https://www.seaart.ai",
        trending: false
    },
    {
        id: "civitai-generator",
        name: "Civitai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Buzz / Supporter ~$10/mo",
        freeLimit: "Free community hub for open-source AI models and LoRAs with daily free Buzz credits for cloud generation.",
        description: "Largest open-source AI art model repository and online image/video generation studio.",
        features: ["Hundreds of thousands of open-source checkpoints and LoRAs", "Online generator with free daily Buzz credits", "Prompt inspiration gallery with exact generation metadata"],
        officialUrl: "https://civitai.com",
        trending: false
    },
    {
        id: "nightcafe-studio",
        name: "NightCafe Studio",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Pro ~$5.99/mo",
        freeLimit: "Free daily credits on login plus community challenges across FLUX, Ideogram, DALL-E, and SDXL.",
        description: "Community-driven AI art generator offering multiple frontier image models in one browser studio.",
        features: ["Daily free credits and community art challenges", "Access FLUX, Ideogram, Imagen, and Stable Diffusion in one place", "Print-on-demand and gallery sharing"],
        officialUrl: "https://creator.nightcafe.studio",
        trending: false
    },
    {
        id: "lexica-art",
        name: "Lexica",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Search / Starter ~$8/mo",
        freeLimit: "Free searchable gallery of millions of AI art prompts and Aperture photorealistic image generator.",
        description: "AI image search engine and Aperture photorealistic art generator.",
        features: ["Search millions of AI images with their exact prompts", "Aperture model tuned for photorealistic portraits and scenes", "Outpainting and variation remixing"],
        officialUrl: "https://lexica.art",
        trending: false
    },
    {
        id: "comfyui-opensource",
        name: "ComfyUI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source)",
        freeLimit: "Completely free, open-source node-based workflow engine for local image, video, and audio AI models.",
        description: "Industry-standard modular node-based GUI for running FLUX, Wan, HunyuanVideo, and Stable Diffusion.",
        features: ["Reproducible visual node workflows saved inside PNG metadata", "Supports latest image, video, 3D, and audio models on day one", "100% free and open-source on Windows, Mac, and Linux"],
        officialUrl: "https://www.comfy.org",
        trending: false
    },
    {
        id: "adobe-express-ai",
        name: "Adobe Express",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$9.99/mo",
        freeLimit: "Free plan includes Firefly text-to-image, Generative Fill, quick background removal, and social templates.",
        description: "All-in-one content creation app by Adobe with Firefly AI image generation, captioning, and templates.",
        features: ["Firefly text-to-image and Generative Fill inside templates", "One-click background remover, video trimmer, and PDF converter", "Web, iOS, and Android apps"],
        officialUrl: "https://www.adobe.com/express/",
        trending: false
    },
    {
        id: "kittl-flows",
        name: " Kittl Flows",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$10/mo",
        freeLimit: "Free tier includes AI vector and mockup generation tools for t-shirts, posters, and brand logos.",
        description: "Infinite visual design workflow inside Kittl that generates multiple on-brand design variations at once.",
        features: ["Branching design workflows explore multiple styles simultaneously", "Generates editable vector graphics and merch mockups", "Advanced text warping and vintage textures"],
        officialUrl: "https://www.kittl.com/feature/kittl-flows",
        trending: false
    },
    {
        id: "pixelcut-ai",
        name: "Pixelcut",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free web and mobile tools for instant background removal, Magic Eraser, and image upscaling.",
        description: "Fast AI product photography and graphic design app for e-commerce sellers and creators.",
        features: ["Instant background remover and AI shadow generator", "Virtual Studio places products in realistic scenes", "Web, iOS, and Android apps"],
        officialUrl: "https://www.pixelcut.ai",
        trending: false
    },
    {
        id: "fotor-ai",
        name: "Fotor AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$3.33/mo",
        freeLimit: "Free web and mobile photo editor with AI image generator, enhancer, and background remover.",
        description: "Online photo editing and AI art platform offering headshots, photo restoration, and collage templates.",
        features: ["AI photo enhancer, object remover, and face unblur", "Text-to-image and AI headshot generator", "Web, Windows, Mac, iOS, and Android apps"],
        officialUrl: "https://www.fotor.com",
        trending: false
    },
    {
        id: "picsart-ai",
        name: "Picsart AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$5/mo",
        freeLimit: "Free web and mobile editor with AI background remover, photo filters, and sticker maker.",
        description: "Popular social creative suite with AI image generator, AI Replace, background generator, and video tools.",
        features: ["AI Image Generator, AI Expand, and AI Replace brush", "Massive sticker, font, and social template library", "Web, iOS, and Android apps"],
        officialUrl: "https://picsart.com",
        trending: false
    },
    {
        id: "relume-ai",
        name: "Relume AI Site Builder",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (1 Project) / Starter ~$32/mo",
        freeLimit: "Free plan lets web designers generate a complete website sitemap and wireframes from a prompt.",
        description: "AI website planning and wireframing tool that exports directly to Figma, Webflow, and React.",
        features: ["Generates full multi-page sitemaps and wireframes in seconds", "Writes real website copy inside every wireframe section", "One-click export to Figma and Webflow"],
        officialUrl: "https://www.relume.io",
        trending: false
    },
    {
        id: "framer-ai",
        name: "Framer AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Hobby / Mini ~$5/mo",
        freeLimit: "Free Hobby plan lets you design and publish responsive websites with AI layout and translation tools.",
        description: "No-code visual website builder with AI layout generation, copy rewriting, and multi-language localization.",
        features: ["Generates responsive web sections and themes from prompts", "Built-in AI translation for multi-language websites", "Fast CDN hosting and CMS built in"],
        officialUrl: "https://www.framer.com",
        trending: false
    },

    // --- AI Video, Audio, Coding, Writing & Productivity (24) ---
    {
        id: "vidu-ai",
        name: "Vidu AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Monthly Credits / Standard ~$8/mo",
        freeLimit: "Free plan includes monthly credits for Reference-to-Video character consistency and text-to-video.",
        description: "AI video generator featuring multi-image Reference-to-Video to keep characters and props consistent.",
        features: ["Reference-to-Video blends up to 7 character/object images into 1 scene", "High-speed 4-second video generation", "Anime and photorealistic video styles"],
        officialUrl: "https://www.vidu.com",
        trending: false
    },
    {
        id: "pixverse-ai",
        name: "PixVerse",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Standard ~$8/mo",
        freeLimit: "Free plan grants daily refreshing credits for image-to-video, lip-sync, and viral AI video effects.",
        description: "Accessible AI video studio known for fast rendering, character consistency, and fun social effects.",
        features: ["Free daily generation credits on web and mobile", "AI lip-sync, camera movement controls, and 4K upscaling", "Web, iOS, and Android apps"],
        officialUrl: "https://app.pixverse.ai",
        trending: false
    },
    {
        id: "haiper-ai",
        name: "Haiper AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Explorer ~$8/mo",
        freeLimit: "Free tier offers daily credits for text-to-video, image animation, and video repainting.",
        description: "Perceptual AI video generation platform offering text-to-video, image-to-video, and video restyling.",
        features: ["Animate still images with natural motion", "Video repainting changes textures and styles", "Free daily generation quota"],
        officialUrl: "https://haiper.ai",
        trending: false
    },
    {
        id: "leonardo-motion-video",
        name: "Leonardo Motion 2.0",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Tokens / Apprentice ~$10/mo",
        freeLimit: "Use daily free Leonardo tokens to animate generated images into smooth video clips.",
        description: "Integrated image-to-video animation engine inside Leonardo.Ai for bringing concept art to life.",
        features: ["Animates any Leonardo image in 1 click", "Adjustable motion strength control", "Uses your existing daily free token balance"],
        officialUrl: "https://leonardo.ai",
        trending: false
    },
    {
        id: "podcastle-ai",
        name: "Podcastle",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Storyteller ~$11.99/mo",
        freeLimit: "Free plan includes multi-track audio recording, Magic Dust noise removal, and basic AI voices.",
        description: "All-in-one AI podcast recording, editing, and voiceover workstation in the browser.",
        features: ["Magic Dust 1-click studio audio cleanup", "Revoice digital voice cloning and 400+ AI voices", "Multi-track remote interview recording"],
        officialUrl: "https://podcastle.ai",
        trending: false
    },
    {
        id: "play-ht",
        name: "PlayHT",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Creator ~$31.20/mo",
        freeLimit: "Free plan includes 12,500 characters/month and 1 instant voice clone across 140+ languages.",
        description: "Conversational AI voice generator and real-time voice cloning API for creators and developers.",
        features: ["800+ natural voices across 142 languages", "Multi-voice podcast and dialogue editor", "Low-latency real-time voice streaming API"],
        officialUrl: "https://play.ht",
        trending: false
    },
    {
        id: "speechify",
        name: "Speechify",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$11.58/mo",
        freeLimit: "Free plan reads PDFs, articles, and Google Docs aloud at up to 1.5x speed with standard voices.",
        description: "Popular text-to-speech reader app that turns books, PDFs, and web articles into audiobooks.",
        features: ["OCR camera scan reads printed textbook pages aloud", "Chrome extension, iOS, Android, and Mac apps", "Celebrity and natural AI narrator voices (Premium)"],
        officialUrl: "https://speechify.com",
        trending: false
    },
    {
        id: "krisp-ai",
        name: "Krisp AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free (60 Mins/Day) / Pro ~$8/mo",
        freeLimit: "Free plan provides 60 minutes/day of real-time AI noise cancellation plus unlimited meeting transcriptions.",
        description: "System-wide AI noise cancellation and bot-free meeting note-taker for Zoom, Meet, and Teams.",
        features: ["Removes barking dogs, traffic, and background voices in real time", "Bot-free AI meeting transcription and action items", "Works with any headset and conferencing app"],
        officialUrl: "https://krisp.ai",
        trending: false
    },
    {
        id: "trae-ide",
        name: "Trae IDE",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free AI-native IDE with Builder mode, multimodal image-to-code, and integrated frontier coding models.",
        description: "Adaptive AI code editor featuring Builder mode to scaffold and iterate on full projects from prompts.",
        features: ["Builder mode plans and executes multi-file edits automatically", "Upload UI screenshots directly into chat to generate code", "Free access on macOS and Windows"],
        officialUrl: "https://www.trae.ai",
        trending: false
    },
    {
        id: "cline-vscode",
        name: "Cline (VS Code Agent)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free Extension (BYOK)",
        freeLimit: "Free open-source autonomous coding agent for VS Code; connect OpenRouter, Claude, Gemini, or Ollama.",
        description: "Open-source autonomous AI developer inside VS Code that edits files, runs terminal commands, and tests in browser.",
        features: ["Human-in-the-loop approval for every file edit and terminal command", "Launches headless browser to inspect UI and console errors", "Supports MCP servers and any API/local model"],
        officialUrl: "https://cline.bot",
        trending: false
    },
    {
        id: "continue-dev",
        name: "Continue.dev",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source VS Code and JetBrains extension for custom AI autocomplete, chat, and agents.",
        description: "Leading open-source AI code assistant letting developers connect any cloud API or local Ollama model.",
        features: ["100% open-source with zero vendor lock-in", "Works with Ollama, Anthropic, OpenAI, Gemini, and Mistral", "Supports VS Code and all JetBrains IDEs"],
        officialUrl: "https://www.continue.dev",
        trending: false
    },
    {
        id: "aider-chat",
        name: "Aider",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source CLI)",
        freeLimit: "Free open-source terminal AI pair programmer that edits multi-file Git repos and auto-commits.",
        description: "Command-line AI pair programming tool renowned for clean Git integration and top SWE-bench scores.",
        features: ["Automatically creates clean Git commits with descriptive messages", "Maps your entire repository structure for accurate edits", "Works with Claude, DeepSeek, OpenAI, Gemini, and local models"],
        officialUrl: "https://aider.chat",
        trending: false
    },
    {
        id: "amazon-q-developer",
        name: "Amazon Q Developer",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$19/mo",
        freeLimit: "Free individual tier includes inline code completions, chat, and security scans in VS Code and JetBrains.",
        description: "AWS's AI coding and cloud assistant with built-in security vulnerability scanning and Java upgrades.",
        features: ["Real-time code completions and vulnerability scanning", "Automates Java version upgrades and unit test generation", "Deep AWS cloud architecture troubleshooting"],
        officialUrl: "https://aws.amazon.com/q/developer/",
        trending: false
    },
    {
        id: "qodo-codiumai",
        name: "Qodo (formerly CodiumAI)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Developer / Teams ~$19/mo",
        freeLimit: "Free for individual developers in VS Code, JetBrains, and GitHub for AI test generation and PR reviews.",
        description: "Code integrity AI platform that generates meaningful unit tests and reviews Git pull requests.",
        features: ["Generates edge-case unit tests automatically in IDE", "Qodo Merge reviews GitHub/GitLab PRs with bug analysis", "Free forever for individual developers"],
        officialUrl: "https://www.qodo.ai",
        trending: false
    },
    {
        id: "coderabbit",
        name: "CodeRabbit",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Open Source / Pro ~$12/mo",
        freeLimit: "Free forever for all public open-source GitHub & GitLab repositories; 14-day trial for private repos.",
        description: "AI pull-request reviewer providing line-by-line code feedback, bug detection, and 1-click commit fixes.",
        features: ["Line-by-line PR reviews with 1-click commit suggestions", "Generates sequence diagrams and PR summaries automatically", "Free forever on public open-source repos"],
        officialUrl: "https://www.coderabbit.ai",
        trending: false
    },
    {
        id: "warp-terminal",
        name: "Warp (Agentic Terminal)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free plan includes modern GPU-accelerated terminal and monthly AI command & agent requests.",
        description: "Modern AI-powered terminal for Mac, Linux, and Windows that turns natural language into shell commands.",
        features: ["Type plain English in terminal to generate git/docker/bash commands", "Autonomous agent debugs terminal errors and edits files", "Modern IDE-style text editing and command blocks"],
        officialUrl: "https://www.warp.dev",
        trending: false
    },
    {
        id: "supabase-ai",
        name: "Supabase (with AI Assistant)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier (2 Projects) / Pro ~$25/mo",
        freeLimit: "Free tier includes 2 hosted Postgres databases, auth, storage, and built-in Supabase AI SQL assistant.",
        description: "Open-source Firebase alternative with built-in AI assistant for writing SQL queries, RLS policies, and schemas.",
        features: ["AI Assistant generates SQL tables, functions, and security policies", "Built-in pgvector support for AI embeddings", "Used as default backend by Lovable, Bolt, and v0"],
        officialUrl: "https://supabase.com",
        trending: false
    },
    {
        id: "wordtune",
        name: "Wordtune",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free (10 Rewrites/Day) / Advanced ~$6.99/mo",
        freeLimit: "Free plan includes 10 daily sentence rewrites and 3 daily AI summaries in Chrome and web editor.",
        description: "AI writing companion that rephrases sentences to sound more casual, formal, concise, or persuasive.",
        features: ["Instant tone and length rewrites for any sentence", "Summarizes long YouTube videos, PDFs, and web articles", "Chrome extension and Microsoft Word add-in"],
        officialUrl: "https://www.wordtune.com",
        trending: false
    },
    {
        id: "sudowrite",
        name: "Sudowrite",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Hobby ~$10/mo",
        freeLimit: "Free trial credits for fiction writers to test Story Bible, Describe, and Write tools.",
        description: "Creative fiction writing AI built specifically for novelists, screenwriters, and storytellers.",
        features: ["Story Bible maintains character sheets, worldbuilding, and plot outlines", "Describe tool enriches sensory details (sight, sound, smell)", "Brainstorm names, plot twists, and dialogue"],
        officialUrl: "https://www.sudowrite.com",
        trending: false
    },
    {
        id: "novelcrafter",
        name: "Novelcrafter",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / Scribe ~$4/mo",
        freeLimit: "14-day free trial of fiction writing workspace with Codex worldbuilding wiki and BYOK AI models.",
        description: "Modular novel-writing platform combining a structured Codex wiki with OpenRouter/Claude/GPT prompts.",
        features: ["Codex automatically injects character and lore details into prompts", "Connect any AI model via OpenRouter or local Ollama", "Full manuscript planning, scenes, and series management"],
        officialUrl: "https://www.novelcrafter.com",
        trending: false
    },
    {
        id: "surfer-seo",
        name: "Surfer SEO",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free AI Tools / Essential ~$79/mo",
        freeLimit: "Offers free AI Humanizer, AI Content Detector, and Keyword Surfer Chrome extension.",
        description: "Data-driven SEO content optimization suite with real-time Content Score and Surfer AI article writer.",
        features: ["Real-time Content Score analyzing 500+ on-page ranking signals", "Auto-Optimize inserts missing NLP keywords automatically", "Google Docs, WordPress, and Contentful integrations"],
        officialUrl: "https://surferseo.com",
        trending: false
    },
    {
        id: "frase-io",
        name: "Frase.io",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Solo ~$15/mo",
        freeLimit: "Free trial lets you research SERP competitors and generate SEO-optimized content briefs.",
        description: "SEO research and AI writing workspace that analyzes top Google results to build winning outlines.",
        features: ["Analyzes top 20 Google results for headings, keywords, and questions", "Topic score grader compares your draft against competitors", "Integrated AI draft writer"],
        officialUrl: "https://www.frase.io",
        trending: false
    },
    {
        id: "fireflies-ai",
        name: "Fireflies.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Unlimited Transcription / Pro ~$10/mo",
        freeLimit: "Free plan includes unlimited meeting transcriptions and 800 minutes of cloud storage.",
        description: "AI meeting note-taker that joins calls, transcribes conversations, and extracts action items.",
        features: ["Unlimited free transcription across Zoom, Meet, and Teams", "AskFred AI answers questions across your meeting library", "Auto-logs call notes to Notion, Slack, and HubSpot"],
        officialUrl: "https://fireflies.ai",
        trending: false
    },
    {
        id: "reclaim-ai",
        name: "Reclaim.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Lite / Starter ~$8/mo",
        freeLimit: "Free Lite plan includes smart calendar scheduling links, habit defense, and Google Calendar sync.",
        description: "AI calendar assistant that automatically defends focus time, schedules habits, and resolves meeting conflicts.",
        features: ["Auto-blocks flexible Focus Time and daily habits on your calendar", "Smart Scheduling Links find optimal times across teams", "Integrates with Google Calendar, Todoist, Asana, and Slack"],
        officialUrl: "https://reclaim.ai",
        trending: false
    }
);

// Refresh UI with 906+ verified tools!
const batch17Badge = document.getElementById("totalToolsBadge");
if (batch17Badge) batch17Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== BATCH 18 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #907 to #956) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents, Data & Enterprise Assistants (14) ---
    {
        id: "salesforce-agentforce",
        name: "Salesforce Agentforce",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Enterprise (From ~$2/conversation)",
        freeLimit: "Autonomous AI agents built into Salesforce CRM for customer service, sales development, and commerce.",
        description: "Enterprise autonomous AI agent platform resolving customer tickets and qualifying leads inside Salesforce.",
        features: ["Atlas Reasoning Engine executes multi-step CRM workflows", "Grounded in live Salesforce Data Cloud records", "Deploys across web chat, WhatsApp, Slack, and SMS"],
        officialUrl: "https://www.salesforce.com/agentforce/",
        trending: false
    },
    {
        id: "servicenow-now-assist",
        name: "ServiceNow Now Assist",
        category: "AI Chatbots",
        hasFreePlan: false,
        pricingLabel: "Enterprise (Custom Demo)",
        freeLimit: "Enterprise generative AI agents for IT helpdesk, HR workflows, and automated incident resolution.",
        description: "Enterprise workflow AI assistant automating IT ticket triage, root-cause summaries, and HR requests.",
        features: ["Summarizes complex IT incidents and suggests fixes", "AI Agent Orchestrator across IT, HR, and customer ops", "Native ServiceNow workflow integration"],
        officialUrl: "https://www.servicenow.com/platform/now-assist.html",
        trending: false
    },
    {
        id: "ibm-watsonx-orchestrate",
        name: "IBM watsonx Orchestrate",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Enterprise plans",
        freeLimit: "Free trial available for building no-code enterprise AI assistants and workflow automations.",
        description: "Enterprise AI agent studio combining IBM Granite, Llama, and Mistral models with governance tools.",
        features: ["No-code AI agent builder for HR, procurement, and sales", "Built-in AI governance, compliance, and audit trails", "Supports hybrid cloud and on-premise deployments"],
        officialUrl: "https://www.ibm.com/products/watsonx-orchestrate",
        trending: false
    },
    {
        id: "kore-ai",
        name: "Kore.ai",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Enterprise",
        freeLimit: "Free trial sandbox for building multi-agent enterprise virtual assistants across voice and chat.",
        description: "Enterprise conversational and agentic AI platform for banking, healthcare, and customer support.",
        features: ["No-code dialog and multi-agent orchestration studio", "Supports 100+ languages across voice, web, and messaging", "Enterprise security and role-based guardrails"],
        officialUrl: "https://www.kore.ai",
        trending: false
    },
    {
        id: "cognigy-ai",
        name: "Cognigy.AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Enterprise",
        freeLimit: "Free trial available for building generative AI voice and chat contact-center agents.",
        description: "Enterprise contact-center AI platform automating phone and digital customer service conversations.",
        features: ["Low-latency generative voice agents for call centers", "Real-time Agent Assist copilot for human support reps", "Integrates with Genesys, Avaya, Twilio, and Salesforce"],
        officialUrl: "https://www.cognigy.com",
        trending: false
    },
    {
        id: "zendesk-ai-agents",
        name: "Zendesk AI Agents",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / Suite ~$55/mo",
        freeLimit: "14-day free trial of Zendesk Suite with built-in AI support agents trained on help-center articles.",
        description: "Customer service AI agents that resolve common support tickets automatically across email, chat, and social.",
        features: ["Zero-training deployment using existing help center articles", "Automatic ticket intent, language, and sentiment triage", "Seamless escalation with full context to human agents"],
        officialUrl: "https://www.zendesk.com/service/ai/",
        trending: false
    },
    {
        id: "freshworks-freddy-ai",
        name: "Freshworks Freddy AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Plan / Pro plans",
        freeLimit: "Free Freshdesk tier available; paid tiers include Freddy AI Agent and Copilot for support & sales.",
        description: "Embedded AI assistant across Freshdesk and Freshsales for ticket resolution and CRM deal insights.",
        features: ["Autonomous AI support bot resolving repetitive inquiries", "Freddy Copilot drafts replies and summarizes long tickets", "Multilingual support across email, chat, and WhatsApp"],
        officialUrl: "https://www.freshworks.com/freddy-ai/",
        trending: false
    },
    {
        id: "zoho-zia",
        name: "Zoho Zia AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free CRM Edition / Standard plans",
        freeLimit: "Built into Zoho's ecosystem (CRM, Mail, Sheet, Writer) with free starter editions for small teams.",
        description: "Contextual AI assistant integrated across Zoho CRM, Zoho Mail, Zoho Sheet, and Zoho Desk.",
        features: ["Predicts CRM deal win probability and best time to contact leads", "Generates charts and cleans anomalies inside Zoho Sheet", "Drafts emails and summarizes tickets in Zoho Desk"],
        officialUrl: "https://www.zoho.com/zia/",
        trending: false
    },
    {
        id: "databricks-ai-bi",
        name: "Databricks AI/BI Genie",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Edition / Pay-As-You-Go",
        freeLimit: "Databricks Free Edition lets learners and analysts query data and build AI notebooks in the cloud.",
        description: "Conversational business intelligence assistant allowing teams to ask natural-language questions on lakehouse data.",
        features: ["Translates plain-English business questions into verified SQL and charts", "Learns company terminology and KPI definitions over time", "Enterprise data governance via Unity Catalog"],
        officialUrl: "https://www.databricks.com/product/ai-bi",
        trending: false
    },
    {
        id: "snowflake-cortex",
        name: "Snowflake Cortex AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free 30-Day Trial ($400 Credits)",
        freeLimit: "30-day free trial with $400 credits to run SQL-native LLM functions, Cortex Analyst, and RAG search.",
        description: "Fully managed AI layer inside Snowflake enabling SQL queries to summarize, translate, and chat with enterprise data.",
        features: ["Call LLMs directly inside standard SQL queries", "Cortex Analyst answers business metrics questions accurately", "Zero data movement—models run inside Snowflake security boundary"],
        officialUrl: "https://www.snowflake.com/en/data-cloud/cortex/",
        trending: false
    },
    {
        id: "thoughtspot-spotter",
        name: "ThoughtSpot Spotter",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free 14-Day Trial / Essentials",
        freeLimit: "14-day free trial of AI-powered self-service analytics and natural-language dashboarding.",
        description: "Agentic AI data analyst that lets business users drill into dashboards and ask follow-up data questions.",
        features: ["Conversational drill-down into live cloud data warehouses", "Automated anomaly detection and KPI alerts", "Embeddable AI analytics for SaaS products"],
        officialUrl: "https://www.thoughtspot.com",
        trending: false
    },
    {
        id: "hex-magic-ai",
        name: "Hex (Magic AI)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Community / Pro ~$24/mo",
        freeLimit: "Free Community plan includes collaborative Python + SQL notebooks and starter Magic AI data assistant.",
        description: "Collaborative data science and analytics workspace with Magic AI for SQL, Python, and interactive data apps.",
        features: ["Magic AI writes, debugs, and explains SQL and Python cells", "Turns notebooks into interactive, shareable data web apps", "Connects to Snowflake, BigQuery, Postgres, and CSVs"],
        officialUrl: "https://hex.tech",
        trending: false
    },
    {
        id: "deepnote-ai",
        name: "Deepnote AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Plan / Team ~$31/mo",
        freeLimit: "Free plan includes cloud Python/SQL notebooks, real-time collaboration, and built-in AI Copilot.",
        description: "Collaborative cloud data notebook where AI explores datasets, writes SQL/Python, and builds charts.",
        features: ["AI Copilot explores data and generates multi-step analysis blocks", "Real-time multiplayer notebook editing like Google Docs", "Instant no-code chart blocks and scheduled runs"],
        officialUrl: "https://deepnote.com",
        trending: false
    },
    {
        id: "observable-canvases",
        name: "Observable",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Starter / Pro plans",
        freeLimit: "Free tier lets analysts build interactive JavaScript/SQL data visualizations and dashboards.",
        description: "Interactive data visualization and dashboard platform powered by D3 and Plot with AI query helpers.",
        features: ["Interactive live data canvases and D3 visualizations", "Connects SQL databases, Parquet files, and REST APIs", "Fast static dashboard builds"],
        officialUrl: "https://observablehq.com",
        trending: false
    },

    // --- AI Image Generation, Photo & 3D Design (12) ---
    {
        id: "astria-ai",
        name: "Astria.ai",
        category: "AI Image Generation",
        hasFreePlan: false,
        pricingLabel: "Paid (Pay-Per-Fine-Tune from ~$1.50)",
        freeLimit: "Pay-as-you-go API and web studio for custom FLUX/SDXL LoRA fine-tuning, headshots, and virtual try-on.",
        description: "Developer-friendly custom AI image fine-tuning platform for consistent characters, products, and styles.",
        features: ["Fast custom LoRA training on faces, pets, or products", "Virtual try-on and face-preserving inpainting APIs", "Simple REST API for SaaS builders"],
        officialUrl: "https://www.astria.ai",
        trending: false
    },
    {
        id: "leap-ai-workflows",
        name: "Leap AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter ~$29/mo",
        freeLimit: "Free trial credits to run automated AI headshot, avatar, and image-generation workflows.",
        description: "No-code AI workflow platform specialized in automated image generation, headshots, and content pipelines.",
        features: ["Pre-built templates for AI headshots, logo variations, and SEO", "Visual workflow builder with API endpoints", "Integrates with Zapier, Make, and Bubble"],
        officialUrl: "https://www.tryleap.ai",
        trending: false
    },
    {
        id: "neural-love",
        name: "neural.love",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Starter ~$10/mo",
        freeLimit: "Free starter credits for AI image generation, photo colorization, portrait restoration, and uncropping.",
        description: "Browser-based AI art and media enhancement platform offering free generation and restoration tools.",
        features: ["AI art generator with public domain and style presets", "Old photo restoration, colorization, and 4x upscaling", "Encrypted private image generation mode"],
        officialUrl: "https://neural.love",
        trending: false
    },
    {
        id: "hotpot-ai",
        name: "Hotpot.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Paid Credits",
        freeLimit: "Free browser tools for AI photo restoration, background removal, app store graphics, and art generation.",
        description: "Suite of accessible browser-based AI image tools and App Store / Google Play screenshot templates.",
        features: ["Old photo scratch repair and face enhancement", "App Store and Google Play mockup generators", "AI art, headshot, and colorization tools"],
        officialUrl: "https://hotpot.ai",
        trending: false
    },
    {
        id: "deepdream-generator",
        name: "Deep Dream Generator",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Advanced ~$19/mo",
        freeLimit: "Free daily energy points for text-to-image, style transfer, and deep-dream artistic filters.",
        description: "Creative AI art community and image generator offering photorealistic, artistic, and style-transfer modes.",
        features: ["Blends base photos with famous painting textures", "Text-to-image and image-to-image remixing", "Active artist gallery and prompt sharing"],
        officialUrl: "https://deepdreamgenerator.com",
        trending: false
    },
    {
        id: "artguru-ai",
        name: "Artguru AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Pro ~$9.99/mo",
        freeLimit: "Free daily credits for AI avatar generation, photo enhancement, and object removal.",
        description: "Online AI art and portrait generator creating stylized avatars, headshots, and enhanced photos.",
        features: ["Daily free generation credits", "AI photo enhancer and background remover", "Web and iOS apps"],
        officialUrl: "https://www.artguru.ai",
        trending: false
    },
    {
        id: "insmind-ai",
        name: "insMind",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9.99/mo",
        freeLimit: "Free browser tools for AI background removal, AI shadows, magic eraser, and image expander.",
        description: "All-in-one AI e-commerce photo editor designed for product sellers and social marketers.",
        features: ["1-click background remover and realistic AI drop shadows", "AI Image Expander and Magic Eraser", "Batch product photo resizing for marketplaces"],
        officialUrl: "https://www.insmind.com",
        trending: false
    },
    {
        id: "pixelbin-spyne",
        name: "Spyne AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Paid plans",
        freeLimit: "Free trial on mobile and web for automated car dealership and e-commerce studio photography.",
        description: "Enterprise AI visual merchandising studio transforming smartphone photos of cars and products into studio shots.",
        features: ["360-degree virtual studio spin for automotive dealerships", "Automated background replacement and floor reflections", "iOS, Android, and API integrations"],
        officialUrl: "https://www.spyne.ai",
        trending: false
    },
    {
        id: "polycam-ai",
        name: "Polycam",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$14.99/mo",
        freeLimit: "Free iOS, Android, and Web 3D scanner with LiDAR, photogrammetry, and AI 3D texture generation.",
        description: "Leading 3D capture and Gaussian splatting app turning phone photos into downloadable 3D models.",
        features: ["3D Gaussian Splatting and LiDAR room floor-plan capture", "AI seamless PBR texture generator from text", "Exports OBJ, GLTF, FBX, USDZ, and STL"],
        officialUrl: "https://poly.cam",
        trending: false
    },
    {
        id: "lumalabs-interactive-scenes",
        name: "Luma Interactive Scenes (Gaussian Splatting)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free iOS and Web tool to turn smartphone videos into photorealistic 3D Gaussian Splat environments.",
        description: "3D capture platform turning real-world video scans into interactive, web-embeddable 3D scenes.",
        features: ["Captures photorealistic reflections and 3D environments from video", "Embed interactive 3D scenes on websites or Unreal Engine", "Free on iOS and Web"],
        officialUrl: "https://lumalabs.ai/interactive-scenes",
        trending: false
    },
    {
        id: "sloyd-ai",
        name: "Sloyd.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Plus ~$15/mo",
        freeLimit: "Free tier lets game developers generate customizable parametric 3D props and weapons in browser.",
        description: "Parametric AI 3D model generator built for game developers needing clean, UV-unwrapped low-poly assets.",
        features: ["Generates clean game-ready topology with sliders to customize parts", "Automatic UV mapping and LODs", "Exports GLB and OBJ for Unity, Unreal, and Godot"],
        officialUrl: "https://www.sloyd.ai",
        trending: false
    },
    {
        id: "logoai-com",
        name: "LogoAI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / One-Time ~$29+",
        freeLimit: "Free unlimited logo design generation and previewing; one-time fee for full brand center files.",
        description: "AI logo maker and brand identity automation platform generating matching stationery and social kits.",
        features: ["Smart layout engine aligns icons, fonts, and brand colors", "Animated logo reveal videos included", "Vector SVG, EPS, PDF, and PNG exports"],
        officialUrl: "https://www.logoai.com",
        trending: false
    },

    // --- AI Video, Audio, Coding, Writing & Productivity (24) ---
    {
        id: "wondershare-virbo",
        name: "Wondershare Virbo",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Essential ~$19.90/mo",
        freeLimit: "Free trial lets you generate talking AI avatar videos, talking photos, and translated clips.",
        description: "Cross-platform AI avatar video generator and video translator for marketing and social media.",
        features: ["300+ realistic AI avatars and 400+ voices", "AI Video Translator with lip-sync across 80+ languages", "Web, Windows, iOS, and Android apps"],
        officialUrl: "https://virbo.wondershare.com",
        trending: false
    },
    {
        id: "zeemo-ai",
        name: "Zeemo",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro ~$6.67/mo",
        freeLimit: "Free trial on web and mobile for auto-generating dynamic captions and bilingual subtitles.",
        description: "AI video captioning and translation app popular with short-form creators on Reels, Shorts, and TikTok.",
        features: ["95+ language speech recognition and bilingual subtitle translation", "Trendy animated caption templates and emoji highlights", "Web, iOS, and Android apps"],
        officialUrl: "https://zeemo.ai",
        trending: false
    },
    {
        id: "blink-captions",
        name: "Blink Captions by Voila",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro ~$9.99/mo",
        freeLimit: "Free mobile and web trial with AI teleprompter, auto-captions, and AI script writer.",
        description: "All-in-one talking-head video app combining an AI scriptwriter, teleprompter, and animated captions.",
        features: ["Voice-synced teleprompter scrolls as you speak", "Automatic animated captions and title overlays", "iOS, Android, and Web apps"],
        officialUrl: "https://www.blinkcaptions.com",
        trending: false
    },
    {
        id: "bigvu-teleprompter",
        name: "BIGVU",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Starter ~$14/mo",
        freeLimit: "Free plan includes mobile/web teleprompter, AI script writer, and basic auto-captions.",
        description: "AI teleprompter and video studio for creators, realtors, and educators recording talking-head videos.",
        features: ["AI Magic Writer drafts talking-head scripts in seconds", "Floating teleprompter with automatic captions and eye-contact fix", "Direct multi-channel social publishing"],
        officialUrl: "https://bigvu.tv",
        trending: false
    },
    {
        id: "veed-clean-audio-acoustics",
        name: "Supertone Clear",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Trial / One-Time ~$99",
        freeLimit: "Free trial VST plugin for real-time vocal isolation, de-reverb, and background noise removal.",
        description: "Real-time AI voice isolation plugin with separate Ambience, Voice, and Voice Reverb knobs.",
        features: ["Three simple knobs: Ambience, Voice, and Voice Reverb", "Ultra-low latency for live streaming and DAW post-production", "VST3, AU, and AAX plugin formats"],
        officialUrl: "https://product.supertone.ai/clear",
        trending: false
    },
    {
        id: "waves-clarity-vx",
        name: "Waves Clarity Vx",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Demo / One-Time ~$39.99",
        freeLimit: "Free demo available; single-knob neural network vocal cleanup plugin for DAWs and video editors.",
        description: "Neural-network audio plugin that isolates vocals cleanly from noisy recordings with a single dial.",
        features: ["Single-knob neural vocal isolation with zero phase artifacts", "Works in Premiere Pro, DaVinci Resolve, Logic, and Ableton", "Affordable one-time license"],
        officialUrl: "https://www.waves.com/plugins/clarity-vx",
        trending: false
    },
    {
        id: "lalal-voice-cleaner",
        name: "Audo Studio",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free (20 Mins/Mo) / Creator ~$12/mo",
        freeLimit: "Free plan cleans up to 20 minutes of audio per month with 1-click noise removal and auto-volume.",
        description: "One-click browser audio cleaner that removes background noise, echoes, and uneven volume levels.",
        features: ["One-click background noise and room echo removal", "Automatic volume leveling for YouTube and podcasts", "20 free minutes every month"],
        officialUrl: "https://www.audo.ai",
        trending: false
    },
    {
        id: "rvc-retrieval-voice",
        name: "RVC (Retrieval-based Voice Conversion)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source local AI voice conversion and singing voice training framework on GitHub.",
        description: "Open-source AI voice conversion engine capable of training custom voice models locally in minutes.",
        features: ["Trains custom voice models from ~10 minutes of clean audio", "Preserves original singing pitch, vibrato, and emotion", "100% free and offline on Windows and Linux"],
        officialUrl: "https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI",
        trending: false
    },
    {
        id: "gitpod-ona",
        name: "Ona (formerly Gitpod)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier (50 Hrs/Mo) / Pro plans",
        freeLimit: "Free tier includes 50 hours/month of cloud development environments with AI coding agents.",
        description: "Cloud development environment and autonomous software engineering platform connected to GitHub.",
        features: ["Instant cloud dev containers spun up from any GitHub repo", "Autonomous AI agents execute tasks in isolated sandboxes", "Works with VS Code, JetBrains, and browser IDEs"],
        officialUrl: "https://ona.com",
        trending: false
    },
    {
        id: "github-codespaces",
        name: "GitHub Codespaces",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (60 Hrs/Mo) / Pay-As-You-Go",
        freeLimit: "Every free GitHub account includes 120 core-hours (60 hours on 2-core VM) and 15GB storage per month.",
        description: "Instant cloud-hosted VS Code development environments built directly into every GitHub repository.",
        features: ["60 free hours/month for personal GitHub accounts", "Full VS Code + terminal + GitHub Copilot in any browser", "Pre-configured devcontainers for instant onboarding"],
        officialUrl: "https://github.com/features/codespaces",
        trending: false
    },
    {
        id: "idx-firebase-studio",
        name: "Firebase Studio (formerly Project IDX)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free cloud AI workspace by Google with App Prototyping agent, Android/Web emulators, and Gemini.",
        description: "Google's agentic cloud IDE for building, testing, and deploying full-stack web and mobile apps.",
        features: ["App Prototyping agent builds full-stack Next.js/React apps from prompts", "Built-in Android and Web previews in browser", "One-click deployment to Firebase App Hosting"],
        officialUrl: "https://firebase.studio",
        trending: false
    },
    {
        id: "appwrite-ai",
        name: "Appwrite",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$15/mo",
        freeLimit: "Free Cloud tier includes auth, databases, file storage, serverless functions, and static site hosting.",
        description: "Open-source backend-as-a-service platform popular for AI-built web and Flutter mobile apps.",
        features: ["Built-in auth, databases, storage, and static site hosting", "100% open-source self-hosted or managed cloud", "SDKs for React, Next.js, Flutter, iOS, and Android"],
        officialUrl: "https://appwrite.io",
        trending: false
    },
    {
        id: "upstash-vector-redis",
        name: "Upstash (Serverless Redis & Vector)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pay-As-You-Go",
        freeLimit: "Free tier includes serverless Redis, Vector database for RAG, and QStash workflows.",
        description: "Serverless data platform providing HTTP-based Redis, Vector search, and rate-limiting for AI apps.",
        features: ["Serverless Vector DB with built-in embedding models", "Sub-millisecond Redis caching and LLM rate limiting", "Generous free tier with zero idle server costs"],
        officialUrl: "https://upstash.com",
        trending: false
    },
    {
        id: "trigger-dev",
        name: "Trigger.dev",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Hobby ~$10/mo",
        freeLimit: "Free tier lets developers run long-running background AI jobs and workflows in TypeScript without timeouts.",
        description: "Open-source background job framework for running long AI agent pipelines without serverless timeouts.",
        features: ["No 10-second serverless timeout limits for multi-step AI tasks", "Automatic retries, concurrency queues, and live logs", "Open-source self-hostable or managed cloud"],
        officialUrl: "https://trigger.dev",
        trending: false
    },
    {
        id: "inngest",
        name: "Inngest",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free (50,000 Executions/Mo) / Pro ~$75/mo",
        freeLimit: "Free plan includes 50,000 step executions per month for durable AI workflows and background queues.",
        description: "Event-driven durable workflow engine for orchestrating multi-step LLM calls, retries, and human approvals.",
        features: ["Durable step functions resume safely if an LLM API fails", "Built-in AgentKit for multi-agent orchestration in TypeScript", "50,000 free executions every month"],
        officialUrl: "https://www.inngest.com",
        trending: false
    },
    {
        id: "prowritingaid",
        name: "ProWritingAid",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$10/mo",
        freeLimit: "Free plan includes grammar/style checks (up to 500 words at a time) and 3 daily AI Sparks rewrites.",
        description: "In-depth style editor and manuscript critique tool built for authors, bloggers, and business writers.",
        features: ["25+ detailed writing reports (pacing, dialogue, sticky sentences)", "Critique feature gives structural feedback on stories and essays", "Integrates with Scrivener, Word, Google Docs, and Chrome"],
        officialUrl: "https://prowritingaid.com",
        trending: false
    },
    {
        id: "hemingway-editor-plus",
        name: "Hemingway Editor Plus",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free Web Editor / Plus ~$10/mo",
        freeLimit: "Classic readability highlighter is 100% free on web; Plus adds AI sentence simplification.",
        description: "Clarity-focused writing editor that highlights passive voice, complex sentences, and reading grade level.",
        features: ["Color-coded highlights spot hard-to-read sentences instantly", "AI rewrite fixes passive voice and wordy paragraphs", "Shows live readability grade score"],
        officialUrl: "https://hemingwayapp.com",
        trending: false
    },
    {
        id: "languagetool",
        name: "LanguageTool",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$4.99/mo",
        freeLimit: "Free browser extension and editor checks grammar and spelling across 30+ languages.",
        description: "Multilingual AI grammar, punctuation, and style checker supporting English, German, Spanish, French, and more.",
        features: ["Supports 30+ languages and regional dialects (US/UK/AU)", "AI sentence paraphrasing and tone adjustment", "Extensions for Chrome, Edge, Firefox, Word, and Google Docs"],
        officialUrl: "https://languagetool.org",
        trending: false
    },
    {
        id: "sapling-ai",
        name: "Sapling AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$25/mo",
        freeLimit: "Free browser extension and web AI content detector + grammar checker for customer-facing teams.",
        description: "AI writing assistant and free AI text detector built for support, sales, and writing teams.",
        features: ["Free web AI content detector and sentence autocomplete", "Real-time grammar and tone suggestions inside CRM and email", "Macro snippet library for fast support replies"],
        officialUrl: "https://sapling.ai",
        trending: false
    },
    {
        id: "taskade-ai",
        name: "Taskade AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$8/mo",
        freeLimit: "Free forever plan includes custom AI agents, mind maps, task lists, and monthly AI credits.",
        description: "Collaborative AI workspace combining custom autonomous agents, mind maps, and project workflows.",
        features: ["Build custom AI agents that research, summarize, and update tasks", "Switch any project between List, Board, Mind Map, and Calendar views", "Web, Mac, Windows, iOS, and Android apps"],
        officialUrl: "https://www.taskade.com",
        trending: false
    },
    {
        id: "mem-ai",
        name: "Mem.ai",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Pro ~$8.33/mo",
        freeLimit: "Free trial of self-organizing AI notes app that automatically surfaces related notes as you write.",
        description: "Self-organizing AI note-taking app that links notes automatically without manual folders.",
        features: ["Mem Chat answers questions across all your saved notes", "Automatically surfaces related past notes while you type", "Voice-to-note transcription on mobile"],
        officialUrl: "https://get.mem.ai",
        trending: false
    },
    {
        id: "anytype",
        name: "Anytype",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "100% Free (Local-First Open Source)",
        freeLimit: "Free open-source, end-to-end encrypted offline Notion alternative with local peer-to-peer sync.",
        description: "Local-first, encrypted knowledge base and workspace combining docs, databases, and visual graphs.",
        features: ["100% offline-capable with end-to-end encryption", "No vendor lock-in—your data stays on your device", "Available on Mac, Windows, Linux, iOS, and Android"],
        officialUrl: "https://anytype.io",
        trending: false
    },
    {
        id: "affine-pro",
        name: "AFFiNE",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (Open Source) / Pro ~$6.75/mo",
        freeLimit: "Free open-source workspace combining Notion-style docs with Miro-style infinite whiteboards.",
        description: "Open-source all-in-one workspace merging structured documents, databases, and infinite canvas whiteboards.",
        features: ["Switch any page seamlessly between Doc mode and Edgeless whiteboard", "Built-in AI writing, mind-map, and presentation generator", "Open-source local-first desktop and web apps"],
        officialUrl: "https://affine.pro",
        trending: false
    },
    {
        id: "miro-ai",
        name: "Miro AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (3 Editable Boards) / Starter ~$8/mo",
        freeLimit: "Free plan includes 3 editable infinite whiteboards and starter Miro AI credits for mind maps & sticky notes.",
        description: "Collaborative visual whiteboard platform with Miro AI to generate mind maps, flowcharts, and PRD briefs.",
        features: ["Clusters hundreds of sticky notes by theme in 1 click", "Generates mind maps, sequence diagrams, and user stories", "Turns rough whiteboard frames into structured documents"],
        officialUrl: "https://miro.com/ai/",
        trending: false
    }
);

// Refresh UI with 956+ verified tools!
const batch18Badge = document.getElementById("totalToolsBadge");
if (batch18Badge) batch18Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d+\+?\b/, `${AI_TOOLS.length}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== GRAND FINALE BATCH 19 (CLEANED & VERIFIED): 50 NEW AI TOOLS (Tools #957 to #1,006) =====
AI_TOOLS.push(
    // --- AI Chatbots, Agents, Search & Research (14) ---
    {
        id: "cohere-coral-command",
        name: "Cohere Coral & Command",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Enterprise plans",
        freeLimit: "Free developer trial playground and API credits for Command A reasoning and enterprise RAG chat.",
        description: "Enterprise-focused LLM and RAG platform with grounded citations and multilingual business search.",
        features: ["Grounded multi-source citations for enterprise documents", "Strong multilingual support across 23 business languages", "Embeddable vector search and rerank models"],
        officialUrl: "https://cohere.com",
        trending: false
    },
    {
        id: "groq-chat-console",
        name: "GroqCloud Playground",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Developer Tier",
        freeLimit: "Free tier runs Llama, Qwen, Gemma, and Whisper models at ultra-low latency on LPU hardware.",
        description: "Ultra-fast AI inference cloud delivering near-instant responses for open-weights LLMs and Whisper audio.",
        features: ["Sub-second token generation powered by custom LPU chips", "Free web chat playground and OpenAI-compatible API", "Ultra-fast Whisper speech-to-text endpoint"],
        officialUrl: "https://console.groq.com",
        trending: false
    },
    {
        id: "together-ai-playground",
        name: "Together AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Starter Credits / Pay-As-You-Go",
        freeLimit: "Free trial credits to run 200+ open-source chat, coding, vision, and FLUX image models.",
        description: "Cloud inference and fine-tuning platform hosting 200+ leading open-weights AI models.",
        features: ["Run DeepSeek, Llama, Qwen, Mistral, and FLUX via unified API", "Browser chat and image generation playground", "Custom model fine-tuning and dedicated endpoints"],
        officialUrl: "https://www.together.ai",
        trending: false
    },
    {
        id: "openrouter-ai",
        name: "OpenRouter",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Models Available / Pay-As-You-Go",
        freeLimit: "Includes dozens of completely free LLM endpoints alongside unified access to 300+ models.",
        description: "Unified AI model router giving one API key and web chat for OpenAI, Anthropic, Google, DeepSeek, and free models.",
        features: ["300+ models through a single OpenAI-compatible API", "Dedicated ':free' model endpoints with zero cost", "Automatic fallback routing and usage analytics"],
        officialUrl: "https://openrouter.ai",
        trending: false
    },
    {
        id: "chathub-all-in-one",
        name: "ChatHub",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$15/mo",
        freeLimit: "Free Chrome extension and web app to compare 2 AI chatbots side-by-side simultaneously.",
        description: "Multi-chatbot client allowing you to send one prompt to ChatGPT, Claude, Gemini, and DeepSeek side-by-side.",
        features: ["Compare up to 6 AI models side-by-side in real time", "Supports web logins and custom API keys", "Built-in prompt library and webpage summarizer"],
        officialUrl: "https://chathub.gg",
        trending: false
    },
    {
        id: "t3-chat",
        name: "T3 Chat",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Pro ~$8/mo",
        freeLimit: "Free tier lets you chat with fast open and frontier models with instant thread branching.",
        description: "Ultra-fast, keyboard-friendly multi-model AI chat interface built for developers and power users.",
        features: ["Switch models mid-conversation and branch chat threads", "Fast streaming UI with code syntax highlighting", "Affordable all-in-one multi-model subscription"],
        officialUrl: "https://t3.chat",
        trending: false
    },
    {
        id: "kagi-assistant",
        name: "Kagi Assistant",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Trial (100 Searches) / Starter ~$5/mo",
        freeLimit: "Free 100-search trial; ad-free privacy search engine with multi-model AI Assistant and FastGPT.",
        description: "Ad-free, privacy-respecting search engine paired with multi-model AI research and page summarization.",
        features: ["Zero ads, zero tracking, and customizable domain rankings", "Universal Summarizer condenses articles, PDFs, and videos", "Access Claude, GPT, Gemini, and Mistral in one privacy-first UI"],
        officialUrl: "https://kagi.com",
        trending: false
    },
    {
        id: "andi-search",
        name: "Andi Search",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free, ad-free conversational AI search engine with zero login required.",
        description: "Privacy-first AI search assistant that presents clean visual answer cards instead of cluttered ad links.",
        features: ["Ad-free and anonymous—does not track search history", "Clean visual summary cards with direct source links", "Zero signup required"],
        officialUrl: "https://andisearch.com",
        trending: false
    },
    {
        id: "komo-ai",
        name: "Komo AI",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$15/mo",
        freeLimit: "Free fast AI search and mind-map research tool with no account needed for initial queries.",
        description: "Fast, private AI search engine offering Chat, Explore, and Search modes without ad clutter.",
        features: ["Instant concise summaries with cited web sources", "Explore mode surfaces community discussions and insights", "Clean, distraction-free interface"],
        officialUrl: "https://komo.ai",
        trending: false
    },
    {
        id: "dify-cloud-rag",
        name: "Ragie",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Developer plans",
        freeLimit: "Free developer tier for managed RAG-as-a-Service connecting Google Drive, Notion, and PDFs.",
        description: "Fully managed Retrieval-Augmented Generation (RAG) API handling chunking, hybrid search, and reranking.",
        features: ["Pre-built connectors for Google Drive, Notion, Confluence, and S3", "Multimodal parsing for complex tables, charts, and PDFs", "Simple REST API for grounding AI agents"],
        officialUrl: "https://www.ragie.ai",
        trending: false
    },
    {
        id: "vectara",
        name: "Vectara",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free Growth Tier / Enterprise",
        freeLimit: "Free developer tier includes 50MB index storage and 15,000 monthly RAG queries with hallucination scoring.",
        description: "Trusted RAG platform featuring built-in Factual Consistency Score to detect and prevent LLM hallucinations.",
        features: ["Real-time Factual Consistency Score grades answer accuracy", "Hybrid semantic + keyword retrieval with citations", "Free starter tier for prototyping"],
        officialUrl: "https://www.vectara.com",
        trending: false
    },
    {
        id: "docling-ibm",
        name: "Docling (IBM Open Source)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free MIT-licensed Python library that converts complex PDFs, DOCX, and PPTX into clean LLM Markdown/JSON.",
        description: "Open-source document parsing toolkit engineered to extract tables, formulas, and reading order for AI.",
        features: ["Accurately parses multi-column PDFs, tables, and math formulas", "Runs locally on CPU/GPU with OCR support", "Native integrations with LangChain, LlamaIndex, and Haystack"],
        officialUrl: "https://github.com/docling-project/docling",
        trending: false
    },
    {
        id: "marker-pdf",
        name: "Marker (PDF to Markdown)",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source high-speed PDF-to-Markdown converter preserving tables, code blocks, and LaTeX equations.",
        description: "Fast open-source deep-learning pipeline converting scientific PDFs and books into clean Markdown.",
        features: ["Converts complex PDFs into clean Markdown, JSON, or HTML", "Preserves LaTeX math equations, tables, and code blocks", "Runs locally on GPU, CPU, or Apple Silicon"],
        officialUrl: "https://github.com/VikParuchuri/marker",
        trending: false
    },
    {
        id: "wolfram-alpha-ai",
        name: "Wolfram|Alpha",
        category: "AI Chatbots",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$5/mo",
        freeLimit: "Free computational knowledge engine for step-by-step math, physics, chemistry, and data queries.",
        description: "Computational intelligence engine providing exact mathematical, scientific, and statistical answers.",
        features: ["Exact symbolic calculus, algebra, and differential equation solver", "Curated scientific, financial, and geographic datasets", "Official plugin/tool used by ChatGPT for exact math"],
        officialUrl: "https://www.wolframalpha.com",
        trending: false
    },

    // --- AI Image Generation, Photo & Design (12) ---
    {
        id: "bing-image-creator",
        name: "Microsoft Bing Image Creator",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free",
        freeLimit: "Free AI image generation powered by DALL-E 3 and MAI models with a standard Microsoft account.",
        description: "Free web and mobile AI image generator integrated into Bing Search and Microsoft Copilot.",
        features: ["Free high-quality image generation with daily fast boosts", "No complex settings—just type a natural prompt", "Accessible on Web and Bing mobile app"],
        officialUrl: "https://www.bing.com/images/create",
        trending: false
    },
    {
        id: "meta-ai-imagine",
        name: "Meta AI Imagine",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Completely free real-time AI image generation and animation on web, WhatsApp, and Instagram.",
        description: "Free AI image and animation studio by Meta that updates previews live as you type each word.",
        features: ["Real-time image updates as you type your prompt", "One-click 'Animate' turns generated images into short loops", "Free on meta.ai, WhatsApp, and Instagram"],
        officialUrl: "https://www.meta.ai",
        trending: false
    },
    {
        id: "getimg-ai",
        name: "getimg.ai",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free / Basic ~$12/mo",
        freeLimit: "Free tier includes starter credits to generate images, outpaint on canvas, and train custom models.",
        description: "All-in-one browser AI creative suite featuring FLUX/SDXL generation, AI Canvas, and video tools.",
        features: ["Infinite AI Canvas for outpainting and inpainting", "Train custom DreamBooth character or style models", "Image-to-video and real-time generator"],
        officialUrl: "https://getimg.ai",
        trending: false
    },
    {
        id: "tensor-art",
        name: "Tensor.Art",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (50 Daily Credits) / Pro ~$9.90/mo",
        freeLimit: "Free plan includes 50 daily credits to run thousands of FLUX, SDXL, and ControlNet models online.",
        description: "Online AI model hosting and image generation platform with free daily credits and ComfyUI workflows.",
        features: ["50 free resetting generation credits every day", "Thousands of community checkpoints, LoRAs, and ControlNets", "Built-in upscaler, face detailer, and background remover"],
        officialUrl: "https://tensor.art",
        trending: false
    },
    {
        id: "liblib-shakker-clipdrop-relight",
        name: "IC-Light (Relight AI)",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source AI relighting model runnable on Hugging Face or ComfyUI to change portrait/product lighting.",
        description: "Open-source illumination control model that seamlessly relights portraits and products to match any scene.",
        features: ["Adds realistic studio rim lights, sunset glow, or neon lighting", "Preserves exact subject identity while matching new backgrounds", "100% free open-source model"],
        officialUrl: "https://github.com/lllyasviel/IC-Light",
        trending: false
    },
    {
        id: "bria-ai",
        name: "BRIA AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Enterprise API",
        freeLimit: "Free trial credits for commercially licensed AI background generation, object removal, and product shots.",
        description: "Enterprise visual generative AI trained exclusively on 100% licensed datasets for copyright safety.",
        features: ["100% licensed training data with full IP indemnification", "APIs for background removal, generative fill, and product staging", "Available on web, Figma, and AWS/Azure"],
        officialUrl: "https://bria.ai",
        trending: false
    },
    {
        id: "letsenhance-io",
        name: "Let's Enhance",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free (10 Credits) / Starter ~$9/mo",
        freeLimit: "Free signup grants 10 credits to upscale images up to 16x for print and e-commerce.",
        description: "AI photo upscaler and lighting enhancer built to make low-res images crisp enough for large prints.",
        features: ["Upscales images up to 16x without blur or pixelation", "Smart Enhance fixes lighting, color tone, and JPEG artifacts", "Batch processing for real estate and e-commerce"],
        officialUrl: "https://letsenhance.io",
        trending: false
    },
    {
        id: "vanceai",
        name: "VanceAI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Paid Credits",
        freeLimit: "Free online previews for AI image upscaling, denoising, sharpening, and old photo restoration.",
        description: "Browser and desktop AI photo enhancement suite specializing in sharpening, denoising, and restoration.",
        features: ["AI Image Upscaler, Denoiser, and Motion-Blur Sharpener", "Old photo scratch repair and face restoration", "Web tools and Windows desktop software"],
        officialUrl: "https://vanceai.com",
        trending: false
    },
    {
        id: "vectorizer-ai",
        name: "Vectorizer.AI",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / Web ~$9.99/mo",
        freeLimit: "Free full-resolution preview in browser converting PNG/JPG logos into clean geometric SVG vectors.",
        description: "Deep-learning raster-to-vector converter that traces pixel logos and illustrations into crisp SVG curves.",
        features: ["Produces clean Bezier curves and sharp corners automatically", "Exports SVG, PDF, EPS, DXF, and PNG", "Full-color multi-layer vector tracing"],
        officialUrl: "https://vectorizer.ai",
        trending: false
    },
    {
        id: "recraft-vectorize-svg-io",
        name: "SVG.io",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Starter plans",
        freeLimit: "Free starter credits to generate scalable SVG icons and illustrations directly from text prompts.",
        description: "Text-to-SVG generator creating clean, scalable vector graphics for web designers and developers.",
        features: ["Generates editable SVG code and downloadable vector files", "Clean flat, line-art, and emblem icon styles", "Ready for websites, mobile apps, and Figma"],
        officialUrl: "https://svg.io",
        trending: false
    },
    {
        id: "looka-logo",
        name: "Looka",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / One-Time ~$20+",
        freeLimit: "Free unlimited logo generation and brand kit previews; one-time purchase for high-res vector files.",
        description: "AI logo maker and Brand Kit builder generating logos, business cards, and social templates.",
        features: ["Interactive logo customization with instant live previews", "300+ branded templates for social media, invoices, and cards", "SVG, EPS, PDF, and transparent PNG files"],
        officialUrl: "https://looka.com",
        trending: false
    },
    {
        id: "brandmark-io",
        name: "Brandmark",
        category: "AI Image Generation",
        hasFreePlan: true,
        pricingLabel: "Free Preview / One-Time ~$25+",
        freeLimit: "Free AI logo ideation and color palette previews; one-time license for full source files.",
        description: "AI brand identity generator creating minimalist logos, typography pairings, and brand guidelines.",
        features: ["Generates clean, modern minimalist brand marks", "Includes free AI color wheel and font pairing tools", "One-time purchase with full commercial rights"],
        officialUrl: "https://brandmark.io",
        trending: false
    },

    // --- AI Video, Audio, Coding, Writing & Productivity (24) ---
    {
        id: "wan-video-alibaba",
        name: "Wan 2.1 (Alibaba Open Video AI)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source / Web)",
        freeLimit: "Free open-weights video generation model runnable locally or free on Hugging Face and Qwen.",
        description: "Top-ranked open-source AI video generation model supporting text-to-video, image-to-video, and video editing.",
        features: ["Generates smooth 720p video with realistic physics and text", "Runs even on consumer GPUs (1.3B lightweight variant)", "Apache 2.0 open-source license"],
        officialUrl: "https://wan.video",
        trending: false
    },
    {
        id: "ltx-studio-lightricks",
        name: "LTX Studio (by Lightricks)",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Tier / Lite ~$12/mo",
        freeLimit: "Free plan includes monthly compute credits to turn scripts into multi-shot storyboards and AI videos.",
        description: "End-to-end AI filmmaking workspace controlling storyboards, character consistency, camera angles, and sound.",
        features: ["Generates complete multi-shot storyboards from a script", "Consistent characters, outfits, and locations across scenes", "Built-in voiceovers, music, and sound effects"],
        officialUrl: "https://ltx.studio",
        trending: false
    },
    {
        id: "kaiber-superstudio",
        name: "Kaiber Superstudio",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Trial / Creator ~$15/mo",
        freeLimit: "Free trial credits for audio-reactive music videos, style transfer, and canvas video generation.",
        description: "AI creative studio famous for audio-reactive music visualizers and stylized animation.",
        features: ["Audio-reactive video generation synced to music beats", "Infinite canvas combining multiple image and video models", "Popular with musicians and visual artists"],
        officialUrl: "https://kaiber.ai",
        trending: false
    },
    {
        id: "domoai",
        name: "DomoAI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Credits / Basic ~$9.99/mo",
        freeLimit: "Free starter credits to transform real videos into anime, comic, and 3D cartoon styles.",
        description: "AI video-to-video stylization and character animation platform for creators and animators.",
        features: ["Restyles live-action footage into 30+ anime and illustration styles", "Animates still character art using reference dance/action videos", "Talking avatar and image-to-video tools"],
        officialUrl: "https://domoai.app",
        trending: false
    },
    {
        id: "vigil-viggle-ai",
        name: "Viggle AI",
        category: "AI Video Generation",
        hasFreePlan: true,
        pricingLabel: "Free Daily Credits / Pro ~$9.99/mo",
        freeLimit: "Free daily credits to animate any character image using controllable motion templates.",
        description: "Controllable AI character animation platform that puts any character photo into dance, sports, or meme videos.",
        features: ["Mix any character photo with motion templates or reference videos", "Green-screen background option for easy compositing", "Web, iOS, and Discord apps"],
        officialUrl: "https://viggle.ai",
        trending: false
    },
    {
        id: "riffusion-producer-ai",
        name: "Riffusion (Producer.ai)",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Pro plans",
        freeLimit: "Free browser AI music studio for generating songs, vocals, instrumentals, and track remixes.",
        description: "Interactive AI music creation platform where you generate, remix, and customize full tracks in real time.",
        features: ["Generates full songs with vocals and custom lyrics", "Cover, extend, and swap instruments on existing tracks", "Fast browser workstation"],
        officialUrl: "https://www.riffusion.com",
        trending: false
    },
    {
        id: "beatoven-ai",
        name: "Beatoven.ai",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Unlimited Previews / Starter ~$6/mo",
        freeLimit: "Free unlimited music generation and previews; paid plans unlock royalty-free MP3/WAV downloads.",
        description: "AI background music composer built for YouTube creators, podcasters, and indie game developers.",
        features: ["Customizable mood changes across video timeline cuts", "100% royalty-free perpetual license with YouTube Content ID clearance", "Multi-track stem downloads"],
        officialUrl: "https://www.beatoven.ai",
        trending: false
    },
    {
        id: "boomy-music",
        name: "Boomy",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free / Creator ~$9.99/mo",
        freeLimit: "Free tier lets you create original songs in seconds and add custom vocals.",
        description: "Instant AI song maker that lets beginners compose tracks and release them to streaming platforms.",
        features: ["Generates full instrumental tracks in seconds", "Add custom vocal recordings with auto-mixing", "Built-in distribution to Spotify, Apple Music, and TikTok"],
        officialUrl: "https://boomy.com",
        trending: false
    },
    {
        id: "cleanvoice-ai",
        name: "Cleanvoice AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Trial (30 Mins) / Pay-As-You-Go ~$11",
        freeLimit: "Free 30-minute trial to remove filler words, mouth sounds, and long silences from podcasts.",
        description: "Automated AI podcast editor that removes 'ums', 'ahs', stuttering, and mouth clicks in 15+ languages.",
        features: ["Removes filler words, breath sounds, and dead air automatically", "Supports 15+ languages and accents", "Exports clean timelines to Premiere, Audition, and DaVinci"],
        officialUrl: "https://cleanvoice.ai",
        trending: false
    },
    {
        id: "resemble-ai",
        name: "Resemble AI",
        category: "AI Audio & Music",
        hasFreePlan: true,
        pricingLabel: "Free Deepfake Detector / Creator ~$9/mo",
        freeLimit: "Free AI audio deepfake detector tool plus starter voice cloning and speech-to-speech credits.",
        description: "Enterprise AI voice cloning, speech-to-speech, and audio deepfake detection platform.",
        features: ["Rapid voice cloning from short audio samples", "Detect-2B deepfake audio detector verifies voice authenticity", "Supports 100+ languages and real-time API"],
        officialUrl: "https://www.resemble.ai",
        trending: false
    },
    {
        id: "goose-block-agent",
        name: "Goose (by Block Open Source)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free (Open Source)",
        freeLimit: "Free open-source local AI developer agent with desktop app and CLI supporting MCP servers.",
        description: "Extensible open-source AI agent by Block that writes code, executes commands, and connects to MCP tools.",
        features: ["Desktop app and CLI for autonomous coding and system tasks", "Native Model Context Protocol (MCP) extension support", "Works with Claude, OpenAI, Gemini, DeepSeek, and Ollama"],
        officialUrl: "https://block.github.io/goose/",
        trending: false
    },
    {
        id: "amp-sourcegraph",
        name: "Amp (by Sourcegraph)",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free Ad-Supported Tier / Pay-As-You-Go",
        freeLimit: "Free tier available for frontier agentic coding inside VS Code, Cursor, and CLI.",
        description: "Agentic coding tool by Sourcegraph designed for deep codebase refactoring and autonomous execution.",
        features: ["Works in VS Code, Cursor, Windsurf, and terminal CLI", "Sub-agents and parallel tool execution for large tasks", "Team thread sharing for collaborative debugging"],
        officialUrl: "https://ampcode.com",
        trending: false
    },
    {
        id: "cody-sourcegraph",
        name: "Sourcegraph Cody",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$9/mo",
        freeLimit: "Free plan includes autocomplete, codebase chat, and custom prompts across VS Code and JetBrains.",
        description: "AI coding assistant powered by Sourcegraph's code graph to understand multi-repo dependencies.",
        features: ["Deep context retrieval across massive multi-repo codebases", "Switch between Claude, OpenAI, and Gemini models", "Supports VS Code, JetBrains, and Eclipse"],
        officialUrl: "https://sourcegraph.com/cody",
        trending: false
    },
    {
        id: "pieces-for-developers",
        name: "Pieces for Developers",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "100% Free",
        freeLimit: "Free offline-first desktop copilot and IDE plugin with Long-Term Memory across your coding workflow.",
        description: "On-device AI developer companion that remembers code snippets, browser docs, and terminal context.",
        features: ["Long-Term Memory recalls code and docs you viewed days ago", "Runs local LLMs offline or connects to cloud models", "Plugins for VS Code, JetBrains, Chrome, and Obsidian"],
        officialUrl: "https://pieces.app",
        trending: false
    },
    {
        id: "blackbox-ai",
        name: "Blackbox AI",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$7.99/mo",
        freeLimit: "Free web and IDE coding assistant with code generation, image-to-code, and repo search.",
        description: "Developer-focused AI assistant for writing code, converting UI screenshots to code, and debugging.",
        features: ["Converts UI screenshots and Figma designs into frontend code", "Live web search for up-to-date library documentation", "Web app, VS Code extension, and mobile apps"],
        officialUrl: "https://www.blackbox.ai",
        trending: false
    },
    {
        id: "mutable-ai",
        name: "AutoWiki / Qodo Docs",
        category: "AI Coding",
        hasFreePlan: true,
        pricingLabel: "Free for Open Source / Paid plans",
        freeLimit: "Automated AI codebase wiki and technical documentation generator synced with Git commits.",
        description: "AI documentation engine that transforms complex repositories into searchable, always-updated wikis.",
        features: ["Auto-updates documentation whenever code is pushed", "Visual architecture diagrams and module summaries", "Interactive Q&A over repository docs"],
        officialUrl: "https://www.qodo.ai",
        trending: false
    },
    {
        id: "sudowrite-novel-squibler-lex",
        name: "Lex.page",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Pro ~$12/mo",
        freeLimit: "Free distraction-free AI word processor with inline feedback, version history, and writing checks.",
        description: "Clean Google-Docs-style AI writing environment built for essayists, newsletter authors, and book writers.",
        features: ["Ask AI for structural feedback, fact checks, or counterarguments", "Inline AI edits and smart title/hook brainstorming", "Real-time collaboration and DOCX/Markdown export"],
        officialUrl: "https://lex.page",
        trending: false
    },
    {
        id: "hyperwrite-ai",
        name: "HyperWrite AI",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free / Premium ~$19.99/mo",
        freeLimit: "Free plan includes monthly AI writing generations, TypeAhead autocomplete, and Chrome extension.",
        description: "Personal AI writing assistant with TypeAhead sentence completion and web-researching agent.",
        features: ["TypeAhead predicts and completes sentences as you write", "Hundreds of specialized academic, email, and marketing tools", "Chrome extension works across Gmail and Google Docs"],
        officialUrl: "https://www.hyperwriteai.com",
        trending: false
    },
    {
        id: "anyword",
        name: "Anyword",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / Starter ~$39/mo",
        freeLimit: "7-day free trial of performance-scored marketing copywriter for ads, landing pages, and emails.",
        description: "Data-driven AI copywriting platform that predicts conversion scores before you publish ads or landing pages.",
        features: ["Predictive Performance Score grades copy variations", "Trains on your past high-performing ads and brand voice", "Chrome extension optimizes copy directly in Meta/Google Ads"],
        officialUrl: "https://www.anyword.com",
        trending: false
    },
    {
        id: "frase-scalenut",
        name: "Scalenut",
        category: "AI Writing",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / Essential ~$19/mo",
        freeLimit: "7-day free trial of Cruise Mode 5-minute SEO blog generator and keyword topic cluster planner.",
        description: "All-in-one AI SEO content lifecycle platform from keyword clustering to ranking optimization.",
        features: ["Cruise Mode generates research-backed SEO drafts in 5 minutes", "Automated topical cluster planner for domain authority", "Real-time NLP optimization and WordPress publishing"],
        officialUrl: "https://www.scalenut.com",
        trending: false
    },
    {
        id: "motion-calendar-ai",
        name: "Motion (AI Calendar & Tasks)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free 7-Day Trial / Individual ~$19/mo",
        freeLimit: "7-day free trial of AI auto-scheduling calendar that time-blocks tasks around your meetings.",
        description: "AI executive assistant that automatically schedules your daily tasks onto your calendar based on deadlines.",
        features: ["Automatically reorganizes your daily schedule when meetings shift", "Combines project management, calendar, and booking links", "Available on Web, Mac, Windows, iOS, and Android"],
        officialUrl: "https://www.usemotion.com",
        trending: false
    },
    {
        id: "zapier-tables-interfaces",
        name: "Airtable AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Plan / Team ~$20/mo",
        freeLimit: "Free forever plan includes 1,000 records per base and interactive interfaces; paid plans unlock AI fields.",
        description: "No-code relational database and app builder with AI fields that categorize, summarize, and route records.",
        features: ["AI fields automatically summarize feedback and tag records", "Build custom internal dashboards and forms without code", "Connects to Slack, Jira, Salesforce, and Zapier"],
        officialUrl: "https://www.airtable.com/platform/ai",
        trending: false
    },
    {
        id: "clickup-monday-ai",
        name: "monday.com AI",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free (Up to 2 Seats) / Basic ~$9/mo",
        freeLimit: "Free forever plan for up to 2 seats; paid plans unlock AI Blocks for categorizing and summarizing boards.",
        description: "Visual work operating system enhanced with no-code AI Blocks for task automation and sentiment tagging.",
        features: ["AI Blocks extract info from files, categorize tasks, and write updates", "Customizable Kanban, Gantt, Timeline, and Dashboard views", "200+ native app integrations"],
        officialUrl: "https://monday.com/w/ai",
        trending: false
    },
    {
        id: "nexora-ai-milestone-bonus",
        name: "tldv (tl;dv AI Meeting Recorder)",
        category: "AI Productivity & Design",
        hasFreePlan: true,
        pricingLabel: "Free Unlimited Recordings / Pro ~$18/mo",
        freeLimit: "Free forever plan includes unlimited Google Meet, Zoom, and MS Teams recordings and transcriptions.",
        description: "AI meeting recorder with free unlimited recordings, multi-meeting insights, and CRM auto-sync.",
        features: ["Unlimited free meeting recordings and transcripts in 30+ languages", "Multi-meeting AI reports track recurring customer objections", "Auto-syncs call highlights to HubSpot, Salesforce, and Notion"],
        officialUrl: "https://tldv.io",
        trending: false
    }
);

// Refresh UI with 1,006+ verified tools!
const finale1000Badge = document.getElementById("totalToolsBadge");
if (finale1000Badge) finale1000Badge.textContent = `${AI_TOOLS.length}+ Tools`;

document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc").forEach(el => {
    el.textContent = el.textContent.replace(/\b\d[\d,]*\+?\b/, `${AI_TOOLS.length.toLocaleString()}+`);
});

renderMyToolsDock();
renderDirectory();
initCompareSelectors();// ===== PHASE B (PART 1): 2-CLICK TOOL FINDER & AI WORKFLOW RECIPES =====
(function initPhaseBRetentionHub() {
    if (document.getElementById("nexora-retention-hub")) return;

    // 1. Inject clean, responsive dark-glass styles matching Nexora AI
    const style = document.createElement("style");
    style.textContent = `
        #nexora-retention-hub {
            max-width: 1200px;
            margin: 36px auto 24px;
            padding: 0 20px;
            font-family: inherit;
        }
        .nx-hub-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 24px;
        }
        .nx-panel {
            background: rgba(17, 24, 39, 0.78);
            border: 1px solid rgba(99, 102, 241, 0.28);
            border-radius: 18px;
            padding: 24px;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
            backdrop-filter: blur(12px);
        }
        .nx-panel-header {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            margin-bottom: 18px;
        }
        .nx-panel-title {
            font-size: 1.35rem;
            font-weight: 700;
            color: #f8fafc;
            margin: 0;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .nx-pill-tag {
            font-size: 0.72rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            padding: 4px 10px;
            border-radius: 999px;
            background: rgba(99, 102, 241, 0.2);
            color: #a5b4fc;
            border: 1px solid rgba(129, 140, 248, 0.35);
        }
        .nx-quiz-controls {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
            gap: 14px;
            margin-bottom: 18px;
        }
        .nx-field label {
            display: block;
            font-size: 0.78rem;
            font-weight: 600;
            color: #94a3b8;
            margin-bottom: 6px;
        }
        .nx-select {
            width: 100%;
            padding: 11px 14px;
            border-radius: 12px;
            background: #0f172a;
            color: #f1f5f9;
            border: 1px solid rgba(148, 163, 184, 0.28);
            font-size: 0.92rem;
            outline: none;
            cursor: pointer;
        }
        .nx-select:focus {
            border-color: #818cf8;
        }
        .nx-quiz-results {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 14px;
        }
        .nx-mini-card {
            background: rgba(15, 23, 42, 0.85);
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 14px;
            padding: 15px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 10px;
            transition: transform 0.18s ease, border-color 0.18s ease;
        }
        .nx-mini-card:hover {
            transform: translateY(-2px);
            border-color: #818cf8;
        }
        .nx-mini-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 8px;
        }
        .nx-mini-name {
            font-weight: 700;
            color: #f8fafc;
            font-size: 0.98rem;
            margin: 0;
        }
        .nx-free-chip {
            font-size: 0.7rem;
            font-weight: 700;
            padding: 3px 8px;
            border-radius: 999px;
            background: rgba(16, 185, 129, 0.16);
            color: #6ee7b7;
            white-space: nowrap;
        }
        .nx-mini-desc {
            font-size: 0.83rem;
            color: #cbd5e1;
            line-height: 1.45;
            margin: 0;
        }
        .nx-mini-limit {
            font-size: 0.76rem;
            color: #94a3b8;
            background: rgba(30, 41, 59, 0.7);
            padding: 6px 9px;
            border-radius: 8px;
        }
        .nx-mini-actions {
            display: flex;
            gap: 8px;
            margin-top: 4px;
        }
        .nx-btn-visit {
            flex: 1;
            text-align: center;
            text-decoration: none;
            padding: 8px 12px;
            border-radius: 9px;
            font-size: 0.82rem;
            font-weight: 600;
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            color: #fff;
        }
        .nx-recipes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
            gap: 16px;
        }
        .nx-recipe-card {
            background: rgba(15, 23, 42, 0.88);
            border: 1px solid rgba(148, 163, 184, 0.22);
            border-radius: 14px;
            padding: 18px;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .nx-recipe-badge {
            align-self: flex-start;
            font-size: 0.72rem;
            font-weight: 700;
            padding: 3px 9px;
            border-radius: 6px;
            background: rgba(245, 158, 11, 0.16);
            color: #fcd34d;
        }
        .nx-recipe-title {
            margin: 0;
            font-size: 1.02rem;
            font-weight: 700;
            color: #f8fafc;
        }
        .nx-recipe-steps {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        .nx-recipe-steps li {
            font-size: 0.83rem;
            color: #cbd5e1;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            background: rgba(30, 41, 59, 0.55);
            padding: 7px 10px;
            border-radius: 8px;
        }
        .nx-step-link {
            color: #a5b4fc;
            font-weight: 600;
            text-decoration: none;
            white-space: nowrap;
        }
        .nx-step-link:hover {
            text-decoration: underline;
        }
    `;
    document.head.appendChild(style);

    // 2. Workflow Recipes Data
    const WORKFLOW_RECIPES = [
        {
            tag: "100% Free Creator Stack",
            title: "Faceless YouTube Video in 15 Mins",
            steps: [
                { label: "1. Script & Hooks", tool: "ChatGPT / Claude", url: "https://chatgpt.com" },
                { label: "2. Realistic Voiceover", tool: "ElevenLabs / TTSMaker", url: "https://elevenlabs.io" },
                { label: "3. AI B-Roll Clips", tool: "Kling AI / Hailuo", url: "https://klingai.com" },
                { label: "4. Auto-Captions & Edit", tool: "CapCut AI", url: "https://www.capcut.com" }
            ]
        },
        {
            tag: "Zero-to-Live Dev Stack",
            title: "Build & Launch a Website Free",
            steps: [
                { label: "1. Generate Full UI & Code", tool: "Bolt.new / Lovable", url: "https://bolt.new" },
                { label: "2. Edit Locally with AI", tool: "Cursor / Windsurf", url: "https://www.cursor.com" },
                { label: "3. Free Auth & Database", tool: "Supabase", url: "https://supabase.com" },
                { label: "4. Free Global Hosting", tool: "Cloudflare / Vercel", url: "https://pages.cloudflare.com" }
            ]
        },
        {
            tag: "Student & Research Stack",
            title: "Assignments & PDFs in 10 Mins",
            steps: [
                { label: "1. Find Cited Papers", tool: "Consensus / Perplexity", url: "https://consensus.app" },
                { label: "2. Audio Podcast Summary", tool: "Google NotebookLM", url: "https://notebooklm.google.com" },
                { label: "3. Visual Flowcharts", tool: "Napkin AI", url: "https://www.napkin.ai" },
                { label: "4. Free Citations (APA/MLA)", tool: "MyBib / Scribbr", url: "https://www.mybib.com" }
            ]
        },
        {
            tag: "Viral Growth Stack",
            title: "Turn 1 Video into 10 Viral Shorts",
            steps: [
                { label: "1. Auto-Clip Best Moments", tool: "OpusClip", url: "https://www.opus.pro" },
                { label: "2. Dub in Hindi / English", tool: "Dubverse.ai", url: "https://dubverse.ai" },
                { label: "3. Thumbnail & Logo", tool: "Ideogram / Canva", url: "https://ideogram.ai" },
                { label: "4. Schedule Social Posts", tool: "Buffer AI", url: "https://buffer.com/ai-assistant" }
            ]
        }
    ];

    // 3. Build Hub Container & Insert right above #directory
    const hub = document.createElement("section");
    hub.id = "nexora-retention-hub";
    hub.innerHTML = `
        <div class="nx-hub-grid">
            <!-- 2-Click Tool Finder Quiz -->
            <div class="nx-panel">
                <div class="nx-panel-header">
                    <h2 class="nx-panel-title">🎯 2-Click AI Tool Finder <span class="nx-pill-tag">Instant Match</span></h2>
                </div>
                <div class="nx-quiz-controls">
                    <div class="nx-field">
                        <label for="nxGoalSelect">1. Aapko kya kaam karna hai?</label>
                        <select id="nxGoalSelect" class="nx-select">
                            <option value="AI Chatbots">Chat, Research & PDF Q&A</option>
                            <option value="AI Video Generation">Video Banana / Reels & Shorts</option>
                            <option value="AI Image Generation">Image, Logo & Photo Editing</option>
                            <option value="AI Coding">Coding, App & Website Building</option>
                            <option value="AI Audio & Music">Voiceover, Song & Audio Cleanup</option>
                            <option value="AI Writing">Writing, SEO & Paraphrasing</option>
                            <option value="AI Productivity & Design">Slides, Resume, Notes & Meetings</option>
                        </select>
                    </div>
                    <div class="nx-field">
                        <label for="nxBudgetSelect">2. Budget / Plan Preference?</label>
                        <select id="nxBudgetSelect" class="nx-select">
                            <option value="unlimited">100% Free / Open Source First</option>
                            <option value="free">Free Plan / Daily Free Credits</option>
                            <option value="all">All Verified Tools (Free + Paid)</option>
                        </select>
                    </div>
                </div>
                <div id="nxQuizResults" class="nx-quiz-results"></div>
            </div>

            <!-- AI Workflow Recipes -->
            <div class="nx-panel">
                <div class="nx-panel-header">
                    <h2 class="nx-panel-title">⚡ Ready-Made AI Workflow Recipes <span class="nx-pill-tag">Step-by-Step Combos</span></h2>
                </div>
                <div class="nx-recipes-grid">
                    ${WORKFLOW_RECIPES.map(r => `
                        <div class="nx-recipe-card">
                            <span class="nx-recipe-badge">${r.tag}</span>
                            <h3 class="nx-recipe-title">${r.title}</h3>
                            <ul class="nx-recipe-steps">
                                ${r.steps.map(s => `
                                    <li>
                                        <span>${s.label}</span>
                                        <a class="nx-step-link" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.tool} ↗</a>
                                    </li>
                                `).join("")}
                            </ul>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    const directorySection = document.getElementById("directory") || document.querySelector("main");
    if (directorySection && directorySection.parentNode) {
        directorySection.parentNode.insertBefore(hub, directorySection);
    } else {
        document.body.appendChild(hub);
    }

    // 4. Quiz Matching Logic
    function updateQuizResults() {
        const goal = document.getElementById("nxGoalSelect").value;
        const budget = document.getElementById("nxBudgetSelect").value;
        const container = document.getElementById("nxQuizResults");

        let matches = AI_TOOLS.filter(t => t.category === goal);

        if (budget === "unlimited") {
            const freeUnlimited = matches.filter(t =>
                /100%\s*free|open\s*source|unlimited\s*free/i.test(`${t.pricingLabel} ${t.freeLimit}`)
            );
            matches = freeUnlimited.length >= 4 ? freeUnlimited : matches.filter(t => t.hasFreePlan);
        } else if (budget === "free") {
            matches = matches.filter(t => t.hasFreePlan);
        }

        const top4 = matches.slice(0, 4);
        container.innerHTML = top4.map(tool => `
            <div class="nx-mini-card">
                <div>
                    <div class="nx-mini-top">
                        <h4 class="nx-mini-name">${tool.name}</h4>
                        <span class="nx-free-chip">${tool.hasFreePlan ? "Free Tier" : "Paid"}</span>
                    </div>
                    <p class="nx-mini-desc" style="margin-top:6px;">${tool.description}</p>
                </div>
                <div>
                    <div class="nx-mini-limit">${tool.freeLimit}</div>
                    <div class="nx-mini-actions">
                        <a class="nx-btn-visit" href="${tool.officialUrl}" target="_blank" rel="noopener noreferrer">Open Official Site ↗</a>
                    </div>
                </div>
            </div>
        `).join("");
    }

    document.getElementById("nxGoalSelect").addEventListener("change", updateQuizResults);
    document.getElementById("nxBudgetSelect").addEventListener("change", updateQuizResults);
    updateQuizResults();
})();// ===== PHASE B (PART 2): COPY-PASTE PROMPT LIBRARY & SMART RETENTION BADGES =====
(function initPhaseBPart2() {
    if (document.getElementById("nexora-prompt-library")) return;

    // 1. Inject styles for Prompt Library & Smart Badges
    const style = document.createElement("style");
    style.textContent = `
        #nexora-prompt-library {
            max-width: 1200px;
            margin: 0 auto 32px;
            padding: 0 20px;
            font-family: inherit;
        }
        .nx-prompt-panel {
            background: rgba(17, 24, 39, 0.78);
            border: 1px solid rgba(16, 185, 129, 0.28);
            border-radius: 18px;
            padding: 24px;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
            backdrop-filter: blur(12px);
        }
        .nx-prompt-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 18px;
        }
        .nx-ptab {
            padding: 7px 14px;
            border-radius: 999px;
            border: 1px solid rgba(148, 163, 184, 0.25);
            background: rgba(15, 23, 42, 0.8);
            color: #cbd5e1;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.16s ease;
        }
        .nx-ptab:hover, .nx-ptab.active {
            background: linear-gradient(135deg, #10b981, #059669);
            color: #fff;
            border-color: transparent;
        }
        .nx-prompts-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
            gap: 14px;
        }
        .nx-prompt-card {
            background: rgba(15, 23, 42, 0.88);
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 14px;
            padding: 16px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 12px;
        }
        .nx-prompt-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
        }
        .nx-prompt-title {
            margin: 0;
            font-size: 0.96rem;
            font-weight: 700;
            color: #f8fafc;
        }
        .nx-prompt-tool {
            font-size: 0.72rem;
            padding: 3px 8px;
            border-radius: 6px;
            background: rgba(99, 102, 241, 0.18);
            color: #a5b4fc;
            white-space: nowrap;
        }
        .nx-prompt-text {
            font-size: 0.82rem;
            color: #cbd5e1;
            background: rgba(2, 6, 23, 0.65);
            border: 1px solid rgba(148, 163, 184, 0.14);
            border-radius: 10px;
            padding: 10px 12px;
            line-height: 1.48;
            margin: 0;
            white-space: pre-wrap;
        }
        .nx-copy-btn {
            align-self: flex-end;
            padding: 7px 14px;
            border-radius: 9px;
            border: none;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            background: rgba(16, 185, 129, 0.18);
            color: #6ee7b7;
            transition: all 0.16s ease;
        }
        .nx-copy-btn:hover {
            background: #10b981;
            color: #fff;
        }
        /* Smart Retention Badges on Directory Cards */
        .nx-smart-badges {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin: 6px 0 4px;
        }
        .nx-badge-new {
            font-size: 0.68rem;
            font-weight: 800;
            letter-spacing: 0.04em;
            padding: 2px 7px;
            border-radius: 6px;
            background: rgba(244, 63, 94, 0.18);
            color: #fda4af;
            border: 1px solid rgba(244, 63, 94, 0.35);
        }
        .nx-badge-unlimited {
            font-size: 0.68rem;
            font-weight: 800;
            letter-spacing: 0.03em;
            padding: 2px 7px;
            border-radius: 6px;
            background: rgba(16, 185, 129, 0.18);
            color: #6ee7b7;
            border: 1px solid rgba(16, 185, 129, 0.35);
        }
        .nx-spotlight-bar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
            margin-top: 14px;
            padding-top: 14px;
            border-top: 1px solid rgba(148, 163, 184, 0.15);
        }
        .nx-spot-label {
            font-size: 0.8rem;
            font-weight: 700;
            color: #94a3b8;
            margin-right: 4px;
        }
        .nx-spot-chip {
            font-size: 0.78rem;
            padding: 5px 11px;
            border-radius: 999px;
            background: rgba(30, 41, 59, 0.85);
            color: #e2e8f0;
            border: 1px solid rgba(148, 163, 184, 0.22);
            text-decoration: none;
            transition: border-color 0.15s ease;
        }
        .nx-spot-chip:hover {
            border-color: #10b981;
            color: #6ee7b7;
        }
    `;
    document.head.appendChild(style);

    // 2. Curated Copy-Paste Prompt Library Data
    const PROMPT_LIBRARY = [
        {
            cat: "Coding",
            title: "Full-Stack Bug Fixer & Root Cause",
            tool: "Cursor / Claude / ChatGPT",
            prompt: "Act as a senior full-stack engineer. Analyze the error and code below, identify the exact root cause in 2 sentences, provide the minimal clean fix, and explain how to prevent this bug in production:\n\n[PASTE ERROR & CODE HERE]"
        },
        {
            cat: "Coding",
            title: "Production Landing Page Generator",
            tool: "Bolt.new / v0 / Lovable",
            prompt: "Build a responsive, modern dark-mode SaaS landing page using semantic HTML, Tailwind CSS, and vanilla JS. Include a hero section with interactive preview, 3-tier pricing toggle, FAQ accordion, and smooth scroll animations for: [DESCRIBE YOUR APP]"
        },
        {
            cat: "YouTube & Reels",
            title: "High-Retention 60s Reel / Short Script",
            tool: "ChatGPT / Claude",
            prompt: "Write a 60-second vertical video script on [TOPIC]. Start with a 3-second pattern-interrupt hook, deliver 3 fast actionable points with visual B-roll cues in brackets, and end with a natural loop back to the opening line."
        },
        {
            cat: "YouTube & Reels",
            title: "Viral Thumbnail & Title Angles",
            tool: "Ideogram / ChatGPT",
            prompt: "Give me 10 high-CTR YouTube video titles under 55 characters for a video about [TOPIC]. For each title, suggest a 3-word bold thumbnail text and a high-contrast visual composition."
        },
        {
            cat: "Study & Research",
            title: "Complex Topic in Simple Terms + Quiz",
            tool: "NotebookLM / Gemini / DeepSeek",
            prompt: "Explain [COMPLEX TOPIC] like I am a beginner using a real-world analogy. Break it into 5 core building blocks, highlight 3 common misconceptions, and test me with 5 multiple-choice questions at the end."
        },
        {
            cat: "Study & Research",
            title: "Research Paper 5-Point Synthesis",
            tool: "SciSpace / Consensus / Claude",
            prompt: "Summarize the attached research text into: 1) Core Hypothesis, 2) Methodology & Sample Size, 3) Key Quantitative Findings, 4) Study Limitations, and 5) Practical Real-World Applications."
        },
        {
            cat: "Resume & Career",
            title: "ATS Resume Bullet Point Optimizer",
            tool: "ChatGPT / Teal / Claude",
            prompt: "Rewrite my resume bullet points below using the XYZ impact formula (Accomplished [X] as measured by [Y], by doing [Z]). Tailor keywords naturally to match this job description:\n\n[PASTE RESUME & JOB DESCRIPTION]"
        },
        {
            cat: "Image & Design",
            title: "Photorealistic Studio Product Shot",
            tool: "FLUX.1 / Midjourney / Firefly",
            prompt: "Commercial studio product photography of [PRODUCT], resting on a matte slate stone pedestal, soft diffused rim lighting, subtle morning condensation droplets, shallow depth of field, 85mm lens, f/2.8, ultra-detailed, clean minimalist background."
        },
        {
            cat: "SEO & Marketing",
            title: "Zero-Fluff SEO Blog Outline",
            tool: "Perplexity / Jasper / Claude",
            prompt: "Create a comprehensive SEO article outline targeting the keyword '[KEYWORD]'. Include search intent analysis, H1/H2/H3 structure answering People Also Ask questions, internal link ideas, and a compelling meta description under 155 characters."
        }
    ];

    // 3. Build Prompt Library Section & Insert right after #nexora-retention-hub
    const categories = ["All", ...new Set(PROMPT_LIBRARY.map(p => p.cat))];
    const section = document.createElement("section");
    section.id = "nexora-prompt-library";
    section.innerHTML = `
        <div class="nx-prompt-panel">
            <div class="nx-panel-header">
                <h2 class="nx-panel-title">📋 Copy-Paste AI Prompt Library <span class="nx-pill-tag" style="background:rgba(16,185,129,0.18);color:#6ee7b7;border-color:rgba(16,185,129,0.35);">1-Click Copy</span></h2>
            </div>
            <div class="nx-prompt-tabs" id="nxPromptTabs">
                ${categories.map((c, idx) => `
                    <button type="button" class="nx-ptab ${idx === 0 ? "active" : ""}" data-cat="${c}">${c}</button>
                `).join("")}
            </div>
            <div class="nx-prompts-grid" id="nxPromptsGrid"></div>
            <div class="nx-spotlight-bar" id="nxSpotlightBar"></div>
        </div>
    `;

    const retentionHub = document.getElementById("nexora-retention-hub");
    if (retentionHub && retentionHub.parentNode) {
        retentionHub.parentNode.insertBefore(section, retentionHub.nextSibling);
    } else {
        const dir = document.getElementById("directory") || document.body;
        dir.parentNode.insertBefore(section, dir);
    }

    function renderPrompts(selectedCat) {
        const grid = document.getElementById("nxPromptsGrid");
        const filtered = selectedCat === "All"
            ? PROMPT_LIBRARY
            : PROMPT_LIBRARY.filter(p => p.cat === selectedCat);

        grid.innerHTML = filtered.map((item, i) => `
            <div class="nx-prompt-card">
                <div>
                    <div class="nx-prompt-head">
                        <h3 class="nx-prompt-title">${item.title}</h3>
                        <span class="nx-prompt-tool">${item.tool}</span>
                    </div>
                    <pre class="nx-prompt-text" style="margin-top:10px;">${item.prompt}</pre>
                </div>
                <button type="button" class="nx-copy-btn" data-idx="${i}">Copy Prompt</button>
            </div>
        `).join("");

        grid.querySelectorAll(".nx-copy-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.getAttribute("data-idx"));
                const text = filtered[idx].prompt;
                navigator.clipboard.writeText(text).then(() => {
                    const orig = btn.textContent;
                    btn.textContent = "Copied! ✓";
                    setTimeout(() => { btn.textContent = orig; }, 1600);
                });
            });
        });
    }

    document.getElementById("nxPromptTabs").addEventListener("click", (e) => {
        const btn = e.target.closest(".nx-ptab");
        if (!btn) return;
        document.querySelectorAll(".nx-ptab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderPrompts(btn.getAttribute("data-cat"));
    });

    renderPrompts("All");

    // 4. Spotlight Strip: 100% Free Unlimited & Newly Added Picks
    const spotlightBar = document.getElementById("nxSpotlightBar");
    const freeUnlimitedPicks = AI_TOOLS.filter(t =>
        /100%\s*free|open\s*source|unlimited\s*free/i.test(`${t.pricingLabel} ${t.freeLimit}`)
    ).slice(-6);

    spotlightBar.innerHTML = `
        <span class="nx-spot-label">🔥 100% Free Unlimited Spotlight:</span>
        ${freeUnlimitedPicks.map(t => `
            <a class="nx-spot-chip" href="${t.officialUrl}" target="_blank" rel="noopener noreferrer">${t.name} ↗</a>
        `).join("")}
    `;

    // 5. Auto-inject "NEW" & "100% FREE UNLIMITED" badges onto Directory Tool Cards
    const newToolIds = new Set(AI_TOOLS.slice(-60).map(t => t.id));
    const toolByName = new Map(AI_TOOLS.map(t => [t.name.trim().toLowerCase(), t]));

    function decorateDirectoryCards() {
        const directory = document.getElementById("directory");
        if (!directory) return;

        directory.querySelectorAll("article, .tool-card, .card").forEach(card => {
            if (card.querySelector(".nx-smart-badges")) return;
            const heading = card.querySelector("h3, h4, .tool-title, .card-title");
            if (!heading) return;

            const tool = toolByName.get(heading.textContent.trim().toLowerCase());
            if (!tool) return;

            const isNew = newToolIds.has(tool.id);
            const isFreeUnlimited = /100%\s*free|open\s*source|unlimited\s*free/i.test(
                `${tool.pricingLabel} ${tool.freeLimit}`
            );

            if (!isNew && !isFreeUnlimited) return;

            const badgeRow = document.createElement("div");
            badgeRow.className = "nx-smart-badges";
            if (isNew) {
                badgeRow.innerHTML += `<span class="nx-badge-new">NEW</span>`;
            }
            if (isFreeUnlimited) {
                badgeRow.innerHTML += `<span class="nx-badge-unlimited">100% FREE UNLIMITED</span>`;
            }
            heading.insertAdjacentElement("afterend", badgeRow);
        });
    }

    decorateDirectoryCards();
    const dirNode = document.getElementById("directory");
    if (dirNode) {
        const observer = new MutationObserver(() => decorateDirectoryCards());
        observer.observe(dirNode, { childList: true, subtree: true });
    }
})();// ===== FIX EXTRA '+' SIGNS IN HEADERS & NAV LINKS =====
document.querySelectorAll(".hero-stats, .nav-links a, #trending-split h2, #directory .section-desc, #totalToolsBadge").forEach(el => {
    el.textContent = el.textContent
        .replace(/(\d[\d,]*)\++/g, `${AI_TOOLS.length.toLocaleString()}+`)
        .replace(/\+{2,}/g, "+");
});// ===== UNIFORM COLLAPSIBLE ACCORDION (MINIMIZE/EXPAND) FOR ALL SECTIONS =====
(function initUniformSectionToggles() {
    if (document.getElementById("nx-accordion-styles")) return;

    const style = document.createElement("style");
    style.id = "nx-accordion-styles";
    style.textContent = `
        .nx-toggle-btn {
            background: rgba(59, 130, 246, 0.16);
            border: 1px solid rgba(96, 165, 250, 0.35);
            color: #60a5fa;
            width: 34px;
            height: 34px;
            border-radius: 9px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.18s ease;
            flex-shrink: 0;
            margin-left: auto;
        }
        .nx-toggle-btn:hover {
            background: rgba(59, 130, 246, 0.28);
            color: #93c5fd;
        }
        .nx-clickable-header {
            cursor: pointer;
            user-select: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }
        .nx-section-collapsed {
            display: none !important;
        }
        /* Clean header layout for Category-Wise Top Picks (#trending-split) */
        #trending-split .nx-top-bar {
            background: rgba(17, 24, 39, 0.78);
            border: 1px solid rgba(99, 102, 241, 0.28);
            border-radius: 16px;
            padding: 18px 22px;
            margin-bottom: 18px;
            cursor: pointer;
            user-select: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
        }
        #trending-split .nx-top-bar-text h2 {
            margin: 0 0 4px 0;
        }
        #trending-split .nx-top-bar-text p {
            margin: 0;
            font-size: 0.88rem;
            color: #94a3b8;
        }
    `;
    document.head.appendChild(style);

    function attachToggle(headerEl, bodyEls, startCollapsed = false) {
        if (!headerEl || headerEl.dataset.nxToggleReady) return;
        headerEl.dataset.nxToggleReady = "true";
        headerEl.classList.add("nx-clickable-header");

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nx-toggle-btn";
        btn.setAttribute("aria-label", "Expand or minimize section");
        btn.textContent = startCollapsed ? "▼" : "▲";
        headerEl.appendChild(btn);

        let collapsed = startCollapsed;
        const applyState = () => {
            bodyEls.forEach(el => {
                if (el) el.classList.toggle("nx-section-collapsed", collapsed);
            });
            btn.textContent = collapsed ? "▼" : "▲";
        };

        applyState();

        headerEl.addEventListener("click", (e) => {
            if (e.target.closest("a, select, input")) return;
            collapsed = !collapsed;
            applyState();
        });
    }

    // 1. Category-Wise Top Picks (#trending-split)
    const trendingSec = document.getElementById("trending-split");
    if (trendingSec && !trendingSec.querySelector(".nx-top-bar")) {
        const heading = trendingSec.querySelector("h2");
        const desc = trendingSec.querySelector(".section-desc, p");
        const bodyItems = Array.from(trendingSec.children).filter(
            el => el !== heading && el !== desc
        );

        const bar = document.createElement("div");
        bar.className = "nx-top-bar";
        const textWrap = document.createElement("div");
        textWrap.className = "nx-top-bar-text";

        if (heading) textWrap.appendChild(heading);
        if (desc) {
            textWrap.appendChild(desc);
        } else {
            const sub = document.createElement("p");
            sub.textContent = "Click here to expand/collapse category-wise top AI picks";
            textWrap.appendChild(sub);
        }

        bar.appendChild(textWrap);
        trendingSec.insertBefore(bar, trendingSec.firstChild);
        attachToggle(bar, bodyItems, false);
    }

    // 2. 2-Click AI Tool Finder & 3. Ready-Made AI Workflow Recipes
    document.querySelectorAll("#nexora-retention-hub .nx-panel").forEach(panel => {
        const header = panel.querySelector(".nx-panel-header");
        const bodyItems = Array.from(panel.children).filter(el => el !== header);
        attachToggle(header, bodyItems, false);
    });

    // 4. Copy-Paste AI Prompt Library
    const promptPanel = document.querySelector("#nexora-prompt-library .nx-prompt-panel");
    if (promptPanel) {
        const header = promptPanel.querySelector(".nx-panel-header");
        const bodyItems = Array.from(promptPanel.children).filter(el => el !== header);
        attachToggle(header, bodyItems, false);
    }
})();// ===== REORDER HOMEPAGE SECTIONS IN EXACT USER-REQUESTED FUNNEL =====
(function reorderNexoraSections() {
    const heroSection = document.querySelector(".hero, #hero, header + section");
    const retentionHub = document.getElementById("nexora-retention-hub");
    const directorySection = document.getElementById("directory");
    const promptSection = document.getElementById("nexora-prompt-library");
    const trendingSection = document.getElementById("trending-split");

    // Find Interactive AI Comparison section dynamically
    const compareSection = document.getElementById("compare")
        || document.getElementById("comparison")
        || Array.from(document.querySelectorAll("section")).find(sec =>
            /interactive ai comparison/i.test(sec.textContent)
        );

    // Split 2-Click Tool Finder and Ready-Made Workflow Recipes into separate movable sections
    let finderSection = document.getElementById("nx-finder-section");
    let recipesSection = document.getElementById("nx-recipes-section");

    if (retentionHub && !finderSection) {
        const panels = retentionHub.querySelectorAll(".nx-panel");
        if (panels.length >= 2) {
            finderSection = document.createElement("section");
            finderSection.id = "nx-finder-section";
            finderSection.style.cssText = "max-width:1200px;margin:28px auto;padding:0 20px;";
            finderSection.appendChild(panels[0]);

            recipesSection = document.createElement("section");
            recipesSection.id = "nx-recipes-section";
            recipesSection.style.cssText = "max-width:1200px;margin:28px auto;padding:0 20px;";
            recipesSection.appendChild(panels[1]);

            retentionHub.remove();
        }
    }

    // Update Hero heading text cleanly to "Explore 1,006+ Expert-Reviewed AI Solutions"
    if (heroSection) {
        const heroH1 = heroSection.querySelector("h1");
        if (heroH1 && /explore|discover|find/i.test(heroH1.textContent)) {
            heroH1.innerHTML = heroH1.innerHTML.replace(
                /Explore\s+[\d,]+\+?\s+[^<]+/i,
                `Explore ${AI_TOOLS.length.toLocaleString()}+ Expert-Reviewed AI Solutions`
            );
        }
    }

    // Determine common parent container (e.g., <main> or <body>)
    const parentContainer = (directorySection && directorySection.parentNode) || document.body;

    // Exact target order after Hero (1):
    // 2. 2-Click AI Tool Finder
    // 3. All AI Tools Directory
    // 4. Interactive AI Comparison
    // 5. Ready-Made AI Workflow Recipes
    // 6. Copy-Paste AI Prompt Library
    // 7. Category-Wise Top Picks
    const orderedSections = [
        finderSection,
        directorySection,
        compareSection,
        recipesSection,
        promptSection,
        trendingSection
    ].filter(Boolean);

    // Anchor insertion right after Hero section (or at top of parentContainer)
    let anchor = heroSection && heroSection.parentNode === parentContainer
        ? heroSection.nextSibling
        : parentContainer.firstChild;

    orderedSections.forEach(sec => {
        if (sec.parentNode !== parentContainer || sec !== anchor) {
            parentContainer.insertBefore(sec, anchor);
        }
        anchor = sec.nextSibling;
    });
})();// ===== LOCK HERO & MY TOOLS AT TOP + EXACT 1-TO-7 ORDER BELOW =====
(function lockTopAndExactOrder() {
    function arrangeAll() {
        const contactSec = document.getElementById("contact");
        if (!contactSec || !contactSec.parentNode) return;
        const container = contactSec.parentNode;

        // Ensure Finder & Recipes are split cleanly if still inside #nexora-retention-hub
        const hub = document.getElementById("nexora-retention-hub");
        if (hub && !document.getElementById("nx-finder-section")) {
            const panels = hub.querySelectorAll(".nx-panel");
            if (panels.length >= 2) {
                const fSec = document.createElement("section");
                fSec.id = "nx-finder-section";
                fSec.className = "section";
                fSec.innerHTML = `<div class="container"></div>`;
                fSec.firstChild.appendChild(panels[0]);

                const rSec = document.createElement("section");
                rSec.id = "nx-recipes-section";
                rSec.className = "section";
                rSec.innerHTML = `<div class="container"></div>`;
                rSec.firstChild.appendChild(panels[1]);

                hub.replaceWith(fSec, rSec);
            }
        }

        const heroSec = document.querySelector(".hero");
        const myToolsDock = document.getElementById("my-tools-dock");

        const fullPageSequence = [
            heroSec,                                              // Top 0A: Hero Search Bar
            myToolsDock,                                          // Top 0B: MY TOOLS App-Icon Dock (Pehle jaisa!)
            document.getElementById("trending-split"),            // 1. Explore 1,006+ Expert-Reviewed AI Solutions
            document.getElementById("nx-finder-section"),         // 2. 2-Click AI Tool Finder
            document.getElementById("directory"),                 // 3. All AI Tools Directory
            document.getElementById("compare"),                   // 4. Interactive AI Comparison
            document.getElementById("nx-recipes-section"),        // 5. Ready-Made AI Workflow Recipes
            document.getElementById("nexora-prompt-library"),     // 6. Copy-Paste AI Prompt Library
            document.getElementById("top-picks"),                 // 7. Category-Wise Top #1 & #2 AI Tools
            contactSec                                            // 8. About & Submit Form
        ].filter(Boolean);

        fullPageSequence.forEach(sec => {
            if (sec.parentNode === container) {
                container.appendChild(sec);
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", arrangeAll);
    } else {
        arrangeAll();
    }
    setTimeout(arrangeAll, 200);
})();// ===== MOVE FOOTER TO THE VERY BOTTOM OF THE PAGE =====
(function fixFooterAtBottom() {
    function moveFooter() {
        const footer = document.querySelector("footer.footer");
        if (footer && footer.parentNode) {
            footer.parentNode.appendChild(footer);
        }
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", moveFooter);
    } else {
        moveFooter();
    }
    setTimeout(moveFooter, 250);
})();// ===== CLEANUP DUPLICATE "1,006+,1,006+" & FIX NAVBAR TEXT =====
(function cleanDuplicateCounts() {
    function fixTexts() {
        // Fix duplicate 1,006+,1,006+ anywhere in body text
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        let node;
        while ((node = walker.nextNode())) {
            if (node.nodeValue && node.nodeValue.includes("1,006+")) {
                node.nodeValue = node.nodeValue
                    .replace(/1,006\+\s*,\s*1,006\+/g, "1,006+")
                    .replace(/1,006\+\s+1,006\+/g, "1,006+")
                    .replace(/Top\s+1,006\+\s+Picks/gi, "Top 2 Picks");
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fixTexts);
    } else {
        fixTexts();
    }
    setTimeout(fixTexts, 300);
    setTimeout(fixTexts, 800);
})();// ===== NEXORA CLEAN LAYOUT: DEFAULT EXPANDED/MINIMIZED + 100% FREE UNLIMITED PILL =====
(function setupCleanLayoutAndFreeFilter() {
    function injectFreeUnlimitedFilter() {
        const catBar = document.getElementById("categoryBar");
        if (!catBar || document.getElementById("freeUnlimitedPillBtn")) return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "freeUnlimitedPillBtn";
        btn.className = "cat-btn";
        btn.textContent = "✨ 100% Free Unlimited";
        btn.style.borderColor = "rgba(16, 185, 129, 0.45)";
        btn.style.color = "#34d399";

        let active = false;
        btn.addEventListener("click", () => {
            active = !active;
            btn.classList.toggle("active", active);
            btn.style.background = active ? "#10b981" : "";
            btn.style.color = active ? "#060b19" : "#34d399";

            const searchInput = document.getElementById("searchInput");
            if (searchInput) {
                searchInput.value = active ? "Unlimited" : "";
                searchInput.dispatchEvent(new Event("input", { bubbles: true }));
            }
        });

        catBar.appendChild(btn);
    }

    function applyDefaultAccordionStates() {
        // 1. Expand "All AI Tools Directory" (#directory) by default
        const dirBtn = document.getElementById("directoryToggleBtn");
        const dirBody = document.getElementById("directoryBody");
        const dirChevron = document.getElementById("directoryChevron");
        if (dirBtn && dirBody && dirBody.hidden) {
            dirBody.hidden = false;
            dirBtn.setAttribute("aria-expanded", "true");
            if (dirChevron) dirChevron.textContent = "▲";
        }

        // 2. Minimize "Interactive AI Comparison" (#compare) by default
        const cmpBtn = document.getElementById("compareToggleBtn");
        const cmpBody = document.getElementById("compareBodyWrap");
        const cmpChevron = document.getElementById("compareChevron");
        if (cmpBtn && cmpBody && !cmpBody.hidden) {
            cmpBody.hidden = true;
            cmpBtn.setAttribute("aria-expanded", "false");
            if (cmpChevron) cmpChevron.textContent = "▼";
        }

        // 3. Auto-minimize Trending, Workflow Recipes & Prompt Library headers if expanded
        document.querySelectorAll("button, .collapsible-header, [data-accordion-toggle]").forEach((el) => {
            const txt = (el.textContent || "").toLowerCase();
            const isTargetMinimize =
                txt.includes("trending right now") ||
                txt.includes("workflow recipes") ||
                txt.includes("prompt library") ||
                txt.includes("category-wise top");

            if (isTargetMinimize && el.getAttribute("aria-expanded") === "true") {
                el.click();
            }
        });
    }

    function init() {
        injectFreeUnlimitedFilter();
        setTimeout(applyDefaultAccordionStates, 350);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
// ===== FIXED ACCORDION + PAGINATION (REMOVES .nx-section-collapsed LOCK) =====
(function nexoraFinalAccordionFix() {
    function setup() {
        // 1. Compact Pagination (Prev | 1 2 3 ... 68 | Next)
        window.renderDirectoryPagination = function(totalPages) {
            const el = document.getElementById("directoryPagination");
            if (!el) return;
            if (totalPages <= 1) { el.innerHTML = ""; return; }
            const cur = typeof currentDirectoryPage !== "undefined" ? currentDirectoryPage : 1;
            const pages = Array.from(new Set([1, totalPages, cur, cur - 1, cur + 1]))
                .filter(p => p >= 1 && p <= totalPages).sort((a, b) => a - b);
            let html = `<button type="button" class="page-btn" onclick="changeDirectoryPage(${cur - 1})" ${cur === 1 ? "disabled" : ""}>← Prev</button>`;
            let prev = 0;
            for (const p of pages) {
                if (prev && p - prev > 1) html += `<span style="color:#94a3b8;padding:0 4px;">…</span>`;
                html += `<button type="button" class="page-btn ${p === cur ? "active" : ""}" onclick="changeDirectoryPage(${p})">${p}</button>`;
                prev = p;
            }
            html += `<button type="button" class="page-btn" onclick="changeDirectoryPage(${cur + 1})" ${cur === totalPages ? "disabled" : ""}>Next →</button>`;
            el.innerHTML = html;
        };
        if (typeof renderDirectory === "function") renderDirectory();

        // 2. Fix Finder, Workflow Recipes & Prompt Library Toggles Properly
        [
            { id: "nx-finder-section", open: true },
            { id: "nx-recipes-section", open: false },
            { id: "nexora-prompt-library", open: false }
        ].forEach(cfg => {
            const sec = document.getElementById(cfg.id);
            if (!sec) return;
            const panel = sec.querySelector(".nx-panel, .nx-prompt-panel");
            const header = panel ? panel.querySelector(".nx-panel-header") : null;
            if (!panel || !header) return;

            // Remove old forced-hide class from all inner children
            panel.querySelectorAll(".nx-section-collapsed").forEach(el => {
                el.classList.remove("nx-section-collapsed");
                el.style.display = "";
            });

            // Clone header to strip old conflicting click listeners
            const cleanHeader = header.cloneNode(true);
            header.parentNode.replaceChild(cleanHeader, header);
            cleanHeader.querySelectorAll("button, .chevron-icon").forEach(b => b.remove());

            // Wrap all content after header inside one clean body container
            let body = panel.querySelector(".nx-clean-body");
            if (!body) {
                body = document.createElement("div");
                body.className = "nx-clean-body";
                while (cleanHeader.nextSibling) {
                    body.appendChild(cleanHeader.nextSibling);
                }
                panel.appendChild(body);
            }

            const arrow = document.createElement("span");
            arrow.className = "chevron-icon";
            arrow.textContent = cfg.open ? "▲" : "▼";
            cleanHeader.style.cursor = "pointer";
            cleanHeader.style.marginBottom = cfg.open ? "18px" : "0";
            cleanHeader.appendChild(arrow);

            body.style.display = cfg.open ? "block" : "none";

            cleanHeader.addEventListener("click", () => {
                const isClosed = body.style.display === "none";
                body.style.display = isClosed ? "block" : "none";
                arrow.textContent = isClosed ? "▲" : "▼";
                cleanHeader.style.marginBottom = isClosed ? "18px" : "0";
            });
        });

        // 3. Native Sections (Directory Open ▲, Trending & Compare Closed ▼)
        [
            { id: "directory", open: true },
            { id: "trending-split", open: false },
            { id: "compare", open: false }
        ].forEach(cfg => {
            const sec = document.getElementById(cfg.id);
            if (!sec) return;
            const btn = sec.querySelector(".collapsible-header");
            const body = sec.querySelector(".collapsible-body");
            const chev = btn ? btn.querySelector(".chevron-icon") : null;
            if (btn && body) {
                body.hidden = !cfg.open;
                btn.setAttribute("aria-expanded", String(cfg.open));
                if (chev) chev.textContent = cfg.open ? "▲" : "▼";
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => setTimeout(setup, 300));
    } else {
        setTimeout(setup, 300);
    }
})();// ===== STEP 36: MONETIZATION ENGINE (AFFILIATE LINKS + DISCLOSURE + FEATURED LISTING) =====
(function setupNexoraMonetization() {
    // 1. Central Affiliate Referral Links (Replace # with your referral URLs once approved)
    const AFFILIATE_LINKS = {
        "elevenlabs-voice": "https://try.elevenlabs.io/w93fe9h0qhfx",   // https://elevenlabs.io/?from=YOUR_ID
        "elevenlabs": "https://try.elevenlabs.io/w93fe9h0qhfx",
        "heygen-avatars": "",     // https://heygen.com/?sid=YOUR_ID
        "jasper-ai": "",          // https://jasper.ai?fpr=YOUR_ID
        "jasper": "",
        "copy-ai": "",            // https://www.copy.ai/?via=YOUR_ID
        "notion-ai-workspace": "",// https://affiliate.notion.so/YOUR_ID
        "notion-ai": "",
        "gamma-ai-presentations": "",
        "kling-ai-video": "",
        "suno-ai-music": ""
    };

    // 2. Auto-apply affiliate links across AI_TOOLS dataset
    function applyAffiliateUrls() {
        if (typeof AI_TOOLS === "undefined") return;
        AI_TOOLS.forEach(tool => {
            const refUrl = AFFILIATE_LINKS[tool.id];
            if (refUrl && refUrl.startsWith("http")) {
                tool.officialUrl = refUrl;
                tool.isAffiliate = true;
            }
        });
    }

    // 3. Add FTC/Google-Compliant Affiliate Disclosure in Footer
    function injectAffiliateDisclosure() {
        const footer = document.querySelector(".footer-content");
        if (!footer || document.getElementById("nx-affiliate-disclosure")) return;

        const note = document.createElement("p");
        note.id = "nx-affiliate-disclosure";
        note.style.cssText = "font-size:0.78rem;color:#94a3b8;max-width:760px;margin:8px auto 0;line-height:1.5;";
        note.textContent = "Disclosure: Nexora AI is an independent directory. Some outbound links may be affiliate links—if you sign up through them, we may earn a small commission at zero extra cost to you.";
        footer.appendChild(note);
    }

    // 4. Upgrade Contact / Submit Form with Paid "Featured / Top Pick" Listing Option
    function upgradeSponsorshipForm() {
        const select = document.querySelector('select[name="inquiry_type"]');
        if (!select || select.querySelector('option[value="Featured Tool Listing ($29/mo)"]')) return;

        const opt = document.createElement("option");
        opt.value = "Featured Tool Listing ($29/mo)";
        opt.textContent = "⭐ Featured / Top Pick Listing ($29/mo)";
        select.insertBefore(opt, select.options[1] || null);
    }

    function initMonetization() {
        applyAffiliateUrls();
        injectAffiliateDisclosure();
        upgradeSponsorshipForm();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initMonetization);
    } else {
        initMonetization();
    }
})();// ===== STEP 38: AUTO-ADD PRIVACY POLICY LINK IN FOOTER =====
(function addPrivacyLinkToFooter() {
    const links = document.querySelector(".footer-links");
    if (links && !links.querySelector('a[href*="privacy.html"]')) {
        const a = document.createElement("a");
        a.href = "/privacy.html";
        a.textContent = "Privacy Policy";
        links.appendChild(a);
    }
})();// ===== STEP 40: DEDICATED "⭐ TOP PICKS" CATEGORY FILTER FOR HIGH-VALUE AI TOOLS =====
(function addTopPicksCategory() {
    const TOP_PICK_SLUGS = [
        "elevenlabs", "heygen", "synthesia", "murf-ai", "jasper",
        "copy-ai", "writesonic", "fliki", "opusclip", "notion-ai",
        "chatgpt", "claude", "gemini", "perplexity", "midjourney"
    ];

    function isTopPickTool(tool) {
        const hay = `${tool.id || ""} ${tool.name || ""}`.toLowerCase();
        return TOP_PICK_SLUGS.some(slug => hay.includes(slug));
    }

    function setupTopPicksPill() {
        const bar = document.getElementById("categoryBar");
        if (!bar || bar.querySelector('[data-cat="Top Picks"]')) return;

        const btn = document.createElement("button");
        btn.className = "cat-pill";
        btn.dataset.cat = "Top Picks";
        btn.textContent = "⭐ Top Picks";

        // Insert right after the "All" button
        const firstBtn = bar.querySelector("button");
        if (firstBtn && firstBtn.nextSibling) {
            bar.insertBefore(btn, firstBtn.nextSibling);
        } else {
            bar.appendChild(btn);
        }

        btn.addEventListener("click", () => {
            bar.querySelectorAll("button").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Temporarily tag matching tools so existing directory filter & pagination work seamlessly
            if (typeof AI_TOOLS !== "undefined") {
                AI_TOOLS.forEach(t => {
                    if (!t._origCat) t._origCat = t.category;
                    t.category = isTopPickTool(t) ? "Top Picks" : t._origCat;
                });
            }
            if (typeof currentCategory !== "undefined") currentCategory = "Top Picks";
            if (typeof currentPage !== "undefined") currentPage = 1;
            if (typeof renderDirectory === "function") renderDirectory();
        });

        // Restore original categories whenever user clicks any other category button
        bar.querySelectorAll("button").forEach(otherBtn => {
            if (otherBtn === btn) return;
            otherBtn.addEventListener("click", () => {
                if (typeof AI_TOOLS !== "undefined") {
                    AI_TOOLS.forEach(t => {
                        if (t._origCat) t.category = t._origCat;
                    });
                }
            }, true);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setupTopPicksPill);
    } else {
        setupTopPicksPill();
    }
})();// ===== STEP 41: NEXORA PRO DIGITAL PLAYBOOKS STORE (3 PRODUCTS) =====
(function injectNexoraPlaybooksStore() {
    const PLAYBOOKS = [
        {
            badge: "MOST POPULAR • ₹149",
            title: "The Zero-Cost AI Stack & System Prompting Playbook",
            desc: "Replace $300/mo (₹25,000/mo) paid subscriptions with verified free-tier loopholes, offline local AI tools, and 4-block system prompt frames.",
            price: "₹149",
            url: "https://topmate.io/abhas_sinha10/2461299",
            accent: "#3b82f6"
        },
        {
            badge: "FLAGSHIP BLUEPRINT • ₹199",
            title: "Faceless AI Content & Micro-SaaS Automation Blueprint",
            desc: "Complete ₹0-to-$500 execution roadmap: automated faceless YouTube/Shorts pipeline, zero-cost micro-SaaS launch stack, and monetization systems.",
            price: "₹199",
            url: "https://topmate.io/abhas_sinha10/2461423",
            accent: "#8b5cf6"
        },
        {
            badge: "PROMPT VAULT • ₹99",
            title: "Top 1% System Prompt Engineering & Anti-Hallucination Vault",
            desc: "50+ copy-paste system prompt architectures, Chain-of-Verification accuracy loops, and JSON templates for coding, research, and content.",
            price: "₹99",
            url: "https://topmate.io/abhas_sinha10/2461434",
            accent: "#10b981"
        }
    ];

    function setupPlaybooksStore() {
        // 1. Add "📘 Playbooks" pill in Navbar scrolling smoothly to store
        const nav = document.getElementById("navLinks");
        if (nav && !nav.querySelector(".playbook-nav-pill")) {
            const navLink = document.createElement("a");
            navLink.href = "#nexora-playbooks-store";
            navLink.className = "playbook-nav-pill";
            navLink.textContent = "📘 Playbooks";
            navLink.style.cssText = "background: linear-gradient(135deg, #2563eb, #7c3aed); color: #fff; padding: 6px 12px; border-radius: 999px; font-weight: 700; font-size: 0.82rem; text-decoration: none; white-space: nowrap;";
            const contactCta = nav.querySelector(".nav-cta");
            if (contactCta) {
                nav.insertBefore(navLink, contactCta);
            } else {
                nav.appendChild(navLink);
            }
        }

        // 2. Inject 3-Card Digital Store Showcase right above #directory
        const directorySection = document.getElementById("directory");
        if (!directorySection || document.getElementById("nexora-playbooks-store")) return;

        const cardsHtml = PLAYBOOKS.map(item => `
            <div style="background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(148, 163, 184, 0.22); border-radius: 14px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; box-shadow: 0 8px 24px rgba(0,0,0,0.22);">
                <div>
                    <span style="display: inline-block; background: rgba(59, 130, 246, 0.16); color: #93c5fd; border: 1px solid rgba(96, 165, 250, 0.35); font-size: 0.7rem; font-weight: 700; letter-spacing: 0.05em; padding: 3px 9px; border-radius: 999px; margin-bottom: 10px;">${item.badge}</span>
                    <h3 style="margin: 0 0 8px; font-size: 1.08rem; color: #f8fafc; font-weight: 800; line-height: 1.35;">${item.title}</h3>
                    <p style="margin: 0; color: #cbd5e1; font-size: 0.88rem; line-height: 1.5;">${item.desc}</p>
                </div>
                <div style="padding-top: 6px; border-top: 1px solid rgba(148, 163, 184, 0.14); display: flex; align-items: center; justify-content: space-between; gap: 10px;">
                    <span style="font-size: 1.15rem; font-weight: 800; color: #f8fafc;">${item.price} <small style="font-size: 0.72rem; font-weight: 500; color: #94a3b8;">PDF</small></span>
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="background: linear-gradient(135deg, ${item.accent}, #6366f1); color: #ffffff; font-weight: 700; font-size: 0.86rem; padding: 9px 15px; border-radius: 9px; text-decoration: none; white-space: nowrap; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);">
                        Get Instant PDF ↗
                    </a>
                </div>
            </div>
        `).join("");

        const storeSection = document.createElement("section");
        storeSection.id = "nexora-playbooks-store";
        storeSection.style.cssText = "padding: 24px 0 10px;";
        storeSection.innerHTML = `
            <div class="container">
                <div style="background: linear-gradient(135deg, rgba(30, 58, 138, 0.32), rgba(88, 28, 135, 0.28)); border: 1px solid rgba(96, 165, 250, 0.3); border-radius: 18px; padding: 24px;">
                    <div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 10px; margin-bottom: 18px;">
                        <div>
                            <span style="display: inline-block; color: #60a5fa; font-size: 0.75rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 4px;">📘 NEXORA DIGITAL PLAYBOOKS • 2026 EDITION</span>
                            <h2 style="margin: 0; font-size: 1.4rem; color: #f8fafc; font-weight: 800;">Pro AI Execution Guides & Prompt Vaults</h2>
                        </div>
                        <span style="font-size: 0.8rem; color: #94a3b8;">Instant UPI / Card Checkout & Auto-PDF Delivery via Topmate</span>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 16px;">
                        ${cardsHtml}
                    </div>
                </div>
            </div>
        `;
        directorySection.parentNode.insertBefore(storeSection, directorySection);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setupPlaybooksStore);
    } else {
        setupPlaybooksStore();
    }
})();// ===== EXACT PLAYBOOKS POSITION FIX (RUNS AFTER 150MS ORDER TIMER) =====
(function fixPlaybooksFinal() {
    function moveStore() {
        const store = document.getElementById("nexora-playbooks-store");
        const directory = document.getElementById("directory");

        if (store && directory && directory.parentNode) {
            // Sirf tabhi move karo jab woh directory ke theek upar na ho
            if (store.nextElementSibling !== directory) {
                directory.parentNode.insertBefore(store, directory);
            }
        }

        // Scroll hamesha smooth aur unlocked rahe
        document.documentElement.style.overflowY = "auto";
        document.body.style.overflowY = "auto";
        document.body.style.overflowX = "hidden";
    }

    // Purane 150ms timer ke baad run hoga taaki position lock rahe
    window.addEventListener("load", () => {
        setTimeout(moveStore, 250);
        setTimeout(moveStore, 700);
    });

    if (document.readyState === "complete") {
        setTimeout(moveStore, 250);
    }
})();// ===== 3-BUG SURGICAL FIX (EXACT CARD ALIGNMENT + NO PLAYBOOKS FLASH) =====
(function nexoraSurgicalFixes() {
    if (!document.getElementById("nx-scroll-margin-fix")) {
        const st = document.createElement("style");
        st.id = "nx-scroll-margin-fix";
        st.textContent = `
            section, #nexora-playbooks-store, #directory, #compare, #trending-split, #top-picks, #contact {
                scroll-margin-top: 88px !important;
            }
        `;
        document.head.appendChild(st);
    }

    function applyFixes(revealPlaybooks = false) {
        // 1. Lock Playbooks Store right after 2-Click Finder before revealing it
        const playbooks = document.getElementById("nexora-playbooks-store");
        const finder = document.getElementById("nx-finder-section");
        const directory = document.getElementById("directory");
        if (playbooks) {
            if (finder && finder.parentNode && finder.nextElementSibling !== playbooks) {
                finder.parentNode.insertBefore(playbooks, finder.nextSibling);
            } else if (!finder && directory && directory.parentNode && directory.previousElementSibling !== playbooks) {
                directory.parentNode.insertBefore(playbooks, directory);
            }
            if (
                revealPlaybooks &&
                ((finder && finder.nextElementSibling === playbooks) ||
                    (!finder && directory && directory.previousElementSibling === playbooks))
            ) {
                playbooks.classList.add("nx-ready");
            }
        }

        // 2. Replace Hinglish text in 2-Click AI Tool Finder with clean English
        const goalLabel = document.querySelector('label[for="nxGoalSelect"]');
        if (goalLabel && /aapko|kaam/i.test(goalLabel.textContent)) {
            goalLabel.textContent = "1. What do you want to do?";
        }
        const goalSelect = document.getElementById("nxGoalSelect");
        if (goalSelect) {
            Array.from(goalSelect.options).forEach(opt => {
                if (/video banana/i.test(opt.textContent)) {
                    opt.textContent = "Video Creation / Reels & Shorts";
                }
            });
        }

        // 3. Fix misplaced ChatGPT subtitle & match ChatGPT card layout to Claude/Gemini
        const trendingSplit = document.getElementById("trending-split");
        if (trendingSplit) {
            trendingSplit.querySelectorAll("p").forEach(p => {
                if (
                    /Versatile conversational AI assistant for brainstorming/i.test(p.textContent) &&
                    !p.closest("article, .featured-card, .tool-card, .pill-card")
                ) {
                    p.textContent = "Discover top trending, verified AI tools with honest free-tier limits and expert guides.";
                }
            });

            const trendingGrid = document.getElementById("trendingGrid");
            if (trendingGrid) {
                const sampleP = trendingGrid.querySelector("article > p, .featured-card > p, .tool-card > p");
                trendingGrid.querySelectorAll("article, .featured-card, .tool-card").forEach(card => {
                    const heading = card.querySelector("h3, h4");
                    if (heading && /^ChatGPT\b/i.test(heading.textContent.trim())) {
                        const chatDesc = "Versatile conversational AI assistant for brainstorming, writing, coding, image analysis, and voice conversations.";
                        let p = Array.from(card.children).find(el => el.tagName === "P");
                        if (!p) {
                            p = document.createElement("p");
                            if (sampleP && sampleP.className) p.className = sampleP.className;
                            else p.style.cssText = "font-size:0.86rem;color:#94a3b8;line-height:1.45;margin:12px 0;";
                            if (card.firstElementChild) {
                                card.firstElementChild.insertAdjacentElement("afterend", p);
                            } else {
                                card.appendChild(p);
                            }
                        }
                        if (!p.textContent.trim()) p.textContent = chatDesc;
                    }
                });
            }
        }
    }

    applyFixes(false);
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => applyFixes(false));
    }
    setTimeout(() => applyFixes(true), 350);
    setTimeout(() => {
        applyFixes(true);
        const pb = document.getElementById("nexora-playbooks-store");
        if (pb) pb.classList.add("nx-ready");
    }, 900);
})();// ===== NEXORA AI — RECHECKED FINAL PRO POLISH PATCH (ZERO BUGS) =====
(function nexoraFinalProUpgrade() {
    // 1. Polish CSS (Hide duplicate homepage Playbooks box + crisp icons + clean text clamp)
    if (!document.getElementById("nx-pro-polish-css")) {
        const style = document.createElement("style");
        style.id = "nx-pro-polish-css";
        style.textContent = `
            /* Hide old homepage Playbooks box since dedicated /playbooks.html is now live */
            #nexora-playbooks-store {
                display: none !important;
            }
            /* Prevent awkward mid-word text truncation on cards */
            .pill-card p, .tool-card p, .featured-card p {
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            /* Crisp light container behind dark favicons/icons */
            #my-tools-dock img, .dock-app-item img, .tool-logo, .pill-card img, .tool-card img {
                background: rgba(255, 255, 255, 0.94) !important;
                padding: 3px !important;
                border-radius: 8px !important;
                object-fit: contain !important;
            }
            /* Compact SEO internal links box locked strictly inside footer */
            #nx-seo-links-strip {
                max-width: 1120px;
                width: calc(100% - 32px);
                margin: 0 auto 28px;
                padding: 18px 20px;
                background: rgba(11, 19, 43, 0.88);
                border: 1px solid rgba(148, 163, 184, 0.16);
                border-radius: 14px;
                text-align: left;
            }
            #nx-seo-links-strip h3 {
                font-size: 0.9rem;
                color: #94a3b8;
                margin: 0 0 12px;
                font-weight: 700;
            }
            .nx-seo-pills {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .nx-seo-pills a {
                font-size: 0.8rem;
                color: #cbd5e1;
                background: #111c3a;
                border: 1px solid rgba(148, 163, 184, 0.18);
                padding: 5px 11px;
                border-radius: 999px;
                text-decoration: none;
                transition: border-color 0.2s, color 0.2s;
            }
            .nx-seo-pills a:hover {
                border-color: #38bdf8;
                color: #ffffff;
            }
        `;
        document.head.appendChild(style);
    }

    // Safe text-node updater (preserves child arrow spans like ▲ / ▼ and click listeners)
    function updateDirectText(el, replacer) {
        el.childNodes.forEach(node => {
            if (node.nodeType === 3 && node.nodeValue) {
                const updated = replacer(node.nodeValue);
                if (updated !== node.nodeValue) {
                    node.nodeValue = updated;
                }
            }
        });
    }

    function toSlug(id) {
        return String(id || "").replace(/[^a-zA-Z0-9-]/g, "-").toLowerCase().replace(/^-+|-+$/g, "");
    }

    function applyProUpgrade() {
        // 2. Sync browser tab title
        if (/1,006\+/i.test(document.title)) {
            document.title = document.title.replace(/1,006\+/gi, "940+");
        }

        // 3. Link Navbar Playbooks & Submit/Contact to real standalone pages
        const header = document.querySelector("header, .navbar");
        if (header) {
            header.querySelectorAll("a").forEach(a => {
                const txt = (a.textContent || "").trim();
                const href = a.getAttribute("href") || "";

                if (/playbook/i.test(txt) && href !== "/playbooks.html") {
                    const fresh = a.cloneNode(true);
                    fresh.setAttribute("href", "/playbooks.html");
                    a.replaceWith(fresh);
                } else if ((/submit|contact|advertise/i.test(txt) || href === "#contact" || href === "#advertise") && href !== "/advertise.html") {
                    const fresh = a.cloneNode(true);
                    fresh.setAttribute("href", "/advertise.html");
                    fresh.textContent = "Submit / Feature";
                    a.replaceWith(fresh);
                } else if (/1,006\+/i.test(txt)) {
                    updateDirectText(a, t => t.replace(/1,006\+/gi, "940+"));
                }
            });
        }

        // 4. Cleanly update/add About, Playbooks, Submit/Feature links in Footer (no duplicates)
        const footers = document.querySelectorAll("footer");
        const mainFooter = footers.length ? footers[footers.length - 1] : null;
        const footerLinks = mainFooter ? mainFooter.querySelector(".footer-links, nav") : null;
        if (footerLinks && !footerLinks.dataset.nxLinksAdded) {
            footerLinks.dataset.nxLinksAdded = "1";
            footerLinks.querySelectorAll("a").forEach(a => {
                const href = a.getAttribute("href") || "";
                if (href === "#about") {
                    a.setAttribute("href", "/about.html");
                    a.textContent = "About";
                } else if (href === "#advertise" || href === "#contact") {
                    a.setAttribute("href", "/advertise.html");
                    a.textContent = "Submit / Feature";
                }
            });

            // Remove duplicate Submit / Feature if both #advertise and #contact existed
            let seenAdvertise = false;
            footerLinks.querySelectorAll('a[href="/advertise.html"]').forEach(a => {
                if (seenAdvertise) a.remove();
                else seenAdvertise = true;
            });

            [
                { text: "Playbooks", href: "/playbooks.html" },
                { text: "Submit / Feature", href: "/advertise.html" },
                { text: "About", href: "/about.html" }
            ].forEach(item => {
                if (!footerLinks.querySelector(`a[href="${item.href}"]`)) {
                    const link = document.createElement("a");
                    link.href = item.href;
                    link.textContent = item.text;
                    footerLinks.appendChild(link);
                }
            });
        }

        // 5. Consistent 940+ copy + clean short dock/button labels without breaking arrows
        document.querySelectorAll("h1, h2, h3, p, span, button, a, .badge").forEach(el => {
            updateDirectText(el, raw => {
                let t = raw;
                if (/Explore 1,006\+ Expert-Reviewed AI Solutions/i.test(t)) {
                    t = t.replace(/Explore 1,006\+ Expert-Reviewed AI Solutions/gi, "Explore 940+ Curated AI Tools • Top 50 Hand-Tested");
                }
                if (/1,006\+/i.test(t)) {
                    t = t.replace(/1,006\+/gi, "940+");
                }
                const trimmed = t.trim();
                if (/^Show All\s*\(/i.test(trimmed)) return "Show All";
                if (/^Google NotebookLM$/i.test(trimmed)) return "NotebookLM";
                if (/^Google Gemini$/i.test(trimmed)) return "Gemini";
                if (/^Microsoft Copilot$/i.test(trimmed)) return "Copilot";
                return t;
            });
        });

        // 6. Shorter, crisp mobile search placeholder
        const searchInput = document.getElementById("searchInput");
        if (searchInput && window.innerWidth < 640) {
            searchInput.setAttribute("placeholder", "Search 940+ AI tools...");
        }

        // 7. Lock SEO internal links box INSIDE mainFooter with 100% real generated /tools/ slugs
        if (mainFooter) {
            let strip = document.getElementById("nx-seo-links-strip");
            if (!strip) {
                let topReviews = [];
                if (typeof AI_TOOLS !== "undefined" && Array.isArray(AI_TOOLS) && AI_TOOLS.length > 0) {
                    topReviews = AI_TOOLS
                        .filter(t => t && t.id && t.name && t.officialUrl)
                        .slice(0, 12)
                        .map(t => [toSlug(t.id), t.name]);
                } else {
                    topReviews = [
                        ["chatgpt", "ChatGPT"],
                        ["claude", "Claude"],
                        ["gemini", "Gemini"],
                        ["deepseek", "DeepSeek"],
                        ["grok", "Grok"],
                        ["perplexity", "Perplexity"],
                        ["microsoft-copilot", "Microsoft Copilot"],
                        ["adobe-firefly", "Adobe Firefly"],
                        ["writesonic", "Writesonic"]
                    ];
                }

                strip = document.createElement("div");
                strip.id = "nx-seo-links-strip";
                strip.innerHTML = `
                    <h3>Hand-Tested AI Tool Reviews &amp; Free Limits (2026)</h3>
                    <div class="nx-seo-pills">
                        ${topReviews.map(([slug, label]) => `<a href="/tools/${slug}.html">${label} Free Limit &rarr;</a>`).join("")}
                    </div>
                `;
            }
            if (strip.parentNode !== mainFooter) {
                mainFooter.insertBefore(strip, mainFooter.firstChild);
            }
        }
    }

    function fastReveal() {
        applyProUpgrade();
        // Cut artificial 1.6s loader wait down to ~0.18s once DOM settles
        setTimeout(() => {
            applyProUpgrade();
            document.documentElement.classList.add("nx-loaded");
        }, 180);
        setTimeout(applyProUpgrade, 650);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fastReveal);
    } else {
        fastReveal();
    }
})();// ===== NEXORA AI — ACTIVE THEORY-STYLE FULL INTRO + SCROLL REVEAL (WRAPPER FOR REAL HOMEPAGE) =====
(function nexoraActiveTheoryExperience() {
    if (window.__nxATActive || document.getElementById("nx-at-stage")) return;

    // ---------- EASY CONFIG (Sirf yahan change karna ho toh karo) ----------
    const BG_VIDEO_URL = "";          // Apna .mp4 clip daalna ho toh yahan naam likho, e.g. "nexora-bg.mp4"
    const ENABLE_POINTER_SWAY = true; // Gentle mouse parallax (false kar doge toh camera locked rahega)
    const ENABLE_PRELOADER = true;    // ASCII /39 slash preloader dikhana hai ya seedha hero

    // Shared tool deep-links (?tool=chatgpt) ya anchor jumps (#directory) par intro skip karo
    const hasDeepLink = /[?&]tool=/.test(window.location.search) || (window.location.hash && window.location.hash.length > 1);
    const prefersReduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (hasDeepLink || prefersReduced) {
        document.documentElement.classList.add("nx-at-done");
        return;
    }

    // Live site par per-visit 1 baar dikhane ke liye neeche ke try block ko uncomment kar dena:
    // try {
    //     if (sessionStorage.getItem("nx_at_seen")) {
    //         document.documentElement.classList.add("nx-at-done");
    //         return;
    //     }
    //     sessionStorage.setItem("nx_at_seen", "1");
    // } catch (_) {}

    window.__nxATActive = true;

    // Load Space Grotesk (wide geometric uppercase) + JetBrains Mono (Active Theory micro-copy & counter)
    if (!document.getElementById("nx-at-fonts")) {
        const lk = document.createElement("link");
        lk.id = "nx-at-fonts";
        lk.rel = "stylesheet";
        lk.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap";
        document.head.appendChild(lk);
    }

    // ---------- STYLES ----------
    const style = document.createElement("style");
    style.id = "nx-at-css";
    style.textContent = `
        /* Purana rounded blue 'N' CSS loader suppress karo */
        html:not(.nx-at-done) body::before,
        html:not(.nx-at-done) body::after {
            content: none !important;
            display: none !important;
            animation: none !important;
        }
        /* index.html ke opacity:0 loading shield se naye stage & preloader ko protect karo */
        html:not(.nx-loaded) body > #nx-at-stage,
        html:not(.nx-loaded) body > #nx-at-spacer,
        html:not(.nx-loaded) body > #nx-at-preloader:not(.nx-at-exit) {
            opacity: 1 !important;
            pointer-events: auto !important;
            animation: none !important;
        }
        /* Real navbar ko tab tak smoothly hide rakho jab tak Active Theory curtain upar hai */
        html.nx-at-cover header.navbar,
        html.nx-at-cover .navbar {
            opacity: 0 !important;
            pointer-events: none !important;
            transition: opacity 0.35s ease !important;
        }
        html:not(.nx-at-cover) header.navbar,
        html:not(.nx-at-cover) .navbar {
            transition: opacity 0.45s ease !important;
        }

        /* Normal-flow scroll spacer at very top of real homepage */
        #nx-at-spacer {
            position: relative;
            width: 100%;
            height: 235vh;
            background: #02050a;
            pointer-events: none;
            z-index: 1;
        }

        /* Fixed viewport stage that slides up seamlessly into real homepage */
        #nx-at-stage {
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100vh;
            height: 100dvh;
            overflow: hidden;
            background: #020408;
            z-index: 9500;
            will-change: transform;
            font-family: 'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            color: #f8fafc;
        }

        /* Real background MP4 video slot */
        #nx-at-bgvid {
            position: absolute;
            inset: -2%;
            width: 104%;
            height: 104%;
            object-fit: cover;
            z-index: 0;
            opacity: 0;
            filter: brightness(0.46) contrast(1.18) saturate(1.15);
            transition: opacity 0.8s ease;
            pointer-events: none;
        }
        #nx-at-bgvid.is-ready {
            opacity: 1;
        }

        /* Main Canvas: procedural showreel fallback + twin ribbons + particle fountain + 3D glass 'N' coin */
        #nx-at-canvas {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            display: block;
            z-index: 2;
            pointer-events: none;
        }

        /* Subtle film grain + edge vignette for cinematic cohesion */
        .nx-at-vignette {
            position: absolute;
            inset: 0;
            z-index: 3;
            pointer-events: none;
            background:
                radial-gradient(ellipse 76% 70% at 50% 48%, rgba(2, 6, 14, 0.08) 0%, rgba(1, 3, 8, 0.62) 100%),
                linear-gradient(to bottom, rgba(1, 3, 8, 0.55) 0%, transparent 18%, transparent 78%, rgba(1, 3, 8, 0.72) 100%);
        }
        .nx-at-grain {
            position: absolute;
            inset: 0;
            z-index: 4;
            pointer-events: none;
            opacity: 0.055;
            background-image: radial-gradient(rgba(255,255,255,0.65) 0.55px, transparent 0.55px);
            background-size: 3px 3px;
        }

        /* Top-right Active Theory elongated glassmorphic pill nav (TOOLS ---- CONTACT) */
        .nx-at-pillnav {
            position: absolute;
            top: 26px;
            right: 30px;
            z-index: 8;
            display: inline-flex;
            align-items: center;
            gap: 14px;
            padding: 11px 22px;
            border-radius: 999px;
            background: rgba(5, 10, 18, 0.58);
            border: 1px solid rgba(226, 232, 240, 0.22);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        }
        .nx-at-pillnav button {
            background: transparent;
            border: none;
            color: rgba(241, 245, 249, 0.9);
            font-family: 'JetBrains Mono', monospace;
            font-size: 11px;
            font-weight: 500;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            cursor: pointer;
            padding: 2px 4px;
            transition: color 0.2s ease, transform 0.2s ease;
        }
        .nx-at-pillnav button:hover {
            color: #60a5fa;
            transform: translateY(-1px);
        }
        .nx-at-pill-line {
            width: 34px;
            height: 1px;
            background: linear-gradient(90deg, rgba(148,163,184,0.45), rgba(96,165,250,0.85), rgba(148,163,184,0.45));
        }

        /* Subtle top-left minimal brand mark */
        .nx-at-brand-top {
            position: absolute;
            top: 32px;
            left: 32px;
            z-index: 8;
            font-family: 'JetBrains Mono', monospace;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: rgba(226, 232, 240, 0.72);
            user-select: none;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        .nx-at-brand-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #38bdf8;
            box-shadow: 0 0 12px rgba(56, 189, 248, 0.95);
        }

        /* Editorial Scroll Reveal Block (Exact Active Theory 00:40 layout!) */
        .nx-at-reveal {
            position: absolute;
            inset: 0;
            z-index: 6;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: clamp(28px, 5vw, 80px);
            padding: 0 clamp(26px, 7.5vw, 118px);
            pointer-events: none;
            will-change: transform, opacity;
            opacity: 0;
            transform: translate3d(0, 56px, 0);
        }
        .nx-at-reveal-left {
            max-width: 760px;
        }
        .nx-at-bigtitle {
            margin: 0;
            font-family: 'Space Grotesk', 'Inter', sans-serif;
            font-weight: 600;
            font-size: clamp(2.55rem, 6.2vw, 5.2rem);
            line-height: 0.93;
            letter-spacing: -0.025em;
            text-transform: uppercase;
            color: #f8fbff;
            text-shadow: 0 8px 36px rgba(0, 0, 0, 0.72), 0 0 38px rgba(56, 189, 248, 0.16);
        }
        .nx-at-bigtitle .nx-cyan-word {
            color: #e0f2fe;
        }
        .nx-at-reveal-right {
            max-width: 300px;
            font-family: 'JetBrains Mono', monospace;
            text-transform: uppercase;
            color: rgba(226, 232, 240, 0.86);
            font-size: clamp(0.62rem, 0.84vw, 0.72rem);
            line-height: 1.62;
            letter-spacing: 0.06em;
            text-shadow: 0 2px 18px rgba(0, 0, 0, 0.9);
            display: flex;
            flex-direction: column;
            gap: 14px;
            pointer-events: auto;
        }
        .nx-at-meta-label {
            color: #60a5fa;
            font-weight: 600;
            letter-spacing: 0.14em;
        }
        .nx-at-enter-btn {
            align-self: flex-start;
            margin-top: 4px;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 10px 18px;
            border-radius: 999px;
            border: 1px solid rgba(96, 165, 250, 0.45);
            background: rgba(6, 14, 28, 0.72);
            color: #eff6ff;
            font-family: 'JetBrains Mono', monospace;
            font-size: 10.5px;
            font-weight: 600;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            cursor: pointer;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            transition: background 0.22s ease, border-color 0.22s ease, transform 0.22s ease;
        }
        .nx-at-enter-btn:hover {
            background: rgba(37, 99, 235, 0.35);
            border-color: #38bdf8;
            transform: translateY(-2px);
        }

        /* Bottom minimal hero scroll indicator + instant skip */
        .nx-at-bottom-bar {
            position: absolute;
            left: 30px;
            right: 30px;
            bottom: 24px;
            z-index: 8;
            display: flex;
            align-items: center;
            justify-content: space-between;
            pointer-events: none;
            transition: opacity 0.35s ease;
        }
        .nx-at-bottom-bar > * { pointer-events: auto; }
        .nx-at-scroll-cue {
            font-family: 'JetBrains Mono', monospace;
            font-size: 10px;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: rgba(203, 213, 225, 0.72);
            display: inline-flex;
            align-items: center;
            gap: 10px;
        }
        .nx-at-scroll-dot {
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #38bdf8;
            animation: nxAtPulse 1.4s ease-in-out infinite;
        }
        @keyframes nxAtPulse {
            0%, 100% { transform: scale(1); opacity: 0.45; }
            50% { transform: scale(1.7); opacity: 1; }
        }
        .nx-at-skip-home {
            background: rgba(5, 10, 18, 0.56);
            border: 1px solid rgba(148, 163, 184, 0.28);
            color: rgba(226, 232, 240, 0.82);
            border-radius: 999px;
            padding: 6px 14px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 10px;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            cursor: pointer;
            backdrop-filter: blur(8px);
            transition: border-color 0.2s ease, color 0.2s ease;
        }
        .nx-at-skip-home:hover {
            border-color: #60a5fa;
            color: #ffffff;
        }

        /* ASCII /39 Preloader Overlay (matches 00:03-00:08 in video) */
        #nx-at-preloader {
            position: fixed;
            inset: 0;
            z-index: 999999;
            background: #000000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 1;
            transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #nx-at-preloader.nx-at-exit {
            opacity: 0 !important;
            pointer-events: none !important;
        }
        #nx-at-pre-canvas {
            width: 100%;
            height: 100%;
            display: block;
        }
        .nx-at-pre-skip {
            position: absolute;
            bottom: 24px;
            right: 26px;
            background: transparent;
            border: 1px solid rgba(148, 163, 184, 0.28);
            color: rgba(226, 232, 240, 0.72);
            border-radius: 999px;
            padding: 6px 14px;
            font-family: 'JetBrains Mono', monospace;
            font-size: 10px;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            cursor: pointer;
        }

        @media (max-width: 820px) {
            .nx-at-brand-top { top: 20px; left: 20px; font-size: 10px; }
            .nx-at-pillnav { top: 16px; right: 16px; padding: 8px 14px; gap: 10px; }
            .nx-at-pill-line { width: 18px; }
            .nx-at-pillnav button { font-size: 10px; }
            .nx-at-reveal {
                flex-direction: column;
                justify-content: center;
                align-items: flex-start;
                padding: 0 24px;
                gap: 24px;
            }
            .nx-at-reveal-right { max-width: 100%; }
            .nx-at-bottom-bar { left: 20px; right: 20px; bottom: 18px; }
        }
    `;
    document.head.appendChild(style);

    // ---------- DOM INJECTION ----------
    const spacer = document.createElement("div");
    spacer.id = "nx-at-spacer";
    spacer.setAttribute("aria-hidden", "true");

    const stage = document.createElement("div");
    stage.id = "nx-at-stage";
    stage.innerHTML = `
        ${BG_VIDEO_URL ? `<video id="nx-at-bgvid" src="${BG_VIDEO_URL}" autoplay muted loop playsinline preload="auto"></video>` : ""}
        <canvas id="nx-at-canvas"></canvas>
        <div class="nx-at-vignette"></div>
        <div class="nx-at-grain"></div>

        <div class="nx-at-brand-top">
            <span class="nx-at-brand-dot"></span>
            <span>NEXORA AI</span>
        </div>

        <nav class="nx-at-pillnav" aria-label="Intro Navigation">
            <button type="button" id="nxAtToolsBtn">TOOLS</button>
            <span class="nx-at-pill-line"></span>
            <button type="button" id="nxAtContactBtn">CONTACT</button>
        </nav>

        <div class="nx-at-reveal" id="nxAtReveal">
            <div class="nx-at-reveal-left">
                <div class="nx-at-bigtitle">
                    <div>DISCOVER</div>
                    <div class="nx-cyan-word">COMPARE</div>
                    <div>CREATE</div>
                </div>
            </div>
            <div class="nx-at-reveal-right">
                <span class="nx-at-meta-label">CURATED FOR 2026</span>
                <div>1,006+ verified AI tools with transparent free-tier limits, honest pricing &amp; zero hidden paywalls.</div>
                <div>Built for students, creators &amp; developers to find the right AI stack in seconds.</div>
                <button type="button" class="nx-at-enter-btn" id="nxAtEnterBtn">Enter Homepage ↓</button>
            </div>
        </div>

        <div class="nx-at-bottom-bar" id="nxAtBottomBar">
            <span class="nx-at-scroll-cue"><span class="nx-at-scroll-dot"></span>Scroll to explore</span>
            <button type="button" class="nx-at-skip-home" id="nxAtSkipHome">Skip to Directory ↓</button>
        </div>
    `;

    let preloader = null;
    if (ENABLE_PRELOADER) {
        preloader = document.createElement("div");
        preloader.id = "nx-at-preloader";
        preloader.innerHTML = `
            <canvas id="nx-at-pre-canvas"></canvas>
            <button type="button" class="nx-at-pre-skip" id="nxAtPreSkip">Skip</button>
        `;
    }

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const easeInOutCubic = (t) => {
        t = clamp(t, 0, 1);
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    function mount() {
        if (!document.body) return;
        document.documentElement.classList.add("nx-at-cover");
        document.body.insertBefore(spacer, document.body.firstChild);
        document.body.appendChild(stage);
        if (preloader) document.body.appendChild(preloader);

        const bgVid = document.getElementById("nx-at-bgvid");
        if (bgVid) {
            const onReady = () => bgVid.classList.add("is-ready");
            bgVid.addEventListener("canplay", onReady, { once: true });
            bgVid.play().catch(() => {});
        }

        const revealEl = document.getElementById("nxAtReveal");
        const bottomBar = document.getElementById("nxAtBottomBar");
        const canvas = document.getElementById("nx-at-canvas");
        const ctx = canvas.getContext("2d");

        // Smooth scroll helpers
        const jumpToHomeTop = () => {
            window.scrollTo({ top: spacer.offsetHeight, behavior: "smooth" });
        };
        const jumpToId = (id) => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            else jumpToHomeTop();
        };

        document.getElementById("nxAtToolsBtn")?.addEventListener("click", () => jumpToId("directory"));
        document.getElementById("nxAtContactBtn")?.addEventListener("click", () => jumpToId("contact"));
        document.getElementById("nxAtEnterBtn")?.addEventListener("click", jumpToHomeTop);
        document.getElementById("nxAtSkipHome")?.addEventListener("click", jumpToHomeTop);

        // ---------- 1. ASCII /39 SLASH PRELOADER (00:03 -> 00:08 vibe, fast ~2.5s) ----------
        let preDone = !preloader;
        if (preloader) {
            const pc = document.getElementById("nx-at-pre-canvas");
            const pctx = pc.getContext("2d");
            let pRaf = null;
            const pStart = performance.now();

            const resizePre = () => {
                const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
                pc.width = Math.max(1, Math.floor(window.innerWidth * dpr));
                pc.height = Math.max(1, Math.floor(window.innerHeight * dpr));
                pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            };
            resizePre();

            const closePreloader = () => {
                if (preDone) return;
                preDone = true;
                if (pRaf) cancelAnimationFrame(pRaf);
                window.removeEventListener("resize", resizePre);
                preloader.classList.add("nx-at-exit");
                setTimeout(() => {
                    preloader?.remove();
                    document.documentElement.classList.add("nx-at-done");
                }, 580);
            };

            document.getElementById("nxAtPreSkip")?.addEventListener("click", closePreloader);
            window.addEventListener("resize", resizePre);

            const drawPre = (now) => {
                if (preDone) return;
                const t = (now - pStart) / 1000;
                const W = window.innerWidth;
                const H = window.innerHeight;
                const cx = W / 2;
                const cy = H / 2;
                const R = Math.min(W, H) * 0.105;

                pctx.clearRect(0, 0, W, H);
                pctx.fillStyle = "#000000";
                pctx.fillRect(0, 0, W, H);

                // Phase 1 (0 -> 1.45s): ASCII slash circle fills top-to-bottom + /39 counter
                const fillP = clamp(t / 1.42, 0, 1);
                const pulseP = t > 1.38 ? clamp((t - 1.38) / 1.0, 0, 1) : 0;

                pctx.save();
                pctx.font = "500 11px 'JetBrains Mono', monospace";
                pctx.textAlign = "center";
                pctx.textBaseline = "middle";

                const step = 10;
                const rowsTop = -R * 0.92;
                const rowsBot = R * 0.92;
                const cutoffY = lerp(rowsTop, rowsBot, fillP);

                for (let y = rowsTop; y <= rowsBot; y += step) {
                    if (y > cutoffY && pulseP === 0) continue;
                    const halfSpan = Math.sqrt(Math.max(0, R * R - y * y));
                    for (let x = -halfSpan; x <= halfSpan; x += step * 0.85) {
                        const ch = (Math.floor(x + y + t * 8) % 2 === 0) ? "/" : "\\";
                        const alpha = y < cutoffY - step * 2 ? 0.34 : 0.78;
                        pctx.fillStyle = `rgba(203, 213, 225, ${alpha * (1 - pulseP * 0.45)})`;
                        pctx.fillText(ch, cx + x, cy + y);
                    }
                }

                // Electric blue dashed ring + radiating wave splines + side brackets (00:06.0 -> 00:07.3)
                if (pulseP > 0) {
                    const ringAlpha = Math.sin(pulseP * Math.PI);
                    pctx.strokeStyle = `rgba(59, 130, 246, ${0.85 * ringAlpha})`;
                    pctx.lineWidth = 2;
                    pctx.beginPath();
                    pctx.arc(cx, cy, R * (1.06 + pulseP * 0.1), 0, Math.PI * 2);
                    pctx.stroke();

                    // Wavy radiating blue energy splines
                    const rays = 14;
                    for (let i = 0; i < rays; i++) {
                        const a = (i / rays) * Math.PI * 2 + pulseP * 0.25;
                        const r0 = R * 1.12;
                        const r1 = R * (1.72 + pulseP * 0.62);
                        pctx.strokeStyle = `rgba(56, 189, 248, ${0.62 * ringAlpha})`;
                        pctx.lineWidth = 1.6;
                        pctx.beginPath();
                        for (let s = 0; s <= 12; s++) {
                            const u = s / 12;
                            const rr = lerp(r0, r1, u);
                            const wobble = Math.sin(u * Math.PI * 2.5 + t * 8 + i) * 10 * u;
                            const px = cx + Math.cos(a) * rr - Math.sin(a) * wobble;
                            const py = cy + Math.sin(a) * rr + Math.cos(a) * wobble;
                            if (s === 0) pctx.moveTo(px, py);
                            else pctx.lineTo(px, py);
                        }
                        pctx.stroke();
                    }

                    // Left & right curved pulsing sound-wave arcs
                    [-1, 1].forEach((side) => {
                        for (let k = 0; k < 2; k++) {
                            const arcX = cx + side * R * (2.2 + k * 0.75 + pulseP * 0.6);
                            pctx.strokeStyle = `rgba(56, 189, 248, ${(0.55 - k * 0.2) * ringAlpha})`;
                            pctx.lineWidth = 2 - k * 0.6;
                            pctx.beginPath();
                            pctx.arc(arcX, cy, R * (0.45 + k * 0.55), side > 0 ? -0.9 : Math.PI - 0.9, side > 0 ? 0.9 : Math.PI + 0.9);
                            pctx.stroke();
                        }
                    });
                }

                // Counter below dome (/39 -> /00), then >>> inside circle
                if (pulseP < 0.35) {
                    const leftCount = Math.max(0, Math.round((1 - fillP) * 39));
                    pctx.font = "600 13px 'JetBrains Mono', monospace";
                    pctx.fillStyle = "rgba(241, 245, 249, 0.92)";
                    pctx.fillText(`/${String(leftCount).padStart(2, "0")}`, cx, cy + R + 22);
                } else {
                    pctx.font = "600 14px 'JetBrains Mono', monospace";
                    pctx.fillStyle = `rgba(248, 250, 252, ${0.95 * (1 - (pulseP - 0.7) / 0.3)})`;
                    pctx.fillText(">>>", cx, cy);
                }
                pctx.restore();

                if (t >= 2.48) {
                    closePreloader();
                    return;
                }
                pRaf = requestAnimationFrame(drawPre);
            };
            pRaf = requestAnimationFrame(drawPre);
            // Safety fallback timer
            setTimeout(closePreloader, 3400);
        }

        // ---------- 2. HERO + SCROLL SCENE (SPRITE BOKEH + VIDEO FALLBACK + 3D GLASS 'N' COIN) ----------
        let W = window.innerWidth;
        let H = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

        const resize = () => {
            W = window.innerWidth;
            H = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 1.75);
            canvas.width = Math.max(1, Math.floor(W * dpr));
            canvas.height = Math.max(1, Math.floor(H * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener("resize", resize);

        // Pre-rendered radial bokeh sprite cache (ultra-smooth 60fps particles)
        const PALETTE = [
            "56, 189, 248",  // electric cyan
            "59, 130, 246",  // Nexora electric blue
            "94, 234, 212",  // iridescent mint-teal (Active Theory vibe)
            "234, 198, 108", // warm gold accent sparks
            "167, 139, 250", // faint prism violet hint
            "226, 232, 240"  // soft pearl highlight
        ];
        const sprites = PALETTE.map((rgb) => {
            const sc = document.createElement("canvas");
            sc.width = 64; sc.height = 64;
            const gctx = sc.getContext("2d");
            const grad = gctx.createRadialGradient(32, 32, 1, 32, 32, 30);
            grad.addColorStop(0, `rgba(255, 255, 255, 0.92)`);
            grad.addColorStop(0.24, `rgba(${rgb}, 0.85)`);
            grad.addColorStop(0.62, `rgba(${rgb}, 0.24)`);
            grad.addColorStop(1, `rgba(${rgb}, 0)`);
            gctx.fillStyle = grad;
            gctx.beginPath();
            gctx.arc(32, 32, 30, 0, Math.PI * 2);
            gctx.fill();
            return sc;
        });

        const PARTICLE_COUNT = W < 768 ? 160 : 280;
        const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
            const band = Math.random();
            return {
                x: Math.random(),                       // normalized 0..1
                y: Math.random(),                       // normalized 0..1
                z: 0.25 + Math.random() * 1.15,         // depth size & parallax speed
                vx: (Math.random() - 0.5) * 0.012,
                vy: -(0.025 + Math.random() * 0.065),   // gentle upward rising fountain
                size: 2.2 + Math.pow(Math.random(), 2.2) * 14,
                sprite: sprites[i % sprites.length],
                alpha: 0.22 + Math.random() * 0.58,
                phase: Math.random() * Math.PI * 2,
                side: band < 0.5 ? -1 : 1               // upper vs lower parting curtain on scroll
            };
        });

        // Subtle pointer sway state
        let ptrX = 0, ptrY = 0, smPtrX = 0, smPtrY = 0;
        if (ENABLE_POINTER_SWAY) {
            window.addEventListener("mousemove", (e) => {
                ptrX = (e.clientX / Math.max(1, W) - 0.5) * 2;
                ptrY = (e.clientY / Math.max(1, H) - 0.5) * 2;
            }, { passive: true });
        }

        // Procedural moody film-reel backdrop (used when BG_VIDEO_URL is empty, or softly layered under video)
        function drawProceduralFilmReel(t, revealP) {
            const hasVideo = Boolean(bgVid && bgVid.classList.contains("is-ready"));
            if (hasVideo) return;

            // Slow atmospheric color-grade cycling (dark obsidian-blue -> moody teal -> deep slate -> faint indigo)
            const cycle = (Math.sin(t * 0.22) + 1) * 0.5;
            const cycle2 = (Math.sin(t * 0.14 + 2.0) + 1) * 0.5;

            const bg = ctx.createLinearGradient(0, 0, W, H);
            bg.addColorStop(0, `rgb(${Math.round(3 + cycle * 12)}, ${Math.round(8 + cycle2 * 14)}, ${Math.round(16 + (1 - cycle) * 16)})`);
            bg.addColorStop(0.52, `rgb(${Math.round(4 + cycle2 * 16)}, ${Math.round(12 + cycle * 16)}, ${Math.round(24 + cycle * 14)})`);
            bg.addColorStop(1, `rgb(${Math.round(2 + cycle * 8)}, ${Math.round(5 + cycle2 * 10)}, ${Math.round(14 + cycle2 * 18)})`);
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, W, H);

            // Drifting volumetric showreel light cones / abstract silhouettes (gives authentic looping video energy)
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 4; i++) {
                const bx = W * (0.22 + 0.56 * ((Math.sin(t * (0.18 + i * 0.04) + i * 1.9) + 1) * 0.5));
                const by = H * (0.28 + 0.44 * ((Math.cos(t * (0.15 + i * 0.03) + i * 2.4) + 1) * 0.5));
                const br = Math.min(W, H) * (0.34 + 0.12 * Math.sin(t * 0.3 + i));
                const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
                const col = i === 0 ? "18, 92, 168" : i === 1 ? "16, 120, 126" : i === 2 ? "62, 48, 128" : "120, 92, 42";
                const op = (i === 3 ? 0.07 : 0.11) * (1 - revealP * 0.25);
                g.addColorStop(0, `rgba(${col}, ${op})`);
                g.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(bx, by, br, 0, Math.PI * 2);
                ctx.fill();
            }

            // Soft diagonal film-reel light sweep across the dark backdrop
            const sweepX = ((t * 0.09) % 1.8 - 0.4) * W;
            const sw = ctx.createLinearGradient(sweepX - 180, 0, sweepX + 180, H * 0.6);
            sw.addColorStop(0, "rgba(56, 189, 248, 0)");
            sw.addColorStop(0.5, "rgba(96, 165, 250, 0.055)");
            sw.addColorStop(1, "rgba(56, 189, 248, 0)");
            ctx.fillStyle = sw;
            ctx.fillRect(0, 0, W, H);
            ctx.restore();
        }

        // Twin glowing intersecting curved ribbons below the coin (Active Theory signature stand)
        function drawRibbons(cx, cy, R, t, revealP) {
            const alpha = clamp(1 - revealP * 0.72, 0.18, 1);
            const drop = H - cy;
            const crossY = cy + R * 1.48;
            const spreadTop = R * 0.42;
            const spreadBot = R * (1.28 + Math.sin(t * 0.9) * 0.06);

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.lineCap = "round";

            [-1, 1].forEach((dir) => {
                const grad = ctx.createLinearGradient(cx, cy + R * 0.65, cx, H);
                grad.addColorStop(0, dir < 0 ? "rgba(56, 189, 248, 0.92)" : "rgba(234, 198, 108, 0.85)");
                grad.addColorStop(0.42, "rgba(226, 232, 240, 0.62)");
                grad.addColorStop(1, dir < 0 ? "rgba(59, 130, 246, 0.16)" : "rgba(94, 234, 212, 0.14)");

                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.65;
                ctx.shadowColor = dir < 0 ? "rgba(56, 189, 248, 0.65)" : "rgba(234, 198, 108, 0.45)";
                ctx.shadowBlur = 10;

                ctx.beginPath();
                ctx.moveTo(cx + dir * spreadTop, cy + R * 0.62);
                ctx.bezierCurveTo(
                    cx + dir * spreadTop * 2.15, cy + R * 1.05,
                    cx - dir * spreadTop * 0.55, crossY,
                    cx - dir * spreadBot, cy + drop + 28
                );
                ctx.stroke();
            });
            ctx.restore();
        }

        // 3D Extruded Spinning Iridescent Glass-Chrome Coin with crisp 'N' Emblem
        function drawGlassCoin(cx, cy, R, rotY, t) {
            const c = Math.cos(rotY);
            const s = Math.sin(rotY);
            const rx = Math.max(2.5, Math.abs(c) * R);
            const depth = R * 0.28; // Thick solid glass-ring edge
            const ringThick = Math.max(6, R * 0.19);
            const slices = 18;

            ctx.save();

            // Outer ambient prismatic halo
            const halo = ctx.createRadialGradient(cx, cy, R * 0.4, cx, cy, R * 1.75);
            halo.addColorStop(0, "rgba(59, 130, 246, 0.14)");
            halo.addColorStop(0.5, "rgba(56, 189, 248, 0.08)");
            halo.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(cx, cy, R * 1.75, 0, Math.PI * 2);
            ctx.fill();

            // Translucent dark tinted glass center (lets background video/headline peek through!)
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(cx, cy, Math.max(1, rx - ringThick * 0.3), R - ringThick * 0.3, 0, 0, Math.PI * 2);
            const innerGlass = ctx.createRadialGradient(cx - rx * 0.25, cy - R * 0.25, 2, cx, cy, R);
            innerGlass.addColorStop(0, "rgba(24, 48, 92, 0.24)");
            innerGlass.addColorStop(0.65, "rgba(6, 12, 24, 0.34)");
            innerGlass.addColorStop(1, "rgba(18, 36, 72, 0.44)");
            ctx.fillStyle = innerGlass;
            ctx.fill();
            ctx.restore();

            // Draw beveled extruded ring slices back-to-front
            const dir = c >= 0 ? 1 : -1;
            for (let i = 0; i < slices; i++) {
                const u = i / (slices - 1);          // 0 = back, 1 = front
                const zLocal = (u - 0.5) * depth * dir;
                const ox = cx + zLocal * s;
                const bevel = 1 - Math.pow((u - 0.5) * 1.82, 4) * 0.06;
                const sRx = Math.max(1.8, rx * bevel);
                const sRy = R * bevel;

                // Chromatic rainbow-blue dispersion around the spinning glass rim
                const hueShift = (u * 0.9 + t * 0.12 + rotY * 0.25) * Math.PI * 2;
                const grad = ctx.createLinearGradient(ox - sRx, cy - sRy, ox + sRx, cy + sRy);
                if (i === slices - 1) {
                    grad.addColorStop(0, "rgba(248, 250, 252, 0.96)");
                    grad.addColorStop(0.28, "rgba(56, 189, 248, 0.92)");
                    grad.addColorStop(0.55, "rgba(234, 198, 108, 0.72)");
                    grad.addColorStop(0.78, "rgba(59, 130, 246, 0.94)");
                    grad.addColorStop(1, "rgba(167, 139, 250, 0.85)");
                } else {
                    const rr = Math.round(115 + 115 * Math.sin(hueShift));
                    const gg = Math.round(165 + 75 * Math.sin(hueShift + 2.0));
                    const bb = Math.round(215 + 40 * Math.sin(hueShift + 4.0));
                    const edgeShade = 0.24 + 0.55 * Math.abs(Math.sin(u * Math.PI));
                    grad.addColorStop(0, `rgba(${rr}, ${gg}, ${bb}, ${edgeShade * 0.92})`);
                    grad.addColorStop(0.5, `rgba(18, 30, 56, ${edgeShade * 0.78})`);
                    grad.addColorStop(1, `rgba(${bb}, ${rr}, 255, ${edgeShade * 0.95})`);
                }

                ctx.strokeStyle = grad;
                ctx.lineWidth = i === slices - 1 ? ringThick * 0.55 : ringThick;
                ctx.beginPath();
                ctx.ellipse(ox, cy, sRx, sRy, 0, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Crisp razor specular ring highlight on front face
            const frontX = cx + (depth * 0.5 * dir) * s;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.ellipse(frontX, cy, Math.max(1, rx * 0.95), R * 0.95, 0, -Math.PI * 0.78, -Math.PI * 0.22);
            ctx.stroke();

            // Inner geometric beveled 'N' emblem (visible cleanly from both faces while spinning)
            if (Math.abs(c) > 0.08) {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.scale(Math.abs(c), 1);

                const nh = R * 0.86;
                const nw = R * 0.72;
                const strokeW = Math.max(4, R * 0.145);

                const nGrad = ctx.createLinearGradient(-nw / 2, -nh / 2, nw / 2, nh / 2);
                nGrad.addColorStop(0, "#f8fafc");
                nGrad.addColorStop(0.45, "#60a5fa");
                nGrad.addColorStop(0.75, "#38bdf8");
                nGrad.addColorStop(1, "#cbd5e1");

                ctx.strokeStyle = nGrad;
                ctx.lineWidth = strokeW;
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
                ctx.shadowColor = "rgba(56, 189, 248, 0.65)";
                ctx.shadowBlur = 14;

                ctx.beginPath();
                ctx.moveTo(-nw * 0.42, nh * 0.40);
                ctx.lineTo(-nw * 0.42, -nh * 0.40);
                ctx.lineTo(nw * 0.42, nh * 0.40);
                ctx.lineTo(nw * 0.42, -nh * 0.40);
                ctx.stroke();
                ctx.restore();
            }

            ctx.restore();
        }

        // ---------- 3. MAIN RENDER & SEAMLESS SCROLL LOOP ----------
        let rafId = null;
        let lastTs = performance.now();
        let coinRotY = 0;

        const render = (now) => {
            const dt = Math.min(0.05, (now - lastTs) / 1000);
            lastTs = now;
            const t = now / 1000;

            const scrollY = window.scrollY || window.pageYOffset || 0;
            const spacerH = spacer.offsetHeight || H * 2.35;
            const stickyEnd = spacerH - H; // Exact seam point (1.35 * vh)

            // Hide stage & pause drawing when user is deep inside the real Nexora AI homepage
            const pastStage = scrollY > spacerH + 24;
            if (pastStage) {
                if (stage.style.visibility !== "hidden") {
                    stage.style.visibility = "hidden";
                    if (bgVid && !bgVid.paused) bgVid.pause();
                }
                document.documentElement.classList.remove("nx-at-cover");
                rafId = requestAnimationFrame(render);
                return;
            } else {
                if (stage.style.visibility === "hidden") {
                    stage.style.visibility = "visible";
                    if (bgVid && bgVid.paused) bgVid.play().catch(() => {});
                }
            }

            // Toggle real navbar visibility smoothly right as real homepage enters
            if (scrollY < spacerH - H * 0.42) {
                document.documentElement.classList.add("nx-at-cover");
            } else {
                document.documentElement.classList.remove("nx-at-cover");
            }

            // Reveal progress (0 = centered hero, 1 = parted particles + DISCOVER/COMPARE/CREATE)
            const revealP = easeInOutCubic(clamp(scrollY / Math.max(1, stickyEnd * 0.85), 0, 1));

            // Seamless curtain slide-up (exact zero-gap handoff into real homepage)
            const curtainOffset = scrollY > stickyEnd ? -(scrollY - stickyEnd) : 0;
            stage.style.transform = `translate3d(0, ${curtainOffset}px, 0)`;

            // Update DOM editorial text reveal
            if (revealEl) {
                revealEl.style.opacity = `${clamp((revealP - 0.14) / 0.58, 0, 1)}`;
                const ty = lerp(52, 0, revealP);
                revealEl.style.transform = `translate3d(0, ${ty}px, 0)`;
                revealEl.style.pointerEvents = revealP > 0.55 ? "auto" : "none";
            }
            if (bottomBar) {
                bottomBar.style.opacity = `${clamp(1 - revealP * 1.8, 0, 1)}`;
            }

            // Smooth pointer sway
            smPtrX = lerp(smPtrX, ptrX, 0.06);
            smPtrY = lerp(smPtrY, ptrY, 0.06);

            // Clear frame cleanly
            ctx.clearRect(0, 0, W, H);
            drawProceduralFilmReel(t, revealP);

            // Coin target position & size (shifts right & zooms gently on scroll like 00:40.6!)
            const isMobile = W < 820;
            const baseR = Math.min(W, H) * (isMobile ? 0.175 : 0.155);
            const coinR = lerp(baseR, baseR * (isMobile ? 1.1 : 1.32), revealP);
            const coinX = lerp(W * 0.5, isMobile ? W * 0.5 : W * 0.57, revealP) + smPtrX * 22;
            const coinY = lerp(H * 0.43, isMobile ? H * 0.30 : H * 0.49, revealP) + smPtrY * 14 + Math.sin(t * 1.05) * 6;

            // Background layer particles (behind coin)
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.y += p.vy * dt * (0.65 + p.z * 0.55);
                p.x += p.vx * dt + Math.sin(t * 0.8 + p.phase) * 0.00018;
                if (p.y < -0.08) { p.y = 1.08; p.x = Math.random(); }
                if (p.x < -0.05) p.x = 1.05;
                if (p.x > 1.05) p.x = -0.05;

                // Parting curtain offset on scroll: opens crisp horizontal gap for typography
                const splitPush = revealP * (H * 0.34) * (p.y < 0.5 ? -1 : 1) * (0.55 + 0.45 * p.z);
                const px = p.x * W + smPtrX * 36 * p.z;
                const py = p.y * H + splitPush + smPtrY * 22 * p.z;
                const r = p.size * (0.7 + p.z * 0.55) * (1 + revealP * 0.25);

                // Slightly dim particles inside the text clearing band when revealed
                const inTextBand = Math.abs(py - H * 0.5) < H * 0.20 ? 0.16 : 1;
                const tw = 0.72 + 0.28 * Math.sin(t * 2.1 + p.phase);
                ctx.globalAlpha = p.alpha * tw * lerp(1, inTextBand, revealP);

                if (p.z <= 0.92) {
                    ctx.drawImage(p.sprite, px - r, py - r, r * 2, r * 2);
                }
            }
            ctx.restore();

            // Ribbons & spinning 3D glass 'N' coin
            drawRibbons(coinX, coinY, coinR, t, revealP);
            coinRotY += dt * lerp(0.88, 0.42, revealP);
            // Bias slightly toward 3/4 rim angle when scrolled so the thick glass edge frames the headline
            const drawAngle = lerp(coinRotY, Math.sin(t * 0.55) * 0.35 + 1.08, revealP * 0.75);
            drawGlassCoin(coinX, coinY, coinR, drawAngle, t);

            // Foreground bokeh particles (in front of coin for lush 3D depth)
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                if (p.z <= 0.92) continue;
                const splitPush = revealP * (H * 0.42) * (p.y < 0.5 ? -1 : 1);
                const px = p.x * W + smPtrX * 52 * p.z;
                const py = p.y * H + splitPush + smPtrY * 32 * p.z;
                const r = p.size * (0.85 + p.z * 0.65) * (1 + revealP * 0.32);
                const inTextBand = Math.abs(py - H * 0.5) < H * 0.22 ? 0.12 : 1;
                const tw = 0.7 + 0.3 * Math.sin(t * 1.9 + p.phase);
                ctx.globalAlpha = p.alpha * 0.85 * tw * lerp(1, inTextBand, revealP);
                ctx.drawImage(p.sprite, px - r, py - r, r * 2, r * 2);
            }
            ctx.restore();

            rafId = requestAnimationFrame(render);
        };
        rafId = requestAnimationFrame(render);
    }

    if (document.body) mount();
    else document.addEventListener("DOMContentLoaded", mount, { once: true });
})();