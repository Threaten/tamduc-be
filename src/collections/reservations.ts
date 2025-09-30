import type { CollectionConfig } from '../types/payload'
import {
  validateRequired,
  validateEmail,
  validateVNPhone,
  validateFutureDate,
  validateHHMM,
} from '../utils/validators'

const Reservations: CollectionConfig = {
  slug: 'reservations',
  labels: {
    singular: 'Đặt lịch',
    plural: 'Đặt lịch',
  },
  title: 'Đặt lịch',
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  timestamps: true,
  admin: { useAsTitle: 'patient' },
  fields: [
    { name: 'patient', label: 'Bệnh nhân', type: 'relationship', relationTo: 'patients' },
    { name: 'department', label: 'Khoa', type: 'relationship', relationTo: 'departments' },
    {
      name: 'datetime',
      label: 'Ngày giờ hẹn',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: 'dd MM yyyy HH:mm',
        },
      },
      required: true,
      validate: validateFutureDate,
    },
    { name: 'symptoms', label: 'Triệu chứng', type: 'textarea' },
    {
      name: 'status',
      label: 'Trạng thái',
      type: 'select',
      defaultValue: 'Chưa xử lý',
      options: [
        {
          label: 'Chưa xử lý',
          value: 'Pending',
        },
        {
          label: 'Đã xác nhận',
          value: 'Confirmed',
        },
        {
          label: 'Đã hủy',
          value: 'Cancelled',
        },
        {
          label: 'Đã hoàn thành',
          value: 'Completed',
        },
      ],
    },
    {
      name: 'source',
      label: 'Nguồn',
      type: 'select',
      options: [
        { label: 'Web', value: 'Web' },
        { label: 'Điện thoại', value: 'Phone' },
        { label: 'Khách liên hệ trực tiếp', value: 'In-Person' },
      ],
      defaultValue: 'Web',
    },
  ],
}
export default Reservations
