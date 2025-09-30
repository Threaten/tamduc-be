// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import Media from './collections/media'
import Departments from './collections/departments'
import Staffs from './collections/staffs'
import Services from './collections/services'
import BlogPosts from './collections/blog-posts'
import Reservations from './collections/reservations'
import Contacts from './collections/contacts'
import Gallery from './collections/gallery'
import FAQs from './collections/faqs'
import Patients from './collections/patients'
import TreatmentHistories from './collections/treatment-histories'
import General from './globals/General'
import OurStory from './globals/OurStory'
import SectionHero from './globals/SectionHero'
import Settings from './globals/settings'
import EmergencySection from './collections/Emergency'
// import { Logo, Icon } from './customLogo'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Staffs.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: 'Tam Duc Clinic',
      // favicon: '/assets/favicon.svg',
      // ogImage: '/assets/logo.svg',
    },
    components: {
      graphics: {
        Logo: {
          path: './customLogo.tsx',
          exportName: 'Logo',
        },
        Icon: {
          path: './customLogo.tsx',
          exportName: 'Icon',
        },
      },
    },
  },

  collections: [
    Media,
    Departments,
    Staffs,
    Services,
    BlogPosts,
    Reservations,
    Contacts,
    Gallery,
    FAQs,
    Patients,
    TreatmentHistories,
    EmergencySection,
  ],
  globals: [General, OurStory, SectionHero],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  // csrf: ['http://localhost:3001'],
  cors: ['http://localhost:3001'],
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
})
