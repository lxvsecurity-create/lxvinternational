import ContactPage from '@/components/pages/ContactPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'contact')
const Page = () => <ContactPage lang="en" />
export default Page
