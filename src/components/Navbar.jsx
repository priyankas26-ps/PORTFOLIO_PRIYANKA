export default function Navbar({ activePage, setActivePage }) {
  const links = [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT" },
    { id: "skills", label: "SKILLS" },
    { id: "projects", label: "PROJECTS" },
    { id: "contact", label: "CONTACT" }
  ];

  return (
    <nav>
      <h2><b>PORTFOLIO PROJECT</b></h2>
      <ul>
        {links.map((link) => (
          <li key={link.id}>
            <a
              className={activePage === link.id ? "active" : undefined}
              onClick={() => setActivePage(link.id)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
