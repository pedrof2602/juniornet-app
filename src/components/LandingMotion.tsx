"use client";

import { useEffect } from "react";

export function LandingMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      document.querySelectorAll(".reveal").forEach((item) => {
        item.classList.add("in-view");
      });
      return;
    }

    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
      observer.observe(item);
    });

    const motionCards = document.querySelectorAll<HTMLElement>(".motion-card");
    const floatItems = document.querySelectorAll<HTMLElement>(
      ".flow-card, .path-card, .final-cta, .role-node",
    );
    let ticking = false;

    const moveWithScroll = () => {
      motionCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const progress =
          1 -
          Math.min(
            Math.max((rect.top - window.innerHeight * 0.18) / (window.innerHeight * 0.92), 0),
            1,
          );
        const direction = card.classList.contains("is-left") ? -1 : 1;
        const cross = (progress - 0.5) * 58 * direction;
        const lift = Math.sin(progress * Math.PI) * -16;
        const rotate = (progress - 0.5) * 2.2 * direction;
        card.style.transform = `translate(${cross}px, ${lift}px) rotate(${rotate}deg)`;
        card.style.opacity = `${0.72 + progress * 0.28}`;
      });

      floatItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const distance = rect.top - window.innerHeight * 0.62;
        const move = Math.max(Math.min(distance * -0.045, 28), -28);
        const side = index % 2 === 0 ? 1 : -1;
        item.style.setProperty("--scroll-shift", `${move}px`);
        if (item.classList.contains("in-view")) {
          item.style.transform = `translate(${move * 0.35 * side}px, ${move}px)`;
        }
      });

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(moveWithScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    moveWithScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
}
