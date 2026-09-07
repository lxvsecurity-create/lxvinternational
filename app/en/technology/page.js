import TechnologyPage from '@/components/pages/TechnologyPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'technology')
const Page = () => <TechnologyPage lang="en" />
export default Page
