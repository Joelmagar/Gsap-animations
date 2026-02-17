import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);
export default function Stroke() {
  const pathRef = useRef(null);
  // console.log(imgRef);
  useGSAP(() => {
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    const pathLength = pathRef?.current?.getTotalLength();
    pathRef.current.style.strokeDasharray = Number(pathLength) + 1000;
    pathRef.current.style.strokeDashoffset = Number(pathLength) + 1000;
    gsap.to(pathRef.current, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".img",
        start: "top top",
        bottom: "bottom bottom",
        markers: true,
        scrub: true,
      },
    });
  });
  return (
    <div className=" h-[350vh]  w-screen">
      <h1 className="text-5xl font-bold">Live Stroke</h1>
      <svg
        className="  right-0 w-full  absolute top-100 z-50"
        width="2516"
        height="2108"
        viewBox="0 0 1316 2108"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          ref={pathRef}
          d="M839.634 155.187C223.134 -211.313 -117.266 721.687 389.134 753.687C1022.13 793.687 1387.13 1010.69 1193.13 1375.69C999.134 1740.69 151.221 2033.14 75.1338 1581.19C25.1335 1284.19 360.134 1147.69 360.134 1147.69C360.134 1147.69 718.964 1011.69 839.634 1284.19C912.434 1448.59 831.967 1854.69 782.634 2037.19"
          stroke="black"
          stroke-width="400"
          stroke-linecap="round"
        />
      </svg>
    </div>
  );
}
