'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const linkClass = (path) =>
        pathname === path
            ? "text-blue-500 font-semibold"
            : "hover:text-blue-500 transition";

    return (
        <nav className="bg-white border-b">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center text-black">
                <Link href="/" className="text-xl font-bold">vincen.dev</Link>

                <div className="flex gap-8 text-sm font-medium">
                    <Link href="/" className={linkClass("/")}>Home</Link>
                    <Link href="/about" className={linkClass("/about")}>About</Link>
                </div>
            </div>
        </nav>
    )
}