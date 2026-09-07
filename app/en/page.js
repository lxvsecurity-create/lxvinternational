import HomePage from '@/components/pages/HomePage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('en', 'home')

const Page = () => <HomePage lang="en" />

export default Page
