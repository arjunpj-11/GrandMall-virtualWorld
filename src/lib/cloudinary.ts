import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure:     true,
})

export default cloudinary

export async function uploadToCloudinary(
  data: Buffer | string,
  folder: string,
  resourceType: 'image' | 'raw' = 'image'
): Promise<{ url: string; publicId: string }> {
  return new Promise((resolve, reject) => {
    const opts: any = { folder, resource_type: resourceType }
    if (typeof data === 'string') {
      cloudinary.uploader.upload(data, opts, (err, result) => {
        if (err || !result) return reject(err)
        resolve({ url: result.secure_url, publicId: result.public_id })
      })
    } else {
      cloudinary.uploader
        .upload_stream(opts, (err, result) => {
          if (err || !result) return reject(err)
          resolve({ url: result.secure_url, publicId: result.public_id })
        })
        .end(data)
    }
  })
}