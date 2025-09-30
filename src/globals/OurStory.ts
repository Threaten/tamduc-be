import { GlobalConfig } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  LinkFeature,
  lexicalEditor,
  HorizontalRuleFeature,
} from '@payloadcms/richtext-lexical'
import { HighlightColorFeature, TextColorFeature, YoutubeFeature } from 'payloadcms-lexical-ext'

// import "payloadcms-lexical-ext/client/client.css";

const OurStory: GlobalConfig = {
  slug: 'ourStory',
  label: 'Về chúng tôi',
  access: {
    read: () => true,
    update: () => true,
  },
  fields: [
    {
      name: 'content',
      label: 'Nội dung',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => {
          return [
            ...defaultFeatures,
            HeadingFeature({
              enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
            }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            HorizontalRuleFeature(),
            LinkFeature(),
            TextColorFeature(),
            YoutubeFeature(),
            HighlightColorFeature(),
          ]
        },
      }),
    },

    {
      name: 'draft',
      label: 'Bản nháp',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}

export default OurStory
