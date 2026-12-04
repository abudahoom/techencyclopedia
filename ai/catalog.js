// AI Encyclopedia: curated bilingual reference; examples are illustrative, not vendor demos.
window.AI_CATALOG = [
  {
    "id": "wispr-flow",
    "cat": [
      "transcribers",
      "tools",
      "dictation"
    ],
    "name": "Wispr Flow",
    "nameAr": "ويسبر فلو",
    "summary": "Voice typing that inserts polished text into the app you’re using. Wispr announced Canto-2, its newest named speech-to-text model, on November 24, 2026.",
    "summaryAr": "إملاء صوتي يُدخل نصًا منسقًا في التطبيق الذي تستخدمه. أعلنت ويسبر عن Canto-2، أحدث نموذج مُسمّى لديها لتحويل الكلام إلى نص، في 24 نوفمبر 2026.",
    "example": "Say: “Can we have the meeting at 6? Actually, never mind, 8 PM.” → Intended text: “Can we have the meeting at 8 PM?” This illustrates Backtrack; review what it writes.",
    "exampleAr": "قل: «ممكن نجتمع الساعة 6؟ لا، خلّها الساعة 8 مساءً.» ← النص المقصود: «ممكن نجتمع الساعة 8 مساءً؟» هذا مثال على Backtrack، فراجع النص الناتج.",
    "url": "https://wisprflow.ai/",
    "sourceUrl": "https://docs.wisprflow.ai/articles/5373093536-how-do-i-use-smart-formatting-and-backtrack",
    "sourceLabel": "Wispr · Smart Formatting & Backtrack",
    "tags": [
      "dictation",
      "voice typing",
      "Canto-2",
      "إملاء",
      "Notetaker"
    ],
    "updated": "2026-12-03",
    "capabilities": [
      "Voice typing while using other applications",
      "Backtrack can clean up clear spoken corrections",
      "Canto-2 is a speech model, not a desktop version number"
    ],
    "capabilitiesAr": [
      "إملاء أثناء استخدام التطبيقات الأخرى",
      "يمكن لميزة Backtrack حذف التصحيحات المنطوقة الواضحة",
      "Canto-2 نموذج صوتي وليس رقم إصدار تطبيق سطح المكتب"
    ],
    "notes": "Backtrack edits the text after transcription; ambiguous corrections may stay. See the separate Canto-2 entry for its official release and Notetaker for recording whole conversations.",
    "notesAr": "تعدّل ميزة Backtrack النص بعد التفريغ، وقد تبقى التصحيحات الملتبسة. راجع إدخال Canto-2 لإعلانه الرسمي، وNotetaker لتسجيل محادثة كاملة.",
    "sources": [
      {
        "url": "https://docs.wisprflow.ai/articles/5373093536-how-do-i-use-smart-formatting-and-backtrack",
        "label": "Wispr · Smart Formatting & Backtrack"
      },
      {
        "url": "https://wisprflow.ai/post/introducing-canto-2",
        "label": "Wispr · Canto-2 announcement"
      }
    ],
    "aliases": [
      "AI dictators",
      "speech to text",
      "voice typing"
    ],
    "related": [
      "canto-2",
      "wispr-notetaker",
      "superwhisper",
      "macwhisper",
      "wispr-ai"
    ],
    "company": "wispr-ai"
  },
  {
    "id": "chatgpt",
    "cat": [
      "tools",
      "chatbots"
    ],
    "name": "ChatGPT",
    "nameAr": "شات جي بي تي",
    "summary": "OpenAI’s assistant for text, voice, images, files and data. Browser, application connectors and extended agent actions are separate capabilities that depend on the selected experience and permissions.",
    "summaryAr": "مساعد من OpenAI للنص والصوت والصور والملفات والبيانات. التصفح وموصلات التطبيقات وتنفيذ مهام ممتدة وظائف منفصلة تعتمد على الوضع والصلاحيات.",
    "example": "Type: “Turn these notes into a short email asking to move our meeting to 8 PM.” → Example draft: “Hi, could we move our meeting to 8 PM? Thanks!” ChatGPT is drafting the message, not correcting a spoken change as you dictate.",
    "exampleAr": "اكتب: «حوّل ملاحظاتي إلى بريد قصير يطلب نقل اجتماعنا إلى الساعة 8 مساءً.» ← مسودة مثال: «مرحبًا، هل يمكننا نقل اجتماعنا إلى الساعة 8 مساءً؟ شكرًا!» هنا يكتب شات جي بي تي مسودة، لا يصحح تغيّر كلامك أثناء الإملاء.",
    "url": "https://chatgpt.com/",
    "sourceUrl": "https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview",
    "sourceLabel": "OpenAI · Capabilities overview",
    "tags": [
      "voice",
      "images",
      "files",
      "work",
      "assistant",
      "مساعد"
    ],
    "updated": "2026-12-03",
    "capabilities": [
      "Explain and transform text",
      "Analyze uploaded files and data where supported",
      "Search the web or use connected apps where configured"
    ],
    "capabilitiesAr": [
      "شرح النصوص وإعادة صياغتها",
      "تحليل الملفات والبيانات عند توفّر الميزة",
      "البحث على الويب أو استخدام التطبيقات المتصلة عند ضبطها"
    ],
    "aliases": [
      "ChatGPT chatbot"
    ],
    "related": [
      "chatgpt-work",
      "dot",
      "codex",
      "custom-gpts"
    ]
  },
  {
    "id": "claude",
    "cat": [
      "tools",
      "chatbots"
    ],
    "name": "Claude",
    "nameAr": "كلود",
    "summary": "Anthropic’s assistant for reasoning, writing and working with documents. Its Artifacts feature puts supported work beside the chat for review and iteration.",
    "summaryAr": "مساعد من Anthropic للتفكير والكتابة والعمل مع المستندات. تعرض ميزة Artifacts بعض النتائج إلى جانب المحادثة لتسهيل مراجعتها وتعديلها.",
    "example": "Ask Claude to turn a messy feature list into a checklist artifact, then revise only the acceptance criteria.",
    "exampleAr": "اطلب من كلود تحويل قائمة ميزات غير مرتبة إلى قائمة تحقق في Artifacts، ثم عدّل معايير القبول فقط.",
    "url": "https://claude.ai/",
    "sourceUrl": "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
    "sourceLabel": "Anthropic · Artifacts help",
    "tags": [
      "artifacts",
      "writing",
      "reasoning",
      "document",
      "أدوات"
    ],
    "updated": "2026-12-03",
    "capabilities": [
      "Review supported documents",
      "Create and revise supported Artifacts",
      "Separate Claude Code and optional connectors extend specific workflows"
    ],
    "capabilitiesAr": [
      "مراجعة المستندات المدعومة",
      "إنشاء مخرجات Artifacts وتعديلها",
      "Claude Code والموصلات الاختيارية توسّع طرق عمل محددة"
    ],
    "aliases": [
      "Claude chatbot"
    ],
    "related": [
      "claude-cowork",
      "claude-code",
      "claude-tag",
      "claude-research"
    ]
  },
  {
    "id": "dot",
    "cat": [
      "agents",
      "tools"
    ],
    "name": "ChatGPT Dots",
    "nameAr": "دوت في شات جي بي تي",
    "summary": "An ongoing personal agent in ChatGPT for recurring responsibilities, follow-up tasks and proactive research, with controls for what actions it can take.",
    "summaryAr": "وكيل شخصي مستمر داخل شات جي بي تي لمتابعة المسؤوليات والمهام المتكررة والبحث الاستباقي، مع إعدادات تحدد الإجراءات المسموح بها.",
    "example": "Ask your dot to check an official changelog every week and message you only when an Arabic transcription feature is announced.",
    "exampleAr": "اطلب من دوت مراجعة سجل التحديثات الرسمي أسبوعيًا وإبلاغك فقط عند إعلان ميزة تفريغ تدعم العربية.",
    "url": "https://learn.chatgpt.com/docs/dots",
    "sourceUrl": "https://learn.chatgpt.com/docs/dots/tasks-and-memory",
    "sourceLabel": "OpenAI · Tasks and memory",
    "tags": [
      "dot",
      "dots",
      "proactive",
      "automation",
      "reminders",
      "ذكاء استباقي"
    ],
    "updated": "2026-12-03",
    "capabilities": [
      "Set a recurring task where available",
      "Bring back research and items that need a decision",
      "Action permissions are separate from read-only proactive research"
    ],
    "capabilitiesAr": [
      "جدولة مهمة متكررة عند توفّر الميزة",
      "إرجاع نتائج البحث والنقاط التي تحتاج قرارًا",
      "صلاحية التنفيذ منفصلة عن البحث الاستباقي المخصّص للقراءة فقط"
    ],
    "notes": "A dot is not the same thing as an individual ChatGPT conversation or a single AI model.",
    "notesAr": "دوت ليس محادثة منفردة في شات جي بي تي ولا نموذج ذكاء اصطناعي بعينه.",
    "aliases": [
      "Dots",
      "ChatGPT Dots",
      "OpenAI Dot",
      "personal AI assistant"
    ],
    "related": [
      "chatgpt-work",
      "claude-cowork",
      "muse-ai"
    ]
  },
  {
    "id": "muse-ai",
    "cat": [
      "agents",
      "tools"
    ],
    "name": "Muse by Meta",
    "nameAr": "ميوز من ميتا",
    "summary": "Meta’s personal AI agent. Meta describes web research, work across connected apps, and multi-step tasks that can continue in the background; availability depends on rollout.",
    "summaryAr": "وكيل شخصي من ميتا. تصف ميتا قدرته على البحث في الويب والعمل عبر تطبيقات متصلة ومواصلة مهام متعددة الخطوات في الخلفية، ويختلف التوفر حسب الإطلاق.",
    "example": "In a supported region, ask Muse to compare several monitors and return a shortlist without purchasing anything.",
    "exampleAr": "في منطقة تدعم الخدمة، اطلب من ميوز مقارنة عدة شاشات وإرجاع قائمة مختصرة دون شراء أي شيء.",
    "url": "https://muse.ai/",
    "sourceUrl": "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/",
    "sourceLabel": "Meta · Muse announcement",
    "tags": [
      "Muse AI",
      "Meta",
      "personal agent",
      "WhatsApp",
      "ميوز"
    ],
    "updated": "2026-12-03",
    "capabilities": [
      "Research tasks spanning multiple steps",
      "Connected app actions where supported",
      "Task continuation in the background where available"
    ],
    "capabilitiesAr": [
      "بحث يتطلب عدة خطوات",
      "إجراءات عبر التطبيقات المتصلة عند الدعم",
      "متابعة بعض المهام في الخلفية عند التوفر"
    ],
    "notes": "The current muse.ai domain is Meta’s personal agent; the previous video host moved to Skiv. Saudi availability is not asserted here.",
    "notesAr": "يعرض نطاق muse.ai الحالي الوكيل الشخصي من ميتا. انتقلت خدمة الفيديو السابقة إلى Skiv. لا نفترض توفّر الوكيل في السعودية.",
    "aliases": [
      "Meta Muse",
      "Meta personal assistant"
    ],
    "related": [
      "meta-ai",
      "muse-code",
      "dot"
    ]
  },
  {
    "id": "canto-2",
    "cat": [
      "models",
      "transcribers"
    ],
    "name": "Canto-2",
    "nameAr": "كانتو 2",
    "summary": "Wispr’s speech recognition model announced November 24, 2026. Wispr describes improvements to recognition of names, specialized words and multilingual speech.",
    "summaryAr": "نموذج للتعرّف على الكلام أعلنت عنه ويسبر في 24 نوفمبر 2026. تقول ويسبر إنه يحسّن التعرف على الأسماء والمصطلحات المتخصصة والكلام متعدد اللغات.",
    "example": "Dictate a note mixing English PC part names and ordinary speech, then compare the output with what you said.",
    "exampleAr": "أملِ ملاحظة تجمع أسماء قطع الحاسب بالإنجليزية مع كلام عادي، ثم قارن الناتج بما قلته.",
    "url": "https://wisprflow.ai/canto-2",
    "sourceUrl": "https://wisprflow.ai/post/introducing-canto-2",
    "sourceLabel": "Wispr · Model release",
    "tags": [
      "ASR",
      "speech",
      "Wispr Flow",
      "تحويل الكلام"
    ],
    "updated": "2026-12-03",
    "notes": "Any accuracy comparisons in Wispr's announcement are vendor-reported, not results of a test run by this encyclopedia.",
    "notesAr": "مقارنات الدقة في إعلان ويسبر من إعداد الشركة، ولم تختبرها هذه الموسوعة بنفسها."
  },
  {
    "id": "consensus",
    "cat": [
      "tools",
      "companies",
      "research"
    ],
    "name": "Consensus",
    "nameAr": "كونسينسس",
    "summary": "A scientific literature search product built by Consensus NLP. It helps find and synthesize research papers with links back to supporting sources.",
    "summaryAr": "محرك للبحث في الأدبيات العلمية من Consensus NLP يساعد في العثور على الأبحاث وتلخيصها مع روابط للمصادر الداعمة.",
    "example": "Ask whether spaced repetition improves retention, then open the actual papers and compare the populations studied.",
    "exampleAr": "اسأل إن كان التكرار المتباعد يحسّن التذكّر، ثم افتح الأبحاث الأصلية وقارن الفئات التي درستها.",
    "url": "https://consensus.app/",
    "sourceUrl": "https://consensus.app/home/about-us/",
    "sourceLabel": "Consensus · About the product",
    "tags": [
      "scientific search",
      "papers",
      "citations",
      "research",
      "أبحاث"
    ],
    "updated": "2026-12-03",
    "aliases": [
      "AI research tool",
      "academic papers search"
    ],
    "related": [
      "elicit",
      "scite",
      "researchrabbit"
    ],
    "company": "consensus"
  },
  {
    "id": "elicit",
    "cat": [
      "tools",
      "companies",
      "research"
    ],
    "name": "Elicit",
    "nameAr": "إليسِت",
    "summary": "Evidence research software for searching academic papers, screening studies, and extracting information into structured review tables.",
    "summaryAr": "برنامج للبحث عن الأبحاث الأكاديمية وفرز الدراسات واستخراج المعلومات إلى جداول منظمة للمراجعة.",
    "example": "Create columns for sample size and measurement method, then verify the extracted values against the papers.",
    "exampleAr": "أنشئ أعمدة لحجم العينة وطريقة القياس، ثم تحقّق من القيم المستخرجة بالرجوع إلى الدراسات.",
    "url": "https://elicit.com/",
    "sourceUrl": "https://elicit.com/solutions/systematic-review",
    "sourceLabel": "Elicit · Systematic review workflow",
    "tags": [
      "literature review",
      "screening",
      "evidence",
      "أبحاث"
    ],
    "updated": "2026-12-03",
    "aliases": [],
    "related": [
      "consensus",
      "scite"
    ],
    "company": "elicit"
  },
  {
    "id": "notebooklm",
    "cat": [
      "tools",
      "research"
    ],
    "name": "Gemini Notebook (formerly NotebookLM)",
    "nameAr": "دفتر جيميناي (NotebookLM سابقًا)",
    "summary": "Google’s assistant for asking questions about chosen sources and generating formats such as Audio Overviews from them.",
    "summaryAr": "مساعد من جوجل لطرح أسئلة عن مصادر تختارها وإنتاج صيغ مثل الملخص الصوتي انطلاقًا منها.",
    "example": "Add your motherboard manuals, ask which boards share a connector, and open the cited sections before buying.",
    "exampleAr": "أضف أدلة اللوحات الأم، واسأل عن الأجهزة التي تشترك في موصّل، ثم افتح المقاطع المستشهد بها قبل الشراء.",
    "url": "https://notebooklm.google/",
    "sourceUrl": "https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/",
    "sourceLabel": "Google · Gemini Notebook name change",
    "tags": [
      "sources",
      "Audio Overviews",
      "notes",
      "مصادر"
    ],
    "updated": "2026-12-03",
    "aliases": [
      "NotebookLM",
      "Google NotebookLM",
      "Gemini Notebook"
    ],
    "related": [
      "gemini",
      "gemini-deep-research"
    ]
  },
  {
    "id": "perplexity",
    "cat": [
      "tools",
      "companies",
      "chatbots",
      "research"
    ],
    "name": "Perplexity",
    "nameAr": "بيربلكسيتي",
    "summary": "An answer engine that searches the web and includes sources for generated answers. Its citations let you inspect the underlying pages.",
    "summaryAr": "محرك إجابات يبحث في الويب ويضع مصادر لإجاباته. يمكنك فتح الاستشهادات والتحقق من الصفحات الأصلية.",
    "example": "Ask for the difference between two graphics cards, then check official specifications rather than relying on the summary alone.",
    "exampleAr": "اطلب الفرق بين بطاقتي رسوميات، ثم راجع المواصفات الرسمية بدل الاعتماد على الملخص وحده.",
    "url": "https://www.perplexity.ai/",
    "sourceUrl": "https://www.perplexity.ai/hub",
    "sourceLabel": "Perplexity · Product overview and FAQ",
    "tags": [
      "search",
      "citations",
      "Sonar",
      "بحث"
    ],
    "updated": "2026-12-03",
    "aliases": [],
    "related": [
      "consensus",
      "gemini-deep-research"
    ],
    "company": "perplexity"
  },
  {
    "id": "nvidia",
    "cat": [
      "companies",
      "chips"
    ],
    "name": "NVIDIA",
    "nameAr": "إنفيديا",
    "summary": "Designs GPUs and software for gaming, workstation graphics, and AI training and inference. CUDA is NVIDIA’s platform for GPU computing, not a model.",
    "summaryAr": "تصمّم وحدات معالجة رسوميات وبرمجيات للألعاب ومحطات العمل وتدريب النماذج وتشغيلها. CUDA منصة للحوسبة على وحدات إنفيديا وليست نموذجًا.",
    "example": "Check both VRAM and software compatibility before choosing a GPU for a local model.",
    "exampleAr": "راجع ذاكرة الفيديو وتوافق البرمجيات قبل اختيار بطاقة لنموذج محلي.",
    "url": "https://www.nvidia.com/",
    "sourceUrl": "https://developer.nvidia.com/cuda-zone",
    "sourceLabel": "NVIDIA · CUDA Zone",
    "tags": [
      "GPU",
      "CUDA",
      "RTX",
      "GeForce",
      "Blackwell",
      "بطاقة رسوميات"
    ],
    "updated": "2026-12-03",
    "company": "nvidia"
  },
  {
    "id": "rtx-5090",
    "cat": [
      "chips",
      "hardware"
    ],
    "name": "GeForce RTX 5090",
    "nameAr": "جيفورس RTX 5090",
    "summary": "A desktop Blackwell GPU with 32 GB of GDDR7 memory. Its Tensor Cores accelerate supported AI operations, but fitting a model also depends on its precision and runtime settings.",
    "summaryAr": "بطاقة رسوميات مكتبية بمعمارية Blackwell وذاكرة GDDR7 بسعة 32 غيغابايت. تسرّع أنوية Tensor عمليات ذكاء اصطناعي مدعومة، ويتأثر حجم النموذج الممكن تشغيله بدقة الأوزان وإعدادات التشغيل.",
    "example": "Compare two quantized versions of a model on the same card, recording memory use without assuming a faster token rate.",
    "exampleAr": "قارن نسختين مكمّمتين من نموذج واحد على البطاقة نفسها، وسجّل استهلاك الذاكرة دون افتراض سرعة استجابة أعلى.",
    "url": "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/",
    "sourceUrl": "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/",
    "sourceLabel": "NVIDIA · GPU specifications",
    "tags": [
      "PC hardware",
      "VRAM",
      "Blackwell",
      "Tensor Core",
      "GDDR7"
    ],
    "updated": "2026-12-03",
    "aliases": [],
    "related": [
      "dgx-spark",
      "ryzen-ai"
    ]
  },
  {
    "id": "amd-instinct",
    "cat": [
      "chips",
      "companies",
      "hardware"
    ],
    "name": "AMD Instinct · MI350 Series",
    "nameAr": "AMD Instinct · سلسلة MI350",
    "summary": "A family of data-center accelerators for workloads such as model training and inference. The MI350 series is not the same hardware category as a Ryzen desktop processor or Radeon gaming card.",
    "summaryAr": "عائلة مسرّعات لمراكز البيانات لمهام مثل تدريب النماذج وتشغيلها. تختلف سلسلة MI350 عن معالجات Ryzen المكتبية وبطاقات Radeon للألعاب.",
    "example": "Use AMD’s compatibility information to check whether your chosen PyTorch or inference stack supports a particular accelerator.",
    "exampleAr": "راجع معلومات AMD للتوافق قبل اختيار المسرّع لمشروع يستخدم PyTorch أو أداة استدلال.",
    "url": "https://www.amd.com/en/products/accelerators/instinct.html",
    "sourceUrl": "https://www.amd.com/en/products/accelerators/instinct/mi350.html",
    "sourceLabel": "AMD · MI350 series overview",
    "tags": [
      "GPU",
      "ROCm",
      "CDNA",
      "data center",
      "مسرّع"
    ],
    "updated": "2026-12-03",
    "aliases": [],
    "related": [
      "ryzen-ai",
      "dgx-spark"
    ]
  },
  {
    "id": "apple-neural-engine",
    "cat": [
      "chips",
      "hardware"
    ],
    "name": "Apple Neural Engine · M5",
    "nameAr": "محرك آبل العصبي · M5",
    "summary": "A dedicated neural-processing block within Apple silicon. M5 also includes GPU-side improvements; an app’s runtime decides which hardware it uses.",
    "summaryAr": "وحدة مخصّصة للحوسبة العصبية داخل رقاقات آبل. يتضمن M5 تحسينات في وحدة الرسوميات أيضًا، وتحدد بيئة تشغيل التطبيق العتاد الذي تستخدمه.",
    "example": "Check an app’s Core ML or Metal documentation rather than assuming all local models use the Neural Engine.",
    "exampleAr": "راجع توثيق Core ML أو Metal للتطبيق ولا تفترض أن جميع النماذج المحلية تستخدم المحرك العصبي.",
    "url": "https://www.apple.com/mac/",
    "sourceUrl": "https://www.apple.com/newsroom/2025/10/apple-unleashes-m5-the-next-big-leap-in-ai-performance-for-apple-silicon/",
    "sourceLabel": "Apple · M5 announcement",
    "tags": [
      "NPU",
      "Apple Silicon",
      "Core ML",
      "on-device",
      "ماك"
    ],
    "updated": "2026-12-03",
    "aliases": [],
    "related": [
      "ryzen-ai"
    ]
  },
  {
    "id": "google-tpu",
    "cat": [
      "chips",
      "hardware"
    ],
    "name": "Google Cloud TPU",
    "nameAr": "وحدة TPU من جوجل",
    "summary": "Google’s custom accelerator family for machine learning, exposed through supported Cloud TPU services. It is neither a consumer graphics card nor a chatbot.",
    "summaryAr": "عائلة مسرّعات تصمّمها جوجل لتعلّم الآلة، ويمكن استخدامها عبر خدمات Cloud TPU المدعومة. ليست بطاقة رسوميات للمستهلك أو روبوت محادثة.",
    "example": "Check whether your training code supports TPU-oriented runtimes before comparing accelerator performance.",
    "exampleAr": "تحقّق من أن كود التدريب يدعم بيئات تشغيل TPU قبل مقارنة أداء المسرّعات.",
    "url": "https://cloud.google.com/tpu",
    "sourceUrl": "https://cloud.google.com/tpu/docs/intro-to-tpu",
    "sourceLabel": "Google Cloud · Introduction to TPU",
    "tags": [
      "TPU",
      "tensor",
      "JAX",
      "training",
      "مراكز البيانات"
    ],
    "updated": "2026-12-03",
    "aliases": [],
    "related": [
      "coral-usb"
    ]
  },
  {
    "id": "openai",
    "cat": [
      "companies"
    ],
    "name": "OpenAI",
    "nameAr": "أوبن إيه آي",
    "summary": "An AI organization that develops ChatGPT and model APIs, along with tools such as Codex. The company, its applications and its individual model families are distinct.",
    "summaryAr": "جهة تطوّر شات جي بي تي وواجهات برمجية للنماذج، وأدوات مثل Codex. الشركة والتطبيقات وعائلات النماذج أشياء مختلفة.",
    "example": "When comparing products, separate the ChatGPT interface from the API model a developer selects.",
    "exampleAr": "عند مقارنة المنتجات، افصل بين واجهة شات جي بي تي والنموذج الذي يختاره المطوّر في الواجهة البرمجية.",
    "url": "https://openai.com/",
    "sourceUrl": "https://openai.com/about/",
    "sourceLabel": "OpenAI · About",
    "tags": [
      "ChatGPT",
      "GPT",
      "Codex",
      "organization",
      "شركة"
    ],
    "updated": "2026-12-03",
    "company": "openai"
  },
  {
    "id": "anthropic",
    "cat": [
      "companies"
    ],
    "name": "Anthropic",
    "nameAr": "أنثروبيك",
    "summary": "AI company behind the Claude model family, the Claude assistant and the Claude Code coding tool.",
    "summaryAr": "شركة ذكاء اصطناعي تطوّر عائلة نماذج Claude ومساعد كلود وأداة Claude Code البرمجية.",
    "example": "Use the documentation for Claude Code when investigating terminal workflows, not just the model announcement.",
    "exampleAr": "استخدم توثيق Claude Code عند دراسة العمل في الطرفية، لا إعلان النموذج وحده.",
    "url": "https://www.anthropic.com/",
    "sourceUrl": "https://www.anthropic.com/claude",
    "sourceLabel": "Anthropic · Claude overview",
    "tags": [
      "Claude",
      "terminal",
      "Claude Code",
      "AI lab"
    ],
    "updated": "2026-12-03",
    "company": "anthropic"
  },
  {
    "id": "google-deepmind",
    "cat": [
      "companies"
    ],
    "name": "Google DeepMind",
    "nameAr": "جوجل ديب مايند",
    "summary": "Google’s AI research organization associated with projects such as Gemini and AlphaFold. A research model and its consumer app do not necessarily expose the same features.",
    "summaryAr": "جهة أبحاث الذكاء الاصطناعي في جوجل المرتبطة بمشروعات مثل Gemini وAlphaFold. لا تتطابق ميزات النموذج البحثي دائمًا مع التطبيق المقدم للمستخدمين.",
    "example": "Use the Gemini model card to check evaluated capabilities, then check your app for the tools you can actually access.",
    "exampleAr": "راجع بطاقة نموذج Gemini لمعرفة ما اختُبر فيه، ثم افحص التطبيق لمعرفة الأدوات المتاحة فعليًا.",
    "url": "https://deepmind.google/",
    "sourceUrl": "https://deepmind.google/about/",
    "sourceLabel": "Google DeepMind · About",
    "tags": [
      "Gemini",
      "AlphaFold",
      "research lab",
      "مختبر"
    ],
    "updated": "2026-12-03",
    "company": "deepmind"
  },
  {
    "id": "hugging-face",
    "cat": [
      "companies",
      "tools"
    ],
    "name": "Hugging Face Hub",
    "nameAr": "هاجينج فيس هَب",
    "summary": "A platform for repositories of AI models, datasets and hosted demos. The Hub is not the author of every repository or a guarantee that every model has an open license.",
    "summaryAr": "منصة لمستودعات النماذج والبيانات والعروض المستضافة. لا تؤلف المنصة كل المستودعات، ولا تضمن أن جميع النماذج مرخّصة ترخيصًا مفتوحًا.",
    "example": "Open a model card, find its license and revision, and check hardware requirements before downloading.",
    "exampleAr": "افتح بطاقة النموذج واقرأ الترخيص والمراجعة المحددة ومتطلبات العتاد قبل التنزيل.",
    "url": "https://huggingface.co/",
    "sourceUrl": "https://huggingface.co/docs/hub/main/index",
    "sourceLabel": "Hugging Face · Hub documentation",
    "tags": [
      "models",
      "datasets",
      "Spaces",
      "model card",
      "مستودع"
    ],
    "updated": "2026-12-03",
    "company": "hf"
  },
  {
    "id": "gpt-5-6",
    "cat": [
      "models"
    ],
    "name": "GPT-5.6",
    "nameAr": "جي بي تي 5.6",
    "summary": "A named OpenAI frontier model family. The API catalog describes model-specific features; do not infer that every ChatGPT mode or app uses the same model.",
    "summaryAr": "عائلة نماذج متقدمة من OpenAI. يعرض دليل الواجهة البرمجية وظائف كل نموذج، ولا يعني الاسم أن جميع أوضاع شات جي بي تي تستعمل النموذج نفسه.",
    "example": "Choose a model from the API documentation, then test it with the same revision and instructions across comparable tasks.",
    "exampleAr": "اختر نموذجًا من توثيق الواجهة البرمجية، ثم اختبره على مهام متقاربة باستخدام الإصدار والتعليمات نفسيهما.",
    "url": "https://developers.openai.com/api/docs/models",
    "sourceUrl": "https://openai.com/index/chatgpt-for-your-most-ambitious-work/",
    "sourceLabel": "OpenAI · GPT-5.6 and Work rollout",
    "tags": [
      "OpenAI",
      "GPT",
      "model family",
      "Work",
      "نموذج"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "claude-opus-5-5",
    "cat": [
      "models"
    ],
    "name": "Claude Opus 5.5",
    "nameAr": "كلود أوبوس 5.5",
    "summary": "A Claude model from Anthropic. The vendor release discusses coding and longer work; those results do not guarantee correctness for your own project.",
    "summaryAr": "نموذج من عائلة كلود. يناقش إعلان الشركة البرمجة والعمل الممتد، ولا يضمن صحة النتائج في مشروعك.",
    "example": "Give it a small reproducible bug and compare the patch against automated tests instead of trusting the explanation alone.",
    "exampleAr": "أعطه خطأ برمجيًا صغيرًا يمكن إعادة إنتاجه، ثم قارن التعديل بنتائج الاختبارات الآلية.",
    "url": "https://www.anthropic.com/claude/opus",
    "sourceUrl": "https://www.anthropic.com/claude-opus-5-5",
    "sourceLabel": "Anthropic · Opus 5.5",
    "tags": [
      "Claude",
      "Opus",
      "coding",
      "Anthropic",
      "برمجة"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "gemini-3-8-flash",
    "cat": [
      "models"
    ],
    "name": "Gemini 3.8 Flash",
    "nameAr": "جيميني 3.8 فلاش",
    "summary": "A model documented by Google DeepMind. Its model card describes modalities, evaluations and limitations; connected tools depend on the product’s configuration.",
    "summaryAr": "نموذج توثّقه جوجل ديب مايند. تعرض بطاقته صيغ البيانات المدعومة والتقييمات والحدود، وتعتمد الأدوات المتصلة على إعدادات المنتج.",
    "example": "Check the model card before designing a pipeline that reads images and text together.",
    "exampleAr": "راجع بطاقة النموذج قبل تصميم نظام يقرأ الصور والنصوص معًا.",
    "url": "https://deepmind.google/models/gemini/",
    "sourceUrl": "https://deepmind.google/models/model-cards/gemini-3-8-flash/",
    "sourceLabel": "Google DeepMind · Gemini 3.8 Flash model card",
    "tags": [
      "Gemini",
      "Flash",
      "multimodal",
      "Google",
      "متعدد الوسائط"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "mistral-large-4",
    "cat": [
      "models"
    ],
    "name": "Mistral Large 4 · Le Chonk",
    "nameAr": "ميسترال لارج 4 · لو تشونك",
    "summary": "Mistral’s large model with an open-weight release announced separately. Open weights do not imply no resource cost or identical features in every hosted version.",
    "summaryAr": "نموذج ميسترال كبير الحجم بإصدار مستقل متاح الأوزان. إتاحة الأوزان لا تعني انعدام تكلفة التشغيل أو تطابق كل النسخ المستضافة.",
    "example": "Read the weight license and deployment requirements before deciding whether to self-host.",
    "exampleAr": "اقرأ ترخيص الأوزان ومتطلبات التشغيل قبل اتخاذ قرار الاستضافة الذاتية.",
    "url": "https://docs.mistral.ai/models",
    "sourceUrl": "https://mistral.ai/news/mistral-large-4-oss/",
    "sourceLabel": "Mistral · Open-weight release",
    "tags": [
      "Mistral",
      "open weights",
      "self-host",
      "أوزان متاحة"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "llama",
    "cat": [
      "models"
    ],
    "name": "Llama",
    "nameAr": "لاما",
    "summary": "Meta’s downloadable model family. Choose an exact release and inspect its license: availability of weights is not the same as an unrestricted open-source software license.",
    "summaryAr": "عائلة نماذج قابلة للتنزيل من ميتا. اختر إصدارًا محددًا واقرأ ترخيصه، فتوفر الأوزان لا يساوي ترخيصًا مفتوحًا بلا قيود.",
    "example": "Download a compatible model for local testing only after checking allowed uses and available memory.",
    "exampleAr": "نزّل نموذجًا متوافقًا للاختبار المحلي بعد مراجعة الاستخدامات المسموحة والذاكرة المتوفرة.",
    "url": "https://ai.meta.com/llama/",
    "sourceUrl": "https://ai.meta.com/resources/models-and-libraries/llama-downloads/",
    "sourceLabel": "Meta · Llama downloads",
    "tags": [
      "Meta",
      "Llama",
      "weights",
      "local model",
      "ترخيص"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "codex",
    "cat": [
      "tools",
      "coding"
    ],
    "name": "OpenAI Codex",
    "nameAr": "كودكس من OpenAI",
    "summary": "A coding agent that can inspect a repository, edit files and run checks in an authorized environment. Reviewing its changes remains part of the workflow.",
    "summaryAr": "وكيل برمجة يستطيع قراءة مستودع وتعديل الملفات وتشغيل الفحوص في بيئة مصرّح بها. وتظل مراجعة التعديلات خطوة أساسية.",
    "example": "Ask it to repair a failing search filter and supply the test result, then review the diff before merging.",
    "exampleAr": "اطلب إصلاح فلتر بحث لا يعمل مع إرفاق نتيجة الاختبار، ثم راجع التعديلات قبل دمجها.",
    "url": "https://openai.com/codex/",
    "sourceUrl": "https://openai.com/codex/",
    "sourceLabel": "OpenAI · Codex",
    "tags": [
      "coding agent",
      "repository",
      "tests",
      "برمجة"
    ],
    "updated": "2026-12-03",
    "aliases": [
      "OpenAI Codex",
      "DIY agents"
    ],
    "related": [
      "claude-code",
      "chatgpt-work",
      "github-copilot",
      "google-antigravity"
    ]
  },
  {
    "id": "claude-code",
    "cat": [
      "tools",
      "coding"
    ],
    "name": "Claude Code",
    "nameAr": "كلود كود",
    "summary": "Anthropic’s coding agent for working across repositories and developer environments. Its tools and permitted actions depend on how it is configured.",
    "summaryAr": "وكيل برمجة من Anthropic للعمل مع المستودعات وبيئات التطوير. تعتمد أدواته والإجراءات المتاحة على إعداداته.",
    "example": "Have it trace which files handle a game’s language switch and ask for a small regression test.",
    "exampleAr": "اطلب تحديد الملفات المسؤولة عن تبديل اللغة في لعبة ثم كتابة اختبار صغير لاكتشاف عودة الخلل.",
    "url": "https://claude.com/product/claude-code",
    "sourceUrl": "https://code.claude.com/docs/en/overview",
    "sourceLabel": "Anthropic · Claude Code overview",
    "tags": [
      "terminal",
      "coding",
      "tests",
      "وكيل برمجة"
    ],
    "updated": "2026-12-03",
    "aliases": [
      "DIY agents",
      "Anthropic coding agent"
    ],
    "related": [
      "claude-cowork",
      "codex",
      "aider",
      "cline"
    ]
  },
  {
    "id": "cursor",
    "cat": [
      "tools",
      "coding"
    ],
    "name": "Grok Build (formerly Cursor)",
    "nameAr": "غروك بيلد (كيرسر سابقًا)",
    "summary": "xAI’s coding product formerly known as Cursor. It is separate from the general Grok chatbot.",
    "summaryAr": "منتج البرمجة من xAI، وكان يُعرف باسم كيرسر. وهو منفصل عن دردشة غروك العامة.",
    "example": "Give it an explicit scope such as “change only the chart view” and compare the resulting edits before accepting.",
    "exampleAr": "حدّد له النطاق مثل «عدّل مكوّن الرسم فقط»، ثم راجع التغييرات قبل قبولها.",
    "url": "https://grok.com/product/build",
    "sourceUrl": "https://grok.com/news/cursor-is-now-grok-build",
    "sourceLabel": "Grok · Cursor rename and product",
    "tags": [
      "Cursor",
      "IDE",
      "editor",
      "code",
      "محرّر"
    ],
    "updated": "2026-12-03",
    "notes": "The former Cursor Agent overview currently redirects to SpaceXSI’s agent documentation.",
    "notesAr": "رابط توثيق Cursor Agent السابق يحوّل حاليًا إلى توثيق الوكلاء من SpaceXSI.",
    "aliases": [
      "Cursor",
      "Cursor Agent",
      "Grok Build"
    ],
    "related": [
      "grok",
      "claude-code",
      "codex"
    ]
  },
  {
    "id": "github-copilot",
    "cat": [
      "tools",
      "coding"
    ],
    "name": "GitHub Copilot coding agent",
    "nameAr": "وكيل GitHub Copilot للبرمجة",
    "summary": "GitHub’s asynchronous coding agent can work on an assigned task and produce proposed changes in a pull request for human review.",
    "summaryAr": "وكيل GitHub غير المتزامن يستطيع تنفيذ مهمة مسندة واقتراح تغييرات في طلب دمج للمراجعة البشرية.",
    "example": "Assign a narrowly written issue such as adding keyboard focus to a menu, then review the pull request.",
    "exampleAr": "أسند مشكلة محددة مثل إضافة تنقّل بلوحة المفاتيح إلى قائمة، ثم راجع طلب الدمج.",
    "url": "https://github.com/features/copilot/",
    "sourceUrl": "https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github",
    "sourceLabel": "GitHub · Coding agent documentation",
    "tags": [
      "GitHub",
      "pull request",
      "issue",
      "طلبات الدمج"
    ],
    "updated": "2026-12-03",
    "aliases": [
      "Copilot coding agent"
    ],
    "related": [
      "codex",
      "microsoft-copilot"
    ]
  },
  {
    "id": "agent-skills",
    "cat": [
      "skills"
    ],
    "name": "Agent Skills · SKILL.md",
    "nameAr": "مهارات الوكلاء · SKILL.md",
    "summary": "A skill packages reusable instructions and optionally scripts or resources a compatible agent can load for a workflow. It is not a subscription or an extra model.",
    "summaryAr": "حزمة مهارات تضم تعليمات يعاد استخدامها وملفات أو سكربتات اختيارية يستطيع وكيل متوافق تحميلها لمهمة. وهي ليست اشتراكًا أو نموذجًا إضافيًا.",
    "example": "Write a skill describing the checks required before publishing a company profile, then test it on one example.",
    "exampleAr": "اكتب مهارة تحدّد الفحوص اللازمة قبل نشر ملف شركة، ثم اختبرها على مثال واحد.",
    "url": "https://agentskills.io/",
    "sourceUrl": "https://agentskills.io/specification",
    "sourceLabel": "Agent Skills · Specification",
    "tags": [
      "SKILL.md",
      "workflow",
      "instructions",
      "مهارات"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "codex-skills",
    "cat": [
      "skills"
    ],
    "name": "Codex skills",
    "nameAr": "مهارات كودكس",
    "summary": "Reusable Codex workflows built around a SKILL.md with optional scripts, references and assets. Keep custom instructions specific to the task.",
    "summaryAr": "إجراءات يعاد استخدامها في Codex مبنية على SKILL.md مع سكربتات ومراجع وملفات اختيارية. اجعل تعليماتها محددة للمهمة.",
    "example": "Package your chart-source verification checklist as a skill so it can be reused when adding new companies.",
    "exampleAr": "احفظ خطوات توثيق مصادر الرسوم كمهارة تعيد استخدامها عند إضافة شركات جديدة.",
    "url": "https://openai.com/codex/",
    "sourceUrl": "https://developers.openai.com/codex/skills",
    "sourceLabel": "OpenAI · Codex skills",
    "tags": [
      "SKILL.md",
      "Codex",
      "resources",
      "خطوات عمل"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "claude-skills",
    "cat": [
      "skills"
    ],
    "name": "Claude Agent Skills",
    "nameAr": "مهارات وكيل كلود",
    "summary": "A Claude feature for loading reusable instructions, resources and scripts. A skill describes how to perform work; a connector can supply access to another tool or service.",
    "summaryAr": "ميزة في Claude لتحميل تعليمات ومراجع وسكربتات يعاد استخدامها. تصف المهارة كيفية العمل، بينما قد يمنح الموصل وصولًا إلى أداة أو خدمة.",
    "example": "Store your preferred report headings and source rules in a skill so you do not have to repeat them in each request.",
    "exampleAr": "احفظ عناوين تقاريرك وقواعد الاستشهاد في مهارة بدل تكرارها مع كل طلب.",
    "url": "https://claude.ai/",
    "sourceUrl": "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview",
    "sourceLabel": "Anthropic · Agent Skills overview",
    "tags": [
      "Anthropic",
      "skills",
      "SKILL.md",
      "مراجع"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "mcp",
    "cat": [
      "plugins",
      "skills"
    ],
    "name": "Model Context Protocol · MCP",
    "nameAr": "بروتوكول سياق النموذج · MCP",
    "summary": "A standard for exposing tools, resources and prompts from servers to compatible AI applications. The protocol does not grant permission by itself.",
    "summaryAr": "معيار يتيح لخوادم عرض أدوات وموارد وقوالب تعليمات لتطبيقات ذكاء اصطناعي متوافقة. لا يمنح البروتوكول أي صلاحية من تلقاء نفسه.",
    "example": "Connect an approved read-only knowledge-base server and check which resources it actually exposes before asking a question.",
    "exampleAr": "اربط خادم معرفة مصرّحًا به للقراءة فقط، وافحص الموارد التي يعرضها فعليًا قبل طرح السؤال.",
    "url": "https://modelcontextprotocol.io/",
    "sourceUrl": "https://modelcontextprotocol.io/docs/getting-started/intro",
    "sourceLabel": "MCP · Introduction",
    "tags": [
      "connectors",
      "tools",
      "open protocol",
      "permissions",
      "موصلات"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "chatgpt-apps",
    "cat": [
      "plugins"
    ],
    "name": "Apps in ChatGPT",
    "nameAr": "التطبيقات داخل شات جي بي تي",
    "summary": "Optional integrations that connect ChatGPT to supported services. Organization settings, the chosen app and granted permissions determine access and actions.",
    "summaryAr": "تكاملات اختيارية تربط شات جي بي تي بخدمات مدعومة. تتحدد إمكانات الوصول والتنفيذ بإعدادات المنظمة والتطبيق المختار والصلاحيات الممنوحة.",
    "example": "Connect a supported storage app only if you need it, then ask for one named file rather than granting broad access unnecessarily.",
    "exampleAr": "اربط خدمة تخزين مدعومة عند الحاجة فقط، ثم اطلب ملفًا محددًا بدل منح وصول واسع دون داعٍ.",
    "url": "https://chatgpt.com/apps",
    "sourceUrl": "https://help.openai.com/en/articles/11487775-connectors-in-chatgpt",
    "sourceLabel": "OpenAI · Apps in ChatGPT",
    "tags": [
      "plugins",
      "apps",
      "connectors",
      "permissions",
      "تطبيقات"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "claude-connectors",
    "cat": [
      "plugins"
    ],
    "name": "Claude connectors",
    "nameAr": "موصلات كلود",
    "summary": "Claude integrations for connecting supported tools or data sources. Review the provider and permissions before enabling a connector.",
    "summaryAr": "تكاملات تتيح لـClaude الربط بأدوات ومصادر بيانات مدعومة. راجع الجهة المزودة والصلاحيات قبل تفعيل الموصل.",
    "example": "Ask a connected service to retrieve an approved reference, then verify the link instead of assuming Claude already had access.",
    "exampleAr": "اطلب استرجاع مرجع مسموح به من خدمة متصلة وتحقق من رابطه، ولا تفترض أن Claude يملك الوصول مسبقًا.",
    "url": "https://claude.ai/",
    "sourceUrl": "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities",
    "sourceLabel": "Anthropic · Connector help",
    "tags": [
      "Claude",
      "MCP",
      "connectors",
      "permissions",
      "ربط الخدمات"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "whisper",
    "cat": [
      "models",
      "transcribers"
    ],
    "name": "OpenAI Whisper",
    "nameAr": "ويسبر من OpenAI",
    "summary": "A multilingual speech recognition model whose published code and weights can be run locally. It transcribes recordings; it is not Wispr Flow, the similarly named dictation product.",
    "summaryAr": "نموذج متعدد اللغات للتعرّف على الكلام يمكن تشغيل شفرته وأوزانه المنشورة محليًا. يفرّغ التسجيلات وليس هو تطبيق الإملاء Wispr Flow المتشابه في الاسم.",
    "example": "Generate a first-pass transcript from a recorded lesson, then check the technical terms and unclear words.",
    "exampleAr": "أنشئ تفريغًا أوليًا لدرس مسجل، ثم راجع المصطلحات والكلمات غير الواضحة.",
    "url": "https://github.com/openai/whisper",
    "sourceUrl": "https://github.com/openai/whisper",
    "sourceLabel": "OpenAI · Whisper repository",
    "tags": [
      "ASR",
      "offline",
      "speech to text",
      "recording",
      "تفريغ"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "whisper-cpp",
    "cat": [
      "transcribers",
      "tools"
    ],
    "name": "whisper.cpp",
    "nameAr": "ويسبر سي بلس بلس",
    "summary": "A C/C++ implementation for running Whisper models on supported local hardware. Local processing depends on downloading the model and configuring the app accordingly.",
    "summaryAr": "تنفيذ بلغة C/C++ لتشغيل نماذج Whisper على عتاد محلي مدعوم. يتطلب التشغيل المحلي تنزيل النموذج وضبط التطبيق.",
    "example": "Transcribe a short recording offline after downloading a compatible model, then compare speed with a larger model.",
    "exampleAr": "فرّغ مقطعًا قصيرًا بلا اتصال بعد تنزيل نموذج متوافق، ثم قارن السرعة بنموذج أكبر.",
    "url": "https://github.com/ggml-org/whisper.cpp",
    "sourceUrl": "https://github.com/ggml-org/whisper.cpp",
    "sourceLabel": "GGML · whisper.cpp repository",
    "tags": [
      "ASR",
      "CPU",
      "local inference",
      "offline",
      "محلي"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "elevenlabs-scribe",
    "cat": [
      "transcribers",
      "models"
    ],
    "name": "ElevenLabs Scribe",
    "nameAr": "إليفن لابس سكرايب",
    "summary": "ElevenLabs’ speech-to-text offering for audio transcription. Its published features include timestamps and speaker separation on supported models or options.",
    "summaryAr": "خدمة من ElevenLabs لتحويل الصوت إلى نص. توثّق الشركة توقيت الكلمات وفصل المتحدثين عند استخدام النماذج أو الخيارات المدعومة.",
    "example": "Transcribe a permitted interview, then use the timestamps to verify the portions quoted in your notes.",
    "exampleAr": "فرّغ مقابلة لديك تصريح لمعالجتها، ثم استخدم التوقيت للتحقق من المقاطع التي اقتبست منها.",
    "url": "https://elevenlabs.io/speech-to-text-api",
    "sourceUrl": "https://elevenlabs.io/docs/overview/capabilities/speech-to-text",
    "sourceLabel": "ElevenLabs · Speech-to-text documentation",
    "tags": [
      "timestamps",
      "diarization",
      "ASR",
      "صوت",
      "تمييز المتحدثين"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "wispr-notetaker",
    "cat": [
      "transcribers",
      "tools"
    ],
    "name": "Wispr Flow Notetaker",
    "nameAr": "مسجّل الملاحظات في ويسبر فلو",
    "summary": "Wispr’s meeting recording and transcription workflow, distinct from voice typing. Platform behavior differs: the iPhone workflow records in-room conversations, not phone or video calls.",
    "summaryAr": "وظيفة من ويسبر لتسجيل الاجتماعات وتفريغها، وهي غير الإملاء المباشر. تختلف حسب النظام: آيفون يسجّل المحادثة في المكان ولا يسجّل المكالمة الهاتفية أو المرئية.",
    "example": "Ask all participants before recording a project meeting, then review the transcript before sharing its action items.",
    "exampleAr": "استأذن جميع المشاركين قبل تسجيل اجتماع المشروع، ثم راجع التفريغ قبل مشاركة المهام المستخرجة.",
    "url": "https://wisprflow.ai/notetaker",
    "sourceUrl": "https://docs.wisprflow.ai/articles/3665250541-Getting-started-with-Notetaker",
    "sourceLabel": "Wispr · Notetaker guide",
    "tags": [
      "meetings",
      "transcripts",
      "Wispr Flow",
      "recording",
      "اجتماعات"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "ollama",
    "cat": [
      "local-ai",
      "tools"
    ],
    "name": "Ollama",
    "nameAr": "أولاما",
    "summary": "A tool for downloading and running supported models locally, with a local API. Some product workflows can also use cloud models, so check the model you select.",
    "summaryAr": "أداة لتنزيل النماذج المدعومة وتشغيلها محليًا مع واجهة برمجية محلية. تدعم بعض طرق الاستخدام نماذج سحابية، لذلك تحقّق مما اخترت.",
    "example": "Use a small model for an offline experiment and log RAM and response time on the same PC.",
    "exampleAr": "جرّب نموذجًا صغيرًا محليًا وسجّل استهلاك الذاكرة وزمن الاستجابة على الحاسب نفسه.",
    "url": "https://ollama.com/",
    "sourceUrl": "https://docs.ollama.com/",
    "sourceLabel": "Ollama · Documentation",
    "tags": [
      "local models",
      "API",
      "weights",
      "offline",
      "تشغيل محلي"
    ],
    "updated": "2026-12-04",
    "aliases": [],
    "related": [
      "local-ai-guide",
      "open-webui",
      "lm-studio",
      "llama-cpp",
      "dgx-spark"
    ]
  },
  {
    "id": "lm-studio",
    "cat": [
      "local-ai",
      "tools"
    ],
    "name": "LM Studio",
    "nameAr": "إل إم ستوديو",
    "summary": "A desktop application for browsing, downloading and running local models. After model files are installed, supported local tasks can work offline.",
    "summaryAr": "تطبيق سطح مكتب للبحث عن النماذج وتنزيلها وتشغيلها محليًا. بعد تنزيل الملفات، تعمل المهام المحلية المدعومة بدون اتصال.",
    "example": "Download a model while online, then disconnect and test whether a local chat responds.",
    "exampleAr": "نزّل نموذجًا أثناء الاتصال، ثم افصل الإنترنت وتحقّق من عمل المحادثة المحلية.",
    "url": "https://lmstudio.ai/",
    "sourceUrl": "https://lmstudio.ai/docs/app/offline",
    "sourceLabel": "LM Studio · Offline operation",
    "tags": [
      "local LLM",
      "Windows",
      "Mac",
      "offline",
      "محلي"
    ],
    "updated": "2026-12-04",
    "aliases": [],
    "related": [
      "local-ai-guide",
      "ollama",
      "jan",
      "llama-cpp",
      "mlx-lm",
      "dgx-spark"
    ]
  },
  {
    "id": "muse-image-video",
    "cat": [
      "models",
      "tools"
    ],
    "name": "Meta Muse Image & Muse Video",
    "nameAr": "ميوز للصور والفيديو من ميتا",
    "summary": "Media generation models from Meta announced under the Muse name. They are not the personal agent’s background-task feature or the Skiv video host.",
    "summaryAr": "نماذج من ميتا لتوليد الصور والفيديو أُعلنت باسم Muse. تختلف عن مهام الوكيل الشخصي في الخلفية وعن خدمة Skiv لاستضافة الفيديو.",
    "example": "Before writing a prompt for a storyboard, check whether the particular interface offers Image, Video, or neither in your region.",
    "exampleAr": "قبل كتابة وصف للوحة قصة، تحقّق مما إذا كانت الواجهة توفر الصور أو الفيديو أو لا توفر أيًّا منهما في منطقتك.",
    "url": "https://ai.meta.com/",
    "sourceUrl": "https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/",
    "sourceLabel": "Meta · Media model announcement",
    "tags": [
      "Muse AI",
      "video generation",
      "images",
      "Meta",
      "توليد الصور"
    ],
    "updated": "2026-12-03"
  },
  {
    "id": "skiv",
    "cat": [
      "tools",
      "transcribers"
    ],
    "name": "Skiv · formerly muse.ai",
    "nameAr": "سكيف · كانت muse.ai",
    "summary": "An independent video hosting and search platform that announced its move from muse.ai to Skiv on March 3, 2026. The old domain now hosts Meta Muse.",
    "summaryAr": "منصة مستقلة لاستضافة الفيديو والبحث داخله أعلنت انتقالها من muse.ai إلى Skiv في 3 مارس 2026. يعرض النطاق القديم الآن وكيل Meta Muse.",
    "example": "Search a hosted hardware workshop by a spoken phrase and jump to the matching timestamp.",
    "exampleAr": "ابحث داخل تسجيل ورشة حاسب بعبارة منطوقة، ثم انتقل إلى توقيتها المطابق.",
    "url": "https://skiv.com/",
    "sourceUrl": "https://skiv.com/blog/muse-ai-is-now-skiv",
    "sourceLabel": "Skiv · Rebrand announcement",
    "tags": [
      "muse.ai",
      "video search",
      "video hosting",
      "transcript",
      "استضافة الفيديو"
    ],
    "updated": "2026-12-03"
  }
];
