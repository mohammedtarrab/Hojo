import { comments } from './comments.interface';
import { specialistDetails } from './specialistDetails.interface';

export interface articleDetail {
  id: any;
  is_saved: boolean;
  is_liked: boolean;
  specialist_details: specialistDetails;
  title: any;
  description: any;
  time_to_read: any;
  content: any;
  status: any;
  published_date: any;
  created_date: any;
  image: any;
  tags: { id: any; name: string }[];
  topics: { id: any; name: string }[];
  likes: any;
  comments_count: any;
  comments: comments[];
}
