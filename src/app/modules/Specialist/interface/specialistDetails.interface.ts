export interface specialistDetails {
  id: any;
  name: string;
  image: any;
  bio: string;
  follower_count: number;
  is_follow: boolean;
  is_author:boolean;
  suggested_articles: suggestedArticles[];
}
export interface suggestedArticles {
  id: any;
  title: string;
  description: string;
  image: string;
}
