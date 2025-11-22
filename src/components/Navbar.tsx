import Link from 'next/link';

interface NavbarProps {
  variant?: 'transparent' | 'dark';
}

export default function Navbar({ variant = 'transparent' }: NavbarProps) {
  const bgClass = variant === 'dark' ? 'bg-[#263238]' : '';

  return (
    <nav className={`p-4 ${bgClass}`}>
      <div className="max-w-[1200px] w-[90%] mx-auto flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-4xl font-medium tracking-wider text-[#f4f4f4] mb-4 md:mb-0">WT</h1>
        <ul className="flex gap-4">
          <li className="inline-block p-4 uppercase">
            <Link href="/" className="text-[#f4f4f4] text-base hover:border-b hover:border-white pb-1">
              Home
            </Link>
          </li>
          <li className="inline-block p-4 uppercase">
            <Link href="/about" className="text-[#f4f4f4] text-base hover:border-b hover:border-white pb-1">
              About
            </Link>
          </li>
          <li className="inline-block p-4 uppercase">
            <Link href="/contact" className="text-[#f4f4f4] text-base hover:border-b hover:border-white pb-1">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
