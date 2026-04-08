import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'

import React from 'react'

export const RenderBlocks = ({ blocks }: { blocks: any[] }) => {
  if (!blocks) return null

  return (
    <>
      {blocks.map((block, i) => {
        switch (block.blockType) {
          case 'hero':
            return (
              <section key={i}>
                <h1>{block.heading}</h1>
                <p>{block.subheading}</p>
              </section>
            )



case 'richText':
  return (
    <div key={i}>
      <PayloadRichText data={block.content} />
    </div>
  )

          case 'html':
            return (
              <div
                key={i}
                dangerouslySetInnerHTML={{ __html: block.html }}
              />
            )

          case 'markdown':
            return (
              <pre key={i}>{block.content}</pre>
            )

          case 'diagram':
            return (
              <pre key={i}>{block.code}</pre>
            )

          default:
            return null
        }
      })}
    </>
  )
}