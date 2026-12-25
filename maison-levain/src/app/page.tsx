import Link from 'next/link';

const SCHEDULE = [
  { time: '07:00 AM', name: 'Country Tartine Sourdough', note: '36h wild levain, stone-ground wheat' },
  { time: '08:00 AM', name: 'Normandy Butter Croissants', note: '27-layer laminated sourdough puff' },
  { time: '10:00 AM', name: 'Pistachio & Brown Butter Tarts', note: 'Roasted Sicilian pistachio frangipane' },
  { time: '12:00 PM', name: 'Rosemary Focaccia & Brioche', note: 'Extra virgin olive oil & flaky sea salt' }
];

const PASTRIES = [
  { name: 'Normandy Butter Croissant', price: '$5.25', desc: 'Shattering honeycomb crumb with Isigny AOP butter.', img: '/images/bakery.jpg' },
  { name: 'Cardamom Morning Bun', price: '$5.75', desc: 'Caramelized brioche twist dusted in freshly ground cardamom.', img: '/images/craft.jpg' },
  { name: 'Valrhona Pain au Chocolat', price: '$6.00', desc: 'Twin batons of 70% dark chocolate in flaky laminated dough.', img: '/images/hero.jpg' }
];

export default function LevainHome() {
  return (
    <main>
      <section className="hero">
        <img src="/images/bakery.jpg" alt="Maison Levain artisanal pastry spread" className="hero-bg" />
        <div className="hero-scrim" />
        <div className="container hero-content">
          <span className="eyebrow" style={{ color: '#E8B89E' }}>WILD LEVAIN · FRENCH CULTURED BUTTER</span>
          <h1 className="hero-title">Stone-Ground Flour. Wild Levain. Warm Butter.</h1>
          <p className="hero-subtitle">
            Every loaf and croissant is fermented for thirty-six hours and baked in small batches
            from dawn until mid-afternoon.
          </p>
          <div className="hero-ctas">
            <Link href="/custom-cake" className="btn btn-primary btn-lg">Design a Celebration Cake</Link>
            <a href="#schedule" className="btn btn-outline-light btn-lg">Daily Oven Schedule</a>
          </div>
        </div>
      </section>

      <section className="section" id="schedule">
        <div className="container">
          <span className="eyebrow">OVEN SCHEDULE</span>
          <h2 className="section-title" style={{ marginBottom: '2.25rem' }}>Fresh From the Hearth</h2>
          <div className="grid-4">
            {SCHEDULE.map((s) => (
              <div className="bake-card" key={s.time}>
                <span className="eyebrow" style={{ marginBottom: '0.4rem' }}>{s.time}</span>
                <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.3rem' }}>{s.name}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-butter">
        <div className="container">
          <span className="eyebrow">VIENNOISERIE</span>
          <h2 className="section-title" style={{ marginBottom: '2.25rem' }}>Morning Classics</h2>
          <div className="grid-3">
            {PASTRIES.map((p) => (
              <article className="pastry-card" key={p.name}>
                <img src={p.img} alt={p.name} />
                <div className="pastry-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h3 style={{ margin: 0, fontSize: '1.3rem' }}>{p.name}</h3>
                    <strong>{p.price}</strong>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--muted)' }}>{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
