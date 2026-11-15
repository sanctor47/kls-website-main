import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="shrink-0 font-bold text-xl tracking-wider">
            <Link href="/">KLS</Link>
          </div>
          <div className="hidden md:flex space-x-6">
            <Link href="/about" className="hover:text-blue-200 transition">About Us</Link>
            <Link href="/academics" className="hover:text-blue-200 transition">Academics</Link>
            <Link href="/admissions" className="hover:text-blue-200 transition">Admissions</Link>
            <Link href="/student-life" className="hover:text-blue-200 transition">Student Life</Link>
            <Link href="/contact" className="hover:text-blue-200 transition">Contact Us</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}