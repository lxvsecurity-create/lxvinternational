import PrivacyPage from '@/components/pages/PrivacyPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'privacy')
const Page = () => <PrivacyPage lang="en" />
export default Page
