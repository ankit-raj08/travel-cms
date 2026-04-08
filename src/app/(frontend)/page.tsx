import { getPayload } from 'payload'
import config from '@payload-config'
import { RenderBlocks } from './components/RenderBlocks'

export default async function Page() {
  const payload = await getPayload({ config })

  const pages = await payload.find({
    collection: 'pages',
  })

  const page = pages.docs?.[0]

  if (!page) {
    return <div>No page found</div>
  }

  return (
    <main>
      <RenderBlocks blocks={page.layout || []} />
    </main>
  )
} 