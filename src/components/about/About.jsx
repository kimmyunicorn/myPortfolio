import Reveal from '../ui/Reveal.jsx';
import IdCard from './IdCard.jsx';
import './about.css';

// Copy is written in Kimberly's voice from the background she provided — edit freely.
const lab = [
  'robotics',
  'computer vision',
  'artificial intelligence',
  'autonomous systems',
  'embedded systems',
  'software engineering',
  'human–robot interaction',
  'aerospace and space robotics',
];
const life = ['acting', 'singing', 'guitar', 'piano', 'making videos', 'storytelling', 'travel', 'content creation'];

const education = [
  { school: 'new york university', detail: 'master’s in mechatronics and robotics', status: 'in progress' },
  {
    school: 'uc santa cruz',
    detail: 'robotics engineering and computer engineering, minor in electrical engineering',
    status: 'undergraduate',
  },
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap">
        <header className="section__head">
          <h2 id="about-title" className="section__title">
            about me
          </h2>
        </header>

        <div className="about__grid">
          <div className="about__lead">
            <Reveal as="p" className="about__statement">
              i like the moment code leaves the screen and starts moving something real.
            </Reveal>
            <Reveal delay={120}>
              <IdCard />
            </Reveal>
          </div>

          <div className="about__body">
            <Reveal as="p">
              I’m Kimberly, a robotics and software engineer in New York. I studied Robotics Engineering and Computer
              Engineering at UC Santa Cruz, with a minor in Electrical Engineering, and I’m now working toward a
              Master’s in Mechatronics and Robotics at NYU.
            </Reveal>
            <Reveal as="p" delay={80}>
              Most of my work sits where software meets hardware: autonomous robots, an underwater ROV, machine
              learning pipelines, real-time interfaces and embedded control. What draws me in most is perception, the
              part of a robot that lets it understand its surroundings, reason about them and act. Long term, I want to
              bring that work into advanced robotics and aerospace.
            </Reveal>
            <Reveal as="p" delay={160}>
              I also have a big creative side. I act, sing, play guitar and piano, make videos and travel whenever I
              can. Building a robot and putting on a performance feel like the same instinct to me: make something, try
              it, refine it, and bring it to life in front of people. I’m happiest on projects that are a little too
              ambitious.
            </Reveal>

            <dl className="about__edu">
              {education.map((e) => (
                <div key={e.school}>
                  <dt>{e.school}</dt>
                  <dd>
                    {e.detail} <span className="pill">{e.status}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="about__shelves">
          <Reveal className="about__shelf">
            <h3>in the lab</h3>
            <ul className="tags">
              {lab.map((x) => (
                <li className="tag" key={x}>
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="about__shelf about__shelf--pink" delay={100}>
            <h3>off the clock</h3>
            <ul className="tags">
              {life.map((x) => (
                <li className="tag" key={x}>
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <p className="about__ps">
          p.s. I also actually really want to be an actress, so if you have any connections, please let me know. I’d
          love to audition! :)
        </p>
      </div>
    </section>
  );
}
