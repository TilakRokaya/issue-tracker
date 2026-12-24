"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import classnames from "classnames";
import { useSession } from "next-auth/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Skeleton from "react-loading-skeleton";

export default function Navbar() {


  return (
    <nav className=" border-2  px-7 h-14 py-3 ">
      <div className="flex justify-between">
        <div className="flex gap-4">
          <Link href="/">logo</Link>
          <NavLinks/>
        </div>

        <div>
          <AuthStatus  />
        </div>
      </div>
    </nav>
  );
}

const NavLinks= ()=>{
    const currentpath = usePathname();

  const link = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Issues", href: "/issues/lists" },
  ];
  return(
    <>
    <ul className="flex space-x-4">
            {link.map((links) => (
              <li key={links.href}>
                <Link
                  key={links.href}
                  className={classnames({
                    "nav-link": true,
                    "!text-zinc-900": links.href === currentpath,
                    
                  })}
                  href={links.href}
                >
                  {links.label}
                </Link>
              </li>
            ))}
          </ul>
    </>
  );
}

const AuthStatus = () => {
  const { status, data: session } = useSession();
  return (
    <>
    {status==='loading' && <Skeleton width='3rem'/>}
      {status === "authenticated" && (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" className="rounded-full size-6">
                <Avatar className="cursor-pointer ">
                  <AvatarImage src={session.user!.image!} alt="?" />
                  <AvatarFallback>LR</AvatarFallback>
                </Avatar>
              </Button>
            }
          />
          <DropdownMenuContent className="w-fit min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-sm ">
                {session.user!.email}
              </DropdownMenuLabel>
              <DropdownMenuItem>
                <Link href="/api/auth/signout">Logout</Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      
      {status === "unauthenticated" && (
        
        <Link href="/api/auth/signin" className="nav-link ">Login</Link>
        
      )}
    </>
  );
};
