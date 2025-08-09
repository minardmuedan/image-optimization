'use server'

import sharp from 'sharp'

export default async function generateImageSizes(file: File, widths: number[]) {
  const buffer = Buffer.from(await file.arrayBuffer())

  const results = await Promise.all(
    widths.map(async (w) => {
      const resized = await sharp(buffer).resize(Number(w)).toBuffer()
      return {
        width: w,
        data: resized.toString('base64'),
      }
    })
  )

  return results
}
