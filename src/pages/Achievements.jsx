import PageHeader from '../components/ui/PageHeader.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';
import Icon from '../components/ui/Icon.jsx';

const achievements = [
  { featured: true, icon: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3', label: 'AWARD', title: 'Best Capstone of the Year', text: 'Recognized for the Laundry Management System, a complete web system built from idea to launch.' },
  { icon: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5', label: 'DEGREE', title: 'BSIT Graduate', text: 'Bachelor of Science in Information Technology.' },
  { icon: 'M3 7h18v13H3zM8 7V4h8v3', label: 'CAREER', title: 'Professional Web Developer', text: 'Building live business websites with WordPress and Bricks Builder.' },
];

export default function Achievements() {
  return (
    <>
      <PageHeader tag="// Achievements" title="Wins &" accent="milestones." lead="Recognition and milestones along the way. Add your own certificates and awards below." />
      <div className="grid g3">
        {achievements.map((a) => (
          <div key={a.title} className={a.featured ? 'card dark' : 'card'}>
            <div className="ic" style={a.featured ? { background: 'var(--yellow)' } : undefined}>
              <Icon d={a.icon} style={a.featured ? { stroke: 'var(--ink)' } : undefined} />
            </div>
            <span className="mono">{a.label}</span>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </div>
        ))}
      </div>

      <SectionHeading eyebrow="// CERTIFICATES" title="Certifications & training." />
      <div className="grid g3">
        {[1, 2, 3].map((n) => (
          <InfoCard key={n} label="PLACEHOLDER · YEAR" title="Certificate name" text="Issuer or platform. Replace with a real certificate or seminar you attended." />
        ))}
      </div>
    </>
  );
}
