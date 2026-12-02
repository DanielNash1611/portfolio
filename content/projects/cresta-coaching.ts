import type { StudyBook, StudyImage } from "@/content/book-pages";

const question = "How can a manager coach an agent on a call they didn’t hear?";
const rolloutDiagram: StudyImage = {
  src: "/images/cresta-coaching/coaching-workflow.svg",
  width: 1024,
  height: 640,
  alt: "Workflow diagram: find a call, check the summary against the transcript or recording, and coach with a shared example.",
  caption:
    "An illustration of the coaching workflow, not a Cresta screenshot or a record of a real call.",
};
export const crestaCoaching: StudyBook = {
  item: {
    title: "Cresta coaching rollout",
    href: "/experience/cases/cresta-coaching",
    field: "Contact center operations",
    status: "Internal rollout",
    question,
    description:
      "At Guitar Center, I helped select Cresta and led a rollout that let managers coach from real conversations instead of relying on notes alone.",
    art: rolloutDiagram.src,
  },
  worked: "2024",
  indexText:
    "I helped select Cresta and led a two-month rollout that gave managers a way to review recordings, transcripts, and searchable summaries with agents.",
  pages: [
    {
      title: question,
      paragraphs: [
        "A manager could see how long a call took, but working out what happened meant finding the recording and keeping notes in a separate Salesforce form. The next coaching conversation could start from the form rather than the call itself.",
      ],
      image: rolloutDiagram,
    },
    {
      title: "Make the call the starting point",
      paragraphs: [
        "I helped select Cresta and led the rollout. I worked with executives on the rollout plan and with managers on how they would use it. Onboarding covered how to find a conversation and use it in coaching. Manager feedback helped refine that workflow along the way.",
        "A manager could find past conversations, read the summary, and check it against the recording or transcript. That gave the manager and agent a specific exchange to discuss.",
      ],
    },
    {
      title: "Give managers something they can revisit",
      paragraphs: [
        "The rollout took about two months and covered a contact center of about 250 people. That figure describes the scope of the rollout, not active use or individual training attendance.",
        "Managers could compare how different agents handled a recurring difficulty and use those calls as examples in coaching. This case describes the workflow and its rollout. It does not isolate a conversion or revenue effect.",
      ],
      links: [
        {
          href: "/work/contact-center-roadmap#one-year-review",
          label: "Read the wider contact center roadmap review",
        },
      ],
    },
  ],
};
