import CareersPage from '@/components/pages/CareersPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'careers')
const Page = () => <CareersPage lang="en" />
export default Page
