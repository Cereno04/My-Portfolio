import PageHeader from '../components/ui/PageHeader.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';

const skills = ['React', 'Laravel', 'Firebase', 'PHP', 'Tailwind CSS', 'Flutter', 'WordPress', 'Bricks Builder'];

export default function Resume() {
  return (
    <>
      {/* The heading and button share a row, so PageHeader isn't used here */}
      <div className="tag">{'// Resume'}</div>
      <div className="res-top">
        <h1 className="h1">My <i>resume.</i></h1>
        {/* Put your PDF at public/resume.pdf */}
        <a className="btn navy" href="resume.pdf" download>Download CV ↓</a>
      </div>
      <p className="lead">A quick snapshot. Download the full version for details.</p>
      <div className="grid g2">
        <InfoCard label="PROFILE" title="Marlon Cereño" text="Full-stack developer based in Cebu City, Philippines. BSIT graduate with a strong interest in web development and UI/UX." />
        <InfoCard label="CURRENT ROLE" title="Web Developer" text="WordPress and Bricks Builder websites using PHP, HTML and CSS." />
        <InfoCard label="SKILLS" tags={skills} />
        <InfoCard dark label="EDUCATION & AWARDS" title="BSIT · Best Capstone of the Year" text="Laundry Management System capstone project." />
      </div>
    </>
  );
}
