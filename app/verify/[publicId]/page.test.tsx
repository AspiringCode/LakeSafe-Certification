import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import PublicCertificatePage from "./page";
import { getCertificate } from "@/server/certificates";

vi.mock("next/image", () => ({
  default: ({ alt, className, src }: { alt: string; className?: string; src: string }) => (
    <img alt={alt} className={className} src={src} />
  ),
}));
vi.mock("@/server/certificates", () => ({ formatVerificationText: vi.fn(() => "Accessible verification text"), getCertificate: vi.fn() }));
const mockedGetCertificate = vi.mocked(getCertificate);

describe("PublicCertificatePage", () => {
  beforeEach(() => mockedGetCertificate.mockReset());
  it("renders a valid record inside the public shell", async () => {
    mockedGetCertificate.mockResolvedValue({ id: "cert-1", attemptId: "attempt-1", publicId: "LS-7K9F-2M4Q", nameOnCert: "Avery Chen", levelSlug: "open-water", levelName: "Open Water", issuedAt: new Date("2026-09-10T00:00:00.000Z"), band: 5, bandLabel: "Distinguished" });
    render(await PublicCertificatePage({ params: Promise.resolve({ publicId: "LS-7K9F-2M4Q" }) }));
    expect(screen.getByRole("main").parentElement).toHaveClass("public-site");
    expect(screen.getByRole("heading", { level: 1, name: "LS-7K9F-2M4Q" })).toHaveClass("public-heading", "text-[#043D2D]");
    expect(screen.getByText(/Avery Chen/)).toBeInTheDocument();
    expect(screen.getByText(/Band 5/)).toBeInTheDocument();
    expect(screen.getByText("Accessible verification text")).toHaveClass("sr-only");
  });
  it("renders an explicit not-found state in the same shell", async () => {
    mockedGetCertificate.mockResolvedValue(null);
    render(await PublicCertificatePage({ params: Promise.resolve({ publicId: "LS-MISSING" }) }));
    expect(screen.getByRole("main").parentElement).toHaveClass("public-site");
    expect(screen.getByText("No certificate record found for that ID.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Try another certificate ID" })).toHaveAttribute("href", "/verify");
  });
});
