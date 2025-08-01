import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{ padding: '10px', background: '#eee' }}>
      <Link href="/">Home</Link>{" | "}
      <Link href="/about">About</Link>{" | "}
      <Link href="/contact">Contact</Link>{" | "}
      <Link href="/services">Services</Link>{" | "}
      {/* Submenu links */}
      <Link href="/services/consulting">Consulting</Link>{" | "}
      <Link href="/services/seo">SEO</Link>{" | "}
      <Link href="/services/webdevelopment">Web Development</Link>{" | "}
      <Link href="/services/webdevelopment/mean">MEAN</Link>{" | "}
      <Link href="/services/webdevelopment/mern">MERN</Link>{" | "}
      <Link href="/services/webdevelopment/net">.NET</Link>
    </nav>
  );
}