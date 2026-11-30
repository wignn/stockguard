import { fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { expect, it, vi } from "vitest";
import { AuthProvider } from "@/lib/auth";
import StocktakesPage from "@/app/(work)/stocktakes/page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));

it("separates opname start from the full-width cases table with concise actions and collapsed history", async () => {
  vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
    const url = String(input);
    if (url.endsWith("/auth/session")) {
      return new Response(JSON.stringify({
        user: { id: "u", username: "staff" },
        csrf_token: "csrf",
        memberships: [{ business_id: "b", name: "Toko", role: "staff" }],
      }));
    }
    if (url.includes("/products")) {
      return new Response(JSON.stringify({
        items: [{ id: "p1", sku: "SS", name: "Sosis", unit: "Pcs", active: true }],
        total: 1,
      }));
    }
    if (url.includes("/cases")) {
      return new Response(JSON.stringify({
        items: [{
          id: "c1",
          product_id: "p1",
          difference_quantity: "-2",
          estimated_value_rupiah: "10000",
          status: "investigating",
        }],
        total: 1,
      }));
    }
    if (url.includes("/stocktakes")) {
      return new Response(JSON.stringify({
        items: [{
          id: "st1",
          started_at: "2026-11-09T08:00:00Z",
          product_id: "p1",
          baseline_quantity: "10",
          counted_quantity: "8",
          difference_quantity: "-2",
          status: "finalized",
        }],
        total: 1,
      }));
    }
    return new Response(JSON.stringify({ items: [], total: 0 }));
  });

  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <AuthProvider>
        <StocktakesPage />
      </AuthProvider>
    </QueryClientProvider>
  );

  const startSection = await screen.findByRole("region", { name: "Mulai opname baru" });
  const casesSection = screen.getByRole("region", { name: "Daftar kasus investigasi" });

  expect(startSection.closest(".stocktakes-layout")).not.toBeNull();
  expect(casesSection.closest(".stocktakes-layout")).toBe(startSection.closest(".stocktakes-layout"));
  expect(casesSection.closest(".work-layout")).toBeNull();
  expect(startSection.closest(".work-column")).not.toBe(casesSection.closest(".work-column"));
  const caseLink = await within(casesSection).findByRole("link", { name: "Buka kasus Sosis" });
  expect(caseLink).toHaveTextContent(/^Buka kasus$/);
  expect(within(casesSection).getByText("Sosis", { exact: true })).toBeInTheDocument();
  expect(within(casesSection).getByText("SS", { exact: true })).toBeInTheDocument();

  const pastSessions = screen.getByText("Sesi opname terakhir", { selector: "summary" });
  expect(pastSessions.closest("details")).not.toHaveAttribute("open");
  fireEvent.click(pastSessions);
  expect(pastSessions.closest("details")).toHaveAttribute("open");
});
