import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PostsService } from '../services/posts.service';

export const postsResolver: ResolveFn<boolean> = (route, state) => {
  let postsService=inject(PostsService);

  let userId=route.paramMap.get('id')!;
  console.log(userId);

  return  postsService.getPosts(userId);
};
