'use client'

import { Input } from '@/components/ui/input'
import { encodeImageToBlurhash } from '@/lib/incode-blurhash'
import { ChangeEvent, useState } from 'react'
import GenerateSizes from './generate-sizes'

export default function ImageInput() {
  const [file, setFile] = useState<File>()
  const [isLoading, setIsLoading] = useState(false)
  const [imgUrl, setImgUrl] = useState<string>()
  const [image, setImage] = useState<HTMLImageElement>()
  const [blurHash, setBlurHash] = useState<string | null>(null)

  const handleInputOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFile(undefined)
    setImage(undefined)
    setImgUrl(undefined)
    setBlurHash(null)

    const fileInput = e.target.files?.[0]
    if (!fileInput) return
    setIsLoading(true)
    setFile(fileInput)

    const url = URL.createObjectURL(fileInput)
    setImgUrl(url)

    const img = new Image()

    img.onload = () => {
      setImage(img)
      setBlurHash(encodeImageToBlurhash(img))
      setIsLoading(false)
    }
    img.src = url
  }

  return (
    <>
      {file && (
        <div className='flex flex-col md:flex-row w-full gap-10 mb-5'>
          <div className='max-h-[75dvh] overflow-hidden'>
            <img src={imgUrl} className='md:w-[30dvw] max-w-[90dvw]' />
          </div>

          <div className='text-sm'>
            <p>
              {' '}
              <span className='text-muted-foreground'>size: </span> {file.size}
            </p>
            {isLoading && <p>loading...</p>}
            {blurHash && (
              <p>
                <span className='text-muted-foreground'>blurHash: </span>
                {blurHash}
              </p>
            )}
            {image?.width && (
              <p>
                <span className='text-muted-foreground'>width: </span>
                {image.width}
              </p>
            )}
            {image?.height && (
              <p>
                <span className='text-muted-foreground'>height: </span>
                {image.height}
              </p>
            )}
            {image && (
              <div className='mt-5'>
                <GenerateSizes image={image} file={file} />
              </div>
            )}
          </div>
        </div>
      )}
      <Input type='file' onChange={handleInputOnChange} className='max-w-2xl' />
    </>
  )
}
