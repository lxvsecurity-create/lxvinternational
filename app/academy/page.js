import AcademyPage from '@/components/pages/AcademyPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'academy')
const Page = () => <AcademyPage lang="de" />
export default Page
