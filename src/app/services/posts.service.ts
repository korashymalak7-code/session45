import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class PostsService {
  http=inject(HttpClient);

  getPosts(id:string):Observable<any>{
    return this.http.get(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
  }
}
