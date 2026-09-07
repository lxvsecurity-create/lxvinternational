import { notFound } from 'next/navigation'
import ServicePage from '@/components/pages/ServicePage'
import { getService } from '@/lib/content'
import { buildMetadata, serviceSlugsFor } from '@/lib/seo'

export const generateStaticParams = () => serviceSlugsFor('en')

export async function generateMetadata({ params }) {
  const { slug } = await params
  const s = getService('en', slug)
  if (!s) return {}
  return buildMetadata('en', 'service', { slug: s.slug, title: s.seoTitle, description: s.seoDescription, image: s.image })
}

const Page = async ({ params }) => {
  const { slug } = await params
  const s = getService('en', slug)
  if (!s) notFound()
  return <ServicePage lang="en" service={s} />
}

export default Page
