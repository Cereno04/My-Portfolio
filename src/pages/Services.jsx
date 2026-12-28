import PageHeader from '../components/ui/PageHeader.jsx';
import IconCard from '../components/ui/IconCard.jsx';
import { services } from '../data/services.js';

export default function Services() {
  return (
    <>
      <PageHeader tag="// 06 · Services" title="How I can" accent="help." lead="From a simple business site to a full web application." />
      <div className="grid g3">
        {services.map((s) => <IconCard key={s.title} {...s} />)}
      </div>
    </>
  );
}
