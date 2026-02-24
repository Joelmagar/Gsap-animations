import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function SplitTextComponent() {
  const containersRef = useRef(null);

  useGSAP(() => {
    SplitText.create(".textContent2", {
      type: "chars,words,lines",
      // charsClass: "border border-primary px-2 rounded-lg ",
      // wordsClass: "border border-red-500",
      // linesClass: "border border-white",
      onSplit: (self) => {
        return gsap.from(self.chars, {
          stagger: {
            each: 0.08,
            // grid: [1, 3],
            // grid: "auto",
            // amount: 2,
            ease: "none",
            from: "start",
            // axis: "x",
            // ease: "power3.in",
            // repeat: -1,
          },

          // yPercent: "random([-100,100])",
          // rotation: "random(-30,30)",
          yPercent: "random([-100,100])",
          rotation: "random(-30,30)",
          autoAlpha: 0,
          y: 100,
          text: "peace",
          //   duration: 0.2,
          yoyo: true,
          //   scrollTrigger: {
          //     trigger: containersRef.current,
          //     start: "top top",
          //     end: "bottom bottom",
          //     toggleActions: "play none none reverse",
          //     markers: true,
          //   },
          //   repeat: -1,
        });
      },
    });
  });
  return (
    <>
      <div
        ref={containersRef}
        className="text-white  min-h-screen w-screen flex flex-col  justify-center items-center  overflow-x-hidden "
      >
        <h1 className="text-7xl max-w-6xl textContent2 text-primary font-bold tracking-tighter italic">
          {/* Hey there, this is split text demo. */}
          o000o0oo000o0oo000o0oo000o0oo000o0oo000o0oo000o0oo000o0o
          o000o0oo000o0oo000o0oo000o0oo000o0oo000o0oo000o0oo000o0o
        </h1>
      </div>
    </>
  );
}
