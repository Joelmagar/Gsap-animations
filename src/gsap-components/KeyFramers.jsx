import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function KeyFramers() {
  const containerRef = useRef();
  const timeline = gsap.timeline();
  useGSAP(() => {
    // gsap.to(".item1", {
    //   keyframes: [
    //     {
    //       x: 1000,
    //       // duration: 1,
    //       rotate: 900,
    //     },
    //     {
    //       y: 700,
    //       rotate: 1800,
    //       // duration: 2,
    //     },
    //     {
    //       x: 0,
    //       rotate: 2700,
    //       // duration: 1,
    //     },
    //     {
    //       y: 0,
    //       rotate: 3600,
    //       // duration: 2,
    //     },
    //   ],
    //   // ease: "back.in",
    //   duration: 4,
    //   repeat: Infinity,
    // });
    gsap.to(".ball1", {
      keyframes: {
        "0%": {
          yPercent: 0,
          scaleX: 1,
          scaleY: 1,
          ease: "sine.out",
        },
        "7%": {
          yPercent: 5,
          scaleX: 1.1,
          scaleY: 0.9,
          ease: "sine.in",
        },
        "25%": {
          yPercent: 100,
          scaleY: 1.15,
          scaleX: 0.9,
          ease: "sine.in",
        },
        "50%": {
          yPercent: 400,
          scaleX: 1,
          scaleY: 1,
          ease: "none",
        },
        "60%": {
          // yPercent: 5,
          scaleX: 1.1,
          scaleY: 0.5,
          ease: "none",
        },
        "65%": {
          yPercent: 400,
          scaleX: 1,
          scaleY: 1,
          ease: "sine.out",
        },
        "100%": {
          yPercent: 0,
          scaleX: 1,
          scaleY: 1,
          ease: "sine.out",
        },
      },
      duration: 0.8,
      repeat: Infinity,
      transformOrigin: "center bottom",
    });
  });
  return (
    <section className="h-fit w-screen">
      <h1 className="text-5xl font-bold">KeyFramers</h1>
      <div ref={containerRef} className="h-screen  p-20 overflow-hidden w-full">
        <div className="item1 w-fit bg-black rounded-full p-20"></div>
        <div className="item1 w-fit bg-amber-500 rounded-3xl p-20"></div>
        {/* <div className="item3 w-fit bg-red-700 rounded-2xl p-20"></div> */}
      </div>
      <div className="h-screen  px-20 overflow-hidden flex justify-center w-full">
        {/* <div className="item1 w-fit bg-black rounded-full p-20"></div> */}
        <div className="ball1 w-fit bg-amber-500 rounded-full h-fit p-20"></div>
        {/* <div className="item3 w-fit bg-red-700 rounded-2xl p-20"></div> */}
      </div>
    </section>
  );
}
