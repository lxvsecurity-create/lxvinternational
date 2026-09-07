import ContactPage from '@/components/pages/ContactPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'contact')
const Page = () => <ContactPage lang="de" />
export default Page
