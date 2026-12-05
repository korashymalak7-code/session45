import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class UserService {
  http=inject(HttpClient);

  getUser(id:string):Observable<Object>{
    return this.http.get(`https://jsonplaceholder.typicode.com/users/${id}`);
  }
}
