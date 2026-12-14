import { ValidationError, useForm } from '@formspree/react'
import { useState } from 'react'
import { contactOptions } from './description'

const formId = 'xpprdygj'

export function ContactForm({ inquiry }: { inquiry?: string }) {
  const [option, setOption] = useState(() => contactOptions.find(({ id }) => id === inquiry) ?? contactOptions[0])
  const [state, handleSubmit, reset] = useForm(formId)

  if (state.succeeded) {
    return <div className="contact-form contact-success">
      <div role="status"><h2>Message sent</h2><p>Thanks for reaching out.</p></div>
      <button className="button" type="button" onClick={reset}>Send another message</button>
    </div>
  }

  return <form className="contact-form" onSubmit={handleSubmit} aria-busy={state.submitting}>
    <input type="hidden" name="subject" value={option.subject} />
    <fieldset>
      <legend>I’m reaching out as a</legend>
      <div className="inquiry-options">
        {contactOptions.map((choice) => <label key={choice.id}>
          <input type="radio" name="inquiry" value={choice.id} checked={choice.id === option.id} onChange={() => setOption(choice)} />
          <span>{choice.label}</span>
        </label>)}
      </div>
    </fieldset>
    <div className="contact-fields">
      <label>Full name<input name="name" autoComplete="name" required maxLength={100} /><ValidationError field="name" errors={state.errors} /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /><ValidationError field="email" errors={state.errors} /></label>
      <label>Company (optional)<input name="organization" autoComplete="organization" maxLength={120} /><ValidationError field="organization" errors={state.errors} /></label>
      <label>Company website (optional)<input name="website" type="url" autoComplete="url" placeholder="https://example.com" maxLength={300} /><ValidationError field="website" errors={state.errors} /></label>
      <label className="contact-message">{option.topic}<input name="topic" placeholder={option.placeholder} required maxLength={120} /><ValidationError field="topic" errors={state.errors} /></label>
      <label className="contact-message">Message<textarea name="message" rows={5} required maxLength={1500} placeholder={option.text} /><ValidationError field="message" errors={state.errors} /></label>
    </div>
    <div className="contact-form-actions">
      <button className="button" type="submit" disabled={state.submitting}>{state.submitting ? 'Sending…' : 'Let’s talk'}</button>
      {state.errors && <div className="contact-error" role="alert">
        <p>Your message wasn’t sent. Check the form and try again.</p>
        <ValidationError errors={state.errors} />
      </div>}
    </div>
  </form>
}
