import { portrait, srcSet, asset } from '../../config/assets.js';
import { SakuraOutline } from '../sakura/Sakura.jsx';

// A playful "engineer license" ID card — every field comes from Kimberly's real background.
const FIELDS = [
  ['name', 'kimberly camanero'],
  ['class', 'robotics + software engineer'],
  ['based in', 'new york city'],
  ['education', 'uc santa cruz · nyu (m.s. in progress)'],
  ['endorsements', 'computer vision, autonomy, embedded'],
  ['off duty', 'guitar, piano, singing, acting'],
];

export default function IdCard() {
  const opts = { local: portrait.local };
  return (
    <figure className="idcard" aria-label="Engineer license card for Kimberly Camanero">
      <header className="idcard__top">
        <span className="idcard__title">engineer license</span>
        <span className="pill">id kc-2026</span>
      </header>

      <div className="idcard__body">
        <div className="idcard__photo">
          <picture>
            {portrait.formats.map((f) => (
              <source key={f} type={`image/${f}`} srcSet={srcSet(portrait.key, [640], f, opts)} sizes="160px" />
            ))}
            <img src={asset(`${portrait.key}-640.webp`, opts)} width="640" height="852" alt="" loading="lazy" />
          </picture>
        </div>
        <dl className="idcard__fields">
          {FIELDS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figcaption className="idcard__sig">
        <span aria-hidden="true">kimberly camanero</span>
        <small>signature</small>
      </figcaption>

      <SakuraOutline size={54} className="idcard__bloom" />
    </figure>
  );
}
