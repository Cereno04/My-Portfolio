import PageHeader from '../components/ui/PageHeader.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';
import { testimonials } from '../data/testimonials.js';

export default function Testimonials() {
  return (
    <>
      <PageHeader tag="// 07 · Testimonials" title="Kind" accent="words." lead="Add real feedback from clients, teachers or teammates here." />
      <div className="grid g3">
        {testimonials.map((t) => (
          <InfoCard key={t.id} dark label={t.label} text={t.quote} tags={[t.author]} />
        ))}
      </div>
      <div className="note">NOTE: These are empty slots on purpose. Only publish testimonials from real people who agreed to be quoted.</div>
    </>
  );
}
