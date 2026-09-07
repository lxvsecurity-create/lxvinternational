import PrivacyPage from '@/components/pages/PrivacyPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'privacy')
const Page = () => <PrivacyPage lang="de" />
export default Page
