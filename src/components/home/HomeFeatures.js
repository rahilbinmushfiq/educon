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
        <h2 className="text-center font-semibold text-[#279262] uppercase">
          Benefits
        </h2>
        <p className="mx-auto mt-3.5 mb-20 max-w-lg text-center text-3xl font-semibold text-neutral-700">
          What we offer to the students are the best services in the world
        </p>
        <div
          id="features-wrapper"
          className="justify-center gap-5 px-5 sm:px-8 md:flex lg:px-12 xl:mx-auto xl:max-w-[1200px] xl:px-0"
        >
          {features.map((feature) => {
            return (
              <div
                key={feature.heading}
                className="flex max-w-80 flex-col gap-y-4 rounded-xl bg-white p-7 shadow-xl"
              >
                <div className="flex size-14 items-center justify-center rounded-lg bg-[#eefff7]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    xmlSpace="preserve"
                    viewBox="0 0 512 512"
                    dangerouslySetInnerHTML={{ __html: feature.svgInnerHtml }}
                    className="size-9 rounded-md fill-[#45b281]"
                  ></svg>
                </div>
                <h3 className="text-lg font-semibold text-neutral-700">
                  {feature.heading}
                </h3>
                <p className="mb-3">{feature.description}</p>
                <Link
                  href="#"
                  className="mt-auto flex w-fit items-center gap-1.5 font-medium text-[#279262]"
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
