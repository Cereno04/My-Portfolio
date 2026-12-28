import PageHeader from '../components/ui/PageHeader.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import SkillBars from '../components/ui/SkillBars.jsx';
import IconCard from '../components/ui/IconCard.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';
import { stackGroups } from '../data/stack.js';

const inAction = [
  { icon: 'M3 3h18v18H3zM3 9h18M9 21V9', title: 'Modern interfaces', text: 'Responsive, component-based UIs with React and Tailwind CSS, with a focus on clean layouts and smooth interactions.', tags: ['React', 'Tailwind', 'JavaScript'] },
  { icon: 'M4 6h16v4H4zM4 14h16v4H4z', title: 'Full-stack apps', text: 'Web apps with authentication, databases and dashboards, using Laravel or Firebase as the backend.', tags: ['Laravel', 'Firebase', 'MySQL'] },
  { icon: 'M12 2l9 5v10l-9 5-9-5V7z', title: 'Business websites', text: 'Fast, custom WordPress sites built visually with Bricks Builder and extended with PHP and CSS when needed.', tags: ['WordPress', 'Bricks', 'PHP'] },
];

const tools = ['VS Code', 'Git', 'GitHub', 'Figma', 'Chrome DevTools', 'Postman', 'npm', 'Composer', 'XAMPP', 'Vite'];

export default function Stack({ active }) {
  return (
    <>
      <PageHeader tag="// 02 · Stack" title="My" accent="toolkit." lead="Technologies I use to design, build and ship." />
      <div className="grid g2">
        {stackGroups.map((group) => <SkillBars key={group.title} {...group} active={active} />)}
      </div>

      <SectionHeading eyebrow="// WHAT I BUILD WITH IT" title="My stack in action." />
      <div className="grid g3">
        {inAction.map((item) => <IconCard key={item.title} {...item} />)}
      </div>

      <SectionHeading eyebrow="// TOOLS & WORKFLOW" title="Tools I work with." />
      <InfoCard label="EDIT THIS LIST TO MATCH YOUR REAL TOOLS" tags={tools} />

      <SectionHeading eyebrow="// ALWAYS LEARNING" title="Currently leveling up." />
      <div className="grid g2">
        <InfoCard dark label="DEEPENING" title="React & Laravel" text="Building bigger, cleaner full-stack projects and improving structure, performance and code quality." />
        <InfoCard dark label="EXPLORING" title="UI/UX & Flutter" text="Sharpening my design eye and growing my mobile development skills." />
      </div>
    </>
  );
}
