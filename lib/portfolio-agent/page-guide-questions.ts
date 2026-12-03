export type PageGuideQuestion = {
  text: string;
  title: string;
  href: string;
  answer: string;
};

export const homeGuideQuestions = [
  {
    text: "How did Daniel scale AI?",
    title: "ChatGPT Enterprise",
    href: "/work/chatgpt-enterprise",
    answer:
      "Daniel led a controlled pilot with frontline agents and helped expand ChatGPT Enterprise to more than 1,000 licensed employees.",
  },
  {
    text: "How does Daniel lead teams?",
    title: "Contact center roadmap",
    href: "/work/contact-center-roadmap",
    answer:
      "Daniel turned contact-center discovery into a three-year roadmap and aligned business and technology leaders on what to tackle first.",
  },
  {
    text: "What has Daniel built on his own?",
    title: "Explore independent products",
    href: "/products",
    answer:
      "His independent projects include Tabletop Symphony, which brings responsive music to game night, and ScoreThread, which he used to finish a real transcription.",
  },
] as const;

function q(
  text: string,
  title: string,
  href: string,
  answer: string,
): PageGuideQuestion {
  return { text, title, href, answer };
}

/** Short, public-evidence-backed examples for the current page. */
export const pageGuideQuestions: Record<string, readonly PageGuideQuestion[]> =
  {
    "/work": [
      q(
        "How did Daniel set direction for the contact center?",
        "Contact center roadmap",
        "/work/contact-center-roadmap",
        "He turned frontline discovery into a three-year roadmap and aligned business and technology leaders on what to tackle first.",
      ),
      q(
        "How did he scale AI beyond a pilot?",
        "ChatGPT Enterprise",
        "/work/chatgpt-enterprise",
        "A controlled frontline pilot informed expansion, supported by training and a grassroots champions program.",
      ),
      q(
        "What did the checkout redesign achieve?",
        "Checkout redesign",
        "/work/checkout-redesign",
        "Checkout got faster and converted better. The two results came from separate tests.\n\n- Speed: Usability testing measured a drop from 3:00 to 2:03, roughly 30% faster.\n- Conversion: A separate post-launch A/B test found about a 3% lift.",
      ),
    ],
    "/products": [
      q(
        "What can I try in my browser?",
        "Gravity",
        "/creative/gravity",
        "Gravity lets you move through an original composition and change what you hear as your position changes.",
      ),
      q(
        "Which app did he use to finish a real score?",
        "ScoreThread",
        "/products/music-notation-assistant",
        "Daniel used ScoreThread to finish a transcription. Score annotations and the pitch checker became central to that workflow.",
      ),
      q(
        "Which project combines AI and research?",
        "Immunology Scout",
        "/products/immunology-scout",
        "Immunology Scout is a paper-and-patent scouting concept meant to connect research questions to supporting evidence.",
      ),
    ],
    "/case-studies": [
      q(
        "What did the checkout A/B test measure?",
        "Checkout redesign",
        "/work/checkout-redesign",
        "The post-launch A/B test found a conversion lift. Checkout completion time was measured separately in usability testing.",
      ),
      q(
        "How did he test ChatGPT with frontline agents?",
        "Contact Center ChatGPT pilot",
        "/products/chatgpt-contact-center",
        "He ran a six-month pilot with a matched comparison group and worked with agents on practical workflows.",
      ),
      q(
        "What’s a good example of cross-team planning?",
        "Jira Product Discovery adoption",
        "/case-studies/jira-product-discovery",
        "The Jira Product Discovery rollout gave product, business, and technology teams a shared way to prioritize and plan.",
      ),
    ],
    "/about": [
      q(
        "Where can I see Daniel’s leadership in practice?",
        "Selected enterprise work",
        "/work",
        "Start with the Contact Center roadmap, checkout redesign, or ChatGPT Enterprise for three different kinds of product leadership.",
      ),
      q(
        "What do colleagues say about working with him?",
        "Read recommendations",
        "/recommendations",
        "The recommendations collect firsthand perspectives from people who worked with Daniel.",
      ),
      q(
        "What does he build outside work?",
        "Products and experiments",
        "/products",
        "Independent projects range from tools he uses himself to browser-based musical experiments.",
      ),
    ],
    "/recommendations": [
      q(
        "Where can I browse recommendations by topic?",
        "Recommendation topics",
        "/recommendations#topics",
        "The page groups accounts by theme so you can read the perspectives most relevant to your question.",
      ),
      q(
        "Where can I see the work behind those recommendations?",
        "Enterprise work",
        "/work",
        "The work collection shows concrete examples, with evidence about how decisions were made and what changed.",
      ),
    ],
    "/contact": [
      q(
        "What’s worth reaching out about?",
        "Contact Daniel",
        "/contact",
        "Daniel welcomes conversations about AI and product leadership, builder PM work, and select workshops or music collaborations.",
      ),
      q(
        "What should I read before reaching out about a role?",
        "Résumé and role-specific options",
        "/resume",
        "The résumé is a quick starting point; the work collection adds context about the teams, decisions, and outcomes.",
      ),
    ],
    "/resume": [
      q(
        "Where can I download Daniel’s résumé?",
        "Résumé downloads",
        "/resume#resume-downloads",
        "You can find the available résumé downloads together in the résumé section.",
      ),
      q(
        "Can I see a résumé tailored to a role?",
        "Generate a role-specific résumé",
        "/resume/generate",
        "Paste a job description to generate a PDF using Daniel’s verified experience.",
      ),
      q(
        "Where do I see the evidence behind the résumé?",
        "Selected enterprise work",
        "/work",
        "The cases show Daniel’s role, the decisions he made, and how outcomes were measured.",
      ),
    ],
    "/resume/generate": [
      q(
        "Do I have to give an email address?",
        "Role-specific résumé generator",
        "/resume/generate",
        "No. You can download the generated PDF directly. Email delivery is optional.",
      ),
      q(
        "What does the generator use as evidence?",
        "AI Career Operating System",
        "/products/ai-career-operating-system",
        "It uses Daniel’s verified experience; it does not invent employers, titles, dates, or outcomes to fit a job description.",
      ),
    ],
    "/thinking": [
      q(
        "Where should I start to understand Daniel’s AI strategy?",
        "AI strategy essay",
        "/thinking/ai-strategy",
        "Start with the essay on why AI adoption depends on fitting real workflows, not just choosing a model.",
      ),
      q(
        "What’s the most practical guide to his product approach?",
        "Product practices",
        "/thinking/product-philosophy",
        "His product practices show concrete ways to prioritize work, communicate uncertainty, and use AI without handing it the decision.",
      ),
      q(
        "How does he think about trust and creative work?",
        "The Side of AI I Want to Be On",
        "/thinking/the-side-of-ai-i-want-to-be-on",
        "Daniel argues that trust and human capability are part of what makes AI valuable, not constraints to work around.",
      ),
    ],
    "/thinking/product-philosophy": [
      q(
        "How did Daniel standardize prioritization?",
        "See the RICE worksheet",
        "/thinking/product-philosophy#prioritization",
        "Daniel helped teams compare proposals using one lightweight RICE scoring model and estimates grounded in available data.",
      ),
      q(
        "How did he make roadmaps clearer?",
        "See the roadmap framework",
        "/thinking/product-philosophy#roadmap-horizons",
        "Now / Next / Later separated delivery commitments from ideas still being explored and made uncertainty explicit.",
      ),
      q(
        "Where did AI help the process?",
        "Read the AI workflow section",
        "/thinking/product-philosophy#ai-workflows",
        "Custom GPTs helped teams frame opportunities, estimate ROI, and draft requirements, leaving more time to evaluate the work.",
      ),
    ],
    "/thinking/ai-strategy": [
      q(
        "What should teams start with instead of the model?",
        "AI strategy essay",
        "/thinking/ai-strategy",
        "Start with real work: what people are trying to do, where a workflow breaks down, and what better would look like.",
      ),
      q(
        "What does workflow-first AI look like in practice?",
        "Frontline ChatGPT pilot",
        "/products/chatgpt-contact-center",
        "Daniel worked with frontline agents to design practical workflows and tested the business impact against a comparison group.",
      ),
    ],
    "/thinking/the-side-of-ai-i-want-to-be-on": [
      q(
        "How does Daniel connect trust to product design?",
        "Trust and AI essay",
        "/thinking/the-side-of-ai-i-want-to-be-on",
        "Trust is a product requirement. Teams need to design for how people judge, control, and rely on AI in their actual work.",
      ),
      q(
        "Where does he show that human control?",
        "OMS ChatGPT App",
        "/products/oms-chatgpt-app",
        "In the OMS prototype, a person reviews the decision before a cancellation can go through.",
      ),
    ],
    "/product-system": [
      q(
        "How does an idea become a product?",
        "The idea lifecycle",
        "/product-system/idea-lifecycle",
        "As an idea develops, give it only enough definition and evidence to make the next decision.",
      ),
      q(
        "Where does AI fit into the system?",
        "AI-native building",
        "/product-system/ai-native-building",
        "Share durable context with AI while keeping decisions and verification with the people responsible for the work.",
      ),
      q(
        "How does Daniel decide what to test?",
        "Testing and evidence",
        "/product-system/testing-evidence",
        "Start with the decision at stake, then collect enough evidence to make that decision.",
      ),
    ],
    "/work/chatgpt-enterprise": [
      q(
        "What helped move this beyond the first pilot?",
        "Scaling ChatGPT",
        "/products/chatgpt-org-scale",
        "Pilot results helped make the case for expansion; training and a champions network helped employees find useful applications.",
      ),
      q(
        "How was the pilot designed?",
        "Contact Center ChatGPT pilot",
        "/products/chatgpt-contact-center",
        "Daniel worked with agents and leaders on workflows, training, and measurements, and compared results with a matched group.",
      ),
      q(
        "What did Gear Companion do?",
        "ChatGPT Enterprise case",
        "/work/chatgpt-enterprise",
        "Gear Companion was a custom GPT designed around the work of helping contact-center customers with music gear.",
      ),
    ],
    "/work/checkout-redesign": [
      q(
        "Did checkout get faster or convert better?",
        "Checkout case study",
        "/work/checkout-redesign",
        "Both were measured separately: usability testing found roughly 30% faster checkout, and a post-launch A/B test found higher conversion.",
      ),
      q(
        "How did the team make the redesign easier to ship?",
        "Checkout delivery evidence",
        "/work/checkout-redesign#checkout-source-delivery",
        "The team used detailed implementation tickets and before-and-after examples to give engineering clearer context.",
      ),
      q(
        "Where does the annualized estimate come from?",
        "Checkout case study",
        "/work/checkout-redesign",
        "The roughly $16M annualized estimate was based on the post-launch experiment. It is not a claim of booked revenue.",
      ),
    ],
    "/work/contact-center-roadmap": [
      q(
        "How did Daniel learn what agents needed?",
        "Contact center discovery",
        "/work/contact-center-roadmap#discovery",
        "He reviewed real work through sources such as call recordings, screenshots, and team conversations before deciding what to prioritize.",
      ),
      q(
        "How did he make the roadmap easier to use?",
        "Roadmap alignment",
        "/work/contact-center-roadmap#alignment",
        "He replaced a hard-to-read timeline with a roadmap that distinguished urgent work from nearer- and longer-term ideas.",
      ),
      q(
        "What did he hand off?",
        "Roadmap handoff",
        "/work/contact-center-roadmap#handoff",
        "The next PM inherited a way to gather evidence and prioritize work, not just a list of initiatives.",
      ),
    ],
    "/work/digitalfusion": [
      q(
        "Who used the order workflow?",
        "Artist ordering",
        "/work/digitalfusion#ordering",
        "Artists bought production services from DigitalFusion. They could manage their own order and print details instead of handling everything by email.",
      ),
      q(
        "How did work move across teams?",
        "Cross-team handoffs",
        "/work/digitalfusion#handoffs",
        "Shopify, Zapier, and Trello connected incoming orders to production, and Trello automations guided work across teams.",
      ),
      q(
        "What did the frame calculator solve?",
        "Frame calculator",
        "/work/digitalfusion#frame-calculator",
        "The calculator captured pricing logic for specialized framing so it could be applied consistently.",
      ),
    ],
    "/work/ai-platform-mcp": [
      q(
        "Was Sound Seeker intended for customers?",
        "Sound Seeker prototype",
        "/sound-seeker",
        "Yes. Daniel designed and validated a customer-facing prototype; a modified Guitar Center version was shipped by someone else.",
      ),
      q(
        "How did that prototype inform platform strategy?",
        "Platform direction",
        "/work/ai-platform-mcp#platform-direction",
        "The project helped identify what could be reused across different AI workflows instead of starting from scratch each time.",
      ),
    ],
    "/work/zimmer-ai-prototypes": [
      q(
        "What did Daniel build at Zimmer Biomet?",
        "Zimmer Biomet prototypes",
        "/work/zimmer-ai-prototypes",
        "He built three prototypes, each within about a week of joining its project after initial discovery.",
      ),
      q(
        "Did a prototype become a pilot?",
        "Zimmer Biomet case",
        "/work/zimmer-ai-prototypes",
        "Daniel helped move a complex AI product to a pilot in six weeks. That’s a pilot milestone, not a production-launch claim.",
      ),
      q(
        "What happened after the prototypes?",
        "Zimmer Biomet case",
        "/work/zimmer-ai-prototypes",
        "They made workflow decisions concrete enough for stakeholders and engineering to discuss together.",
      ),
    ],
    "/case-studies/jira-product-discovery": [
      q(
        "What did Jira Product Discovery change?",
        "Jira Product Discovery case",
        "/case-studies/jira-product-discovery",
        "It gave teams a common place to compare ideas and see how prioritization decisions were made.",
      ),
      q(
        "What product practices sat behind the tool?",
        "See the prioritization model",
        "/thinking/product-philosophy#prioritization",
        "The rollout supported practical habits like consistent prioritization, not just adoption of another platform.",
      ),
    ],
    "/case-studies/launchmuse": [
      q(
        "What did the MVP deliberately leave out?",
        "Scoping the LaunchMuse MVP",
        "/case-studies/launchmuse",
        "Daniel focused the first version on one release and one six-week campaign rather than trying to cover the whole marketing workflow.",
      ),
      q(
        "What could an artist actually review?",
        "LaunchMuse product study",
        "/products/launchmuse",
        "An artist could react to a draft plan for their own music rather than a generic example.",
      ),
    ],
    "/experience/cases/cresta-coaching": [
      q(
        "What changed for contact-center managers?",
        "Cresta coaching case",
        "/experience/cases/cresta-coaching",
        "Managers could coach from real conversations instead of relying on notes alone.",
      ),
      q(
        "Was the rollout the same thing as proving conversion lift?",
        "Cresta coaching case",
        "/experience/cases/cresta-coaching",
        "No. What was delivered in the rollout and what caused later business changes are separate questions.",
      ),
    ],
    "/products/ai-career-operating-system": [
      q(
        "How does it keep résumé claims grounded?",
        "Career Operating System study",
        "/products/ai-career-operating-system",
        "The system looks up approved career evidence and puts the generated draft in front of a person for review.",
      ),
      q(
        "Can I try it on a specific job?",
        "Role-specific résumé generator",
        "/resume/generate",
        "You can provide a job description and generate a résumé based on verified experience.",
      ),
    ],
    "/products/oms-chatgpt-app": [
      q(
        "Where does a person stay in control?",
        "OMS ChatGPT App study",
        "/products/oms-chatgpt-app",
        "A support agent can review the order and confirm the cancellation before the action goes through.",
      ),
      q(
        "Does the public prototype use real orders?",
        "OMS ChatGPT App study",
        "/products/oms-chatgpt-app",
        "No. The public prototype is a simulation, separate from the internal production connection and small-group testing.",
      ),
    ],
    "/products/immunology-scout": [
      q(
        "What makes the findings traceable?",
        "Immunology Scout study",
        "/products/immunology-scout",
        "The concept looks for relevant papers and patents so researchers can inspect the sources behind a signal.",
      ),
      q(
        "Does it decide what to research next?",
        "Immunology Scout study",
        "/products/immunology-scout",
        "No. It surfaces possible directions and evidence for researchers to judge.",
      ),
    ],
    "/products/launchmuse": [
      q(
        "What does LaunchMuse make for an artist?",
        "LaunchMuse product study",
        "/products/launchmuse",
        "It uses the story behind a release to draft a six-week campaign the artist can revise.",
      ),
      q(
        "Why start with one release?",
        "LaunchMuse scope case",
        "/case-studies/launchmuse",
        "A single release kept the first version focused and gave an artist a draft they could react to.",
      ),
    ],
    "/sound-seeker": [
      q(
        "Where can I try the prototype?",
        "Open the tone workspace",
        "/sound-seeker#tone-workspace",
        "Start with a musical goal or reference in the workspace, then use the result as a candidate to listen to.",
      ),
      q(
        "How should I verify a recommendation?",
        "Listen and verify",
        "/sound-seeker#listen-check",
        "Play it, check the claim against what you hear, and refine the question if it misses the sound you wanted.",
      ),
    ],
    "/creative": [
      q(
        "What can I interact with now?",
        "Play Gravity",
        "/creative/gravity",
        "Gravity is an interactive browser work that changes what you hear as you move through the piece.",
      ),
      q(
        "Which project combines music and tabletop play?",
        "Tabletop Symphony",
        "/creative/tabletop-symphony",
        "Tabletop Symphony explores how a Game Master can adapt the score to a scene without breaking the flow of play.",
      ),
      q(
        "What should I listen to first?",
        "Selected compositions",
        "/creative/compositions",
        "The composition archive is a good starting point if you want recordings and performance pieces rather than an interactive work.",
      ),
    ],
    "/creative/compositions": [
      q(
        "Where can I listen to Daniel’s releases?",
        "Music and recordings",
        "/music",
        "The music page collects recordings including A Beautiful Mess, Odd Optimism, Kodama, and Respite.",
      ),
      q(
        "Where does his composition become interactive?",
        "Gravity",
        "/creative/gravity",
        "Gravity reworks an original concert piece into an experience where your movement changes what you hear.",
      ),
    ],
    "/creative/eeg-music": [
      q(
        "Which body signals actually shaped the music?",
        "Farraginous process",
        "/creative/eeg-music#process-artifacts",
        "Blink and expression signals helped shape the melody. Tempo used measured heart rates rather than a reliable live Fitbit feed.",
      ),
      q(
        "Where can I see the piece?",
        "Watch Farraginous",
        "/creative/eeg-music#watch",
        "The film shows an experimental composition about mixed identity using hybrid tuning and biometric signals.",
      ),
    ],
    "/creative/gravity": [
      q(
        "What changes when I move through Gravity?",
        "How the sound works",
        "/creative/gravity#sound",
        "Your position changes what you hear, so different listeners can find different perspectives on the same composition.",
      ),
      q(
        "Did Gravity begin as a browser project?",
        "Gravity’s origin",
        "/creative/gravity#origin",
        "No. It started as an original concert work before Daniel reworked it for spatial listening in the browser.",
      ),
      q(
        "How is the Astra version different?",
        "Gravity × Astra",
        "/creative/gravity/astra",
        "The second build explored richer 3D instruments and navigable worlds, then simplified gestures after testing.",
      ),
    ],
    "/creative/gravity/astra": [
      q(
        "What did testing change?",
        "Decisions and tradeoffs",
        "/creative/gravity/astra#decisions",
        "Richer visual possibilities didn’t justify a complicated gesture model. Human testing pushed the interaction toward fewer, simpler gestures.",
      ),
      q(
        "Where can I see the result?",
        "Watch the Gravity film",
        "/creative/gravity/astra#film",
        "The film gives a quick view of the space, instrument visuals, and interaction without having to explore it live.",
      ),
    ],
    "/creative/jumping-on-coals": [
      q(
        "How does the album become a game?",
        "Jumping on Coals overview",
        "/creative/jumping-on-coals#overview",
        "The game turns the album into eight chapters you play through, using interaction to express ambition, burnout, and recovery.",
      ),
      q(
        "Where can I read about the design choices?",
        "Read the full story",
        "/creative/jumping-on-coals#full-story",
        "The deeper account explains how repetition and physical interaction carry the album’s themes.",
      ),
    ],
    "/creative/tabletop-symphony": [
      q(
        "Why not just use a playlist?",
        "Tabletop Symphony process",
        "/creative/tabletop-symphony#process",
        "A playlist follows an order; Tabletop Symphony explores how music can follow an unpredictable tabletop scene.",
      ),
      q(
        "Can I try Tabletop Symphony today?",
        "Tabletop Symphony",
        "/creative/tabletop-symphony",
        "The portfolio documents a private working alpha, not a generally available release.",
      ),
    ],
    "/product-system/ideas-strategy": [
      q(
        "How do I tell if an idea serves the strategy?",
        "Ideas and strategy",
        "/product-system/ideas-strategy",
        "Look at the outcome the idea serves and what evidence would justify pursuing it further.",
      ),
      q(
        "What happens after a promising idea surfaces?",
        "The idea lifecycle",
        "/product-system/idea-lifecycle",
        "Develop the idea as it earns attention. Don’t ask for a full specification before you know it warrants one.",
      ),
    ],
    "/product-system/idea-lifecycle": [
      q(
        "Does every incoming idea need a full brief?",
        "The idea lifecycle",
        "/product-system/idea-lifecycle",
        "No. Capture the idea with enough context to decide whether it deserves more work.",
      ),
      q(
        "How do I move from an idea to something testable?",
        "Development loop",
        "/product-system/development-loop",
        "Work in small cycles that make assumptions concrete and create opportunities to learn.",
      ),
    ],
    "/product-system/development-loop": [
      q(
        "Why work in short loops?",
        "The development loop",
        "/product-system/development-loop",
        "Short loops let the team learn from something concrete before committing to a bigger implementation.",
      ),
      q(
        "What should a loop leave behind?",
        "Testing and evidence",
        "/product-system/testing-evidence",
        "Record what actually happened and how it affects the next decision, not just what the team completed.",
      ),
    ],
    "/product-system/ai-native-building": [
      q(
        "What makes shared context useful for AI?",
        "AI-native building",
        "/product-system/ai-native-building",
        "A living record of the work gives both humans and AI a better reference than a prompt written from memory.",
      ),
      q(
        "Where does human judgment fit?",
        "Testing and evidence",
        "/product-system/testing-evidence",
        "AI can help surface or organize evidence. People still own what it means and what action to take.",
      ),
    ],
    "/product-system/testing-evidence": [
      q(
        "What’s the point of collecting evidence?",
        "Testing and evidence",
        "/product-system/testing-evidence",
        "Collect evidence to make a better decision, not simply to fill out a checklist.",
      ),
      q(
        "Where can I see a measured example?",
        "Checkout redesign",
        "/work/checkout-redesign",
        "The checkout team used usability testing to measure completion speed and an A/B test to measure conversion.",
      ),
    ],
    "/product-system/working-together": [
      q(
        "How do teams share context without more meetings?",
        "Working together",
        "/product-system/working-together",
        "Keep decisions and supporting evidence close to the work so different roles can build on the same context.",
      ),
      q(
        "Can I get a practical starting point?",
        "Product system playbook",
        "/product-system/playbook",
        "The playbook helps you choose a useful practice without first adopting the whole system.",
      ),
    ],
    "/product-system/playbook": [
      q(
        "Do I have to adopt the whole system?",
        "Product system playbook",
        "/product-system/playbook",
        "Start with a practice that helps your team’s immediate problem, then add only what proves useful.",
      ),
      q(
        "Where can I see the system in practice?",
        "Product system case studies",
        "/product-system/case-studies",
        "The examples connect the system’s ideas to actual decisions and tradeoffs.",
      ),
    ],
    "/product-system/case-studies": [
      q(
        "How does Daniel support the practices with examples?",
        "Product system case studies",
        "/product-system/case-studies",
        "The cases connect practical product decisions to the evidence behind them rather than prescribing a process in the abstract.",
      ),
      q(
        "Where can I see a roadmap case in depth?",
        "Contact Center roadmap",
        "/work/contact-center-roadmap",
        "The case shows how Daniel turned discovery into a roadmap and left the team with a way to keep planning.",
      ),
    ],
    "/products/root-and-record": [
      q(
        "Why keep translations next to the scans?",
        "Root & Record study",
        "/products/root-and-record",
        "It lets Daniel compare transcriptions and interpretations with the Chinese-language source even though he does not speak Chinese.",
      ),
      q(
        "Does it add relatives to the family tree automatically?",
        "Root & Record study",
        "/products/root-and-record",
        "The workflow keeps possible relationships open for review rather than treating a match as confirmed.",
      ),
    ],
    "/products/music-notation-assistant": [
      q(
        "What did Daniel finish with ScoreThread?",
        "ScoreThread study",
        "/products/music-notation-assistant",
        "He used it to complete a transcription, the first finalized score made with the app.",
      ),
      q(
        "Which features proved most useful?",
        "ScoreThread study",
        "/products/music-notation-assistant",
        "Score annotations became the most useful feature during the work, and the pitch checker also helped.",
      ),
    ],
    "/products/lds-exegesis-evaluation": [
      q(
        "How did the evaluation assistant start?",
        "Exegesis Evaluation Assistant study",
        "/products/lds-exegesis-evaluation",
        "It began as a custom GPT, and Daniel sought educator feedback before continuing as an MCP service and ChatGPT plugin.",
      ),
      q(
        "What can it check?",
        "Exegesis Evaluation Assistant study",
        "/products/lds-exegesis-evaluation",
        "It puts the passage and sources beside an interpretation so its supporting evidence can be checked.",
      ),
    ],
    "/products/personal-pm-agent": [
      q(
        "What does the PM Agent do with a brief?",
        "Personal PM Agent study",
        "/products/personal-pm-agent",
        "It examines a product brief from multiple perspectives and helps with idea intake, planning, and narrated demos.",
      ),
      q(
        "Was this a personal side project?",
        "Personal PM Agent study",
        "/products/personal-pm-agent",
        "Daniel built it within Zimmer Biomet. It became an internal product-management plugin.",
      ),
    ],
    "/products/shadow-casters": [
      q(
        "How does a player cast a spell?",
        "Shadow Casters study",
        "/products/shadow-casters",
        "Make a hand-puppet shape and the browser experience summons a creature, echoing the book’s magic system.",
      ),
      q(
        "Why use gestures instead of buttons?",
        "Shadow Casters study",
        "/products/shadow-casters",
        "The point was to let a reader perform the same mechanic imagined in the story, not just display its imagery.",
      ),
    ],
    "/products/chompers-together": [
      q(
        "Why make a shared queue?",
        "Chompers Together",
        "/products/chompers-together",
        "Daniel wanted to resume older Chompers episodes in their original order without searching the archive each night.",
      ),
      q(
        "Does it track whether someone listened?",
        "Chompers Together",
        "/products/chompers-together",
        "It tracks opening an episode, not completion or listening behavior.",
      ),
    ],
    "/products/original-reader": [
      q(
        "What changes between reading modes?",
        "Original Reader",
        "/products/original-reader",
        "Switch between historical paragraphs and modern verses without losing your place in the text.",
      ),
      q(
        "Do I have to see every historical difference?",
        "Original Reader",
        "/products/original-reader",
        "No. Readers can choose how much edition comparison to see.",
      ),
    ],
    "/products/form-12": [
      q(
        "What’s the next action when I open it?",
        "FORM/12",
        "/products/form-12",
        "The planner puts the current session’s exercise checklist next to the longer training plan.",
      ),
      q(
        "How does it separate planning from tracking?",
        "FORM/12",
        "/products/form-12",
        "The plan shows what you intend to do. The session records what you actually completed.",
      ),
    ],
    "/products/iep-compass": [
      q(
        "Does it write an accommodation?",
        "IEP Compass",
        "/products/iep-compass",
        "No. The demo uses wording from an already-approved accommodation and connects it to a fictional assignment.",
      ),
      q(
        "What can a student do with that information?",
        "IEP Compass",
        "/products/iep-compass",
        "Use it to prepare a question for a teacher without bypassing the teacher.",
      ),
    ],
    "/products/echosteps": [
      q(
        "What does a student see?",
        "EchoSteps",
        "/products/echosteps",
        "The prototype gives a student one teacher-reviewed instruction card at a time, available to see or hear.",
      ),
      q(
        "Why separate the teacher and student views?",
        "EchoSteps",
        "/products/echosteps",
        "The teacher can prepare the sequence while the student follows it without extra controls getting in the way.",
      ),
    ],
    "/products/immiatrics-website": [
      q(
        "Who is the site for?",
        "Immiatrics Website study",
        "/products/immiatrics-website",
        "It explains the immunology research direction to prospective collaborators before inviting them to get in touch.",
      ),
      q(
        "Why is the inquiry part of the design?",
        "Immiatrics Website study",
        "/products/immiatrics-website",
        "Visitors can learn enough about the work to make a relevant inquiry, rather than being sent straight to a form.",
      ),
    ],
    "/products/temple-stories": [
      q(
        "How do you find a story?",
        "Temple Stories",
        "/products/temple-stories",
        "Browse places first and open the story of a temple that catches your interest.",
      ),
      q(
        "Why not put the full stories into one feed?",
        "Temple Stories",
        "/products/temple-stories",
        "The prototype separates comparing places from getting immersed in one story.",
      ),
    ],
    "/products/temple-ride": [
      q(
        "How do riders find a seat?",
        "Temple Ride",
        "/products/temple-ride",
        "They can join the current trip or the waitlist from a phone instead of coordinating over a group message.",
      ),
      q(
        "What stays with the organizer?",
        "Temple Ride",
        "/products/temple-ride",
        "The routine sign-up is self-serve, but unusual cases remain with an organizer.",
      ),
    ],
    "/products/temple-trip-scavenger-hunt": [
      q(
        "What makes the photo activity private?",
        "Temple Trip Scavenger Hunt",
        "/products/temple-trip-scavenger-hunt",
        "It uses per-family access and organizer review to keep participation separate from publishing.",
      ),
      q(
        "What can a family take away from the activity?",
        "Temple Trip Scavenger Hunt",
        "/products/temple-trip-scavenger-hunt",
        "Approved photos can be collected into a private keepsake.",
      ),
    ],
    "/products/portfolio-ai": [
      q(
        "Can the Guide explain the page I’m on?",
        "Portfolio AI study",
        "/products/portfolio-ai",
        "Yes. It can start with the evidence on the current page and connect it to other approved work when useful.",
      ),
      q(
        "Can it compare Daniel with a job description?",
        "Portfolio AI study",
        "/products/portfolio-ai",
        "It matches role requirements to approved portfolio evidence and distinguishes supported experience from gaps.",
      ),
    ],
    "/products/daniel-analytics": [
      q(
        "Why separate visits from actions?",
        "Daniel Analytics",
        "/products/daniel-analytics",
        "A page visit shows attention; an action chosen for the product tells you something different about its use.",
      ),
      q(
        "Where can I see an example funnel?",
        "Daniel Analytics",
        "/products/daniel-analytics",
        "The project study uses a fictional funnel to show why like-for-like comparisons matter.",
      ),
    ],
    "/products/just-because-i-feel-good": [
      q(
        "What does someone’s movement become?",
        "Just Because I Feel Good",
        "/products/just-because-i-feel-good",
        "Movement becomes pencil outlines and watercolor trails, giving a gesture something visible to leave behind.",
      ),
      q(
        "Do you have to participate to see it?",
        "Just Because I Feel Good",
        "/products/just-because-i-feel-good",
        "No. The experience keeps participation optional.",
      ),
    ],
    "/products/music-of-daniel-nash": [
      q(
        "What organizes the music library?",
        "Music of Daniel Nash",
        "/products/music-of-daniel-nash",
        "It centers compositions and connects recordings, score editions, and notes for each work.",
      ),
      q(
        "Does playback stop whenever you navigate?",
        "Music of Daniel Nash",
        "/products/music-of-daniel-nash",
        "The library was designed so playback follows you across its internal pages.",
      ),
    ],
  };

for (const [alias, canonical] of [
  ["/case-studies/checkout-velocity", "/work/checkout-redesign"],
  ["/case-studies/contact-center-ai", "/work/chatgpt-enterprise"],
  ["/case-studies/chatgpt-org-scale", "/work/chatgpt-enterprise"],
] as const) {
  pageGuideQuestions[alias] = pageGuideQuestions[canonical];
}
