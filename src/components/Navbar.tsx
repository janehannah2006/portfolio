export default function Navbar() {
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Project Details', href: '#projects' },
    { name: 'Recommendations', href: '#recommendations' },
  ];

  return (
    <nav id="navbar" className="flex gap-8 items-center">
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className="nav-link text-zinc-600 transition-all"
        >
          {item.name}
        </a>
      ))}
    </nav>
  );
}
