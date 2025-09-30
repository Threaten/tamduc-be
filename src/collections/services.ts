import type { CollectionConfig } from '../types/payload'

const Services: CollectionConfig = {
  slug: 'services',
  title: 'Dịch vụ',
  labels: {
    singular: 'Dịch vụ',
    plural: 'Dịch vụ',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  admin: { useAsTitle: 'title' },
  fields: [
    { name: 'title', label: 'Tiêu đề', type: 'text', required: true },
    { name: 'desc', label: 'Mô tả', type: 'textarea' },
    {
      name: 'icon',
      label: 'Biểu tượng',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'prep',
      label: 'Hướng dẫn chuẩn bị',
      type: 'textarea',
      admin: {
        description: 'Preparation instructions for the service',
      },
    },
    {
      name: 'items',
      label: 'Dịch vụ kèm theo',
      type: 'array',
      fields: [{ name: 'value', type: 'text' }],
    },
  ],
}
export default Services
