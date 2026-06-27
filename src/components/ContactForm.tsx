'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) {
      setStatus('error');
      setErrorMessage('Semua field formulir wajib diisi.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact-submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMessage(result.error || 'Terjadi kesalahan saat mengirim pesan.');
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setStatus('error');
      setErrorMessage('Gagal terhubung dengan server. Silakan coba beberapa saat lagi.');
    }
  };

  return (
    <div className="card">
      <h3 style={{ marginBottom: '1.25rem' }}>Kirim Pesan Langsung</h3>
      
      {status === 'success' && (
        <div 
          style={{ 
            backgroundColor: '#dcfce7', 
            color: 'var(--success)', 
            border: '1px solid #bbf7d0', 
            padding: '1rem', 
            borderRadius: '4px', 
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.95rem'
          }}
        >
          <CheckCircle2 size={18} />
          <span>Pesan Anda berhasil terkirim! Terima kasih telah menghubungi saya.</span>
        </div>
      )}

      {status === 'error' && (
        <div 
          style={{ 
            backgroundColor: '#fee2e2', 
            color: 'var(--danger)', 
            border: '1px solid #fecaca', 
            padding: '1rem', 
            borderRadius: '4px', 
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.95rem'
          }}
        >
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="contact-name">Nama Lengkap</label>
          <input
            id="contact-name"
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={status === 'submitting'}
            placeholder="Masukkan nama Anda"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="contact-email">Alamat Email</label>
          <input
            id="contact-email"
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={status === 'submitting'}
            placeholder="nama@email.com"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="contact-subject">Subjek Pesan</label>
          <input
            id="contact-subject"
            type="text"
            className="form-control"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            disabled={status === 'submitting'}
            placeholder="Kebutuhan akademik, kerja sama, dll."
          />
        </div>

        <div className="form-group" style={{ marginBottom: '1.75rem' }}>
          <label className="form-label" htmlFor="contact-message">Isi Pesan</label>
          <textarea
            id="contact-message"
            className="form-control"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            disabled={status === 'submitting'}
            placeholder="Tuliskan pesan Anda secara detail..."
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary" 
          style={{ width: '100%' }}
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? (
            'Mengirim...'
          ) : (
            <>
              <Send size={16} /> Kirim Pesan
            </>
          )}
        </button>
      </form>
    </div>
  );
}
