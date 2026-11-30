"use client";
import Link from "next/link";
import { QueryState } from "@/components/query-state";
import { useCases } from "@/features/cases/api";
import { caseStatusNames } from "@/features/cases/case-detail";
import { ReversalReview } from "@/features/cases/reversal-review";
import { useProducts } from "@/features/products/api";
import { formatQuantity, formatRupiah } from "@/lib/format";

export default function ReviewPage() {
  const cases = useCases(0, 50);
  const products = useProducts("", 0, 100);
  const productMap = new Map((products.data?.items || []).map((item) => [item.id, item]));
  const openCases = cases.data?.items.filter((item) => item.status !== "resolved") || [];

  return (
    <div className="stack review-page">
      <div className="page-heading">
        <div>
          <h1>Tinjauan pemilik</h1>
          <p className="muted">Tinjau selisih stok dan pengajuan pembalikan.</p>
        </div>
      </div>

      <div className="review-layout">
        <div className="work-column">
          <section className="panel stack" aria-label="Antrean kasus selisih">
            <h2>Kasus selisih</h2>
            <QueryState
              loading={cases.isPending || products.isPending}
              error={cases.error || products.error}
              retry={() => { void cases.refetch(); void products.refetch(); }}
              empty={!openCases.length ? "Tidak ada kasus yang perlu ditinjau." : undefined}
            >
              <div className="table-wrap responsive-table" tabIndex={0} role="region" aria-label="Gulir antrean kasus selisih">
                <table className="review-table">
                  <caption className="sr-only">Antrean kasus selisih</caption>
                  <thead>
                    <tr>
                      <th>Produk</th>
                      <th>Selisih</th>
                      <th>Estimasi nilai</th>
                      <th>Status</th>
                      <th>Tindakan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {openCases.map((item) => {
                      const prod = productMap.get(item.product_id);
                      return (
                        <tr key={item.id}>
                          <td><strong>{prod?.name || item.product_id.slice(0, 8)}</strong>{prod && <div className="muted">{prod.sku}</div>}</td>
                          <td data-label="Selisih" className="quantity-cell">{formatQuantity(item.difference_quantity)} {prod?.unit || ""}</td>
                          <td data-label="Estimasi nilai" className="quantity-cell">{formatRupiah(item.estimated_value_rupiah)}</td>
                          <td data-label="Status"><span className="badge">{caseStatusNames[item.status] || item.status}</span></td>
                          <td>
                            <Link className="button secondary" href={`/cases/${item.id}`} aria-label={`Tinjau ${prod?.name || item.id.slice(0, 6)}`}>Tinjau</Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </QueryState>
          </section>
        </div>

        <div className="work-column">
          <ReversalReview />
        </div>
      </div>
    </div>
  );
}
