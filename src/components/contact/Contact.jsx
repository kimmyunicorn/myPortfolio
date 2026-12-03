import { socials } from '../../data/socials.js';
import { site } from '../../config/site.js';
import { useInView } from '../../hooks/motion.js';
import { SakuraOutline } from '../sakura/Sakura.jsx';
import SocialIcon from '../ui/SocialIcon.jsx';
import './contact.css';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const year = new Date().getFullYear();

  return (
    <footer id="contact" ref={ref} className={`contact ${inView ? 'is-in' : ''}`} aria-labelledby="contact-title">
      <div className="wrap contact__inner">
        <SakuraOutline size={70} className="contact__bloom contact__bloom--1 sway" />
        <SakuraOutline size={46} className="contact__bloom contact__bloom--2 sway" style={{ '--sway-delay': '-2s' }} />

        <h2 id="contact-title" className="script-title contact__title">
          Let’s build something extraordinary
        </h2>
        <p className="contact__lead">
          I’m always glad to talk about robotics, perception, and ambitious projects that need someone who can work
          across software and hardware.
        </p>

        <ul className="contact__links">
          {socials.map((s) =>
            s.href ? (
              <li key={s.id}>
                <a
                  className="btn contact__btn"
                  href={s.href}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <SocialIcon id={s.id} />
                  {s.label}
                </a>
              </li>
            ) : null,
          )}
        </ul>

        {/* "Notice of appointment" slip */}
        <div className="notice">
          <p className="notice__head">Notice of appointment</p>
          <dl className="notice__fields">
            <div>
              <dt>Appointment</dt>
              <dd>Whenever you’re ready</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>New York City, or online</dd>
            </div>
            <div>
              <dt>Please bring</dt>
              <dd>Your most ambitious robot idea</dd>
            </div>
          </dl>
          <span className="pill notice__stamp" aria-hidden="true">
            Approved
          </span>
        </div>
      </div>

      <div className="contact__base">
        <div className="wrap contact__base-inner">
          <p>
            © {year} {site.name}
          </p>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
