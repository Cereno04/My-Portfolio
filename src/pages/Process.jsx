import PageHeader from '../components/ui/PageHeader.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';

const steps = [
  { title: 'Discover', text: 'We talk about your goals, audience and needs so I understand exactly what you want to build.' },
  { title: 'Plan & design', text: 'I outline the pages, features and layout, then design the look and feel before writing code.' },
  { title: 'Build', text: 'I develop the site or app with clean, responsive code and show progress along the way.' },
  { title: 'Test & refine', text: 'I check it on different devices and browsers, fix bugs and apply your feedback.' },
  { title: 'Launch', text: 'I deploy your project and make sure everything works in the real world.' },
  { title: 'Support', text: 'I stay available for updates, fixes and improvements after launch.' },
];

export default function Process() {
  return (
    <>
      <PageHeader tag="// Process" title="How I" accent="work." lead="A simple, clear workflow from first message to launch." />
      <div className="steps">
        {steps.map((s) => <InfoCard key={s.title} {...s} />)}
      </div>
    </>
  );
}
