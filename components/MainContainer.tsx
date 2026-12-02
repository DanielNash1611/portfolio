"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type MainContainerProps = {
  children: ReactNode;
};

const HEADER_SELECTOR = '[data-site-header="true"]';

const MainContainer = ({ children }: MainContainerProps): React.JSX.Element => {
  const pathname = usePathname();
  const [headerHeight, setHeaderHeight] = useState<number | null>(null);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(HEADER_SELECTOR);
    if (!header) {
      return;
    }

    const updateHeight = () => {
      const currentHeader = document.querySelector<HTMLElement>(HEADER_SELECTOR);
      if (currentHeader) {
        setHeaderHeight(currentHeader.getBoundingClientRect().height);
        document.documentElement.style.setProperty("--portfolio-header-height", `${currentHeader.getBoundingClientRect().height}px`);
      }
    };

    updateHeight();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updateHeight())
        : null;

    if (resizeObserver) {
      resizeObserver.observe(header);
    }

    window.addEventListener("resize", updateHeight);

    return () => {
      window.removeEventListener("resize", updateHeight);
      resizeObserver?.disconnect();
    };
  }, [pathname]);

  return (
    <main
      id="main"
      style={headerHeight !== null ? { paddingTop: `${headerHeight}px` } : undefined}
      className="min-h-[60vh] scroll-mt-24 transition-all duration-300"
    >
      {children}
    </main>
  );
};

export default MainContainer;
