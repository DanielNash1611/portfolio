import type { StudyBook, StudyImage } from "@/content/book-pages";

const campaignGrid: StudyImage = {
  src: "/images/launchmuse/week-2-grid.png",
  width: 1966,
  height: 1542,
  alt: "A week of a LaunchMuse release plan with campaign ideas arranged by day.",
  caption: "One week from the published example campaign.",
};
const question =
  "What is the smallest useful release plan I could build for an independent artist?";

export const launchMuseScope: StudyBook = {
  item: {
    title: "Scoping the LaunchMuse MVP",
    href: "/case-studies/launchmuse",
    field: "MVP scope",
    status: "Working prototype",
    question,
    description:
      "I chose one release and one six-week campaign as the first job for LaunchMuse. It gave an artist something concrete to react to: a draft plan for their own music.",
    art: campaignGrid.src,
  },
  worked: "2025",
  indexText:
    "I scoped the prototype around one release. A published example shows how a compositional detail became the idea for a specific post.",
  pages: [
    {
      title: question,
      paragraphs: [
        "As a composer, I knew the gap between having a story behind a piece and knowing what to say about it for six weeks. An artist could fill a calendar and still have little more to say than “my new song is out.”",
      ],
      image: campaignGrid,
    },
    {
      title: "Choose one job for the first build",
      paragraphs: [
        "I scoped the MVP around a release date, the story behind the music, and the channels the artist wanted to use. The generator had to turn that brief into ideas for the weeks before, during, and after release.",
        "I used AI-assisted coding and structured prompts to get to a working prototype in about ten hours. That was build time for this prototype, not a measure of how much time the product saves artists.",
      ],
    },
    {
      title: "Inspect one post",
      paragraphs: [
        "In the published campaign, “Two Tuning Systems Colliding” takes a detail of the composition and makes it the subject of a post. Looking at a single brief let me judge whether the generator had carried the artist’s story through to a particular day.",
        "The prototype could produce a complete draft campaign. Whether artists used the drafts through an actual release remained a question for follow-up testing.",
      ],
      image: {
        src: "/images/launchmuse/tuning-systems-card.png",
        width: 610,
        height: 736,
        alt: "Generated post brief titled Two Tuning Systems Colliding.",
        caption: "An individual post from the published example.",
      },
      links: [
        {
          href: "/products/launchmuse",
          label: "Explore the LaunchMuse product",
        },
      ],
    },
  ],
};
