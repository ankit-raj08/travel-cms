import type { AccessArgs } from 'payload'

export const isAdmin = ({ req }: AccessArgs): boolean => {
  return req.user?.role === 'superAdmin'
}
