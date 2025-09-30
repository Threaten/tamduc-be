import type { CollectionConfig } from '../types/payload'

const Gallery: CollectionConfig = {
  slug: 'gallery',
  title: 'Thư viện',
  labels: {
    singular: 'Thư viện',
    plural: 'Thư viện',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    { name: 'title', label: 'Mô tả', type: 'text' },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'tags', type: 'array', fields: [{ name: 'value', type: 'text' }] },
    { name: 'order', type: 'number' },
  ],
}
export default Gallery
