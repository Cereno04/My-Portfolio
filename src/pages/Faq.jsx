import PageHeader from '../components/ui/PageHeader.jsx';
import { faqs } from '../data/faqs.js';

export default function Faq() {
  return (
    <>
      <PageHeader tag="// FAQ" title="Common" accent="questions." lead="Quick answers before we talk." />
      <div className="faq">
        {faqs.map(([question, answer], i) => (
          <details key={question} open={i === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
