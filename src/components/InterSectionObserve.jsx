import { useEffect, useRef, useState } from "react";

export default function Observe() {
  const refItem = useRef(null);
  const [value, setValue] = useState();
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          console.log("Element became visible!");
          setValue("Hey nasty");
          refItem.current.innerHtml = "This is Visible";
          // do something e.g. add class, load image, animate etc.
        } else {
          setValue("");
          console.log("Element is not visible");
        }
      },
      {
        root: null, // viewport
        threshold: 0.5, // percent visible before triggering
      },
    );
    observer.observe(refItem?.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="">
      <div className="h-[150vh] w-full bg-amber-700 "></div>

      <div
        ref={refItem}
        className="h-screen text-4xl font-bold text-white cursor-alias w-full bg-amber-800"
      >
        {value}
      </div>
    </div>
  );
}
