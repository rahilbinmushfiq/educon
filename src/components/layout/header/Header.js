"use client";

import Link from "next/link";
import { Leckerli_One } from "next/font/google";
import { CgArrowRight } from "react-icons/cg";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useEffect, useState } from "react";
import ConsultationModal from "./ConsulationModal";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

const leckerliOne = Leckerli_One({
  weight: "400",
  subsets: ["latin"],
});

export default function Header() {
  const [navigationSectionId, setNavigationSectionId] = useState(null);
  // const [isConsulationModalOpen, setIsConsulationModalOpen] = useState(false);

  useEffect(() => {
    const handleHeaderItemClick = (event) => {
      event.preventDefault();
      setNavigationSectionId(event.target.hash);
    };

    const navLinks = document.querySelectorAll("header a");

    navLinks.forEach((navLink) => {
      navLink.addEventListener("click", handleHeaderItemClick);
    });

    return () => {
      navLinks.forEach((navLink) => {
        navLink.removeEventListener("click", handleHeaderItemClick);
      });
    };
  }, [navigationSectionId, setNavigationSectionId]);

  useGSAP(() => {
    const headerElement = document.querySelector("header"),
      navLinkElements = headerElement.querySelectorAll(
        ":is(div > a, div > ul li, div > button)",
      );

    const tl = gsap.timeline({
      defaults: { duration: 0.35, ease: "power1.out" },
    });

    // The on-scroll reveal animation in timeline
    tl.set(headerElement, { autoAlpha: 1 }).fromTo(
      navLinkElements,
      {
        autoAlpha: 0,
        x: 50,
        stagger: { amount: 0.2 },
      },
      {
        autoAlpha: 1,
        x: 0,
        stagger: { amount: 0.2 },
      },
    );
  });

  useGSAP(
    () => {
      if (navigationSectionId) {
        gsap.to(window, {
          duration: 0.5,
          ease: "power3.inOut",
          scrollTo: { y: navigationSectionId },
          onComplete: () => setNavigationSectionId(null),
        });
      }
    },
    { dependencies: [navigationSectionId, setNavigationSectionId] },
  );

  return (
    <header className="invisible fixed z-[1] flex h-22 w-full bg-white px-5 shadow-[5px_5px_24px_0_rgba(0,0,0,0.035)] sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full items-center justify-between xl:max-w-[1200px]">
        <Link
          href="/"
          className={`${leckerliOne.className} inline text-2xl text-neutral-700`}
        >
          E<span className="max-sm:hidden">du</span>C
          <span className="max-sm:hidden">on</span>
        </Link>
        <ul className="flex gap-8 font-medium text-neutral-500 max-sm:text-xs">
          <li>
            <Link href="/#home-hero">Home</Link>
          </li>
          <li>
            <Link href="/#home-features">Benefits</Link>
          </li>
          <li>
            <Link href="/#home-destinations">Partners</Link>
          </li>
          {/* <li>
            <Link href="#">Contact</Link>
          </li> */}
        </ul>
        {/* <button
          onClick={() => setIsConsulationModalOpen(true)}
          className="flex w-fit items-center gap-1.5 rounded-md bg-[#9CEFCA] px-4 py-2.5 text-xs font-semibold text-neutral-700"
        >
          Book Consultation
          <CgArrowRight size={18} />
        </button> */}
        <ConsultationModal />
      </div>
    </header>
  );
}
