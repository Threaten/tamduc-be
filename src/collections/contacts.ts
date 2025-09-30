import type { CollectionConfig } from '../types/payload'
// import { validateEmail, validateVNPhone, validateRequired } from '../utils/validators'

const Contacts: CollectionConfig = {
  slug: 'contacts',
  title: 'Liên hệ',
  labels: {
    singular: 'Liên hệ',
    plural: 'Liên hệ',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  timestamps: true,
  admin: { useAsTitle: 'subject' },
  fields: [
    { name: 'patient', label: 'Bệnh nhân', type: 'relationship', relationTo: 'patients' },

    { name: 'subject', label: 'Tiêu đề', type: 'text' },
    { name: 'message', label: 'Nội dung', type: 'textarea' },
    {
      name: 'source',
      label: 'Nguồn',
      type: 'select',
      options: ['Website', 'Facebook', 'Instagram', 'Phone'],
      defaultValue: 'Website',
    },
    { name: 'handled', label: 'Đã xử lý', type: 'checkbox', defaultValue: false },
  ],
}
export default Contacts
