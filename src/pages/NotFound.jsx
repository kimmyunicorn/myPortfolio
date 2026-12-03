import { Link } from '../lib/router.jsx';
import { SakuraOutline } from '../components/sakura/Sakura.jsx';

export default function NotFound() {
  return (
    <main id="main" className="section" style={{ minHeight: '70svh', display: 'grid', placeItems: 'center' }}>
      <div className="wrap" style={{ display: 'grid', gap: 'var(--s2)', justifyItems: 'center', textAlign: 'center' }}>
        <SakuraOutline size={72} className="sway" />
        <h1 className="script-title">This page drifted away</h1>
        <p style={{ color: 'var(--soft-on-dark)' }}>The link may be old, or the project may have moved.</p>
        <Link to="/" className="btn">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
