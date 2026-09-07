import { notFound } from 'next/navigation'
import ServicePage from '@/components/pages/ServicePage'
import { getService } from '@/lib/content'
import { buildMetadata, serviceSlugsFor } from '@/lib/seo'

export const generateStaticParams = () => serviceSlugsFor('de')

export async function generateMetadata({ params }) {
  const { slug } = await params
  const s = getService('de', slug)
  if (!s) return {}
  return buildMetadata('de', 'service', { slug: s.slug, title: s.seoTitle, description: s.seoDescription, image: s.image })
}

const Page = async ({ params }) => {
  const { slug } = await params
  const s = getService('de', slug)
  if (!s) notFound()
  return <ServicePage lang="de" service={s} />
}

export default Page
