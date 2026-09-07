import FounderPage from '@/components/pages/FounderPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'founder')
const Page = () => <FounderPage lang="de" />
export default Page
