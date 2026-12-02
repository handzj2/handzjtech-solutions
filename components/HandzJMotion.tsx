"use client";

import { useEffect } from "react";

/**
 * HandzJ Motion System
 * 
 * Implements the 5D experience framework:
 * - D1: Appearance (CSS)
 * - D2: Hover (CSS)
 * - D3: Click (CSS)
 * - D4: Scroll (this component)
 * - D5: Glance (CSS + content)
 * 
 * Features:
 * 1. Scroll reveal for elements with data-hj-reveal
 * 2. Scroll progress indicator
 * 3. Header scroll state (transparent → solid)
 * 4. Navigation scroll-spy (underline active section)
 * 
 * Respects prefers-reduced-motion throughout.
 */
export default function HandzJMotion() {
  useEffect(() => {
    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (prefersReducedMotion) {
      // Reveal all elements immediately without animation
      document.querySelectorAll("[data-hj-reveal]").forEach((el) => {
        el.classList.add("hj-revealed");
      });
      return;
    }

    // 1. Scroll Reveal
    const revealElements = Array.from(document.querySelectorAll("[data-hj-reveal]"));
    
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hj-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // 2. Scroll Progress
    const progressEl = document.querySelector("[data-hj-progress]") as HTMLElement;
    
    function updateProgress() {
      if (!progressEl) return;
      const winHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
      progressEl.style.transform = `scaleX(${Math.min(scrollPercent / 100, 1)})`;
    }

    if (progressEl) {
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
    }

    // 3. Header Scroll State
    const header = document.querySelector("[data-hj-header]");
    let lastScroll = 0;
    
    function updateHeaderState() {
      if (!header) return;
      const currentScroll = window.scrollY;
      
      if (currentScroll > 60) {
        header.classList.add("hj-header-scrolled");
      } else {
        header.classList.remove("hj-header-scrolled");
      }
      
      lastScroll = currentScroll;
    }

    if (header) {
      window.addEventListener("scroll", updateHeaderState, { passive: true });
      updateHeaderState();
    }

    // 4. Navigation Scroll-Spy (optional, only if nav links exist)
    const navLinks = Array.from(document.querySelectorAll("[data-hj-nav-link]"));
    const sections = navLinks
      .map((link) => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return null;
        return document.querySelector(href);
      })
      .filter(Boolean) as HTMLElement[];

    function updateActiveNav() {
      if (sections.length === 0) return;
      
      const scrollPos = window.scrollY + 100;
      
      let activeIndex = -1;
      sections.forEach((section, i) => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          activeIndex = i;
        }
      });

      navLinks.forEach((link, i) => {
        if (i === activeIndex) {
          link.classList.add("hj-nav-active");
        } else {
          link.classList.remove("hj-nav-active");
        }
      });
    }

    if (sections.length > 0) {
      window.addEventListener("scroll", updateActiveNav, { passive: true });
      updateActiveNav();
    }

    // Cleanup
    return () => {
      revealElements.forEach((el) => revealObserver.unobserve(el));
      if (progressEl) {
        window.removeEventListener("scroll", updateProgress);
      }
      if (header) {
        window.removeEventListener("scroll", updateHeaderState);
      }
      if (sections.length > 0) {
        window.removeEventListener("scroll", updateActiveNav);
      }
    };
  }, []);

  return null;
}
