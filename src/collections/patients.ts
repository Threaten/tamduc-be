import type { CollectionConfig } from '../types/payload'
import { validateRequired, validateEmail, validateVNPhone } from '../utils/validators'

const Patients: CollectionConfig = {
  slug: 'patients',
  title: 'Bệnh nhân',
  labels: {
    singular: 'Bệnh nhân',
    plural: 'Bệnh nhân',
  },
  admin: { useAsTitle: 'fullName' },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  timestamps: true,
  fields: [
    // {
    //   name: 'patientCode',
    //   type: 'text',
    //   unique: true,
    //   index: true,
    //   required: true,
    //   validate: validateRequired,
    // },
    {
      name: 'fullName',
      label: 'Họ và tên',
      type: 'text',
      required: true,
      validate: validateRequired,
    },
    {
      name: 'dob',
      label: 'Ngày sinh',
      type: 'date',
    },
    {
      name: 'gender',
      label: 'Giới tính',
      type: 'select',
      options: ['Male', 'Female', 'Other'],
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      validate: validateEmail,
    },
    {
      name: 'phone',
      label: 'Số điện thoại',
      type: 'text',
      validate: validateVNPhone,
      required: true,
    },
    {
      name: 'address',
      label: 'Địa chỉ',
      type: 'text',
    },
    {
      name: 'emergencyContact',
      label: 'Người liên hệ khẩn cấp',
      type: 'group',
      fields: [
        { name: 'name', type: 'text' },
        { name: 'phone', type: 'text', validate: validateVNPhone },
        { name: 'relationship', type: 'text' },
      ],
    },
    {
      name: 'allergies',
      label: 'Dị ứng',
      type: 'array',
      fields: [{ name: 'value', type: 'text' }],
    },
    {
      name: 'conditions',
      label: 'Tình trạng',
      type: 'array',
      fields: [{ name: 'value', type: 'text' }],
    },
    {
      name: 'notes',
      label: 'Ghi chú',
      type: 'textarea',
    },
    {
      name: 'photo',
      label: 'Ảnh',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'contact-history',
      label: 'Lịch sử liên hệ',
      type: 'join',
      collection: 'contacts',
      on: 'patient',
    },
    {
      name: 'treatment-history',
      label: 'Lịch sử điều trị',
      type: 'join',
      collection: 'treatment-histories',
      on: 'patient',
    },
  ],
}
export default Patients
