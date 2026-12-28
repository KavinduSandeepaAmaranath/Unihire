import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import Test from "../pages/Test.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/test" element={<Test />} />
      </Route>
    </Routes>
  );
}