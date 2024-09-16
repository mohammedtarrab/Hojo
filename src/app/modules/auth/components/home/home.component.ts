import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
export interface Grants {
  image: any;
  title: string;
  startDate: '13th Jan 2021';
  endDate: '29th Jan 2021';
  location: string;
  fromTime: any;
  endTime: any;
  mony: any;
}
export interface Articles {
  title: string;
  category: string;
  description: string;
  author: string;
  date: any;
  imageUrl: string;
  authorImage: string;
}
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  accessTransition = availableRoutes.layout;
  grants: Grants[] = [];
  articles: Articles[] = [];
  links: string[] = [
    'links',
    'specialists',
    'about-us',
    'how-it-works',
    'blog',
    'faq',
    'contact-us',
  ];
  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private ednPoint: ApiEndpointsService,
    private http: ApiHttpService
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        console.log('Navigation ended:', event.url);
      }
    });
  }
  ngOnInit(): void {
    this.grants = [
      {
        image: '../../../../assets/image/pexels-pixabay-38519.png',
        title: 'Grant 1',
        startDate: '13th Jan 2021',
        endDate: '29th Jan 2021',
        location: 'New York',
        fromTime: '09:00 AM',
        endTime: '05:00 PM',
        mony: 10000000,
      },
      {
        image: '../../../../assets/image/pexels-pixabay-38519.png',
        title: 'Grant 2',
        startDate: '13th Jan 2021',
        endDate: '29th Jan 2021',
        location: 'San Francisco',
        fromTime: '10:00 AM',
        endTime: '06:00 PM',
        mony: 200000000,
      },
      {
        image: '../../../../assets/image/pexels-pixabay-38519.png',
        title: 'Grant 3',
        startDate: '13th Jan 2021',
        endDate: '29th Jan 2021',
        location: 'Los Angeles',
        fromTime: '08:30 AM',
        endTime: '04:30 PM',
        mony: 3000000,
      },
    ];
    this.articles = [
      {
        category: 'Government',
        title: 'Navigating Government Grants',
        description:
          'A comprehensive overview of the government grants landscape, including how to find apply',
        author: 'Olivia Rhye',
        date: '20 Jan 2022',
        imageUrl: 'your-image-url-here',
        authorImage: 'author-image-url-here',
      },
      // Repeat the above object 5 more times for demonstration
      {
        category: 'Government',
        title: 'Navigating Government Grants',
        description:
          'A comprehensive overview of the government grants landscape, including how to find apply',
        author: 'Olivia Rhye',
        date: '20 Jan 2022',
        imageUrl: 'your-image-url-here',
        authorImage: 'author-image-url-here',
      },
      {
        category: 'Government',
        title: 'Navigating Government Grants',
        description:
          'A comprehensive overview of the government grants landscape, including how to find apply',
        author: 'Olivia Rhye',
        date: '20 Jan 2022',
        imageUrl: 'your-image-url-here',
        authorImage: 'author-image-url-here',
      },
      // Add more objects as needed
    ];
  }
}
