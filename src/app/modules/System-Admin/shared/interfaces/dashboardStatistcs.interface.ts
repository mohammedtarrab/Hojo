export interface overAll {
  company_user: any;
  specialis_users: any;
  active_grants: any;
  published_articles: any;
}
export interface usersManagement {
  all_users: any;
  pending_users: any;
  active_users: activeUsers;
  users_monthes: usersMonthes;
}
export interface activeUsers {
  active_all: any;
  active_specialist: any;
  active_company: any;
}
export interface articlesManagement {
  all_articles: any;
  pending_articles: any;
  published_articles: any;
  articles_monthes: articlesMonthes;
}

interface usersMonthes {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
  6: number;
  7: number;
  8: number;
  9: number;
  10: number;
  11: number;
  12: number;
}
interface articlesMonthes {
  '1': number;
  '2': number;
  '3': number;
  '4': number;
  '5': number;
  '6': number;
  '7': number;
  '8': number;
  '9': number;
  '10': number;
  '11': number;
  '12': number;
}

export interface dashboardStatistcs {
  overall: overAll;
  users_management: usersManagement;
  articles_management: articlesManagement;
}
