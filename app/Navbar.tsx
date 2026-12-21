"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import classnames from "classnames";
import { useSession } from "next-auth/react";

export default function Navbar() {
  const currentpath = usePathname();
  const { status, data: session } = useSession();

  const link = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Issues", href: "/issues" },
  ];

  return (
    <nav className=" border-2  px-7 h-14 py-3 ">
      <div className="flex justify-between">
        <div className="flex gap-4">
          <Link href="/">logo</Link>
          <ul className="flex space-x-4">
            {link.map((links) => (
              <li key={links.href}>
                <Link
                  key={links.href}
                  className={classnames({
                    "text-zinc-900": links.href === currentpath,
                    "text-zinc-400": links.href !== currentpath,
                    "hover:text-zinc-600": true,
                  })}
                  href={links.href}
                >
                  {links.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          {status === "authenticated" && (
            <Link href="/api/auth/signout">Logout</Link>
          )}
          {status === "unauthenticated" && (
            <Link href="/api/auth/signin">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
