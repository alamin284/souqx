"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Shop", "#collection"],
  ["About Us", "#about"],
  ["Products", "#products"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden relative">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="text-white"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <div className="absolute right-0 top-10 z-50 w-48 rounded-2xl bg-white p-3 text-slate-900 shadow-2xl">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-slate-100"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
