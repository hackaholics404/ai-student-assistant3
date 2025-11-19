import Link from 'next/link';

export default function Sidebar() {
  const links = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Summary', href: '/summary' },
    { name: 'Study Plan', href: '/study-plan' },
    { name: 'Resources', href: '/resources' },
  ];

  return (
    <aside className="w-64 glass h-screen p-6 fixed left-0 top-0">
      <nav className="mt-20">
        {links.map(link => (
          <Link key={link.name} href={link.href}>
            <a className="block py-3 px-4 text-white hover:bg-white/20 rounded-lg mb-2">{link.name}</a>
          </Link>
        ))}
      </nav>
    </aside>
  );
}