import { Contact } from '../sections/Contact'
import { PageTransition } from '../components/PageTransition'

export function ContactPage() {
  return (
    <PageTransition variant="contact">
      <Contact />
    </PageTransition>
  )
}

export default ContactPage
