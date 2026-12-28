import { useState } from 'react';
import PageHeader from '../components/ui/PageHeader.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import InfoCard from '../components/ui/InfoCard.jsx';
import ProjectCard from '../components/ui/ProjectCard.jsx';
import Pills from '../components/ui/Pills.jsx';
import CtaBanner from '../components/ui/CtaBanner.jsx';
import { projects } from '../data/projects.js';

// ---------- Page content ----------

const categories = ['All', ...new Set(projects.map((project) => project.category))];

const techStack = ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'];

const caseStudy = [
  {
    label: 'THE PROBLEM',
    text: 'Manual record keeping made it hard to track orders, payments and pickup status.',
  },
  {
    label: 'THE SOLUTION',
    text: 'A web app where staff log orders, update status and look up customers quickly.',
  },
  {
    label: 'MY ROLE',
    text: 'Full-stack developer: planning, UI design, backend and database.',
  },
  {
    label: 'RESULT',
    text: 'Recognized as Best Capstone of the Year.',
  },
];

const features = [
  {
    title: 'Order tracking',
    text: 'Create orders and follow each one from drop-off to pickup.',
  },
  {
    title: 'Customer records',
    text: 'Keep customer details and order history in one place.',
  },
  {
    title: 'Admin dashboard',
    text: 'An overview of orders and activity for the business owner.',
  },
];

const steps = [
  {
    label: '01',
    title: 'Plan',
    text: 'Understand the problem, list the features and sketch the layout.',
  },
  {
    label: '02',
    title: 'Design & build',
    text: 'Design the UI, then build the frontend and backend together.',
  },
  {
    label: '03',
    title: 'Test & ship',
    text: 'Test on real devices, fix issues and launch.',
  },
];

const badgeStyle = {
  position: 'static',
  display: 'inline-block',
  marginBottom: 14,
};

// ---------- Page ----------

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const visibleProjects = projects.filter(
    (project) => filter === 'All' || project.category === filter
  );

  return (
    <>
      <PageHeader
        tag="// 05 · Projects"
        title="Selected"
        accent="work."
        lead="Things I've built, from award-winning capstone to client websites."
      />

      {/* Featured project */}
      <div className="card dark case">
        <div>
          <span className="badge" style={badgeStyle}>
            AWARD WINNER · BEST CAPSTONE OF THE YEAR
          </span>
          <h3 style={{ fontSize: 30 }}>Laundry Management System</h3>
          <p>
            A web system that helps a laundry business handle customers, orders and
            laundry status in one place, replacing manual paperwork.
          </p>
          <Pills items={techStack} />
        </div>

        <div className="case-info">
          {caseStudy.map((item) => (
            <div key={item.label}>
              <small>{item.label}</small>
              {item.text}
            </div>
          ))}
        </div>
      </div>

      {/* Key features */}
      <div className="grid g3" style={{ marginTop: 18 }}>
        {features.map((feature) => (
          <InfoCard
            key={feature.title}
            label="KEY FEATURE · EDIT TO MATCH"
            title={feature.title}
            text={feature.text}
          />
        ))}
      </div>

      {/* All projects with filter buttons */}
      <SectionHeading eyebrow="// ALL PROJECTS" title="Browse by type." />

      <div className="filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={category === filter ? 'on' : undefined}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid g3">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>

      {/* Process */}
      <SectionHeading
        eyebrow="// WHAT'S BEHIND THEM"
        title="How my projects come together."
      />

      <div className="grid g3">
        {steps.map((step) => (
          <InfoCard
            key={step.label}
            label={step.label}
            title={step.title}
            text={step.text}
          />
        ))}
      </div>

      <CtaBanner
        title="Want something like this built?"
        text="I'm open to freelance projects and full-time roles."
        action="Start a project →"
      />
    </>
  );
}