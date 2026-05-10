"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function IntroScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const hasSeenIntro = sessionStorage.getItem("intro_seen");
    if (!hasSeenIntro) {
      setShouldShow(true);
    }
  }, []);

  useGSAP(() => {
    if (!shouldShow || !isClient) return;

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("intro_seen", "true");
        setShouldShow(false);
      },
    });

    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )
      .fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.5, ease: "power2.inOut" },
        "-=0.2"
      )
      .to(containerRef.current, {
        opacity: 0,
        y: "-100%",
        duration: 0.8,
        ease: "power3.inOut",
        delay: 0.5,
      });
  }, [shouldShow, isClient]);

  if (!isClient || !shouldShow) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
    >
      <div className="flex flex-col items-center gap-6">
        <h1
          ref={textRef}
          className="font-heading text-4xl font-bold text-[#0f172b] md:text-5xl"
        >
          Welcome To XI Kartini 8
        </h1>
        <div className="h-1 w-64 overflow-hidden rounded-full bg-gray-200">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#0f172b]"
          />
        </div>
      </div>
    </div>
  );
}
