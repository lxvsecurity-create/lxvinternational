import AcademyPage from '@/components/pages/AcademyPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'academy')
const Page = () => <AcademyPage lang="en" />
export default Page
