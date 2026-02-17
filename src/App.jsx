import React from "react";
import PositionParameter from "./gsap-components/PositionParameter";
import KeyFramers from "./gsap-components/KeyFramers";
import Stroke from "./gsap-components/Stroke";

export default function App() {
  return (
    <div className="relative">
      <Stroke />
      {/* <KeyFramers />
      <PositionParameter /> */}
    </div>
  );
}
