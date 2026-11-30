import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark, Icon, type IconName } from "@/components/icon";

export const metadata: Metadata = {
  title: "StokGuard — Catatan jelas, stok terkendali",
  description: "Pencatatan stok, pemeriksaan fisik, dan penyelesaian selisih untuk UMKM. Satu alur kerja dengan riwayat yang dapat ditelusuri.",
};

const workflows: { icon: IconName; title: string; description: string; detail: string }[] = [
  { icon: "clipboard", title: "Opname fisik terarah tanpa tutup toko", description: "Periksa satu produk, bukan seluruh gudang sekaligus. Produk yang memerlukan perhatian muncul lebih dulu berdasarkan riwayat pemeriksaan.", detail: "Hitungan berbeda? Kasus selisih dibuka untuk ditelusuri, bukan langsung mengubah saldo." },
  { icon: "receipt", title: "Nota pasar basah atau supplier langsung dipindai", description: "Unggah foto nota dan gunakan pembacaan OCR lokal sebagai titik awal. Sandingkan hasilnya dengan bukti asli sebelum dibukukan.", detail: "Hasil pembacaan selalu berupa draf. Tim Anda tetap memeriksa setiap baris." },
  { icon: "history", title: "Tidak ada riwayat transaksi yang bisa diedit diam-diam", description: "Barang masuk, penjualan, dan koreksi tersimpan sebagai rangkaian mutasi. Setiap pencatatan memiliki pengguna dan waktu.", detail: "Salah input ditangani melalui pembalikan dengan persetujuan, bukan menghapus catatan lama." },
];

export default function HomePage() {
  return <div className="site-page">
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Beranda StokGuard"><BrandMark /><span className="brand-name">StokGuard</span></Link>
      <nav aria-label="Navigasi umum"><a href="#alur">Cara kerja</a><a href="#perbandingan">Mengapa StokGuard</a><a href="#peran">Untuk tim Anda</a></nav>
      <Link href="/login" className="site-login">Masuk aplikasi <Icon name="arrow" /></Link>
    </header>

    <main>
      <section className="editorial-hero" aria-label="Pengenalan StokGuard">
        <div className="editorial-hero-copy">
          <div className="product-category"><span className="status-dot" />Pencatatan & pemeriksaan stok UMKM</div>
          <h1>Catatan jelas.<br />Stok terkendali.</h1>
          <div className="hero-bottom-copy"><p>Barang di rak punya cerita.<br />Pastikan catatan Anda mengikutinya.</p><p className="muted">Catat transaksi, periksa fisik, dan telusuri selisih. Satu ruang kerja untuk staf dan pemilik usaha.</p></div>
          <div className="actions"><Link href="/login" className="button">Masuk ke usaha Anda <Icon name="arrow" /></Link><a href="#alur" className="text-action">Kenali alur kerjanya</a></div>
        </div>
        <div className="ledger-scene" aria-label="Ilustrasi rekonsiliasi menggunakan contoh data">
          <div className="scene-topline"><span>Catatan dari lantai toko</span><span className="example-label">Contoh data</span></div>
          <div className="stock-sheet">
            <div className="sheet-title"><div><Icon name="clipboard" /><span>Lembar pemeriksaan</span></div><span>ST / 019</span></div>
            <div className="sheet-product"><span className="sheet-product-icon"><Icon name="box" /></span><div><h2>Minyak goreng 2 L</h2><p>MNY-02 / Rak depan / Pouch</p></div></div>
            <dl className="sheet-counts"><div><dt>Dalam catatan</dt><dd>48</dd></div><div><dt>Di rak fisik</dt><dd>44</dd></div></dl>
            <div className="sheet-difference"><span><span className="status-dot" />Selisih perlu ditelusuri</span><strong>−4 <small>pouch</small></strong></div>
            <div className="sheet-note"><Icon name="audit" /><p>Hitungan dicatat. Kasus dibuka.<br /><strong>Menunggu pemeriksaan bersama.</strong></p></div>
            <div className="sheet-footer"><span>Riwayat tersimpan</span><Icon name="shield" /></div>
          </div>
          <div className="scene-caption"><span className="caption-rule" /><p>Selisih bukan kesimpulan.<br />Ini awal pemeriksaan.</p></div>
        </div>
      </section>

      <div className="trust-strip"><span><Icon name="store" />Berjalan di lingkungan usaha Anda</span><span><Icon name="history" />Riwayat transaksi permanen</span><span><Icon name="shield" />Pengajuan dan persetujuan terpisah</span></div>

      <section id="alur" className="workflow-section">
        <div className="section-intro"><span className="section-index">Alur operasional</span><h2>Tiga alur kerja nyata<br />di lantai toko</h2><p>Bukan satu lagi spreadsheet.<br />Sebuah cara kerja yang selesai sampai pemeriksaan.</p></div>
        <div className="workflow-ledger">
          {workflows.map((flow, index) => <article key={flow.title} className="workflow-row"><div className="workflow-number">0{index + 1}</div><div className="workflow-main"><Icon name={flow.icon} /><h3>{flow.title}</h3><p>{flow.description}</p></div><div className="workflow-detail"><span>Yang membedakan</span><p>{flow.detail}</p></div></article>)}
        </div>
      </section>

      <section id="perbandingan" className="accountability-section">
        <div className="section-intro"><span className="section-index">Kejelasan, bukan dugaan</span><h2>Realita lapangan.<br />Catatan harus bisa menjawab.</h2><p>Barang berkurang, nota tercecer, atau hitungan berbeda. Yang Anda butuhkan adalah jejak yang utuh.</p></div>
        <div className="ledger-comparison" role="region" aria-label="Perbandingan pencatatan manual dengan StokGuard" tabIndex={0}>
          <table><thead><tr><th>Di lantai toko</th><th>Dengan cara biasa</th><th>Dengan StokGuard</th></tr></thead><tbody>
            <tr><th scope="row"><Icon name="history" />Angka dikoreksi</th><td>Saldo lama tertimpa. Penyebab perubahan sulit ditelusuri.</td><td><Icon name="check" />Mutasi lama tetap ada. Koreksi memiliki riwayatnya sendiri.</td></tr>
            <tr><th scope="row"><Icon name="receipt" />Nota pembelian masuk</th><td>Bukti dan catatan terpisah, lalu direkap belakangan.</td><td><Icon name="check" />Foto nota tersimpan dan draf diperiksa sebelum dibukukan.</td></tr>
            <tr><th scope="row"><Icon name="clipboard" />Hitungan rak berbeda</th><td>Selisih baru diketahui saat rekap dan sulit dijelaskan.</td><td><Icon name="check" />Kasus dibuka untuk investigasi dan keputusan pemilik.</td></tr>
          </tbody></table>
        </div>
      </section>

      <section id="peran" className="roles-section">
        <div className="section-intro"><span className="section-index">Bekerja bersama, tanggung jawab terpisah</span><h2>Satu catatan.<br />Dua peran yang saling menjaga.</h2></div>
        <div className="roles-layout"><article className="role-column"><Icon name="store" /><h3>Staf toko & gudang</h3><p>Yang paling dekat dengan barang, mencatat apa yang terjadi.</p><ul><li>Catat barang masuk dan keluar</li><li>Unggah dan periksa draf nota</li><li>Hitung stok fisik dan jelaskan selisih</li><li>Lampirkan bukti untuk pemeriksaan</li></ul></article><div className="role-connection" aria-hidden="true"><Icon name="shield" /><span>Jejak audit</span></div><article className="role-column"><Icon name="shield" /><h3>Pemilik usaha</h3><p>Meninjau bukti dan memutuskan penyelesaian, bukan menebak penyebabnya.</p><ul><li>Pantau produk yang perlu diperiksa</li><li>Tinjau pengajuan penyelesaian selisih</li><li>Putuskan permohonan pembalikan</li><li>Kelola produk dan harga pokok</li></ul></article></div>
      </section>

      <section className="closing-section"><BrandMark /><div><h2>Mulai dari catatan<br />yang bisa dipercaya.</h2><p>Ruang kerja stok untuk usaha Anda. Dari transaksi pertama sampai pemeriksaan terakhir.</p></div><Link href="/login" className="button">Masuk ke aplikasi <Icon name="arrow" /></Link></section>
    </main>
    <footer className="site-footer"><Link href="/" className="wordmark"><BrandMark /><span className="brand-name">StokGuard</span></Link><p>Pencatatan, pemeriksaan, dan rekonsiliasi stok UMKM.</p><span>Dibuat untuk pekerjaan nyata.</span></footer>
  </div>;
}
