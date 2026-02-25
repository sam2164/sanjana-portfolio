import Link from "next/link"
import { Button } from "./button"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-end items-center gap-6">
        <Link href="#projects" className="text-sm text-gray-600 hover:text-black">
          Projects
        </Link>

        <Link href="#skills" className="text-sm text-gray-600 hover:text-black">
          Skills
        </Link>

        <Link href="#contact">
          <Button size="sm" variant="outline">
            Contact
          </Button>
        </Link>
      </nav>
    </header>
  )
}