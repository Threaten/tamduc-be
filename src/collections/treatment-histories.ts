import type { CollectionConfig } from '../types/payload'
import { validateRequired } from '../utils/validators'

const TreatmentHistories: CollectionConfig = {
  slug: 'treatment-histories',
  title: 'Lịch sử điều trị',
  labels: {
    singular: 'Lịch sử điều trị',
    plural: 'Lịch sử điều trị',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  admin: { useAsTitle: 'visitDate' },
  timestamps: true,
  fields: [
    {
      name: 'patient',
      label: 'Bệnh nhân',
      type: 'relationship',
      relationTo: 'patients',
      required: true,
      validate: validateRequired,
    },
    { name: 'visitDate', label: 'Ngày khám', type: 'date', required: true },
    { name: 'department', label: 'Khoa', type: 'relationship', relationTo: 'departments' },
    { name: 'doctor', label: 'Bác sĩ', type: 'relationship', relationTo: 'staffs' },
    { name: 'diagnosis', label: 'Chẩn đoán', type: 'textarea' },
    { name: 'treatment', label: 'Phác đồ điều trị', type: 'textarea' },
    {
      name: 'prescriptions',
      label: 'Đơn thuốc',
      type: 'array',
      fields: [
        { name: 'name', label: 'Tên thuốc', type: 'text' },
        { name: 'dose', label: 'Liều lượng', type: 'text' },
        { name: 'freq', label: 'Tần suất', type: 'text' },
        { name: 'duration', label: 'Thời gian', type: 'text' },
      ],
    },
    {
      name: 'attachments',
      label: 'Tài liệu đính kèm',
      type: 'array',
      fields: [
        { name: 'file', label: 'Tập tin', type: 'upload', relationTo: 'media' },
        { name: 'label', label: 'Nhãn', type: 'text' },
      ],
    },
    { name: 'nextFollowUp', label: 'Lịch hẹn tiếp theo', type: 'date' },
    { name: 'notes', label: 'Ghi chú', type: 'textarea' },
  ],
}
export default TreatmentHistories
