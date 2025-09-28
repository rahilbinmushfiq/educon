"use client";

import HomeHero from "@/components/home/HomeHero";
import HomeFeatures from "@/components/home/HomeFeatures";
import HomeDestinations from "@/components/home/HomeDestinations";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, Observer, ScrollToPlugin);

export default function Home() {
  useGSAP(() => {
    document.body.style.overflow = "hidden"; // Hide the scrollbar

    let isScrollInProgress = false;
    const sections = gsap.utils.toArray("#home section");
    const navLinks = gsap.utils.toArray("header ul li a");

    // Function that handles scrolling up or down a section in the homepage
    const scrollToSection = (sectionToBeScrolled) => {
      if (!sectionToBeScrolled) return; // Exit if the section to-be-scrolled does not exist

      isScrollInProgress = true;
      gsap.to(window, {
        duration: 0.25,
        ease: "sine.inOut",
        scrollTo: { y: sectionToBeScrolled },
        onComplete: () => (isScrollInProgress = false),
      });
    };

    sections.forEach((section, sectionIndex) => {
      /* Keep track of the current section in view on larger screens, and
           style its corresponding navigation link on the navbar on toggle
        */
      ScrollTrigger.create({
        trigger: section,
        start: "top-=86 center",
        end: "bottom-=86 center",
        onToggle: (self) =>
          self.isActive &&
          navLinks.forEach((navLink, navIndex) => {
            navLink.classList.toggle(
              "text-[#279262]",
              sectionIndex === navIndex,
            );
          }),
      });

      /* Observe user movement with wheel, touch, or pointer along the y-axis,
           and snap to the next or previous section based on that up/down movement
        */
      ScrollTrigger.observe({
        target: section,
        type: "wheel, touch",
        wheelSpeed: -1,
        scrollSpeed: -1,
        tolerance: 75,
        onUp: () =>
          !isScrollInProgress && scrollToSection(sections[sectionIndex + 1]),
        onDown: () =>
          !isScrollInProgress && scrollToSection(sections[sectionIndex - 1]),
      });
    });

    // Make the scrollbar visible, remove style for the active nav link, and clean up all the GSAP animations when component unmounts
    return () => {
      document.body.style.overflow = "visible";
      navLinks &&
        navLinks.forEach((navLink) => {
          navLink.classList.remove("text-[#279262]");
        });
    };
  });

  return (
    <main id="home" className="overflow-hidden">
      <HomeHero gsap={gsap} useGSAP={useGSAP} />
      <HomeFeatures gsap={gsap} useGSAP={useGSAP} />
      <HomeDestinations gsap={gsap} useGSAP={useGSAP} />
    </main>
  );
}
