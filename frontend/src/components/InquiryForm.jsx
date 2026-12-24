import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

export default function InquiryForm({ compact = false }) {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  function onSubmit() {
    setSubmitted(true)
    reset()
  }

  return (
    <form className={`inquiry-form${compact ? ' inquiry-form--compact' : ''}`} onSubmit={handleSubmit(onSubmit)}>
      {submitted && (
        <div aria-live="polite" className="form-notice" role="status">
          <CheckCircle2 aria-hidden="true" size={18} />
          <span>Your details were not sent. Online enquiries are not connected yet; please contact the hotel directly.</span>
        </div>
      )}
      <label className="form-field">
        <span>Your name</span>
        <input
          autoComplete="name"
          placeholder="Name"
          {...register('name', { required: 'Please enter your name.' })}
        />
        {errors.name && <span className="field-error">{errors.name.message}</span>}
      </label>
      <label className="form-field">
        <span>Email address</span>
        <input
          autoComplete="email"
          placeholder="you@example.com"
          type="email"
          {...register('email', {
            required: 'Please enter your email.',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
          })}
        />
        {errors.email && <span className="field-error">{errors.email.message}</span>}
      </label>
      {!compact && (
        <label className="form-field">
          <span>How can we help?</span>
          <textarea
            placeholder="Tell us a little about your plans"
            rows={5}
            {...register('message', { required: 'Please add a message.' })}
          />
          {errors.message && <span className="field-error">{errors.message.message}</span>}
        </label>
      )}
      <button className="button button--dark" type="submit">
        {compact ? 'Continue with enquiry' : 'Prepare enquiry'} <span aria-hidden="true">↗</span>
      </button>
      <p className="form-disclaimer">
        This form is a preview only. Nothing is transmitted or stored.
      </p>
    </form>
  )
}
