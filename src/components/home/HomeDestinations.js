import Image from "next/image";
import Link from "next/link";
import { CgArrowRight } from "react-icons/cg";
import { destinations } from "@/data/destinations";

export default function HomeDestinations({ gsap, useGSAP }) {
  useGSAP(() => {
    const sectionElement = document.querySelector("#home-destinations"),
      textElements = document.querySelectorAll(
        "#home-destinations > div > :is(h2, p)",
      ),
      cardElements = sectionElement.querySelectorAll(
        "#destinations-wrapper > div",
      ),
      buttonElement = sectionElement.querySelector("a");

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
      .from(textElements, { y: 25, stagger: { amount: 0.45 } }, "<")
      .from(cardElements, { x: 50, stagger: { amount: 0.2 } }, "<")
      .from(buttonElement, { x: 50 }, "<");
  });

  return (
    <section
      id="home-destinations"
      className="invisible flex min-h-[calc(100dvh-3.25rem)] items-center justify-center pt-22"
    >
      <div>
        <h2 className="text-center font-semibold text-[#279262] uppercase">
          Partners
        </h2>
        <p className="mx-auto mt-3.5 mb-14 max-w-lg text-center text-3xl font-semibold text-neutral-700">
          We&apos;re partnered with the world&apos;s most top-rated
          universities.
        </p>
        <div
          id="destinations-wrapper"
          className="justify-center gap-4 px-5 sm:px-8 md:flex lg:px-12 xl:mx-auto xl:max-w-[1200px] xl:px-0"
        >
          {destinations.map((destination) => {
            return (
              <div
                key={destination.name}
                className="flex max-w-80 flex-col gap-y-4 rounded-xl bg-white p-5 shadow-xl"
              >
                <Image
                  src={destination.imgSrc}
                  alt={destination.name}
                  height={0}
                  width={0}
                  sizes="150px"
                  className="size-20 rounded-lg object-cover"
                />
                <p className="mx-auto w-min text-center text-neutral-600">
                  {destination.name}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mx-auto mt-20 mb-7 max-w-md text-center text-neutral-600">
          Let us help you make the right choice.
        </p>
        <Link
          href="#"
          className="mx-auto flex w-fit items-center gap-1.5 rounded-md bg-[#9CEFCA] px-4 py-2.5 text-xs font-semibold text-neutral-700"
        >
          Book an Appointment
          <CgArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
