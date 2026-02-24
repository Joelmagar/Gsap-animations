import React from "react";
import { Outlet } from "react-router-dom";

import CursorFollower from "../CursorFollower";
export default function BaseLayout() {
  return (
    <>
      <CursorFollower />
      <Outlet />
      
    </>
  );
}
