import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { AmbientBackdrop } from "@/components/background/AmbientBackdrop";
import { Footer } from "@/components/layout/Footer";
import { NavBar } from "@/components/layout/NavBar";
import Home from "@/pages/Home";
import ProjectDetailPage from "@/pages/ProjectDetailPage";

function AppShell() {
  const location = useLocation();
  const showAmbientBackdrop = location.pathname === "/";

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {showAmbientBackdrop ? <AmbientBackdrop /> : null}
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}
