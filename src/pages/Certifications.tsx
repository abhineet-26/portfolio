import { Certifications } from '../sections/Certifications'
import { PageTransition } from '../components/PageTransition'

export function CertificationsPage() {
  return (
    <PageTransition variant="certifications">
      <Certifications />
    </PageTransition>
  )
}

export default CertificationsPage
