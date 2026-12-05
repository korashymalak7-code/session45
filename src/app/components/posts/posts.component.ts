import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-posts',
  styleUrl: './posts.component.scss',
  templateUrl: './posts.component.html',
})
export class PostsComponent {
  user=input<any>();

  posts=input<any[]>();
}
