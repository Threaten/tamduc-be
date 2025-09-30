import { GlobalConfig } from 'payload'

const General: GlobalConfig = {
  slug: 'generalInformation',
  label: 'Thông tin chung',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Tên phòng khám',
      required: true,
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo',
      required: true,
    },
    {
      name: 'address',
      type: 'text',
      label: 'Địa chỉ',
      required: true,
    },
    {
      name: 'hotline1',
      type: 'text',
      label: 'Hotline 1',
      required: true,
    },
    {
      name: 'hotline2',
      type: 'text',
      label: 'Hotline 2',
      required: false,
    },
    {
      name: 'emergencyHotline',
      type: 'text',
      label: 'Hotline Khẩn cấp',
      required: true,
    },
    {
      name: 'email',
      type: 'text',
      label: 'Email',
      required: true,
    },
    {
      name: 'operatingHours',
      type: 'text',
      label: 'Giờ làm việc',
      required: true,
    },

    {
      name: 'socials',
      type: 'array',
      label: 'Mangj xã hội',
      required: true,
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Tên mạng xã hội',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          label: 'Đường dẫn',
          required: true,
        },
      ],
    },
    {
      name: 'mapLat',
      type: 'text',
      label: 'Map Lattitude',
      required: true,
    },
    {
      name: 'mapLong',
      type: 'text',
      label: 'Map Longitude',
      required: true,
    },
  ],
}

export default General
