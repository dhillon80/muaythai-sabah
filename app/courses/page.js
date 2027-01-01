"use client";

import Image from 'next/image';
import Link from 'next/link';

export default function CoachingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 font-sans p-4 md:p-8">
      
      <div className="max-w-5xl mx-auto">

        {/* --- ANNOUNCEMENT HEADER --- */}
        <div className="text-center mb-10 pt-32">
          <div className="inline-block bg-green-900/40 border border-green-500 text-green-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Pendaftaran Dibuka • SMC MMXXVII
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6 leading-tight">
            Kursus Pengadil & Juri <br />
            <span className="text-green-500">Sukan Muaythai</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed mb-8">
            Persediaan pegawai teknikal bagi temasya Sukan Sabah (SAGA). Dianjurkan oleh <strong className="text-white">Persatuan Muaythai Negeri Sabah</strong>.
          </p>

          <Link 
            href="https://forms.gle/TY7KeuePtQhVDoRZ9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-xl font-black text-base uppercase tracking-wider transition-all shadow-lg shadow-green-900/30"
          >
            Daftar Sekarang →
          </Link>
        </div>

        {/* --- KEY INFO BAR --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Tarikh</p>
            <p className="text-lg font-bold text-white">20 – 24 Januari 2027</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Lokasi</p>
            <p className="text-lg font-bold text-white">1 Borneo Hypermall, KK Sabah</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Yuran Penyertaan</p>
            <p className="text-lg font-bold text-green-400">RM250.00 / seorang</p>
          </div>
        </div>

        {/* --- HERO POSTER --- */}
        <div className="relative w-full h-auto mb-12 rounded-2xl overflow-hidden shadow-lg border border-slate-800 bg-slate-900">
          <Image 
            src="/pengadil.png" 
            alt="Kursus Pengadil dan Juri Sukan Muaythai SMC MMXXVII" 
            width={1200}
            height={1200}
            className="w-full h-auto object-cover"
            priority
            unoptimized
          />
        </div>

        {/* --- MAIN CONTENT GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          {/* Left Column: Short & Simple Syarat */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-slate-900/70 p-6 md:p-8 rounded-2xl border border-slate-800">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-6">
                Syarat & Peraturan Penyertaan
              </h2>

              <div className="space-y-5 text-sm text-gray-300 leading-relaxed">
                
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-white font-bold mb-1">1. Kelayakan Peserta</h3>
                  <p>Terbuka kepada individu berumur 18 tahun ke atas. Setiap Persatuan Muaythai Daerah digalakkan menghantar minimum 2 wakil (persediaan SAGA).</p>
                </div>

                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-white font-bold mb-1">2. Yuran & Pembayaran</h3>
                  <p>Yuran <strong className="text-green-400">RM250.00</strong> wajib dibayar semasa pendaftaran melalui DuitNow QR / Bank Transfer. Muat naik bukti bayaran dalam borang. Yuran tidak dikembalikan jika menarik diri atau tidak hadir.</p>
                </div>

                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-white font-bold mb-1">3. Pakaian Rasmi (Wajib)</h3>
                  <p>Kemeja lengan panjang biru muda, bow tie, seluar slack hitam, kasut hitam bertutup (tanpa tumit), dan stoking hitam. Tali pinggang besi tidak dibenarkan.</p>
                </div>

                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-white font-bold mb-1">4. Kehadiran & Penilaian</h3>
                  <p>Kehadiran penuh (teori & amali) adalah wajib. Sijil hanya diberikan kepada peserta yang memenuhi syarat kehadiran dan lulus penilaian.</p>
                </div>

                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-white font-bold mb-1">5. Kemudahan & Perbelanjaan</h3>
                  <p>Penginapan, pengangkutan, serta makan dan minum <strong className="text-white">tidak disediakan</strong> (tanggungan sendiri).</p>
                </div>

                <div className="border-b border-slate-800 pb-4">
                  <h3 className="text-white font-bold mb-1">6. Komitmen</h3>
                  <p>Peserta yang lulus digalakkan berkhidmat dalam kejohanan anjuran Persatuan Muaythai Negeri Sabah / daerah dan berpeluang dipilih untuk Sukan Sabah (SAGA).</p>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-1">7. Pengesahan</h3>
                  <p>Dengan mendaftar, peserta bersetuju mematuhi semua syarat. Pihak penganjur berhak menolak atau membatalkan penyertaan yang gagal mematuhi peraturan.</p>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Registration CTA & Support */}
          <div className="space-y-6">
            
            <div className="bg-gradient-to-br from-green-900/30 to-slate-900 p-6 rounded-2xl border border-green-500/30">
              <h3 className="text-lg font-bold text-white mb-2">Sahkan Tempat Anda</h3>
              <p className="text-sm text-gray-300 mb-5 leading-relaxed">
                Sediakan bukti pembayaran DuitNow QR / Bank Transfer sebelum mengisi borang pendaftaran rasmi.
              </p>
              <Link 
                href="https://forms.gle/TY7KeuePtQhVDoRZ9"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-600 hover:bg-green-500 text-white text-center py-3 rounded-xl text-sm font-black uppercase tracking-wider transition-all"
              >
                Isi Borang Pendaftaran
              </Link>
            </div>

            <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700">
              <h3 className="text-white font-bold mb-4 text-center">Bantuan & Pertanyaan</h3>
              <Link 
                href="mailto:planetbubbles@gmail.com" 
                className="block w-full bg-slate-800 hover:bg-slate-700 text-gray-300 text-center py-3 rounded-xl text-sm border border-slate-600 transition-all mb-3"
              >
                Emel Sekretariat
              </Link>
              <Link 
                href="https://wa.me/60168013530" 
                className="block w-full border border-green-500/50 text-green-500 hover:bg-green-500/10 text-center py-3 rounded-xl text-sm font-bold transition-all"
              >
                Hubungi Admin (WhatsApp)
              </Link>
            </div>

            <div className="text-center p-4">
              <p className="text-xs font-bold text-white uppercase tracking-widest">Sabah Muaythai Association</p>
              <p className="text-xs text-gray-500 italic mt-1">Building Professional Muaythai Officials for the Future</p>
            </div>

          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center text-gray-600 text-xs pb-10 pt-8">
          <p>© 2027 Fight IQ TMS</p>
        </div>

      </div>
    </div>
  );
}
