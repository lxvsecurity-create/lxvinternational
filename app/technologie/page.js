import TechnologyPage from '@/components/pages/TechnologyPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'technology')
const Page = () => <TechnologyPage lang="de" />
export default Page
