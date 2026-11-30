"use client";
import Link from "next/link";
import { QueryState } from "@/components/query-state";
import { useCases, caseStatusNames } from "@/features/cases/api";
import { useDashboard, type RiskAssessment } from "./api";
import { formatTime } from "@/lib/format";
import { Icon } from "@/components/icon";

const riskLabels: Record<RiskAssessment["priority"], string> = {
  high: "Tinggi",
  medium: "Sedang",
  low: "Rendah",
  insufficient: "Histori belum cukup",
};

export function PriorityList() {
  const dashboard = useDashboard(0, 50);
  const cases = useCases(0, 50);

  const items = dashboard.data?.products.items || [];
  const activeProductsCount = dashboard.data?.active_products ?? 0;
  const unresolvedCasesCount = dashboard.data?.unresolved_cases ?? 0;
  const highPriorityCount = dashboard.data?.high_priority_products ?? 0;
  const unresolvedCases = (cases.data?.items || []).filter(
    (item) => item.status !== "resolved"
  );

  const ruleVersion = items[0]?.risk.rule_version || "rules-v1";

  return (
    <QueryState
      loading={dashboard.isPending || cases.isPending}
      error={dashboard.error || cases.error}
      retry={() => {
        void dashboard.refetch();
        void cases.refetch();
      }}
    >
      <div className="stack dashboard-body">
        <section
          className="stat-grid"
          aria-label="Ringkasan usaha"
        >
          <article className="panel stat-tile stat-tile-primary">
            <span className="muted">Produk aktif dipantau</span>
            <strong className="stat-number">{activeProductsCount}</strong>
            <span className="muted">
              Populasi produk aktif usaha ini
            </span>
          </article>
          <article className="panel stat-tile">
            <span className="muted">Prioritas cek fisik tinggi</span>
            <strong className="stat-number">{highPriorityCount}</strong>
            <span className="muted">
              Berdasarkan riwayat selisih & koreksi tanpa bukti
            </span>
          </article>
          <article className="panel stat-tile">
            <span className="muted">Kasus selisih belum selesai</span>
            <strong className="stat-number">{unresolvedCasesCount}</strong>
            <span className="muted">
              Menunggu investigasi staf, hitung ulang, atau keputusan pemilik
            </span>
          </article>
        </section>

        <div className="dashboard-columns">

        <section className="priority-section" aria-label="Prioritas cek fisik produk">
          <div className="page-heading">
            <div>
              <span className="page-context">Pemeriksaan fisik</span>
              <h2>Urutan prioritas cek fisik</h2>
              <p className="muted">
                 Berdasarkan riwayat 30 hari terakhir. Aturan {ruleVersion}, bukan prediksi.
              </p>
            </div>
            <Link className="button secondary" href="/stocktakes">
              <Icon name="clipboard" />Mulai cek fisik
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="notice">
              <p>Belum ada produk aktif pada usaha ini.</p>
              <Link className="button secondary" href="/products">
                Buka katalog produk
              </Link>
            </div>
          ) : (
            <ol className="priority-ledger" aria-label="Daftar prioritas cek fisik produk">
              {items.map(({ product, risk }, index) => <li key={product.id} className={`priority-entry priority-entry-${risk.priority}`}>
                <div className="priority-rank">{String(index + 1).padStart(2, "0")}</div>
                <div className="priority-entry-body">
                  <div className="priority-entry-heading"><div><h3>{product.name}</h3><span className="product-reference">{product.sku} / {product.unit}</span></div><span className={`badge risk-${risk.priority}`}>{riskLabels[risk.priority]}</span></div>
                  <ul className="priority-reasons">{risk.reasons.map((reason, idx) => <li key={idx}>{reason}</li>)}</ul>
                  <div className="priority-entry-footer"><span>{risk.case_count} kasus <span aria-hidden="true">/</span> {risk.missing_evidence_corrections} koreksi tanpa bukti</span><Link href="/stocktakes" aria-label={`Buka opname untuk memilih produk ${product.name}`}>Buka opname <Icon name="arrow" /></Link></div>
                </div>
              </li>)}
            </ol>
          )}
        </section>

        <aside className="dashboard-aside" aria-label="Panduan dan tindak lanjut">
        <div className="examination-note"><Icon name="shield" /><h2>Periksa faktanya.<br />Jaga catatannya.</h2><p>Prioritas membantu menentukan apa yang perlu dicek. Selisih tetap harus ditelusuri, bukan disimpulkan.</p><Link href="/record">Periksa draf nota <Icon name="arrow" /></Link></div>
        <section
          className="case-inbox"
          aria-label="Kasus selisih yang masih berjalan"
        >
          <div className="page-heading">
            <div>
              <h2>Perlu tindak lanjut</h2>
              <p className="muted">
                Kasus selisih yang masih berjalan
              </p>
            </div>
          </div>
          {unresolvedCases.length === 0 ? (
            <p className="inbox-empty">
              {unresolvedCasesCount === 0 ? "Tidak ada kasus selisih yang sedang berjalan." : "Tidak ada kasus terbuka pada 50 riwayat yang dimuat. Buka Semua kasus untuk menelusuri riwayat lainnya."}
            </p>
          ) : (
            <ul className="inbox-list">{unresolvedCases.map((item) => <li key={item.id}><Link href={`/cases/${item.id}`}><div className="inbox-row"><span className="case-reference">#{item.id.slice(0, 8)}</span><strong>{item.difference_quantity}</strong></div><span>{caseStatusNames[item.status] || item.status}</span><div className="inbox-row"><time>{formatTime(item.created_at)}</time><span className="sr-only">Buka kasus</span><Icon name="arrow" /></div></Link></li>)}</ul>
          )}
          <Link className="inbox-all" href="/cases">Semua kasus <Icon name="arrow" /></Link>
        </section>
        </aside>
        </div>
      </div>
    </QueryState>
  );
}
