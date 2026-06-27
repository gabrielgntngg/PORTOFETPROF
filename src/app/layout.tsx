import type { Metadata } from 'next';
import '@/styles/globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Gabriel Saputra Sihombing - Portfolio Akademik & Profesional',
  description: 'Website portfolio resmi Gabriel Saputra Sihombing, mahasiswa Informatika Universitas Maritim Raja Ali Haji (UMRAH) NIM 2301020102. Menampilkan riwayat akademik, organisasi, dan proyek IT.',
  keywords: 'Gabriel Saputra Sihombing, UMRAH, Informatika, IKAMSU, Portfolio Mahasiswa, Web Developer, Jaringan, Komputer, Tanjungpinang',
  authors: [{ name: 'Gabriel Saputra Sihombing' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main className="main-content container">
          {children}
        </main>
        <footer className="footer">
          <div className="container footer-container">
            <p style={{ fontWeight: 600, color: 'var(--primary)' }}>
              Gabriel Saputra Sihombing
            </p>
            <p style={{ margin: 0 }}>
              Program Studi Informatika • Universitas Maritim Raja Ali Haji (UMRAH)
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
              NIM: 2301020102 • Ketua Umum IKAMSU Periode 2025–2026
            </p>
            <div className="footer-links">
              <a href="mailto:gssihombing@student.umrah.ac.id">Email</a>
              <a href="https://github.com/gabrielgntngg" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/gabriel-sihombing" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://instagram.com/gabrielsihombingggg" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
            <p style={{ fontSize: '0.75rem', marginTop: '1rem', color: 'var(--text-muted)' }}>
              &copy; {new Date().getFullYear()} Gabriel Saputra Sihombing. Seluruh hak cipta dilindungi.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
