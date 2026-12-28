import PageHeader from '../components/ui/PageHeader.jsx';
import Timeline from '../components/ui/Timeline.jsx';
import { experience } from '../data/timeline.jsx';

export default function Experience() {
  return (
    <>
      <PageHeader tag="// 04 · Experience" title="What I've" accent="done." lead="Real work, real websites." />
      <Timeline items={experience} />
    </>
  );
}
