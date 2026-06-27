import Link from 'next/link';
import Image from 'next/image';
import { getPortfolioData } from '@/lib/data-service';
import { 
  Briefcase, 
  Calendar, 
  Code, 
  Github, 
  Globe, 
  MapPin, 
  School, 
  Send, 
  UserCheck 
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await getPortfolioData();
  const { profile, skills, education, organizations, workExperience, projects, activities } = data;

  return (
    <div>
      {/* 1. Header Profil Utama */}
      <section className="grid grid-profile" style={{ marginBottom: '3rem' }}>
        {/* Profile Sidebar */}
        <div className="profile-sidebar">
          <div className="profile-avatar">
            {profile.photoUrl ? (
              <Image 
                src={profile.photoUrl} 
                alt={profile.name} 
                width={180} 
                height={180} 
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <School size={48} color="var(--text-muted)" />
                <span style={{ fontSize: '0.85rem' }}>Foto Profil</span>
              </div>
            )}
          </div>
          <div className="profile-info">
            <h1 className="profile-name" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{profile.name}</h1>
            <div className="profile-nim">NIM {profile.nim}</div>
            <div className="profile-status">{profile.academicStatus}</div>
            
            <ul className="profile-details-list">
              <li>
                <School size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Informatika, UMRAH</span>
              </li>
              <li>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Tanjungpinang, Kepri</span>
              </li>
              <li>
                <UserCheck size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Ketua Umum IKAMSU</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Profile Deskripsi */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ borderBottom: 'none', padding: 0, margin: '0 0 1rem 0', fontSize: '2rem' }}>
            {profile.tagline || 'Portfolio Akademik & Kegiatan'}
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
            {profile.bio || 'Selamat datang di portfolio digital saya.'}
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary">
              <Send size={16} /> Hubungi Saya
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Ringkasan Akademik & Kompetensi */}
      <section style={{ marginBottom: '3.5rem' }}>
        <h2>Keahlian & Kompetensi</h2>
        <div className="grid grid-2">
          {skills && skills.map((cat) => (
            <div key={cat.id} className="card" style={{ padding: '1.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code size={18} /> {cat.category}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cat.items.map((item, idx) => (
                  <span key={idx} className="badge badge-secondary" style={{ fontSize: '0.85rem', padding: '0.35rem 0.65rem' }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Riwayat Pendidikan */}
      <section style={{ marginBottom: '3.5rem' }}>
        <h2>Riwayat Pendidikan</h2>
        <div className="timeline">
          {education && education.map((edu) => (
            <div key={edu.id} className="timeline-item active">
              <div className="timeline-meta">{edu.period} • {edu.location}</div>
              <div className="timeline-title">{edu.degree}</div>
              <div className="timeline-subtitle">{edu.institution}</div>
              <p className="timeline-desc">{edu.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Pengalaman Organisasi */}
      <section style={{ marginBottom: '3.5rem' }}>
        <h2>Pengalaman Organisasi</h2>
        <div className="timeline">
          {organizations && organizations.map((org) => (
            <div key={org.id} className="timeline-item active">
              <div className="timeline-meta">{org.period}</div>
              <div className="timeline-title">{org.role}</div>
              <div className="timeline-subtitle">{org.organization}</div>
              <p className="timeline-desc">{org.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Pengalaman Kerja */}
      <section style={{ marginBottom: '3.5rem' }}>
        <h2>Pengalaman Kerja</h2>
        <div className="timeline">
          {workExperience && workExperience.map((work) => (
            <div key={work.id} className="timeline-item active">
              <div className="timeline-meta">{work.period}</div>
              <div className="timeline-title">{work.role}</div>
              <div className="timeline-subtitle">{work.company}</div>
              <p className="timeline-desc">{work.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Proyek Akademik */}
      <section style={{ marginBottom: '3.5rem' }}>
        <h2>Proyek Akademik & IT</h2>
        <div className="grid grid-2">
          {projects && projects.map((proj) => (
            <div key={proj.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                {proj.imageUrl && (
                  <div style={{ position: 'relative', width: '100%', height: '160px', marginBottom: '1rem', border: '1px solid var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                    <Image 
                      src={proj.imageUrl} 
                      alt={proj.title} 
                      fill 
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                )}
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>{proj.title}</h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--text-main)', marginBottom: '1rem' }}>{proj.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.5rem' }}>
                  {proj.techStack.map((tech, idx) => (
                    <span key={idx} className="badge badge-primary">{tech}</span>
                  ))}
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                {proj.githubUrl && (
                  <a 
                    href={proj.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)' }}
                  >
                    <Github size={14} /> Repository
                  </a>
                )}
                {proj.demoUrl && (
                  <a 
                    href={proj.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent)' }}
                  >
                    <Globe size={14} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Aktivitas & Dokumentasi */}
      <section style={{ marginBottom: '2rem' }}>
        <h2>Aktivitas & Partisipasi Kegiatan</h2>
        <div className="grid grid-3">
          {activities && activities.map((act) => (
            <div key={act.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              {act.imageUrl && (
                <div style={{ position: 'relative', width: '100%', height: '140px', marginBottom: '1rem', border: '1px solid var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                  <Image 
                    src={act.imageUrl} 
                    alt={act.title} 
                    fill 
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge badge-secondary" style={{ textTransform: 'uppercase', fontSize: '0.7rem' }}>
                  {act.category}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Calendar size={12} /> {act.date}
                </span>
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{act.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0, flexGrow: 1 }}>{act.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
