export default function ContactForm() {
  return (
    <form className="contact-form">
      <label>
        Name
        <input type="text" name="name" placeholder="Your name" />
      </label>
      <label>
        Phone or email
        <input type="text" name="contact" placeholder="How should we reach you?" />
      </label>
      <label>
        Request
        <textarea name="message" rows="4" placeholder="Tell us what you need" />
      </label>
      <button type="submit">Send inquiry</button>
    </form>
  );
}
