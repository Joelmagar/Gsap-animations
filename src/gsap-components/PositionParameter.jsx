import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function PositionParameter() {
  const containerRef = useRef();
  const timeline = gsap.timeline();
  useGSAP(() => {
    timeline
      .to(".item1", {
        duration: 6,
        x: 1500,
        repeat: -1,
        reversed: true,
        // repeatDelay: 1,
        ease: "back.out",
        yoyoEase: true,
      })
      .to(
        ".item2",
        {
          duration: 2,
          x: 250,
        },
        "<",
      )
      .to(
        ".item3",
        {
          duration: 2,
          x: 500,
        },
        1,
      ); //absolute timing
  });
  return (
    <section className="h-screen w-screen">
      <h1 className="text-primary font-bold text-5xl">Position Parameter</h1>
      <div ref={containerRef} className="h-full space-y-3 w-full">
        <div className="item1 w-fit bg-black rounded-full p-20"></div>
        <div className="item2 w-fit bg-amber-500 rounded-3xl p-20"></div>
        <div className="item3 w-fit bg-red-700 rounded-2xl p-20"></div>
      </div>
    </section>
  );
}
