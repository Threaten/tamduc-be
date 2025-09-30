import type { GlobalConfig } from '../types/payload';
import { validateEmail, validateVNPhone } from '../utils/validators';

const Settings: GlobalConfig = {
  slug: 'settings',
  fields: [
    {
      name: 'site', type: 'group', fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'tagline', type: 'text' },
        { name: 'logo', type: 'upload', relationTo: 'media' },
      ]
    },
    {
      name: 'contact', type: 'group', fields: [
        { name: 'phone', type: 'text', validate: validateVNPhone },
        { name: 'email', type: 'email', validate: validateEmail },
        { name: 'address', type: 'text' },
        { name: 'hours', type: 'text' },
      ]
    },
    {
      name: 'seo', type: 'group', fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ]
    },
  ],
};
export default Settings;
