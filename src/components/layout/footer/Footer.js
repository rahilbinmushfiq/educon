"use client";

import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Footer() {
  useGSAP(() => {
    const footerElement = document.querySelector("footer"),
      textElements = footerElement.querySelectorAll("p");

    const tl = gsap.timeline({
      delay: 0.5,
      scrollTrigger: {
        trigger: footerElement,
      },
      defaults: {
        autoAlpha: 0,
        duration: 0.35,
        ease: "power1.out",
      },
    });

    // The on-scroll reveal animation in timeline
    tl.set(footerElement, { autoAlpha: 1 }).from(textElements, {
      y: 25,
      stagger: { amount: 0.2 },
    });
  });

  return (
    <footer className="invisible h-13 bg-white">
      <div className="flex h-full px-5 text-neutral-500 sm:px-8 md:text-base lg:px-12 xl:mx-auto xl:max-w-[1200px] xl:px-0 [&_:is(h2,h3,h4)]:text-neutral-700">
        <div className="flex w-full items-center justify-center max-sm:flex-col max-sm:gap-y-1 sm:justify-between">
          <p className="text-center text-xs sm:text-[13px] md:text-[14px]">
            Copyright ©{" "}
            <Link className="font-bold" href="/">
              EduCon
            </Link>{" "}
            - {new Date().getFullYear()}. All Rights Reserved.
          </p>
          <p className="text-xs sm:text-[14px]">
            Developed by <span className="font-bold">YouthLink Tech.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
