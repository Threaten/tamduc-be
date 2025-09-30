import { Table } from '@/app/blocks/Table'
import type { CollectionConfig } from '../types/payload'
import { slugField } from '@/fields/slug'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  LinkFeature,
  lexicalEditor,
  EXPERIMENTAL_TableFeature,
} from '@payloadcms/richtext-lexical'
import { YoutubeFeature } from 'payloadcms-lexical-ext'

const BlogPosts: CollectionConfig = {
  slug: 'blog-posts',
  labels: {
    singular: 'Bài viết',
    plural: 'Bài viết',
  },
  title: 'Bài viết',
  admin: { useAsTitle: 'title' },
  timestamps: true,
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    { name: 'title', label: 'Tiêu đề', type: 'text', required: true },
    { name: 'excerpt', label: 'Tóm tắt', type: 'textarea' },
    {
      name: 'content',
      label: 'Nội dung',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ defaultFeatures, rootFeatures }) => {
          return [
            ...defaultFeatures,

            HeadingFeature({
              enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
            }),
            FixedToolbarFeature({}),
            InlineToolbarFeature(),
            HorizontalRuleFeature(),
            LinkFeature(),
            EXPERIMENTAL_TableFeature(),

            // HighlightColorFeature(),

            // TextColorFeature({
            //   colors: [
            //     {
            //       type: 'button',
            //       label: 'Custom color',
            //       color: '#1155aa',
            //     },
            //   ],
            // }),
            YoutubeFeature(),
            // HighlightColorFeature({
            //   colors: [
            //     {
            //       type: 'button',
            //       label: 'Custom color',
            //       color: '#1155aa',
            //     },
            //   ],
            // }),
          ]
        },
      }),
    },
    { name: 'coverImage', label: 'Hình ảnh bìa', type: 'upload', relationTo: 'media' },
    { name: 'author', label: 'Tác giả', type: 'relationship', relationTo: 'staffs' },
    { name: 'tags', label: 'Thẻ', type: 'array', fields: [{ name: 'value', type: 'text' }] },
    { name: 'published', label: 'Đã đăng', type: 'checkbox', defaultValue: false },
    { name: 'publishedAt', label: 'Ngày đăng', type: 'date' },
    ...slugField(),
  ],
}
export default BlogPosts
