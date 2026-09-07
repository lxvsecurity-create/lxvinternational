import FounderPage from '@/components/pages/FounderPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'founder')
const Page = () => <FounderPage lang="en" />
export default Page
