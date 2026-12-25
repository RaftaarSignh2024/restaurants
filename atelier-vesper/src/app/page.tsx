import Link from 'next/link';

const COURSES = [
  { course: 'I · Amuse', title: 'Hokkaido Scallop Crudo', desc: 'White soy, finger lime, cold-pressed chive oil.', price: '$24' },
  { course: 'II · Hearth', title: 'Charred Maitake & Black Garlic', desc: 'Smoked egg yolk emulsion, crispy buckwheat.', price: '$22' },
  { course: 'III · Main', title: 'Dry-Aged Duck Breast', desc: 'Sour cherry jus, roasted salsify, thyme.', price: '$46' },
  { course: 'IV · Dolci', title: 'Valrhona 70% Ganache Tart', desc: 'Olive oil gelato, Maldon sea salt.', price: '$18' }
];

export default function VesperHome() {
  return (
    <main>
      <section className="hero">
        <img src="/images/interior.jpg" alt="Atelier Vesper dining room" className="hero-bg" />
        <div className="hero-scrim" />
        <div className="container hero-content">
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>WOOD-FIRED BISTRO · NATURAL CELLAR</span>
          <h1 className="hero-title">Seasonal Fire. Low-Intervention Wine.</h1>
          <p className="hero-subtitle">
            An intimate 38-seat dining room celebrating coastal harvests, open-hearth cooking, and
            small-grower European bottles.
          </p>
          <div className="hero-ctas">
            <Link href="/reserve" className="btn btn-primary btn-lg">Reserve a Table</Link>
            <Link href="/menu" className="btn btn-outline-light btn-lg">View Tasting Menu</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container editorial-split">
          <div className="editorial-media">
            <img src="/images/bakery.jpg" alt="Bistro culinary preparation" />
          </div>
          <div>
            <span className="eyebrow">THE KITCHEN</span>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>Rooted in Simplicity &amp; Ember.</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
              Our menu shifts weekly with local fishermen and biodynamic farms. Every sauce is
              reduced over white oak embers and paired by our head sommelier.
            </p>
            <Link href="/menu" className="btn btn-outline btn-md">Explore Cellar &amp; Menu</Link>
          </div>
        </div>
      </section>

      <section className="section section-stone">
        <div className="container">
          <span className="eyebrow">WINTER TASTING</span>
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>Evening Menu Highlights</h2>
          <div className="tasting-list">
            {COURSES.map((c) => (
              <div className="tasting-row" key={c.course}>
                <div>
                  <span style={{ fontSize: '0.75rem', letterSpacing: '0.14em', color: 'var(--burgundy)', fontWeight: 600 }}>{c.course}</span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
                <strong style={{ fontSize: '1.05rem' }}>{c.price}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
