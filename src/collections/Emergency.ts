import { CollectionConfig } from 'payload'

const EmergencySection: CollectionConfig = {
  slug: 'emergencySection',
  labels: {
    singular: 'Cấp cứu',
    plural: 'Cấp cứu',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Cấp cứu - Tiêu đề',
      required: true,
    },
    {
      name: 'items',
      label: 'Cấp cứu - Nội dung',
      type: 'array',
      fields: [{ name: 'value', type: 'text' }],
    },
  ],
}

export default EmergencySection
