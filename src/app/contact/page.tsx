import { getPortfolioData } from '@/lib/data-service';
import ContactForm from '@/components/ContactForm';
import { Mail, Phone, MessageSquare, Linkedin, Github, Instagram, ExternalLink } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
  const data = await getPortfolioData();
  const { contact } = data;

  const contactLinks = [
    {
      label: 'Email Akademik / Utama',
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      desc: 'Silakan hubungi saya untuk urusan formal atau akademis.'
    },
    {
      label: 'Telepon',
      value: contact.phone,
      href: `tel:${contact.phone}`,
      icon: Phone,
      desc: 'Tersedia untuk panggilan langsung pada jam kerja.'
    },
    {
      label: 'WhatsApp',
      value: 'Kirim Pesan Chat',
      href: contact.whatsapp,
      icon: MessageSquare,
      desc: 'Saluran chat cepat untuk diskusi informal.'
    },
    {
      label: 'LinkedIn',
      value: 'Gabriel Sihombing',
      href: contact.linkedin,
      icon: Linkedin,
      desc: 'Hubungan profesional dan riwayat karier.'
    },
    {
      label: 'GitHub',
      value: 'gabrielgntngg',
      href: contact.github,
      icon: Github,
      desc: 'Melihat repositori kode dan proyek open source saya.'
    },
    {
      label: 'Instagram',
      value: '@gabrielsihombingggg',
      href: contact.instagram,
      icon: Instagram,
      desc: 'Sisi kasual dan aktivitas harian di luar kuliah.'
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>Kontak & Hubungan</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', margin: 0 }}>
          Jika Anda tertarik berkolaborasi dalam proyek IT, berdiskusi seputar organisasi, atau memiliki pertanyaan lainnya, silakan hubungi saya.
        </p>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start', gap: '2.5rem' }}>
        {/* Contact details */}
        <div>
          <h2 style={{ borderBottom: 'none', padding: 0, margin: '0 0 1.25rem 0', fontSize: '1.5rem' }}>
            Informasi Kontak Resmi
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {contactLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <div key={idx} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1rem 1.25rem' }}>
                  <div 
                    style={{ 
                      padding: '0.5rem', 
                      backgroundColor: '#f1f5f9', 
                      borderRadius: '4px', 
                      color: 'var(--secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                      {link.label}
                    </div>
                    <div style={{ margin: '0.15rem 0 0.25rem 0' }}>
                      <a 
                        href={link.href} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                      >
                        {link.value} <ExternalLink size={12} />
                      </a>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {link.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
