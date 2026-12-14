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
initCompareSelectors();