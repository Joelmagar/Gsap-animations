import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import ProgressBar from "../components/ProgressBar";
gsap.registerPlugin(ScrollTrigger);
export default function Home() {
  const containerRef = useRef(null);
  const containerDivRef = useRef(null);

  useGSAP(() => {
    gsap.to(containerDivRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: () =>
          "+=" + (containerDivRef.current.scrollWidth - window.innerWidth),
        scrub: 1,
        // markers: true,
        pin: true,
      },
      x: () => -(containerDivRef.current.scrollWidth - window.innerWidth),
    });
  }, []);
  const cardData = [
    {
      title: "Title",
    },
    {
      title: "Title",
    },
    {
      title: "Title",
    },
    {
      title: "Title",
    },
    {
      title: "Title",
    },
    {
      title: "Title",
    },
    {
      title: "Title",
    },
    {
      title: "Title",
    },
    {
      title: "Title",
    },
  ];
  return (
    <div className="h-fit min-h-screen w-full  cursor-none ">
      <div className="h-[50vh] w-full"></div>

      <section
        ref={containerRef}
        className="flex h-screen items-center w-full   text-center  bg-blue-300   gap-2"
      >
        <div
          ref={containerDivRef}
          className="flex  items-center containerDiv w-fit z-0 text-center px-5 h-full bg-amber-600 gap-2  "
        >
          {cardData.map((item, index) => (
            <div
              key={index}
              className="   w-[50vw] bg-primary min-h-96 rounded-md flex items-center  justify-center text-white"
            >
              {item.title}
              {index + 1}
            </div>
          ))}
        </div>
      </section>
      <div
        className="h-[50vh] w-full bg-amber-300
      "
      ></div>
      <div className="h-[50vh] w-full bg-amber-700"></div>
      <div className="h-[50vh] w-full text-white bg-amber-900">lkjsld pace</div>
    </div>
  );
}
