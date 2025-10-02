import Link from "next/link";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { CgArrowRight } from "react-icons/cg";

export default function HomeHero({ gsap, useGSAP }) {
  useGSAP(() => {
    const sectionElement = document.querySelector("#home-hero"),
      lottieElement = sectionElement.querySelector("#hero-lottie"),
      textElements = sectionElement.querySelectorAll(":is(h1, h2, p)"),
      buttonElements = sectionElement.querySelectorAll("a");

    // Initialize the timeline for on-scroll reveal animation (when the section comes into view)
    const tl = gsap.timeline({
      delay: 0.5,
      scrollTrigger: {
        trigger: sectionElement,
        start: `top center`,
        end: `bottom center`,
        toggleActions: "restart reset restart reset",
      },
      defaults: { autoAlpha: 0, duration: 0.5, ease: "power1.out" },
    });

    // The on-scroll reveal animation in timeline
    tl.set(sectionElement, { autoAlpha: 1 })
      .from(lottieElement, { y: 50 })
      .from(textElements, { y: 25, stagger: { amount: 0.45 } }, "<")
      .from(buttonElements, { x: 50, stagger: { amount: 0.2 } }, "<");
  });

  return (
    <section
      id="home-hero"
      className="invisible flex min-h-dvh items-center justify-around px-5 pt-22 max-xl:h-svh max-xl:flex-col sm:px-8 lg:px-12 xl:mx-auto xl:max-w-[1200px] xl:justify-between xl:px-0"
    >
      <div className="max-[375px]:pt-8 min-[375px]:pt-16 sm:pt-24 sm:max-xl:w-2/3 sm:max-xl:text-center md:pt-32 lg:pt-40 xl:basis-[45%] xl:pt-0">
        <h2 className="text-xs font-semibold text-[#279262] uppercase">
          No. 1 education consultancy firm
        </h2>
        <h1 className="mt-3.5 mb-7 text-2xl font-semibold text-neutral-700 sm:mb-8 sm:text-4xl lg:text-5xl">
          Let Your <span className="text-[#279262]">Successful</span> Journey
          Start with Us!
        </h1>
        <p>
          EduCon Education can fulfill your dream of studying abroad by finding
          the world&apos;s top universities and colleges that suit your needs.
        </p>
        <div className="mt-9 flex gap-2.5 sm:mt-12 sm:max-xl:mb-14 sm:max-xl:justify-center">
          <Link
            href="#"
            className="flex items-center gap-1.5 rounded-md bg-[#9CEFCA] px-4 py-2.5 text-xs font-semibold text-neutral-700"
          >
            Join Us
            <CgArrowRight size={18} />
          </Link>
          <Link
            href="#"
            className="flex items-center gap-1.5 rounded-md bg-white px-4 py-2.5 text-xs font-semibold text-neutral-700"
          >
            Chat With Us
          </Link>
        </div>
      </div>
      <DotLottieReact
        id="hero-lottie"
        className="object-fit h-[50svh] w-full grow xl:-mr-13 xl:size-[75dvh] xl:object-cover"
        src="/lottie/hero-study.lottie"
        loop
        autoplay
      />
    </section>
  );
}
