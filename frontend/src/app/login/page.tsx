import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/login-form";
import { BrandMark, Icon } from "@/components/icon";
export const metadata: Metadata = { title: "Masuk" };
export default function LoginPage() {
  return <main className="login-page">
    <section className="login-aside" aria-label="StokGuard">
      <div className="wordmark"><BrandMark /><span className="brand-name">StokGuard</span></div>
      <div className="login-story"><span className="login-context">Ruang kendali usaha Anda</span><h2>Stok yang jelas.<br />Keputusan yang<br />bisa dipercaya.</h2><p>Sandingkan catatan transaksi dengan hitungan di rak. Setiap perbedaan punya alur pemeriksaan, setiap koreksi punya jejak.</p>
        <div className="login-workflow"><div><Icon name="receipt" /><span>Catat transaksi</span><Icon name="check" /></div><div><Icon name="clipboard" /><span>Periksa stok fisik</span><Icon name="check" /></div><div><Icon name="shield" /><span>Tinjau bersama pemilik</span><Icon name="arrow" /></div></div>
      </div>
      <div className="login-footnote"><Icon name="shield" /><span>Selisih adalah awal pemeriksaan, bukan kesimpulan.</span></div>
    </section>
    <section className="login-main" aria-label="Formulir masuk"><LoginForm /><p className="login-main-note">StokGuard / Pencatatan dan pemeriksaan stok</p></section>
  </main>;
}
