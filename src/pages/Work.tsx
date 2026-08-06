import { Work } from '../sections/Work'
import { Leadership } from '../sections/Leadership'
import { PageTransition } from '../components/PageTransition'

export function WorkPage() {
  return (
    <PageTransition variant="work">
      <Work />
      <Leadership />
    </PageTransition>
  )
}

export default WorkPage
