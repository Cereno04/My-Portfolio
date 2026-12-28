import IconCard from '../components/ui/IconCard.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';
import Pills from '../components/ui/Pills.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import CtaBanner from '../components/ui/CtaBanner.jsx';
import { stats, marquee, whatIDo, quickLinks } from '../data/home.js';

export default function Home() {
  return (
    <>
      <div className="hero">
        <span className="mono">SYS://PORTFOLIO · ONLINE</span>
        <h1>HI, I'M<br />MARLON<b>.</b></h1>
        <div className="sub">Full-stack developer · UI/UX enthusiast</div>
        <div className="btns">
          <a className="btn p" href="#projects">View my projects →</a>
          <a className="btn g" href="#contact">Get in touch</a>
        </div>
        <div className="hero-foot">
          <span className="mono">SYS://CEREÑO.DEV — V1.0.0</span>
          <span className="mono">10°18′N · 123°54′E — CEBU CITY, PH</span>
        </div>
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat"><b>{s.value}</b><span>{s.label}</span></div>
        ))}
      </div>

      <div className="marq">
        <div className="marq-in">
          {/* Listed twice for a seamless loop */}
          {[...marquee, ...marquee].map((item, i) => <span key={i}>{item}</span>)}
        </div>
      </div>

      <SectionHeading eyebrow="// INTRO" title="A little about me." />
      <div className="grid g2">
        <div className="card">
          <p style={{ fontSize: 16, lineHeight: 1.8 }}>
            I'm Marlon, a full-stack developer from Cebu City. I build clean, fast and responsive websites and web apps, and I love turning ideas into interfaces that feel good to use. I'm a BSIT graduate working as a Web Developer today.
          </p>
          <div className="links">
            <a href="#about">MORE ABOUT ME →</a>
            <a href="#resume">VIEW RESUME →</a>
          </div>
        </div>
        <InfoCard dark label="OPEN TO" title="New opportunities" text="Full-time roles, freelance projects and collaborations." tags={['Full-time', 'Freelance', 'Collab']} />
      </div>

      <SectionHeading eyebrow="// WHAT I DO" title="Websites, apps & interfaces." />
      <div className="grid g3">
        {whatIDo.map((item) => <IconCard key={item.title} {...item} />)}
      </div>
      <div className="links" style={{ marginTop: 18 }}><a href="#services">SEE ALL SERVICES →</a></div>

      <SectionHeading eyebrow="// FEATURED PROJECT" title="Best Capstone of the Year." />
      <div className="card dark feat">
        <div>
          <span className="badge" style={{ position: 'static', display: 'inline-block', marginBottom: 14 }}>🏆 AWARD WINNER</span>
          <h3 style={{ fontSize: 26 }}>Laundry Management System</h3>
          <p>A complete web system for managing laundry orders, customers and status tracking. My capstone project, recognized as the best of the year.</p>
          <Pills items={['Laravel', 'PHP', 'MySQL']} />
          <div className="links"><a href="#projects">SEE ALL PROJECTS →</a></div>
        </div>
        <div className="feat-art">{'// LMS'}</div>
      </div>

      <SectionHeading eyebrow="// EXPLORE" title="Where to next?" />
      <div className="grid g3">
        {quickLinks.map((link, i) => (
          <a key={link.id} className="card" href={`#${link.id}`}>
            <span className="mono">0{i + 1}</span>
            <h3>{link.title}</h3>
            <p>{link.text}</p>
          </a>
        ))}
      </div>

      <CtaBanner title="Have a project in mind?" text="Let's build something great together." action="Get in touch →" />
    </>
  );
}
