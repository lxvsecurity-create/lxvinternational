import CareersPage from '@/components/pages/CareersPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'careers')
const Page = () => <CareersPage lang="de" />
export default Page
