import PageHeader from '../components/ui/PageHeader.jsx';
import ContactForm from '../components/ui/ContactForm.jsx';
import Icon from '../components/ui/Icon.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  return (
    <>
      <PageHeader tag="// 08 · Contact" title="Let's" accent="build." lead="Have a project or a job opening? Send a message." />
      <div className="grid g2">
        <ContactForm />
        <div className="card dark">
          <h3>Find me</h3>
          <div className="row">
            <Icon d="M4 4h16v16H4zM4 8l8 6 8-6" />
            <div><small>EMAIL</small><span>{profile.email}</span></div>
          </div>
          <div className="row">
            <Icon>
              <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </Icon>
            <div><small>LOCATION</small>{profile.location}</div>
          </div>
          <div className="row">
            <Icon d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.700 11.700 0 0 0-6.200 0C6.600 2.100 5.600 2.400 5.600 2.400a4.500 4.500 0 0 0-.1 3.300A4.800 4.800 0 0 0 4.200 9c0 4.800 3 5.900 5.800 6.200a3 3 0 0 0-.8 2.300V21" />
            <div>
              <small>GITHUB</small>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github.replace('https://', '')}</a>
            </div>
          </div>
          <div className="row">
            <Icon>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </Icon>
            <div><small>RESPONSE TIME</small>Usually within a day</div>
          </div>
        </div>
      </div>
    </>
  );
}
