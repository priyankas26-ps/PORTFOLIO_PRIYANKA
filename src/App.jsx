import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Contact from "./pages/Contact.jsx";

const pages = {
  home: Home,
  about: About,
  skills: Skills,
  projects: Projects,
  contact: Contact
};

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const ActivePageComponent = pages[activePage];

  return (
    <>
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <div className="page active">
        <ActivePageComponent />
      </div>

      <div className="overlay"></div>
      <Footer />
    </>
  );
}