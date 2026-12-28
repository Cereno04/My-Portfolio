import { profile } from '../../data/profile.js';

/** Opens the visitor's email app with the message filled in. */
export default function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('msg')}\n\n${data.get('email')}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <label>Name<input name="name" required placeholder="Your name" /></label>
      <label>Email<input name="email" type="email" required placeholder="you@email.com" /></label>
      <label>Message<textarea name="msg" required placeholder="Tell me about your project..." /></label>
      <button type="submit">Send message →</button>
    </form>
  );
}
