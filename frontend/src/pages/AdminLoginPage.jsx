import { ArrowLeft, ArrowRight, LockKeyhole } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { signIn, getAccessToken } from '../services/auth.js'
import './admin.css'

function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  if (getAccessToken()) {
    return <Navigate replace to="/admin" />
  }

  async function onSubmit(credentials) {
    setErrorMessage('')
    setIsSubmitting(true)
    try {
      await signIn(credentials)
      const destination = location.state?.from?.pathname || '/admin'
      navigate(destination, { replace: true })
    } catch (error) {
      if (error.response?.status === 401) {
        setErrorMessage('That username and password combination was not accepted.')
      } else if (error.response) {
        setErrorMessage('The staff sign-in service returned an error. Check the API and database, then try again.')
      } else {
        setErrorMessage(
          'The staff sign-in service could not be reached. Start the Django API and check its database configuration.',
        )
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="staff-login">
      <div aria-hidden="true" className="staff-login-image">
        <img alt="" src="/images/hotel-exterior.png" />
        <div className="staff-login-image-shade" />
        <div className="staff-login-brand">
          <span className="eyebrow eyebrow--light">Velvet &amp; Stone Hotel</span>
          <p>Every thoughtful stay begins with a thoughtful team.</p>
        </div>
      </div>
      <section aria-labelledby="staff-login-heading" className="staff-login-panel">
        <Link aria-label="Return to the guest website" className="staff-back-link" to="/">
          <ArrowLeft aria-hidden="true" size={15} /> Guest website
        </Link>
        <div className="staff-login-content">
          <img alt="" className="staff-login-logo" src="/images/velvet-stone-logo.png" />
          <span className="eyebrow">The team workspace</span>
          <h1 className="display-title" id="staff-login-heading">Welcome back.</h1>
          <p className="staff-login-intro">Sign in with your hotel staff account to access operations.</p>
          <form className="staff-login-form" onSubmit={handleSubmit(onSubmit)}>
            <label className="staff-field">
              <span>Username</span>
              <input
                autoComplete="username"
                autoFocus
                {...register('username', { required: 'Enter your staff username.' })}
              />
              {errors.username && <span className="staff-field-error">{errors.username.message}</span>}
            </label>
            <label className="staff-field">
              <span>Password</span>
              <input
                autoComplete="current-password"
                type="password"
                {...register('password', { required: 'Enter your password.' })}
              />
              {errors.password && <span className="staff-field-error">{errors.password.message}</span>}
            </label>
            {errorMessage && (
              <p aria-live="polite" className="staff-login-error" role="alert">
                {errorMessage}
              </p>
            )}
            <button className="button button--dark staff-login-button" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Signing in…' : 'Sign in securely'}
              {isSubmitting ? <LockKeyhole aria-hidden="true" size={15} /> : <ArrowRight aria-hidden="true" size={15} />}
            </button>
          </form>
          <p className="staff-login-footnote">
            Access is managed by your hotel administrator. Public guest reservations are not available here.
          </p>
        </div>
        <span className="staff-login-bottom">VELVET &amp; STONE · STAFF PORTAL</span>
      </section>
    </main>
  )
}

export default AdminLoginPage
