import Image from "next/image";
import type { ReactNode } from "react";
import { publicSecondaryActionClassName, publicTextLinkClassName } from "./styles";

type PublicRoute = "home" | "resources" | "verify";

type PublicSiteShellProps = {
  active?: PublicRoute;
  children: ReactNode;
};

const navigation = [
  { href: "/", key: "home" as const, label: "Home" },
  { href: "/resources", key: "resources" as const, label: "Resources" },
  { href: "/verify", key: "verify" as const, label: "Verify certificate" },
];

export function PublicSiteShell({ active, children }: PublicSiteShellProps) {
  return (
    <main className="public-site min-h-[100dvh] overflow-x-hidden bg-white text-[#2C2C2C]">
      <header className="border-b border-[#AED8CE] bg-white">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1400px] items-center gap-4 px-5 py-3 md:px-8"
        >
          <a className="flex min-w-0 items-center gap-3 rounded-md" href="/">
            <Image
              alt="LakeSafe Initiative"
              className="size-14 shrink-0 object-contain sm:size-16"
              height={270}
              priority
              src="/images/lakesafe-logo.png"
              width={270}
            />
            <span className="public-heading text-base font-extrabold text-[#043D2D] sm:text-xl">
              LakeSafe Testing
            </span>
          </a>
          <div className="ml-auto flex items-center gap-1">
            {navigation.map((item) => (
              <a
                aria-current={active === item.key ? "page" : undefined}
                className={`${publicTextLinkClassName} hidden min-h-10 items-center px-2 no-underline md:inline-flex`}
                href={item.href}
                key={item.key}
              >
                {item.label}
              </a>
            ))}
            <a className={`${publicSecondaryActionClassName} ml-1 px-3 sm:px-4`} href="/login">
              Educator sign in
            </a>
          </div>
        </nav>
      </header>
      {children}
      <footer className="border-t border-[#AED8CE] bg-[#F6F3DE]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-sm md:flex-row md:items-center md:justify-between md:px-8">
          <p className="public-heading font-bold text-[#043D2D]">LakeSafe Testing</p>
          <div className="flex flex-wrap gap-4">
            <a className={publicTextLinkClassName} href="/resources">
              Study resources
            </a>
            <a className={publicTextLinkClassName} href="/verify">
              Verify a certificate
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
