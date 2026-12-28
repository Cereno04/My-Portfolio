import PageHeader from '../components/ui/PageHeader.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';
import IconCard from '../components/ui/IconCard.jsx';
import CtaBanner from '../components/ui/CtaBanner.jsx';
import { facts, story, values } from '../data/about.js';
import { profile } from '../data/profile.js';

export default function About() {
  return (
    <>
      <PageHeader tag="// 01 · About" title="Who is" accent="Marlon." lead="A developer who cares about how things look and how they work." />
      <div className="about">
        <div className="avatar">{profile.initials}<small>REPLACE WITH YOUR PHOTO</small></div>
        <div>
          <p>I'm a full-stack developer based in Cebu City, Philippines. I build clean, fast and responsive websites and web apps — from pixel-perfect interfaces to the backend that powers them.</p>
          <p>Right now I work as a Web Developer, building sites with WordPress and Bricks Builder using PHP, HTML and CSS. On my own time I build with React, Laravel, Firebase, Tailwind CSS and Flutter.</p>
          <p>I have a strong interest in UI/UX — I like turning ideas into interfaces that feel good to use.</p>
          <div className="facts">
            {facts.map(([label, value]) => (
              <div key={label}><small>{label}</small>{value}</div>
            ))}
          </div>
        </div>
      </div>

      <SectionHeading eyebrow="// MY STORY" title="From classroom to code." />
      <div className="grid g2">
        {story.map((item) => <InfoCard key={item.label} {...item} />)}
      </div>

      <SectionHeading eyebrow="// HOW I WORK" title="What I care about." />
      <div className="grid g3">
        {values.map((item) => <IconCard key={item.title} {...item} />)}
      </div>

      <CtaBanner title="Want to work together?" text="I'm open to full-time roles, freelance projects and collaborations." action="Say hello →" />
    </>
  );
}
