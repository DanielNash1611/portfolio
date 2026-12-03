import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import HomePortfolioGuide from "./HomePortfolioGuide";
import styles from "./leadership-home.module.css";

const stories = [
  {
    label: "Set direction",
    result: "3-year",
    title: "Contact center roadmap",
    detail: "I aligned business and tech leaders on what to fix first.",
    href: "/work/contact-center-roadmap",
    link: "Read the roadmap case",
  },
  {
    label: "Grow the business",
    result: "~3%",
    title: "Higher checkout conversion",
    detail: "Measured in an A/B test after the redesign.",
    href: "/work/checkout-redesign",
    link: "Read the checkout case",
  },
  {
    label: "Change how teams work",
    result: "~1,000",
    title: "ChatGPT Enterprise licenses",
    detail: "From a frontline pilot to company-wide adoption.",
    href: "/work/chatgpt-enterprise",
    link: "Read the adoption case",
  },
] as const;

export default function LeadershipHome() {
  return (
    <div className={styles.home} data-leadership-home>
      <div className={styles.sunlightScene}>
        <div className={styles.heroArt} aria-hidden="true" data-hero-sunlight />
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
          </div>
        </section>

        <div className={styles.workSurface} data-work-glass>
          <section
            id="selected-work"
            className={styles.work}
            aria-labelledby="selected-title"
          >
            <div className={styles.sectionHead}>
              <h2 id="selected-title">Selected work</h2>
            </div>
            <div className={styles.stories}>
              {stories.map((story) => (
                <article key={story.href} className={styles.story}>
                  <p className={styles.kicker}>{story.label}</p>
                  <h3>
                    <Link
                      className={styles.storyLink}
                      href={story.href}
                      aria-label={`${story.link}: ${story.result} ${story.title}`}
                    >
                      <span className={styles.measure}>{story.title}</span>
                      <span className={styles.result}>{story.result}</span>
                      <ArrowUpRight
                        className={styles.storyArrow}
                        size={19}
                        aria-hidden="true"
                      />
                    </Link>
                  </h3>
                  <p className={styles.storyDetail}>{story.detail}</p>
                </article>
              ))}
            </div>
            <p className={styles.productPractice}>
              I helped establish how product managers across Guitar Center took
              in ideas, set priorities, and made decisions.{" "}
              <Link
                className={styles.textLink}
                href="/thinking/product-philosophy"
              >
                See the product practices{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </p>
          </section>
        </div>
      </div>

      <HomePortfolioGuide isPreview={process.env.VERCEL_ENV === "preview"} />

      <section className={styles.studio} aria-labelledby="studio-title">
        <figure className={styles.portraitFrame}>
          <Image
            src="/portraits/hero_square_photo-512.webp"
            alt="Daniel Nash"
            width={512}
            height={512}
            sizes="(max-width: 680px) 90vw, 320px"
            className={styles.portrait}
          />
        </figure>
        <div>
          <p className={styles.kicker}>About Daniel · Independent work</p>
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
            <Link className={styles.textLink} href="/about">
              About me <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link className={styles.textLink} href="/products">
              Browse products <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <Link className={styles.textLink} href="/experience" prefetch={false}>
            See the portfolio in motion{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
