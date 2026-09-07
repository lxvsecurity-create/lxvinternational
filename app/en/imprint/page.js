import ImprintPage from '@/components/pages/ImprintPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'imprint')
const Page = () => <ImprintPage lang="en" />
export default Page
