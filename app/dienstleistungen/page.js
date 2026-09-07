import ServicesPage from '@/components/pages/ServicesPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'services')
const Page = () => <ServicesPage lang="de" />
export default Page
