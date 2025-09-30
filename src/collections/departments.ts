import type { CollectionConfig } from '../types/payload'
import { validateRequired, validateVNPhone, validateEmail } from '../utils/validators'

const Departments: CollectionConfig = {
  slug: 'departments',
  title: 'Khoa',
  labels: {
    singular: 'Khoa',
    plural: 'Khoa',
  },
  admin: { useAsTitle: 'title' },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    {
      name: 'slug',
      type: 'text',
      label: 'Đường dẫn (slug)',
      unique: true,
      required: true,
      index: true,
    },
    {
      name: 'heroImage',
      type: 'upload',
      label: 'Hình ảnh bìa',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      label: 'Tên khoa',
      required: true,
      validate: validateRequired,
    },
    {
      name: 'about',
      label: 'Mô tả khoa',
      type: 'textarea',
      required: true,
    },
    {
      name: 'icons',
      label: 'Biểu tượng',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'phone',
      label: 'Số điện thoại',
      required: true,
      type: 'text',
      validate: validateVNPhone,
    },
    {
      name: 'email',
      required: true,
      type: 'email',
      validate: validateEmail,
    },
    {
      name: 'address',
      label: 'Địa chỉ',
      required: true,

      type: 'text',
    },
    {
      name: 'hours',
      label: 'Giờ làm việc',
      required: true,
      type: 'text',
    },
    {
      name: 'staffs',
      label: 'Nhân viên',
      type: 'join',
      collection: 'staffs',
      on: 'department',
    },
    {
      name: 'services',
      label: 'Dịch vụ',
      type: 'array',
      fields: [{ name: 'value', type: 'text' }],
    },
    {
      name: 'conditions',
      label: 'Các bệnh/chẩn đoán',
      type: 'array',
      fields: [{ name: 'value', type: 'text' }],
    },
  ],
}
export default Departments
