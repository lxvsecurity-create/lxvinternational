import HomePage from '@/components/pages/HomePage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('de', 'home')

const App = () => <HomePage lang="de" />

export default App
