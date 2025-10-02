import Link from "next/link";
import { CgArrowRight } from "react-icons/cg";
import { features } from "@/data/features";

export default function HomeFeatures({ gsap, useGSAP }) {
  useGSAP(() => {
    const sectionElement = document.querySelector("#home-features"),
      textElements = document.querySelectorAll(
        "#home-features > div > :is(h2, p)",
      ),
      cardElements = sectionElement.querySelectorAll("#features-wrapper > div"),
      cardChildElements = sectionElement.querySelectorAll(
        "#features-wrapper > div > *",
      );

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
      .from(cardChildElements, { y: 25, stagger: { amount: 0.2 } }, ">-0.4");
  });

  return (
    <section
      id="home-features"
      className="invisible flex min-h-dvh items-center justify-center bg-neutral-100 pt-22"
    >
      <div>
        <h2 className="text-center font-semibold text-[#279262] uppercase max-sm:text-xs">
          Benefits
        </h2>
        <p className="mx-auto mt-3.5 mb-10 max-w-lg px-5 text-center text-3xl font-semibold text-neutral-700 max-sm:text-lg sm:px-8 md:mb-20 lg:px-12 xl:mx-auto xl:max-w-[1200px] xl:px-0">
          What we offer to the students are the best services in the world
        </p>
        <div
          id="features-wrapper"
          className="justify-center gap-5 px-5 max-sm:space-y-5 sm:flex sm:px-8 lg:px-12 xl:mx-auto xl:max-w-[1200px] xl:px-0"
        >
          {features.map((feature) => {
            return (
              <div
                key={feature.heading}
                className="flex flex-col gap-y-2 rounded-xl bg-white p-5 shadow-md lg:max-w-80 lg:gap-y-4 lg:p-7 lg:shadow-xl"
              >
                <div className="items-center gap-3.5 max-lg:flex">
                  <div className="flex size-9 items-center justify-center rounded-md bg-[#eefff7] md:rounded-lg lg:size-14">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlSpace="preserve"
                      viewBox="0 0 512 512"
                      dangerouslySetInnerHTML={{ __html: feature.svgInnerHtml }}
                      className="size-7 rounded-md fill-[#45b281] lg:size-9"
                    ></svg>
                  </div>
                  <h3 className="font-semibold text-neutral-700 sm:max-lg:text-sm lg:text-lg">
                    {feature.heading}
                  </h3>
                </div>
                <p className="mb-1.5 line-clamp-2 max-sm:text-xs/[1.5] min-[375px]:max-sm:line-clamp-3 sm:line-clamp-4 lg:mb-3 lg:line-clamp-none">
                  {feature.description}
                </p>
                <Link
                  href="#"
                  className="mt-auto flex w-fit items-center gap-1.5 font-medium text-[#279262] max-sm:text-xs"
                >
                  Learn More
                  <CgArrowRight size={18} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
