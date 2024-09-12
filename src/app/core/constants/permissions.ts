export const permissions = {
  m37_update_customer: 'm37_update_customer',
} as const;
type permissionsKeys = keyof typeof permissions;
export type permissionsValues = (typeof permissions)[permissionsKeys];
