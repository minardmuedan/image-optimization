import { FormEvent, useState } from 'react'
import { Button } from './ui/button'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog'
import { Input } from './ui/input'
import { Link2Icon, PlusIcon } from 'lucide-react'
import generateImageSizes from '@/lib/generate-sizes'

export default function GenerateSizes({ file, image }: { file: File; image: HTMLImageElement }) {
  const imageWidth = image.width
  const imageHeight = image.height
  const aspectRatio = imageWidth / imageHeight

  const [downloadUrl, setDownloadUrl] = useState('')
  const [sizes, setSizes] = useState([[imageWidth, imageHeight]])

  const handleSizeChange = ({ w, h, index }: { w?: number; h?: number; index: number }) => {
    const prevSizes = [...sizes]
    if (w !== undefined) prevSizes[index] = [w, Math.round(w / aspectRatio)]
    if (h !== undefined) prevSizes[index] = [Math.round(h * aspectRatio), h]
    setSizes(prevSizes)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const images = await generateImageSizes(
      file,
      sizes.map((size) => size[0])
    )
    images.forEach(({ width, data }) => {
      const blob = new Blob([Uint8Array.from(atob(data), (c) => c.charCodeAt(0))], { type: 'image/jpeg' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${width}.png`
      a.click()
      URL.revokeObjectURL(url)
    })
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Generate Sizes</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate More Sizes</DialogTitle>
          <DialogDescription>Input sizes and we will generate the image for you</DialogDescription>
        </DialogHeader>

        <div>
          <p>hello</p>
          <div className='w-full grid grid-cols-2 text-muted-foreground text-sm mb-2'>
            <p>width</p>
            <p className='ml-3'>height</p>
          </div>
          <form className='space-y-1' onSubmit={handleSubmit}>
            {sizes.map((size, index) => (
              <div key={index} className='flex items-center gap-1'>
                <Input
                  type='number'
                  placeholder={`${imageWidth}`}
                  value={size[0]}
                  name='width'
                  onChange={(e) => handleSizeChange({ index, w: e.target.value as unknown as number })}
                />
                <Link2Icon />
                <Input
                  type='number'
                  placeholder={`${imageHeight}`}
                  value={size[1]}
                  onChange={(e) => handleSizeChange({ index, h: e.target.value as unknown as number })}
                />
              </div>
            ))}

            <Button
              type='button'
              variant='outline'
              className='mt-2 w-full'
              onClick={() => setSizes((prev) => [...prev, [imageWidth, imageHeight]])}
            >
              Add <PlusIcon />
            </Button>

            <Button type='submit' className='w-full mt-5'>
              Generate
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

type TChangeSize = { w?: number; h: number } | { w: number; h?: number }
