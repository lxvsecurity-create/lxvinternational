import ServicesPage from '@/components/pages/ServicesPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'services')
const Page = () => <ServicesPage lang="en" />
export default Page
