import CompanyPage from '@/components/pages/CompanyPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'company')
const Page = () => <CompanyPage lang="de" />
export default Page
