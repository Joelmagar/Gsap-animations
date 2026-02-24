import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import TextPlugin from "gsap/TextPlugin";
gsap.registerPlugin(TextPlugin);

export default function Home() {
  const containerRefs = useRef(null);
  useGSAP(() => {
    gsap.to(".textContent", {
      text: {
        value: "Welcome to Green Shock animations platform.",
        delimiter: "",
        newClass: "text-primary text-shadow-lg text-shadow-white",
        oldClass: "text-white ",
        padSpace: true,
        preserveSpaces: true,
        // rtl: true,
        speed: 2,
        // type: "diff",
      },
      duration: 1,
      ease: "none",
    });
  });
  return (
    <div
      ref={containerRefs}
      className="text-white   min-h-screen w-screen  overflow-x-hidden "
    >
      <div className="h-screen flex flex-col items-center justify-center container  mx-auto">
        <h1 className=" textContent text-[120px] font-bold tracking-tight   text-center font-mono">
          Wlcemeo ot eenrG ohSkc imatnosnsA apltmfro.
        </h1>
      </div>
    </div>
  );
}
