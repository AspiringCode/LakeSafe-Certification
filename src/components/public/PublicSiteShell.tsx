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
    <div className="public-site min-h-[100dvh] overflow-x-hidden bg-white text-[#2C2C2C]">
      <header className="border-b border-[#AED8CE] bg-white">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-5 py-3 md:flex-nowrap md:gap-4 md:px-8"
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
              LakeSafe Certification
            </span>
          </a>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-1">
            {navigation.map((item) => (
              <a
                aria-current={active === item.key ? "page" : undefined}
                className={`${publicTextLinkClassName} inline-flex min-h-10 items-center whitespace-nowrap px-1.5 text-xs no-underline sm:px-2 sm:text-sm`}
                href={item.href}
                key={item.key}
              >
                {item.label}
              </a>
            ))}
            <a className={`${publicSecondaryActionClassName} ml-1 whitespace-nowrap px-3 text-sm sm:px-4`} href="/login">
              Educator sign in
            </a>
          </div>
        </nav>
      </header>
      <main className="min-h-[60dvh] bg-white">{children}</main>
      <footer className="border-t border-[#AED8CE] bg-[#F6F3DE]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-sm md:flex-row md:items-center md:justify-between md:px-8">
          <p className="public-heading font-bold text-[#043D2D]">LakeSafe Certification</p>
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
    </div>
  );
}
