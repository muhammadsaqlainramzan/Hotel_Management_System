import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import InquiryForm from '../components/InquiryForm.jsx'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

function ContactPage() {
  return (
    <>
      <PageHero
        description="A question, a special occasion, or simply a feeling that it's time for a change of scene. We'd love to hear from you."
        eyebrow="A note starts everything"
        image="/images/editorial-interior.jpg"
        imageAlt="Illustrative hospitality moodboard image"
        title={<>We’re all<br />ears.</>}
      />
      <section className="contact-section page-section">
        <div className="contact-details">
          <SectionHeading
            align="left"
            description="We're getting the details in order. Our location and direct contact information will be added here once confirmed."
            eyebrow="A warm hello"
            title="Stay in touch."
          />
          <div className="contact-detail-list">
            <div className="contact-detail">
              <span className="contact-icon"><MapPin size={18} /></span>
              <div><span>Find us</span><p>Hotel address coming soon</p></div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon"><Phone size={18} /></span>
              <div><span>Give us a ring</span><p>Hotel phone number coming soon</p></div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon"><Mail size={18} /></span>
              <div><span>Drop us a line</span><p>Hotel email address coming soon</p></div>
            </div>
            <div className="contact-detail">
              <span className="contact-icon"><Clock3 size={18} /></span>
              <div><span>When to reach us</span><p>Guest services hours to be confirmed</p></div>
            </div>
          </div>
          <div className="contact-map-placeholder">
            <MapPin aria-hidden="true" size={20} />
            <span>Map will appear when the hotel address is confirmed.</span>
          </div>
          <p className="whatsapp-note"><MessageCircle size={15} /> WhatsApp contact will be added if the hotel enables it.</p>
        </div>
        <div className="contact-form-panel">
          <SectionHeading
            align="left"
            description="Share a little of what you have in mind."
            eyebrow="Leave us a note"
            title="How can we help?"
          />
          <InquiryForm />
        </div>
      </section>
    </>
  )
}

export default ContactPage
