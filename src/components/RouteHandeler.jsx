import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import BaseLayout from "./layout/BaseLayout";

export default function RouteHandeler() {
  return (
    <Routes>
      <Route element={<BaseLayout />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  );
}
