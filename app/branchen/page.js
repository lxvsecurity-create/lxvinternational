import IndustriesPage from '@/components/pages/IndustriesPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'industries')
const Page = () => <IndustriesPage lang="de" />
export default Page
