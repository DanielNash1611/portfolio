import type { StudyImage } from "./book-pages";

export type IndependentStudy = {
  slug: string;
  title: string;
  field: string;
  status: string;
  question: string;
  summary: string;
  sections: readonly { title: string; body: string }[];
  example: { title: string; steps: readonly [string, string, string] };
  boundary: string;
  image?: StudyImage;
  related?: { href: string; label: string };
  preview?: "queue" | "workout";
};

export type IndependentShelf = {
  id: string;
  title: string;
  studies: readonly IndependentStudy[];
};

export const independentShelves: readonly IndependentShelf[] = [
  {
    id: "everyday-tools",
    title: "Everyday tools",
    studies: [
      {
        slug: "chompers-together",
        title: "Chompers Together",
        field: "Listening",
        status: "Personal build",
        question: "Which episode comes next tonight?",
        summary:
          "I built a shared queue to pick up older Chompers episodes in their original order instead of searching the archive each night.",
        sections: [
          {
            title: "Group the episodes people listen to together",
            body: "A topic week gives the queue a natural starting point. Within it, morning and evening episodes stay in order, so finding one episode also makes the next one easy to find.",
          },
          {
            title: "Keep track of opening, not listening",
            body: "The tracker opens an episode in Spotify and offers an undo if the wrong one is tapped. Playback stays with Spotify, and the queue records what was opened, not what somebody finished.",
          },
        ],
        example: {
          title: "Pick up a topic week",
          steps: [
            "Pick a week.",
            "Open the next episode.",
            "Undo a mistaken tap.",
          ],
        },
        boundary:
          "This study describes a private listening tool. The example does not contain household history or connect to personal accounts.",
        preview: "queue",
      },
      {
        slug: "original-reader",
        title: "The Book of Mormon: Original Reader",
        field: "Historical reading",
        status: "Personal build",
        question:
          "Can I read the original paragraphs and still find a familiar verse?",
        summary:
          "I built a private reader that preserves your place across paragraph and verse layouts and lets you study the exact words you highlight.",
        sections: [
          {
            title:
              "A reference should take you to the passage, not change the layout",
            body: "The paragraph view follows the 1830 edition. A familiar verse reference can bring you to the same place, and switching reading modes is intended to preserve that location.",
          },
          {
            title: "Choose how much comparison you see",
            body: "Edition notes distinguish changes in wording and major punctuation from smaller editorial differences. Someone reading a chapter straight through can choose a quieter view than someone comparing editions line by line.",
          },
        ],
        example: {
          title: "Study words in context",
          steps: [
            "Select the exact words you want to study.",
            "Ask about an interpretation.",
            "Reopen the analysis from the saved highlight.",
          ],
        },
        boundary:
          "The standalone study feature is private; the ChatGPT reader extension is a separate private test. No public availability, complete edition coverage, official affiliation, or measured learning outcome is claimed.",
      },
      {
        slug: "form-12",
        title: "FORM/12",
        field: "Personal tooling",
        status: "Personal build",
        question:
          "What does a workout plan look like while I’m actually using it?",
        summary:
          "I built a personal planner and session tracker that puts the exercise checklist next to a longer training plan.",
        sections: [
          {
            title: "Make the next action obvious",
            body: "A session shows the planned exercises and sets in sequence. I can follow one at a time and mark what I actually completed, instead of treating the written plan as the record.",
          },
          {
            title: "Separate the plan from the result",
            body: "The reviewed session is useful even when it differs from what was planned. A short completion summary lets me see where I left off without exposing anything about other people or their training.",
          },
        ],
        example: {
          title: "Use a sample session",
          steps: [
            "Read the plan.",
            "Check off a sample exercise.",
            "Review the sample count.",
          ],
        },
        boundary:
          "This example is fictional. No workout history, photos, body measures, or health outcomes are part of this case study.",
        preview: "workout",
      },
    ],
  },
  {
    id: "learning-and-research",
    title: "Learning & research",
    studies: [
      {
        slug: "iep-compass",
        title: "IEP Compass",
        field: "Education",
        status: "Hackathon demo",
        question: "Which approved support could help with this assignment?",
        summary:
          "I built a phone-first demo that connects a fictional school assignment with wording from an already-approved accommodation.",
        sections: [
          {
            title: "Start with the plan and the assignment",
            body: "An accommodation can be hard to connect to a specific classroom task. The demo has the learner review the assignment and the wording of approved supports before the demo suggests a possible connection. I explored local Gemma inference on compatible devices.",
          },
          {
            title: "Help a student ask, not bypass the teacher",
            body: "For a fictional writing assignment, a student could ask the teacher to break the task into steps. The teacher confirms which support applies, and the writing remains the student’s work.",
          },
        ],
        example: {
          title: "Prepare a question for a teacher",
          steps: [
            "Review the sample task.",
            "Check an approved sample support.",
            "Ask the teacher whether it applies.",
          ],
        },
        boundary:
          "Fictional school material only. This was a hackathon demo, not legal or educational advice, a school deployment, or proof of learning outcomes.",
        image: {
          src: "/images/products/studies/iep-compass.webp",
          alt: "IEP Compass demo showing a suggested support beneath a fictional assignment",
          caption:
            "The fictional walkthrough uses a saved response, not a live model run.",
          width: 225,
          height: 360,
        },
      },
      {
        slug: "echosteps",
        title: "EchoSteps",
        field: "Classroom directions",
        status: "Browser prototype",
        question: "What was I supposed to do after the warm-up?",
        summary:
          "I prototyped a teacher-reviewed sequence of instruction cards so a student can see or hear one classroom step at a time.",
        sections: [
          {
            title: "Give a direction somewhere to live",
            body: "An instruction like “get your notebook, solve four problems, then compare” can disappear as soon as it is spoken. EchoSteps keeps the sequence available while the rest of the class moves on.",
          },
          {
            title: "Different views for drafting and following",
            body: "The teacher reviews the cards before a student uses them. The student can see the sequence, replay a card, or focus on just the current step. I explored on-device inference on compatible WebGPU browsers; the walkthrough is prepared demo content.",
          },
        ],
        example: {
          title: "Follow one classroom task",
          steps: [
            "Enter sample directions.",
            "Review the cards.",
            "Follow steps in focus mode.",
          ],
        },
        boundary:
          "A prepared example from a local prototype. It does not establish classroom rollout, measured educational outcomes, or broad device support.",
        image: {
          src: "/images/products/studies/echosteps.webp",
          alt: "EchoSteps focus mode showing the first step of a prepared math warm-up",
          caption: "A prepared classroom example, shown in demo mode.",
          width: 1280,
          height: 860,
        },
      },
      {
        slug: "root-and-record",
        title: "Root & Record",
        field: "Family history",
        status: "Local review tool",
        question: "Can I trace a translation back to the line it came from?",
        summary:
          "I built Root & Record to work with Chinese-language family-history records without speaking Chinese. It keeps scans, transcriptions, and translations aligned so I can check interpretations and review possible relationships.",
        sections: [
          {
            title: "Read the interpretation beside the source",
            body: "An English translation can make an uncertain reading look settled. Keeping the original scan, the transcription, and the translation together lets me check the source before treating an interpretation as fact.",
          },
          {
            title: "Keep possible relationships open for review",
            body: "A suggested match stays a candidate until I have reviewed the evidence. The workspace supports that review; it does not add people to my family tree automatically.",
          },
        ],
        example: {
          title: "Trace a possible match",
          steps: [
            "Select a translated line.",
            "Inspect the corresponding source.",
            "Confirm, revise, or leave it unresolved.",
          ],
        },
        boundary:
          "Product description only. This study shows no family records, scans, names, or identifying details and establishes no verified relationships.",
      },
      {
        slug: "lds-exegesis-evaluation",
        title: "LDS Exegesis Evaluation Assistant",
        field: "Scripture study",
        status: "MCP service, ChatGPT plugin & private reader integration",
        question:
          "How well does the context of a scripture support my interpretation?",
        summary:
          "I began this project as a custom GPT, sought educator feedback, and continued it as an MCP service and ChatGPT plugin that supplies scripture text and sources and checks structured evaluations.",
        sections: [
          {
            title: "Put the passage beside the reading",
            body: "A plausible interpretation can move quickly beyond the words of the verse. I designed the experience to make the passage and sources available alongside the interpretation so a reader can assess that reasoning.",
          },
          {
            title: "Give the service a bounded job",
            body: "The service retrieves text and sources and checks the structure of an evaluation. Separating those steps makes it easier to see what comes from a source and what remains a judgment.",
          },
          {
            title: "Study a passage in the private reader",
            body: "The private standalone Original Reader lets a reader select exact words, ask Exegesis about an interpretation, and revisit the analysis from the saved highlight. The ChatGPT reader extension is a separate private test.",
          },
        ],
        example: {
          title: "Investigate a reading",
          steps: [
            "Enter a scripture reference.",
            "Read the text and sources.",
            "Review the evaluation and its limits.",
          ],
        },
        boundary:
          "Educator feedback was not an endorsement. This study claims no doctrinal authority, measured accuracy, broad coverage, or adoption.",
      },
      {
        slug: "immiatrics-website",
        title: "Immiatrics Website",
        field: "Research communication",
        status: "Website build",
        question:
          "How do you make a research direction easy for a collaborator to understand?",
        summary:
          "I built a website that explains Immiatrics’ immunology research focus and gives prospective collaborators a clear way to make an inquiry.",
        sections: [
          {
            title: "Explain the research direction before asking for contact",
            body: "The site describes the research agenda and why the underlying questions matter. A visitor can understand what the project is investigating before deciding whether their work is relevant.",
          },
          {
            title: "Treat contact as part of the experience",
            body: "The inquiry form validates submissions and confirms receipt. That communication workflow is different from the literature and patent exploration in Immunology Scout.",
          },
        ],
        example: {
          title: "Go from context to inquiry",
          steps: [
            "Read the research focus.",
            "Decide if there is a fit.",
            "Send a collaboration inquiry.",
          ],
        },
        boundary:
          "This study covers website communication and contact, not the effectiveness, availability, or validation of any treatment.",
        related: {
          href: "/products/immunology-scout",
          label: "Read the Immunology Scout study",
        },
      },
    ],
  },
  {
    id: "community-tools",
    title: "Community tools",
    studies: [
      {
        slug: "temple-stories",
        title: "Temple Stories",
        field: "Visual storytelling",
        status: "Personal prototype",
        question:
          "Can someone browse by photograph instead of opening a list of links?",
        summary:
          "I designed a visual storytelling prototype that lets readers browse temples and open the story of a place that catches their eye.",
        sections: [
          {
            title: "Let people compare places before diving in",
            body: "Opening a list of names one item at a time makes it hard to compare the places. The prototype starts with imagery so a visitor can decide where to spend time.",
          },
          {
            title: "Give each direction a different job",
            body: "Horizontal swipes move between temples. Vertical swipes move through the story of the selected temple. The temple name and the story position stay visible as you read.",
          },
        ],
        example: {
          title: "Move through two levels of a story",
          steps: [
            "Browse places horizontally.",
            "Open the place that interests you.",
            "Read its story vertically.",
          ],
        },
        boundary:
          "A navigation prototype. This study does not show family details, private photos, or access links or claim official affiliation or release.",
      },
      {
        slug: "temple-ride",
        title: "Temple Ride",
        field: "Trip coordination",
        status: "Small-group tool",
        question: "Who still needs a ride, and which car has room?",
        summary:
          "I designed a phone-first roster so drivers can offer seats and riders can join the group’s current trip or its waitlist.",
        sections: [
          {
            title: "Start with the trip people already know",
            body: "For one group going to one destination, searching for a trip is unnecessary. The tool opens on the current trip and makes open seats visible.",
          },
          {
            title: "Leave exceptions with an organizer",
            body: "If cars fill up, a rider can join the waitlist. A potential duplicate name is flagged for organizer review instead of being merged silently.",
          },
        ],
        example: {
          title: "Fill a seat without a group message",
          steps: [
            "Offer two seats.",
            "Join one open seat.",
            "Review the roster before leaving.",
          ],
        },
        boundary:
          "This study shows a small-group coordination workflow only. No member names, schedules, locations, access links, or usage metrics are included.",
      },
      {
        slug: "temple-trip-scavenger-hunt",
        title: "Temple Trip Scavenger Hunt",
        field: "Group activities",
        status: "Private group tool",
        question:
          "How can a group turn observations from a visit into a keepsake?",
        summary:
          "I built a photo-hunt workflow around per-family access and organizer review, so a shared activity can produce a private keepsake.",
        sections: [
          {
            title: "Separate participation from publishing",
            body: "Participants enter a family-specific space to see their prompts. Submissions are not published directly; they wait for organizer approval.",
          },
          {
            title: "Choose which approved images belong together",
            body: "The organizer selects approved images for one family’s version or the combined group collage. That choice is separate from whether the photo may participate at all.",
          },
        ],
        example: {
          title: "Go from observation to keepsake",
          steps: [
            "Open a fictional prompt.",
            "Send a sample image for review.",
            "Choose approved images for a collage.",
          ],
        },
        boundary:
          "No family photos, names, access codes, or active event details. This page does not take submissions.",
      },
    ],
  },
  {
    id: "product-practice",
    title: "Product practice",
    studies: [
      {
        slug: "portfolio-ai",
        title: "Portfolio AI",
        field: "Portfolio navigation",
        status: "Live on this portfolio",
        question:
          "What would I ask Daniel if he could walk me through this project?",
        summary:
          "I built a guide alongside my portfolio that can answer questions about the current page or match a role to approved work across the site.",
        sections: [
          {
            title: "Start from the evidence on the current page",
            body: "A visitor can ask what I did, what stage a project reached, or where to read more. The Guide can stay with the current page or use broader portfolio context.",
          },
          {
            title: "Match a job to the work without overstating fit",
            body: "The site offers an on-device role brief and an opt-in, usage-capped AI analysis. A visitor can see examples and qualifications without treating every role requirement as a match.",
          },
        ],
        example: {
          title: "Explore a role against the portfolio",
          steps: [
            "Open Explore with AI.",
            "Enter a role description.",
            "Check the cited examples and limits.",
          ],
        },
        boundary:
          "A live portfolio feature, not a claim about recruiter usage or hiring outcomes.",
        related: { href: "/work", label: "Explore with AI on the Work page" },
      },
      {
        slug: "daniel-analytics",
        title: "Daniel Analytics",
        field: "Product analytics",
        status: "Private dashboard",
        question: "Did someone try the product, or just visit its page?",
        summary:
          "I built a first-party dashboard that separates visits from meaningful product actions when I review use across my projects.",
        sections: [
          {
            title: "Measure an action that answers the question",
            body: "Landing on a page is different from starting an activity. Naming meaningful steps makes it possible to see which parts of an experience people tried, rather than collapsing everything into traffic.",
          },
          {
            title: "Compare like with like",
            body: "The dashboard can filter testing traffic and keeps browser sessions, background jobs, and tool requests in different units. A visit is a cue to investigate, not proof of adoption or purchase.",
          },
        ],
        example: {
          title: "Read a fictional funnel",
          steps: [
            "Pick a product and time window.",
            "Compare visits with feature starts.",
            "Exclude test activity before interpreting.",
          ],
        },
        boundary:
          "No internal dashboard, traffic, customer data, or actual usage counts are published here.",
      },
      {
        slug: "personal-pm-agent",
        title: "Personal PM Agent",
        field: "Product planning",
        status: "Internal Zimmer Biomet plugin",
        question:
          "What assumptions in this product brief should I challenge before committing to it?",
        summary:
          "I built an internal product-management plugin at Zimmer Biomet for multi-perspective PRD review, idea intake, planning with human approval, and narrated demos.",
        sections: [
          {
            title: "Look at a brief from more than one viewpoint",
            body: "A product brief can look finished until a different reader asks what would happen in practice or how the change would be measured. The review workflow makes room for those questions before the document is finalized.",
          },
          {
            title: "Keep the responsibility for changes with a person",
            body: "The plugin also supports idea intake, planning workflows that require human approval, and narrated demo creation. I built the tool; the decision to approve or act stays with a person.",
          },
        ],
        example: {
          title: "Review a fictional product brief",
          steps: [
            "Draft the requirements.",
            "Compare reviewers’ concerns.",
            "Review and approve the plan yourself.",
          ],
        },
        boundary:
          "Capability description only. No internal documents, prompts, or data, and no claim of public availability, company-wide rollout, or measured impact.",
      },
    ],
  },
  {
    id: "interactive-art-and-music",
    title: "Interactive art & music",
    studies: [
      {
        slug: "music-notation-assistant",
        title: "ScoreThread",
        field: "Music notation",
        status: "Personal build",
        question:
          "What would make it easier to carry a transcription through to a finished score?",
        summary:
          "I used ScoreThread to complete the first finalized score made with the app. As I worked, score annotations and a pitch checker became especially useful parts of the transcription workflow.",
        sections: [
          {
            title: "Build against a score that has to be finished",
            body: "Working on a real transcription gave the project a practical finish line. Rather than working from an abstract feature list, I built out the workflow as notation decisions and checks came up in the score.",
          },
          {
            title: "Keep a decision near the music it affects",
            body: "Annotations kept questions and notes tied to the score. The pitch checker helped me inspect notes as I worked. Those were two tools I relied on in completing the score.",
          },
        ],
        example: {
          title: "Work through a notation question",
          steps: [
            "Mark a passage for review.",
            "Check the pitch.",
            "Resolve the annotation.",
          ],
        },
        boundary:
          "Firsthand use on one completed score, not a public release, broader composer adoption, or a quantified accuracy or productivity claim.",
      },
      {
        slug: "just-because-i-feel-good",
        title: "Just Because I Feel Good",
        field: "Music & movement",
        status: "Browser prototype",
        question: "What if dancing to a piece of music left a painting behind?",
        summary:
          "I built an interactive music experiment where movement becomes pencil outlines and drifting watercolor trails.",
        sections: [
          {
            title: "Let a gesture leave something behind",
            body: "A reach or turn becomes a mark that can drift and settle after the dancer moves on. That lets the composition build from movement as well as sound.",
          },
          {
            title: "Keep participation optional",
            body: "A viewer can watch without a camera, try the camera-based interaction, or share the frame with a second dancer.",
          },
        ],
        example: {
          title: "Go from movement to watercolor",
          steps: [
            "Watch in camera-free mode.",
            "Choose a gesture.",
            "See how the mark changes.",
          ],
        },
        boundary:
          "An interactive prototype, not measured audience adoption or commercial evidence. This case-study page does not use a camera.",
        image: {
          src: "/images/products/studies/just-because.webp",
          alt: "Prepared movement sandbox showing watercolor pigment around a line drawing",
          caption: "A camera-free movement study in the sandbox.",
          width: 1280,
          height: 720,
        },
      },
      {
        slug: "shadow-casters",
        title: "Shadow Casters: Lantern Stage",
        field: "Interactive storytelling",
        status: "Gesture prototype",
        question: "Could a hand shadow call a creature onto a stage?",
        summary:
          "I built a browser experiment that brings a fantasy book’s hand-puppet magic to life: making a shape with your hands summons a creature on screen.",
        sections: [
          {
            title: "Use the book’s mechanic, not just its imagery",
            body: "The interaction asks readers to make a silhouette and hold it long enough to register as a deliberate gesture. The creature appears as the result of what the reader did.",
          },
          {
            title: "Give visitors another way to try it",
            body: "A button path can summon and dismiss creatures without turning on a camera. It keeps the proof of concept available when camera interaction is not practical or welcome.",
          },
        ],
        example: {
          title: "Try the interaction in principle",
          steps: [
            "Choose a hand shape.",
            "Hold the gesture or select a button.",
            "Dismiss the creature to reset the stage.",
          ],
        },
        boundary:
          "Gesture-recognition proof of concept. This study shares no collaborator identities, artwork, private event materials, adoption claims, or client information.",
      },
      {
        slug: "music-of-daniel-nash",
        title: "Music of Daniel Nash",
        field: "Music publishing",
        status: "Private build",
        question:
          "Can a listener read about a piece without interrupting the recording?",
        summary:
          "I built a composer’s listening library organized around recordings, score editions, and composition notes, with playback that follows internal navigation.",
        sections: [
          {
            title: "Center the composition rather than the album",
            body: "Someone exploring a piece may want to listen, read the notes, or find an edition of the score. Organizing the materials around each composition makes those paths easier to discover.",
          },
          {
            title: "Keep listening as the page changes",
            body: "The player can keep the recording going when someone moves from an album to a piece’s notes. Recordings, previews, and scores can have separate availability labels.",
          },
        ],
        example: {
          title: "Move from a recording to its notes",
          steps: [
            "Start a fictional recording.",
            "Open the composition notes.",
            "Keep playback in place.",
          ],
        },
        boundary:
          "Unpublished build only. No recordings, scores, distribution rights, listener counts, or revenue are disclosed.",
      },
    ],
  },
];

export const independentStudies = independentShelves.flatMap(
  ({ studies }) => studies,
);

export function independentStudyHref(slug: string) {
  return `/products/${slug}`;
}
