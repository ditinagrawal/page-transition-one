import Link from "next/link";

export default function Nav() {
  return (
    <nav>
        <div className="nav-logo">
            <Link href="/">Page Transition</Link>
        </div>
        <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
        </div>
    </nav>
  )
}
