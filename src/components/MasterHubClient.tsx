'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { MASTER_SITES, type SiteEntry } from '@/data/sites';

const STORAGE_KEY = 'master_site_urls_v1';

export default function MasterHubClient() {
  const [envMode, setEnvMode] = useState<'live' | 'local'>('live');
  const [category, setCategory] = useState<'All' | SiteEntry['category']>('All');
  const [customUrls, setCustomUrls] = useState<Record<string, string>>({});
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      setCustomUrls(saved);
    } catch {
      setCustomUrls({});
    }
  }, []);

  const getTargetUrl = (site: SiteEntry, mode: 'live' | 'local') => {
    if (mode === 'local') return site.localUrl;
    return customUrls[site.id] || site.liveUrl;
  };

  const filtered = MASTER_SITES.filter(
    (s) => category === 'All' || s.category === category
  );

  const handleSaveUrls = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    MASTER_SITES.forEach((s) => {
      const val = String(formData.get(s.id) || '').trim();
      if (val) next[s.id] = val;
    });
    setCustomUrls(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setModalOpen(false);
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>MASTER DIRECTORY // {MASTER_SITES.length} FLAGSHIPS</span>
          </div>

          <div className="controls">
            <div className="mode-switch" role="group" aria-label="Target Environment">
              <button
                type="button"
                className={`mode-btn ${envMode === 'live' ? 'active' : ''}`}
                onClick={() => setEnvMode('live')}
              >
                Live Vercel URLs
              </button>
              <button
                type="button"
                className={`mode-btn ${envMode === 'local' ? 'active' : ''}`}
                onClick={() => setEnvMode('local')}
              >
                Local Dev
              </button>
            </div>
            <button type="button" className="btn" onClick={() => setModalOpen(true)}>
              Configure URLs
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <span className="eyebrow">NEXT.JS PORTFOLIO REDIRECT HUB</span>
          <h1>All Websites in One Place.</h1>
          <p>
            Select any flagship below to launch its live deployment, or use direct Next.js
            redirect routes like <code>/go/solis-roastery</code> or <code>/go/kissa-808</code>.
          </p>
        </section>

        <div className="filter-bar">
          {(['All', 'Hospitality', 'Lifestyle', 'Fitness'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat === 'All' ? `All (${MASTER_SITES.length})` : cat}
            </button>
          ))}
        </div>

        <section className="grid">
          {filtered.map((site) => {
            const targetUrl = getTargetUrl(site, envMode);
            return (
              <article className="card" key={site.id}>
                <div className="card-media">
                  <img src={site.image} alt={site.name} />
                  <span className="cat-badge">{site.category}</span>
                </div>
                <div className="card-body">
                  <div className="card-top">
                    <h2>{site.name}</h2>
                    <div className="swatches" title="Brand Palette">
                      {site.palette.map((color) => (
                        <span
                          key={color}
                          className="swatch"
                          style={{ background: color }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="tagline">{site.tagline}</div>
                  <p className="desc">{site.description}</p>
                  <div className="card-foot">
                    <Link href={`/go/${site.id}`} className="folder-tag">
                      /go/{site.id}
                    </Link>
                    <a
                      href={targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Launch Site →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <footer className="footer">
          <span>Hosted from <code>RaftaarSignh2024/restaurants</code></span>
          <span>
            Configure URLs via <code>NEXT_PUBLIC_URL_*</code> env vars or the button above.
          </span>
        </footer>
      </main>

      {modalOpen && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="modal" role="dialog" aria-modal="true" aria-label="Configure Site URLs">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ margin: 0 }}>Configure Live URLs</h2>
              <button type="button" className="btn" onClick={() => setModalOpen(false)}>
                Close
              </button>
            </div>
            <form onSubmit={handleSaveUrls}>
              {MASTER_SITES.map((s) => (
                <div className="modal-row" key={s.id}>
                  <label htmlFor={`url-${s.id}`}>
                    {s.name} (/go/{s.id})
                  </label>
                  <input
                    id={`url-${s.id}`}
                    name={s.id}
                    type="url"
                    defaultValue={getTargetUrl(s, 'live')}
                    required
                  />
                </div>
              ))}
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}
              >
                Save URLs
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
