import type { CollectionConfig } from '../types/payload'

const FAQs: CollectionConfig = {
  slug: 'faqs',
  title: 'Câu hỏi thường gặp',
  labels: {
    singular: 'Câu hỏi thường gặp',
    plural: 'Câu hỏi thường gặp',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  admin: { useAsTitle: 'question' },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
}
export default FAQs
