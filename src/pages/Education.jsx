import PageHeader from '../components/ui/PageHeader.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Timeline from '../components/ui/Timeline.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';
import { education } from '../data/timeline.jsx';

const coursework = ['Programming', 'Web Systems', 'Database Management', 'Software Engineering', 'Networking', 'Human-Computer Interaction'];

export default function Education() {
  return (
    <>
      <PageHeader tag="// 03 · Education" title="Where I" accent="learned." lead="The foundation behind the code." />
      <Timeline items={education} />

      <SectionHeading eyebrow="// HIGHLIGHTS" title="Academic highlights." />
      <div className="grid g2">
        <InfoCard dark label="AWARD" title="Best Capstone of the Year 🏆" text="My Laundry Management System was recognized as the best capstone project of the year." />
        <InfoCard label="RELEVANT COURSEWORK · EDIT TO MATCH YOURS" title="What I studied" tags={coursework} />
      </div>
    </>
  );
}
