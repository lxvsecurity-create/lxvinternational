import ImprintPage from '@/components/pages/ImprintPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'imprint')
const Page = () => <ImprintPage lang="de" />
export default Page
