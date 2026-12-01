import Image from "next/image";
import type { StudyImage } from "@/content/book-pages";
import styles from "./capture.module.css";

export default function CaptureFigure({ image }: { image: StudyImage }) {
  return (
    <figure className={styles.capture}>
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View full-size capture in a new tab. ${image.alt}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 699px) 88vw, 660px"
        />
      </a>
      <figcaption>
        {image.caption}
        {image.src.includes("/temple-stories/") && (
          <>
            {" "}
            Photograph by DAVID ILIFF (Diliff), cropped and resized in the
            interface.{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Salt_Lake_Temple,_Utah_-_Sept_2004.jpg">
              Original photograph
            </a>{" "}
            ·{" "}
            <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>
            .
          </>
        )}
      </figcaption>
    </figure>
  );
}
