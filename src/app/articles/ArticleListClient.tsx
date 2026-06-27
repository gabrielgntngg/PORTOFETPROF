'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, Search, BookOpen } from 'lucide-react';
import { Article } from '@/lib/data-service';

interface ArticleListClientProps {
  initialArticles: Article[];
}

export default function ArticleListClient({ initialArticles }: ArticleListClientProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // Categories list based on the prompt description + existing ones
  const categories = [
    'Semua',
    'Teknologi & Informatika',
    'Artificial Intelligence',
    'Machine Learning',
    'Web Development',
    'Blockchain',
    'Cyber Security',
    'Organisasi dan kepemimpinan',
    'Teknologi otomotif'
  ];

  // Map database categories to normalized display categories
  const getNormalizedCategory = (cat: string) => {
    const lower = cat.toLowerCase();
    if (lower.includes('blockchain')) return 'Blockchain';
    if (lower.includes('security') || lower.includes('siber')) return 'Cyber Security';
    if (lower.includes('organisasi') || lower.includes('pimpin')) return 'Organisasi dan kepemimpinan';
    if (lower.includes('otomotif') || lower.includes('bengkel')) return 'Teknologi otomotif';
    if (lower.includes('web')) return 'Web Development';
    if (lower.includes('intelligence') || lower.includes('ai')) return 'Artificial Intelligence';
    if (lower.includes('machine') || lower.includes('ml')) return 'Machine Learning';
    return 'Teknologi & Informatika';
  };

  const filteredArticles = initialArticles.filter((article) => {
    const normalizedCat = getNormalizedCategory(article.category);
    const matchesCategory = selectedCategory === 'Semua' || normalizedCat === selectedCategory || article.category === selectedCategory;
    const matchesSearch = 
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      article.content.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Search Input */}
      <div className="search-wrapper" style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder="Cari artikel berdasarkan judul atau konten..."
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ paddingLeft: '2.5rem' }}
        />
        <Search
          size={18}
          style={{
            position: 'absolute',
            left: '0.85rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }}
        />
      </div>

      {/* Category Chips */}
      <div className="filter-container">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid">
          {filteredArticles.map((article) => (
            <article key={article.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ flexGrow: 1 }}>
                {/* Meta details */}
                <div className="article-meta">
                  <span className="badge badge-primary">{article.category}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Calendar size={12} /> {article.date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock size={12} /> {article.readTime}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>
                  <Link href={`/articles/${article.slug}`} style={{ color: 'var(--primary)' }}>
                    {article.title}
                  </Link>
                </h3>
                
                <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                  {article.excerpt}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                <Link href={`/articles/${article.slug}`} className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '0.4rem 0.85rem' }}>
                  Baca Selengkapnya
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--text-muted)' }}>
          <BookOpen size={40} style={{ margin: '0 auto 1rem auto', display: 'block', opacity: 0.5 }} />
          <p style={{ margin: 0, fontWeight: 500 }}>Tidak ada artikel yang cocok dengan pencarian Anda.</p>
        </div>
      )}
    </div>
  );
}
