export interface comments {
  commenter: any;
  commenter_image: any;
  content: any;
  created_date: any;
  id: any;
  likes: any;
  parent_comment_id: any;
  reply: replay[];
  reply_count: any;
  is_author: boolean;
  is_liked: boolean;
}
export interface replay {
  id: any;
  commenter: any;
  commenter_image: any;
  parent_comment_id: any;
  is_author: boolean;
  content: any;
  likes: any;
  created_date: any;
  reply_count: any;
  is_liked: boolean;
  // reply: replay[];
}
