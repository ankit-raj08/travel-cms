import type { CollectionConfig } from 'payload'
import { isAdmin } from '../access/isAdmin'
import { isManager } from '../access/isManager'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'firstName', 'role', 'isActive'],
  },
  fields: [
    {
      name: 'firstName',
      type: 'text',
      required: true,
    },
    {
      name: 'lastName',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Super Admin', value: 'superAdmin' },
        { label: 'Manager', value: 'manager' },
        { label: 'Editor', value: 'editor' },
        { label: 'Agent', value: 'agent' },
        { label: 'SEO', value: 'seo' },
      ],
      access: {
        update: ({ req }) => isAdmin({ req }),
      },
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
  access: {
    create: ({ req }) => isAdmin({ req }),
    read: ({ req }) => {
      if (!req.user) return false
      if (isAdmin({ req })) return true
      return {
        id: { equals: req.user.id },
      }
    },
    update: ({ req }) => {
      if (isAdmin({ req })) return true
      return {
        id: { equals: req.user?.id },
      }
    },
    delete: ({ req }) => isAdmin({ req }),
  },
}