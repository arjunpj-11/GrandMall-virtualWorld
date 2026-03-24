import { NextRequest, NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure:     true,
})

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File
    const type = (formData.get('type') as string) || 'image'

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const folder =
      type === 'model'   ? 'grand-mall/models'
      : type === 'texture' ? 'grand-mall/textures'
      : 'grand-mall/products'

    const result = await new Promise<any>((resolve, reject) => {
      const opts: any = {
        folder,
        resource_type: type === 'model' ? 'raw' : 'image',
        ...(type !== 'model' && {
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        }),
      }
      cloudinary.uploader
        .upload_stream(opts, (err, result) => {
          if (err) reject(err)
          else resolve(result)
        })
        .end(buffer)
    })

    return NextResponse.json({
      data: {
        url:      result.secure_url,
        publicId: result.public_id,
        width:    result.width,
        height:   result.height,
      },
    }, { status: 201 })
  } catch (err) {
    console.error('Upload error:', err)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}