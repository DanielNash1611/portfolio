import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./leadership-home.module.css";

const stories = [
  {
    label: "01 / Set direction",
    title: "A clearer path for the contact center",
    detail:
      "I started with how agents actually worked, then brought business and technology leaders together around a three-year roadmap.",
    href: "/work/contact-center-roadmap",
    link: "Read the roadmap case",
  },
  {
    label: "02 / Grow the business",
    title: "A faster checkout",
    detail:
      "I led product for the checkout redesign. A post-launch A/B test showed about 3% higher conversion, translating to an estimated $16M in annualized revenue impact.",
    href: "/work/checkout-redesign",
    link: "Read the checkout case",
  },
  {
    label: "03 / Change how teams work",
    title: "AI people actually used",
    detail:
      "I led the pilot and helped scale ChatGPT Enterprise to about 1,000 licensed employees, with training, governance, and a network of AI champions.",
    href: "/work/chatgpt-enterprise",
    link: "Read the adoption case",
  },
] as const;

export default function LeadershipHome() {
  return (
    <div className={styles.home} data-leadership-home>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.inset}>
          <div className={styles.intro}>
            <p className={styles.kicker}>
              Product leadership <span>·</span> Strategy <span>·</span>{" "}
              Transformation
            </p>
            <h1 id="home-title">
              I help teams see what’s possible and make it happen.
            </h1>
            <p className={styles.lede}>
              I set direction, bring people together, and build products that
              grow the business and change how teams work.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#selected-work">
                See selected work <ArrowDown size={16} aria-hidden="true" />
              </a>
              <Link className={styles.secondary} href="/resume">
                View résumé <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className={styles.art}>
            <span className={styles.arc} aria-hidden="true" />
            <Image
              src="/portraits/hero_square_photo-512.webp"
              alt="Daniel Nash"
              width={512}
              height={512}
              preload
              className={styles.portrait}
            />
          </figure>
        </div>
      </section>

      <section
        id="selected-work"
        className={styles.work}
        aria-labelledby="selected-title"
      >
        <div className={styles.sectionHead}>
          <h2 id="selected-title">Selected work</h2>
          <Link className={styles.textLink} href="/work">
            All work <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.stories}>
          {stories.map((story) => (
            <article key={story.href} className={styles.story}>
              <p className={styles.kicker}>{story.label}</p>
              <h3>{story.title}</h3>
              <p>{story.detail}</p>
              <Link className={styles.textLink} href={story.href}>
                {story.link} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <p className={styles.coaching}>
          I also coached four product managers and product owners at once on
          prioritization, backlogs, and delivery.{" "}
          <Link
            className={styles.textLink}
            href="/case-studies/jira-product-discovery"
          >
            See how we worked <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </p>
      </section>

      <section className={styles.studio} aria-labelledby="studio-title">
        <div>
          <p className={styles.kicker}>Independent work</p>
          <h2 id="studio-title">I build outside of work, too.</h2>
          <p>
            I’m a composer and a builder. Tabletop Symphony brings live,
            responsive music to game night. My other projects explore how
            technology can make creative work a little more human.
          </p>
          <div className={styles.actions}>
            <Link
              className={styles.textLink}
              href="/creative/tabletop-symphony"
            >
              Explore Tabletop Symphony{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link className={styles.textLink} href="/products">
              Browse products <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Link className={styles.motion} href="/experience" prefetch={false}>
          <span className={styles.kicker}>Optional interactive tour</span>
          <span>See the portfolio in motion</span>
          <ArrowUpRight size={21} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
