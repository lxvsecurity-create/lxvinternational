import CompanyPage from '@/components/pages/CompanyPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'company')
const Page = () => <CompanyPage lang="en" />
export default Page
