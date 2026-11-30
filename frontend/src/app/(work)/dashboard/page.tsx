import { PriorityList } from "@/features/risk/priority-list";
import Link from "next/link";
import { Icon } from "@/components/icon";

export default function DashboardPage() {
  return (
    <div className="stack dashboard-page">
      <div className="page-heading dashboard-heading">
        <div>
        <span className="page-context">Ruang kendali</span>
        <h1>Ikhtisar stok</h1>
        <p className="muted">
           Pantau kondisi stok dan tentukan pemeriksaan berikutnya.
        </p>
        </div>
        <Link href="/record" className="button"><Icon name="plus" />Catat transaksi</Link>
      </div>
      <PriorityList />
    </div>
  );
}
