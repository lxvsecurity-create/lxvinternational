import IndustriesPage from '@/components/pages/IndustriesPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'industries')
const Page = () => <IndustriesPage lang="en" />
export default Page
