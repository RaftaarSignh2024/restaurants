import Link from 'next/link';

export default function StoryPage() {
  return (
    <main style={{ paddingTop: '115px', paddingBottom: '5rem' }}>
      <div className="container">
        <span className="eyebrow">OUR STORY</span>
        <h1 className="section-title" style={{ maxWidth: '18ch', marginBottom: '2.5rem' }}>
          Roasted for Clarity, Poured Without Rush.
        </h1>

        <div className="editorial-split" style={{ marginBottom: '4rem' }}>
          <div className="editorial-media">
            <img src="/images/craft.jpg" alt="Solis Roastery pour over coffee" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.85rem', margin: '0 0 1rem' }}>Direct-Trade Micro-Lots</h2>
            <p style={{ color: 'var(--mocha)', marginBottom: '1rem' }}>
              Founded by roasters and pastry makers who fell in love with Scandinavian coffee
              culture, Solis Roastery partners directly with high-elevation family farms in
              Yirgacheffe, Huila, and Antigua.
            </p>
            <p style={{ color: 'var(--mocha)', marginBottom: '1.5rem' }}>
              Every harvest is cupped weekly and roasted on our 12 kg cast-iron drum roaster to
              bring out delicate stone fruit, bergamot, and caramel notes.
            </p>
            <Link href="/menu" className="btn btn-primary btn-md">
              Explore Seasonal Coffees
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
