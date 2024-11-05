export enum availableRoutes {
  validation = 'validations',
  layout = 'layout',
  sidebar = 'sidebar',
  filter = 'filter',
  signin = 'sign-in',
  signIn = 'signIn',
  signUP = 'sign-up',
  auth = 'auth',
  forget_password = 'forget-password',
  home = 'home',
  blog = 'blog',
  guest = 'guest',
  admin = 'admin',
  dashboard = 'dashboard',
  companies = 'companies',
  companyDetails = 'company-details',
  specialists = 'specialists',
  artilces = 'artilces',
  grants = 'grants',
  'grants-types' = 'grants-types',
  industries = 'industries',
}
export const routes = [
  { name: 'dashboard', url: 'dashboard', icon: 'dashboard-admin' },
  { name: 'companies', url: 'dashboard/companies', icon: 'company-admin' },
  { name: 'specialists', url: 'dashboard/specialists', icon: 'specialist-admin' },
  { name: 'artilces', url: 'dashboard/artilces', icon: 'articles-admin' },
  { name: 'grants', url: 'dashboard/grants', icon: 'grants-admin' },
  { name: 'grants-types', url: 'dashboard/grants-types', icon: 'gran-type-admin' },
  { name: 'industries', url: 'dashboard/industries', icon: 'industry-admin' },
];

export const breadcrumb = {
  companies: { label: 'companies', url: 'dashboard/companies' },
};
