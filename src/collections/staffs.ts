import type { CollectionConfig } from '../types/payload'
import { validateRequired } from '../utils/validators'

const Staffs: CollectionConfig = {
  slug: 'staffs',
  title: 'Nhân viên',
  labels: {
    singular: 'Nhân viên',
    plural: 'Nhân viên',
  },
  admin: { useAsTitle: 'name' },
  auth: true,
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    {
      name: 'slug',
      label: 'Đường dẫn (slug)',
      type: 'text',
      unique: true,
      index: true,
      required: true,
      validate: validateRequired,
    },
    { name: 'name', label: 'Họ và tên', type: 'text', required: true, validate: validateRequired },
    {
      name: 'status',
      label: 'Trạng thái',
      type: 'select',
      options: [
        {
          label: 'Hoạt động',
          value: 'Active',
        },
        {
          label: 'Ngừng hoạt động',
          value: 'Inactive',
        },
      ],
      required: true,
      defaultValue: 'Inactive',
    },
    {
      name: 'role',
      label: 'Vai trò',
      type: 'select',
      options: [
        { label: 'Bác sĩ', value: 'Doctor' },
        { label: 'Y tá', value: 'Nurse' },
        { label: 'Văn phòng', value: 'Office' },
        { label: 'Khác', value: 'Other' },
      ],
      required: true,
      validate: validateRequired,
    },
    { name: 'specialty', label: 'Chuyên môn', type: 'text' },
    { name: 'bio', label: 'Tiểu sử', type: 'textarea' },
    { name: 'years', label: 'Số năm kinh nghiệm', type: 'number' },
    {
      name: 'languages',
      label: 'Ngôn ngữ',
      type: 'array',
      fields: [{ name: 'value', type: 'text' }],
    },
    {
      name: 'education',
      label: 'Trình độ học vấn',
      type: 'array',
      fields: [{ name: 'value', type: 'text' }],
    },
    { name: 'department', label: 'Khoa', type: 'relationship', relationTo: 'departments' },
    {
      name: 'schedule',
      label: 'Lịch làm việc',
      type: 'array',
      fields: [
        { name: 'day', label: 'Ngày', type: 'text' },
        { name: 'time', label: 'Thời gian', type: 'text' },
      ],
    },
    { name: 'photo', label: 'Ảnh', type: 'upload', relationTo: 'media' },
  ],
}
export default Staffs
