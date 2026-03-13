"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-red-600 shadow-md">
      <div className="px-6 mr-20">
        <div className="flex justify-between items-center h-12">

          <div className="text-white font-bold text-xl">
          </div>

          <div className="flex gap-6">
            <Link
              href="/"
              className="text-white hover:text-red-200 transition font-medium"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}