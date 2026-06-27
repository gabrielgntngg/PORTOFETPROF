'use client';

import { useState, useEffect } from 'react';
import { 
  Save, 
  Plus, 
  Trash2, 
  Upload, 
  LogOut, 
  Lock, 
  User, 
  Code, 
  BookOpen, 
  Briefcase, 
  FolderGit, 
  Clock, 
  Inbox, 
  Phone, 
  Calendar, 
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { PortfolioData, Profile, Skill, Education, Organization, WorkExperience, Project, Article, Activity, ContactInfo, ContactMessage } from '@/lib/data-service';

export default function AdminDashboardClient() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Entire portfolio data state
  const [data, setData] = useState<PortfolioData | null>(null);
  
  // Notification Toast state
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: 'success' | 'error' } | null>(null);

  // Active Tab state
  const [activeTab, setActiveTab] = useState('profile');

  // Load password from sessionStorage on mount
  useEffect(() => {
    const savedPassword = sessionStorage.getItem('admin_pass');
    if (savedPassword) {
      verifyPassword(savedPassword);
    }
  }, []);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ show: true, msg, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const verifyPassword = async (pass: string) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/portfolio');
      if (response.ok) {
        const portfolioData = await response.json();
        // Test auth by attempting a dummy write request or just comparing
        // Since we are not doing a database, let's verify by checking if process.env.ADMIN_PASSWORD matches
        // We will make a POST request with the password to test it
        const testAuth = await fetch('/api/portfolio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: pass, data: portfolioData })
        });
        
        if (testAuth.ok) {
          setData(portfolioData);
          setPassword(pass);
          sessionStorage.setItem('admin_pass', pass);
          setIsAuthenticated(true);
          showToast('Login berhasil!');
        } else {
          setErrorMsg('Password salah.');
          sessionStorage.removeItem('admin_pass');
        }
      } else {
        setErrorMsg('Gagal memuat data portfolio.');
      }
    } catch (err) {
      setErrorMsg('Koneksi gagal.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyPassword(password);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_pass');
    setIsAuthenticated(false);
    setPassword('');
    setData(null);
  };

  const saveAllData = async (updatedData: PortfolioData) => {
    setLoading(true);
    try {
      const response = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, data: updatedData })
      });

      if (response.ok) {
        setData(updatedData);
        showToast('Data berhasil disimpan!');
      } else {
        showToast('Gagal menyimpan data ke server.', 'error');
      }
    } catch (err) {
      showToast('Koneksi bermasalah.', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Image Upload helper
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('password', password);

    showToast('Mengunggah gambar...');
    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        callback(result.url);
        showToast('Gambar berhasil diunggah!');
      } else {
        showToast('Gagal mengunggah gambar.', 'error');
      }
    } catch (err) {
      showToast('Terjadi kesalahan koneksi saat mengunggah.', 'error');
    }
  };

  if (!isAuthenticated || !data) {
    return (
      <div style={{ maxWidth: '400px', margin: '4rem auto' }} className="card">
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <Lock size={40} style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }} />
          <h2>Akses Panel Admin</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Gunakan password untuk mengelola isi website portfolio Anda.
          </p>
        </div>

        {errorMsg && (
          <div style={{ backgroundColor: '#fee2e2', color: 'var(--danger)', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.85rem', display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
            <AlertTriangle size={14} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLoginSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-password">Password Administrator</label>
            <input
              id="admin-password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Masukkan password..."
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Memvalidasi...' : 'Masuk'}
          </button>
        </form>
      </div>
    );
  }

  // Admin Dashboard Content once Authenticated
  return (
    <div>
      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <CheckCircle size={16} />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Admin Title bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Dashboard Admin</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>
            Kelola profil, riwayat hidup, proyek, artikel, dan pesan masuk.
          </p>
        </div>
        <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
          <LogOut size={16} /> Log Out
        </button>
      </div>

      {/* Tabs Layout */}
      <div className="tabs-nav">
        {[
          { id: 'profile', name: 'Profil', icon: User },
          { id: 'skills', name: 'Keahlian', icon: Code },
          { id: 'education', name: 'Pendidikan', icon: BookOpen },
          { id: 'organizations', name: 'Organisasi', icon: Briefcase },
          { id: 'work', name: 'Kerja', icon: Briefcase },
          { id: 'projects', name: 'Proyek', icon: FolderGit },
          { id: 'articles', name: 'Artikel', icon: BookOpen },
          { id: 'activities', name: 'Aktivitas', icon: Calendar },
          { id: 'contact', name: 'Kontak', icon: Phone },
          { id: 'messages', name: `Pesan (${data.messages?.length || 0})`, icon: Inbox },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Icon size={14} />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Pane */}
      <div className="card" style={{ padding: '2rem' }}>
        {/* ================= PROFIL TAB ================= */}
        {activeTab === 'profile' && (
          <ProfileTab data={data} onSave={saveAllData} onImageUpload={handleImageUpload} />
        )}

        {/* ================= SKILLS TAB ================= */}
        {activeTab === 'skills' && (
          <SkillsTab data={data} onSave={saveAllData} />
        )}

        {/* ================= EDUCATION TAB ================= */}
        {activeTab === 'education' && (
          <EducationTab data={data} onSave={saveAllData} />
        )}

        {/* ================= ORGANIZATIONS TAB ================= */}
        {activeTab === 'organizations' && (
          <OrganizationsTab data={data} onSave={saveAllData} />
        )}

        {/* ================= WORK EXPERIENCE TAB ================= */}
        {activeTab === 'work' && (
          <WorkTab data={data} onSave={saveAllData} />
        )}

        {/* ================= PROJECTS TAB ================= */}
        {activeTab === 'projects' && (
          <ProjectsTab data={data} onSave={saveAllData} onImageUpload={handleImageUpload} />
        )}

        {/* ================= ARTICLES TAB ================= */}
        {activeTab === 'articles' && (
          <ArticlesTab data={data} onSave={saveAllData} />
        )}

        {/* ================= ACTIVITIES TAB ================= */}
        {activeTab === 'activities' && (
          <ActivitiesTab data={data} onSave={saveAllData} onImageUpload={handleImageUpload} />
        )}

        {/* ================= CONTACT TAB ================= */}
        {activeTab === 'contact' && (
          <ContactTab data={data} onSave={saveAllData} />
        )}

        {/* ================= MESSAGES (INBOX) TAB ================= */}
        {activeTab === 'messages' && (
          <MessagesTab data={data} onSave={saveAllData} />
        )}
      </div>
    </div>
  );
}

// ---------------------- SUB-COMPONENTS FOR EACH TAB ----------------------

// 1. Profile Tab
interface ProfileTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => void;
}
function ProfileTab({ data, onSave, onImageUpload }: ProfileTabProps) {
  const [profile, setProfile] = useState<Profile>({ ...data.profile });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...data, profile });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ marginBottom: '1.5rem' }}>Edit Profil Utama</h3>
      
      <div className="grid grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="profile-name">Nama Lengkap</label>
          <input
            id="profile-name"
            type="text"
            className="form-control"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="profile-nim">NIM</label>
          <input
            id="profile-nim"
            type="text"
            className="form-control"
            value={profile.nim}
            onChange={(e) => setProfile({ ...profile, nim: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="profile-role">Peran / Major</label>
          <input
            id="profile-role"
            type="text"
            className="form-control"
            value={profile.role}
            onChange={(e) => setProfile({ ...profile, role: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="profile-status">Status Akademik</label>
          <input
            id="profile-status"
            type="text"
            className="form-control"
            value={profile.academicStatus}
            onChange={(e) => setProfile({ ...profile, academicStatus: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="profile-tagline">Tagline Utama</label>
        <input
          id="profile-tagline"
          type="text"
          className="form-control"
          value={profile.tagline}
          onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="profile-bio">Deskripsi Diri / Bio</label>
        <textarea
          id="profile-bio"
          className="form-control"
          value={profile.bio}
          onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          required
          style={{ minHeight: '120px' }}
        />
      </div>

      <div className="form-group" style={{ marginBottom: '2rem' }}>
        <label className="form-label" htmlFor="profile-photo">Foto Profil</label>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '4px', backgroundColor: '#f1f5f9', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            {profile.photoUrl ? (
              <img src={profile.photoUrl} alt="Avatar Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <User size={24} color="var(--text-muted)" />
            )}
          </div>
          <input
            id="profile-photo"
            type="text"
            className="form-control"
            value={profile.photoUrl}
            onChange={(e) => setProfile({ ...profile, photoUrl: e.target.value })}
            placeholder="URL Gambar atau pilih file..."
            style={{ flexGrow: 1 }}
          />
          <label className="btn btn-secondary" style={{ margin: 0, padding: '0.6rem 1rem' }}>
            <Upload size={16} /> Pilih File
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => onImageUpload(e, (url) => setProfile({ ...profile, photoUrl: url }))}
            />
          </label>
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        <Save size={16} /> Simpan Perubahan Profil
      </button>
    </form>
  );
}

// 2. Skills Tab
interface SkillsTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
}
function SkillsTab({ data, onSave }: SkillsTabProps) {
  const [skills, setSkills] = useState<Skill[]>(data.skills || []);

  const handleCategoryChange = (id: string, category: string) => {
    setSkills(skills.map(s => s.id === id ? { ...s, category } : s));
  };

  const handleItemsChange = (id: string, itemsText: string) => {
    const items = itemsText.split(',').map(item => item.trim()).filter(item => item !== '');
    setSkills(skills.map(s => s.id === id ? { ...s, items } : s));
  };

  const addNewCategory = () => {
    const newCat: Skill = {
      id: `skill-${Date.now()}`,
      category: 'Kategori Baru',
      items: ['Keahlian 1']
    };
    setSkills([...skills, newCat]);
  };

  const deleteCategory = (id: string) => {
    setSkills(skills.filter(s => s.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...data, skills });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Kelola Keahlian & Kompetensi</h3>
        <button type="button" onClick={addNewCategory} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem' }}>
          <Plus size={14} /> Tambah Kategori
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
        {skills.map((cat, idx) => (
          <div key={cat.id} className="card" style={{ border: '1px solid var(--border)', position: 'relative' }}>
            <button
              type="button"
              onClick={() => deleteCategory(cat.id)}
              className="btn btn-danger"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.35rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              title="Hapus Kategori"
            >
              <Trash2 size={14} />
            </button>

            <div className="grid grid-2" style={{ gap: '1rem' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Nama Kategori</label>
                <input
                  type="text"
                  className="form-control"
                  value={cat.category}
                  onChange={(e) => handleCategoryChange(cat.id, e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Items Keahlian (pisahkan dengan koma)</label>
                <input
                  type="text"
                  className="form-control"
                  value={cat.items.join(', ')}
                  onChange={(e) => handleItemsChange(cat.id, e.target.value)}
                  required
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="btn btn-primary">
        <Save size={16} /> Simpan Keahlian
      </button>
    </form>
  );
}

// 3. Education Tab
interface EducationTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
}
function EducationTab({ data, onSave }: EducationTabProps) {
  const [education, setEducation] = useState<Education[]>(data.education || []);

  const handleChange = (id: string, field: keyof Education, value: string) => {
    setEducation(education.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const addNew = () => {
    const newItem: Education = {
      id: `edu-${Date.now()}`,
      institution: 'Nama Lembaga Pendidikan',
      degree: 'Jurusan / Gelar',
      period: 'Tahun Masuk - Keluar',
      location: 'Kota/Kabupaten',
      description: 'Penjelasan/Keterangan pencapaian...'
    };
    setEducation([...education, newItem]);
  };

  const deleteItem = (id: string) => {
    setEducation(education.filter(e => e.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...data, education });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Riwayat Pendidikan</h3>
        <button type="button" onClick={addNew} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem' }}>
          <Plus size={14} /> Tambah Pendidikan
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
        {education.map((edu) => (
          <div key={edu.id} className="card" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => deleteItem(edu.id)}
              className="btn btn-danger"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.35rem' }}
              title="Hapus Pendidikan"
            >
              <Trash2 size={14} />
            </button>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Institusi</label>
                <input
                  type="text"
                  className="form-control"
                  value={edu.institution}
                  onChange={(e) => handleChange(edu.id, 'institution', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Gelar / Jurusan</label>
                <input
                  type="text"
                  className="form-control"
                  value={edu.degree}
                  onChange={(e) => handleChange(edu.id, 'degree', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Periode</label>
                <input
                  type="text"
                  className="form-control"
                  value={edu.period}
                  onChange={(e) => handleChange(edu.id, 'period', e.target.value)}
                  placeholder="Contoh: 2023 - Sekarang"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Lokasi</label>
                <input
                  type="text"
                  className="form-control"
                  value={edu.location}
                  onChange={(e) => handleChange(edu.id, 'location', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Deskripsi</label>
              <textarea
                className="form-control"
                value={edu.description}
                onChange={(e) => handleChange(edu.id, 'description', e.target.value)}
                required
                style={{ minHeight: '80px' }}
              />
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="btn btn-primary">
        <Save size={16} /> Simpan Pendidikan
      </button>
    </form>
  );
}

// 4. Organizations Tab
interface OrganizationsTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
}
function OrganizationsTab({ data, onSave }: OrganizationsTabProps) {
  const [organizations, setOrganizations] = useState<Organization[]>(data.organizations || []);

  const handleChange = (id: string, field: keyof Organization, value: string) => {
    setOrganizations(organizations.map(o => o.id === id ? { ...o, [field]: value } : o));
  };

  const addNew = () => {
    const newItem: Organization = {
      id: `org-${Date.now()}`,
      role: 'Jabatan / Peran',
      organization: 'Nama Organisasi',
      period: 'Tahun / Rentang Waktu',
      description: 'Deskripsi tugas, tanggung jawab, dan pencapaian...'
    };
    setOrganizations([...organizations, newItem]);
  };

  const deleteItem = (id: string) => {
    setOrganizations(organizations.filter(o => o.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...data, organizations });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Pengalaman Organisasi</h3>
        <button type="button" onClick={addNew} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem' }}>
          <Plus size={14} /> Tambah Organisasi
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
        {organizations.map((org) => (
          <div key={org.id} className="card" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => deleteItem(org.id)}
              className="btn btn-danger"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.35rem' }}
              title="Hapus Organisasi"
            >
              <Trash2 size={14} />
            </button>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Jabatan</label>
                <input
                  type="text"
                  className="form-control"
                  value={org.role}
                  onChange={(e) => handleChange(org.id, 'role', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Organisasi</label>
                <input
                  type="text"
                  className="form-control"
                  value={org.organization}
                  onChange={(e) => handleChange(org.id, 'organization', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Periode</label>
              <input
                type="text"
                className="form-control"
                value={org.period}
                onChange={(e) => handleChange(org.id, 'period', e.target.value)}
                placeholder="Contoh: 2025 - 2026"
                required
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Deskripsi & Aktivitas Organisasi</label>
              <textarea
                className="form-control"
                value={org.description}
                onChange={(e) => handleChange(org.id, 'description', e.target.value)}
                required
                style={{ minHeight: '80px' }}
              />
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="btn btn-primary">
        <Save size={16} /> Simpan Organisasi
      </button>
    </form>
  );
}

// 5. Work Experience Tab
interface WorkTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
}
function WorkTab({ data, onSave }: WorkTabProps) {
  const [workExperience, setWorkExperience] = useState<WorkExperience[]>(data.workExperience || []);

  const handleChange = (id: string, field: keyof WorkExperience, value: string) => {
    setWorkExperience(workExperience.map(w => w.id === id ? { ...w, [field]: value } : w));
  };

  const addNew = () => {
    const newItem: WorkExperience = {
      id: `work-${Date.now()}`,
      role: 'Nama Jabatan',
      company: 'Nama Instansi / Perusahaan',
      period: 'Tahun / Periode Kerja',
      description: 'Rincian tugas dan pekerjaan yang dilakukan...'
    };
    setWorkExperience([...workExperience, newItem]);
  };

  const deleteItem = (id: string) => {
    setWorkExperience(workExperience.filter(w => w.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...data, workExperience });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Pengalaman Kerja (Part-Time/Full-Time)</h3>
        <button type="button" onClick={addNew} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem' }}>
          <Plus size={14} /> Tambah Pekerjaan
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
        {workExperience.map((work) => (
          <div key={work.id} className="card" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => deleteItem(work.id)}
              className="btn btn-danger"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.35rem' }}
              title="Hapus Pekerjaan"
            >
              <Trash2 size={14} />
            </button>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Jabatan / Posisi</label>
                <input
                  type="text"
                  className="form-control"
                  value={work.role}
                  onChange={(e) => handleChange(work.id, 'role', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Nama Perusahaan / Tempat Kerja</label>
                <input
                  type="text"
                  className="form-control"
                  value={work.company}
                  onChange={(e) => handleChange(work.id, 'company', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Periode</label>
              <input
                type="text"
                className="form-control"
                value={work.period}
                onChange={(e) => handleChange(work.id, 'period', e.target.value)}
                placeholder="Contoh: 2024 - Sekarang"
                required
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Rincian Deskripsi Pekerjaan</label>
              <textarea
                className="form-control"
                value={work.description}
                onChange={(e) => handleChange(work.id, 'description', e.target.value)}
                required
                style={{ minHeight: '80px' }}
              />
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="btn btn-primary">
        <Save size={16} /> Simpan Pekerjaan
      </button>
    </form>
  );
}

// 6. Projects Tab
interface ProjectsTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => void;
}
function ProjectsTab({ data, onSave, onImageUpload }: ProjectsTabProps) {
  const [projects, setProjects] = useState<Project[]>(data.projects || []);

  const handleChange = (id: string, field: keyof Project, value: any) => {
    setProjects(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleTechChange = (id: string, techText: string) => {
    const techStack = techText.split(',').map(tech => tech.trim()).filter(tech => tech !== '');
    handleChange(id, 'techStack', techStack);
  };

  const addNew = () => {
    const newItem: Project = {
      id: `proj-${Date.now()}`,
      title: 'Proyek Baru',
      description: 'Deskripsi proyek IT...',
      techStack: ['React', 'Next.js'],
      imageUrl: '',
      githubUrl: '',
      demoUrl: ''
    };
    setProjects([...projects, newItem]);
  };

  const deleteItem = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...data, projects });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Daftar Proyek Akademik & IT</h3>
        <button type="button" onClick={addNew} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem' }}>
          <Plus size={14} /> Tambah Proyek
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
        {projects.map((proj) => (
          <div key={proj.id} className="card" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => deleteItem(proj.id)}
              className="btn btn-danger"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.35rem' }}
              title="Hapus Proyek"
            >
              <Trash2 size={14} />
            </button>

            <div className="form-group">
              <label className="form-label">Judul Proyek</label>
              <input
                type="text"
                className="form-control"
                value={proj.title}
                onChange={(e) => handleChange(proj.id, 'title', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Deskripsi Singkat</label>
              <textarea
                className="form-control"
                value={proj.description}
                onChange={(e) => handleChange(proj.id, 'description', e.target.value)}
                required
                style={{ minHeight: '80px' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tech Stack (pisahkan dengan koma)</label>
              <input
                type="text"
                className="form-control"
                value={proj.techStack.join(', ')}
                onChange={(e) => handleTechChange(proj.id, e.target.value)}
                required
              />
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">GitHub Repository URL</label>
                <input
                  type="url"
                  className="form-control"
                  value={proj.githubUrl}
                  onChange={(e) => handleChange(proj.id, 'githubUrl', e.target.value)}
                  placeholder="https://github.com/..."
                />
              </div>
              <div className="form-group">
                <label className="form-label">Live Demo URL</label>
                <input
                  type="url"
                  className="form-control"
                  value={proj.demoUrl}
                  onChange={(e) => handleChange(proj.id, 'demoUrl', e.target.value)}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Gambar Proyek</label>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '80px', height: '50px', borderRadius: '4px', backgroundColor: '#f1f5f9', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {proj.imageUrl ? (
                    <img src={proj.imageUrl} alt="Project Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <FolderGit size={24} color="var(--text-muted)" />
                  )}
                </div>
                <input
                  type="text"
                  className="form-control"
                  value={proj.imageUrl}
                  onChange={(e) => handleChange(proj.id, 'imageUrl', e.target.value)}
                  placeholder="URL Gambar atau pilih file..."
                  style={{ flexGrow: 1 }}
                />
                <label className="btn btn-secondary" style={{ margin: 0, padding: '0.6rem 1rem' }}>
                  <Upload size={16} /> Pilih File
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => onImageUpload(e, (url) => handleChange(proj.id, 'imageUrl', url))}
                  />
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="btn btn-primary">
        <Save size={16} /> Simpan Proyek
      </button>
    </form>
  );
}

// 7. Articles Tab
interface ArticlesTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
}
function ArticlesTab({ data, onSave }: ArticlesTabProps) {
  const [articles, setArticles] = useState<Article[]>(data.articles || []);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  // New or Active Article form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Teknologi & Informatika');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [readTime, setReadTime] = useState('5 min read');

  // Trigger form filling when an article is selected to edit
  useEffect(() => {
    if (selectedArticleId === 'new') {
      setTitle('');
      setCategory('Teknologi & Informatika');
      setExcerpt('');
      setContent('');
      setReadTime('5 min read');
    } else if (selectedArticleId) {
      const art = articles.find(a => a.id === selectedArticleId);
      if (art) {
        setTitle(art.title);
        setCategory(art.category);
        setExcerpt(art.excerpt);
        setContent(art.content);
        setReadTime(art.readTime);
      }
    }
  }, [selectedArticleId, articles]);

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !excerpt || !content) return;

    const slug = generateSlug(title);
    const date = new Date().toISOString().split('T')[0];

    if (selectedArticleId === 'new') {
      const newArt: Article = {
        id: `art-${Date.now()}`,
        title,
        slug,
        category,
        date,
        readTime,
        excerpt,
        content,
        imageUrl: ''
      };
      const updated = [newArt, ...articles];
      setArticles(updated);
      onSave({ ...data, articles: updated });
      setSelectedArticleId(null);
    } else if (selectedArticleId) {
      const updated = articles.map(a => a.id === selectedArticleId ? {
        ...a,
        title,
        slug,
        category,
        readTime,
        excerpt,
        content,
      } : a);
      setArticles(updated);
      onSave({ ...data, articles: updated });
      setSelectedArticleId(null);
    }
  };

  const handleDeleteArticle = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
      const updated = articles.filter(a => a.id !== id);
      setArticles(updated);
      onSave({ ...data, articles: updated });
      if (selectedArticleId === id) setSelectedArticleId(null);
    }
  };

  if (selectedArticleId) {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3>{selectedArticleId === 'new' ? 'Tulis Artikel Baru' : 'Edit Artikel'}</h3>
          <button type="button" onClick={() => setSelectedArticleId(null)} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem' }}>
            Batal
          </button>
        </div>

        <form onSubmit={handleSaveArticle}>
          <div className="form-group">
            <label className="form-label">Judul Artikel</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Kategori</label>
              <select
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ height: '42px' }}
              >
                <option value="Teknologi & Informatika">Teknologi & Informatika</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Machine Learning">Machine Learning</option>
                <option value="Web Development">Web Development</option>
                <option value="Blockchain">Blockchain</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="Organisasi dan kepemimpinan">Organisasi dan kepemimpinan</option>
                <option value="Teknologi otomotif">Teknologi otomotif</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Estimasi Waktu Baca (e.g. 5 min read)</label>
              <input
                type="text"
                className="form-control"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Ringkasan Pendek (Excerpt)</label>
            <input
              type="text"
              className="form-control"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              required
              placeholder="Gunakan 1-2 kalimat untuk rangkuman di halaman utama..."
            />
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Konten Artikel (Mendukung Markdown)</label>
            <textarea
              className="form-control"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              style={{ minHeight: '300px', fontFamily: 'monospace', fontSize: '0.9rem' }}
              placeholder="Tulis artikel lengkap Anda di sini..."
            />
          </div>

          <button type="submit" className="btn btn-primary">
            <Save size={16} /> Simpan Artikel
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Daftar Artikel</h3>
        <button type="button" onClick={() => setSelectedArticleId('new')} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem' }}>
          <Plus size={14} /> Tulis Artikel Baru
        </button>
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Judul</th>
              <th>Kategori</th>
              <th>Tanggal</th>
              <th style={{ width: '120px', textAlign: 'right' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((art) => (
              <tr key={art.id}>
                <td style={{ fontWeight: 600 }}>{art.title}</td>
                <td><span className="badge badge-primary">{art.category}</span></td>
                <td>{art.date}</td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => setSelectedArticleId(art.id)}
                      className="btn btn-secondary"
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.75rem' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteArticle(art.id)}
                      className="btn btn-danger"
                      style={{ padding: '0.35rem 0.5rem', fontSize: '0.75rem' }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {articles.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Belum ada artikel.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 8. Activities Tab
interface ActivitiesTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => void;
}
function ActivitiesTab({ data, onSave, onImageUpload }: ActivitiesTabProps) {
  const [activities, setActivities] = useState<Activity[]>(data.activities || []);

  const handleChange = (id: string, field: keyof Activity, value: string) => {
    setActivities(activities.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const addNew = () => {
    const newItem: Activity = {
      id: `act-${Date.now()}`,
      title: 'Aktivitas Baru',
      category: 'Akademik',
      date: new Date().toISOString().split('T')[0],
      description: 'Keterangan ringkas aktivitas...',
      imageUrl: ''
    };
    setActivities([newItem, ...activities]);
  };

  const deleteItem = (id: string) => {
    setActivities(activities.filter(a => a.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...data, activities });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Daftar Kegiatan & Dokumentasi</h3>
        <button type="button" onClick={addNew} className="btn btn-secondary" style={{ padding: '0.4rem 0.85rem' }}>
          <Plus size={14} /> Tambah Kegiatan
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
        {activities.map((act) => (
          <div key={act.id} className="card" style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => deleteItem(act.id)}
              className="btn btn-danger"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.35rem' }}
              title="Hapus Kegiatan"
            >
              <Trash2 size={14} />
            </button>

            <div className="form-group">
              <label className="form-label">Nama Kegiatan</label>
              <input
                type="text"
                className="form-control"
                value={act.title}
                onChange={(e) => handleChange(act.id, 'title', e.target.value)}
                required
              />
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Kategori</label>
                <select
                  className="form-control"
                  value={act.category}
                  onChange={(e) => handleChange(act.id, 'category', e.target.value)}
                  style={{ height: '42px' }}
                >
                  <option value="Akademik">Akademik</option>
                  <option value="Non-akademik">Non-akademik</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Tanggal Pelaksanaan</label>
                <input
                  type="date"
                  className="form-control"
                  value={act.date}
                  onChange={(e) => handleChange(act.id, 'date', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Deskripsi Singkat</label>
              <textarea
                className="form-control"
                value={act.description}
                onChange={(e) => handleChange(act.id, 'description', e.target.value)}
                required
                style={{ minHeight: '80px' }}
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Foto Dokumentasi</label>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '80px', height: '50px', borderRadius: '4px', backgroundColor: '#f1f5f9', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {act.imageUrl ? (
                    <img src={act.imageUrl} alt="Activity Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <Calendar size={24} color="var(--text-muted)" />
                  )}
                </div>
                <input
                  type="text"
                  className="form-control"
                  value={act.imageUrl}
                  onChange={(e) => handleChange(act.id, 'imageUrl', e.target.value)}
                  placeholder="URL Gambar atau pilih file..."
                  style={{ flexGrow: 1 }}
                />
                <label className="btn btn-secondary" style={{ margin: 0, padding: '0.6rem 1rem' }}>
                  <Upload size={16} /> Pilih File
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => onImageUpload(e, (url) => handleChange(act.id, 'imageUrl', url))}
                  />
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button type="submit" className="btn btn-primary">
        <Save size={16} /> Simpan Kegiatan
      </button>
    </form>
  );
}

// 9. Contact Tab
interface ContactTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
}
function ContactTab({ data, onSave }: ContactTabProps) {
  const [contact, setContact] = useState<ContactInfo>({ ...data.contact });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...data, contact });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ marginBottom: '1.5rem' }}>Edit Informasi Kontak & Media Sosial</h3>

      <div className="grid grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="contact-email-input">Email Utama</label>
          <input
            id="contact-email-input"
            type="email"
            className="form-control"
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="contact-phone-input">Nomor Handphone</label>
          <input
            id="contact-phone-input"
            type="text"
            className="form-control"
            value={contact.phone}
            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="contact-wa-input">WhatsApp URL (format: https://wa.me/xxx)</label>
          <input
            id="contact-wa-input"
            type="url"
            className="form-control"
            value={contact.whatsapp}
            onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="contact-li-input">LinkedIn URL</label>
          <input
            id="contact-li-input"
            type="url"
            className="form-control"
            value={contact.linkedin}
            onChange={(e) => setContact({ ...contact, linkedin: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="form-group">
          <label className="form-label" htmlFor="contact-git-input">GitHub URL</label>
          <input
            id="contact-git-input"
            type="url"
            className="form-control"
            value={contact.github}
            onChange={(e) => setContact({ ...contact, github: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="contact-ig-input">Instagram URL</label>
          <input
            id="contact-ig-input"
            type="url"
            className="form-control"
            value={contact.instagram}
            onChange={(e) => setContact({ ...contact, instagram: e.target.value })}
            required
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        <Save size={16} /> Simpan Kontak
      </button>
    </form>
  );
}

// 10. Messages (Inbox) Tab
interface MessagesTabProps {
  data: PortfolioData;
  onSave: (d: PortfolioData) => void;
}
function MessagesTab({ data, onSave }: MessagesTabProps) {
  const [messages, setMessages] = useState<ContactMessage[]>(data.messages || []);

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus pesan ini dari inbox?')) {
      const updated = messages.filter(m => m.id !== id);
      setMessages(updated);
      onSave({ ...data, messages: updated });
    }
  };

  return (
    <div>
      <h3 style={{ marginBottom: '1.5rem' }}>Kotak Masuk Pesan Pengunjung</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {messages.map((msg) => (
          <div key={msg.id} className="card" style={{ border: '1px solid var(--border)', position: 'relative' }}>
            <button
              onClick={() => handleDelete(msg.id)}
              className="btn btn-danger"
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.35rem' }}
              title="Hapus Pesan"
            >
              <Trash2 size={14} />
            </button>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              <span>Dari: <strong style={{ color: 'var(--primary)' }}>{msg.name}</strong> ({msg.email})</span>
              <span>•</span>
              <span>Tanggal: {msg.date}</span>
            </div>

            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', paddingRight: '2rem' }}>
              Subjek: {msg.subject}
            </h4>

            <p style={{ margin: 0, padding: '0.75rem', backgroundColor: '#f8fafc', borderRadius: '4px', fontSize: '0.925rem', borderLeft: '3px solid var(--secondary)', whiteSpace: 'pre-wrap' }}>
              {msg.message}
            </p>
          </div>
        ))}

        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--text-muted)' }}>
            <Inbox size={40} style={{ margin: '0 auto 1rem auto', display: 'block', opacity: 0.5 }} />
            <p style={{ margin: 0 }}>Belum ada pesan masuk di kotak pesan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
