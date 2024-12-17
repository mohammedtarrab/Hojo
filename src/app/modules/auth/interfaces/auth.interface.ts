export interface GrantsApiResponse {
  meta: { current_page: any; last_page: any };
  message: string;
  all_grants: number;
  search_result: number;
  data: Grants[];
}
export interface Grants {
  all_grants: any;
  id: number;
  sub_id: string;
  grant_type: any;
  name: string;
  acceptance:number;
  amount:number;
  acceptance_start_date: string;
  acceptance_end_date: string;
  acceptance_start_time: string;
  acceptance_end_time: string;
  subsidy_max_limit: number;
  title: string;
  industry: string;
  is_saved: boolean;
  target_area_search: string;
  target_number_of_employees: any;
}
export interface Articles {
  id: number;
  title: string;
  topics: { id: number; name: string }[];
  description: string;
  published_date: string;
  specialist: string;
  specialist_image: string;
  image: string;
}
export interface User {
  id;
  email;
  password;
  token;
}
