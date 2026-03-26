import React from "react";
import { Outlet } from "react-router-dom";

import CursorFollower from "../CursorFollower";
import ProgressBar from "../ProgressBar";
export default function BaseLayout() {
  return (
    <>
      <ProgressBar />
      <CursorFollower />
      <Outlet />
    </>
  );
}
