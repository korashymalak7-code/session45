import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { UserService } from '../services/user.service';

export const userResolver: ResolveFn<object> = (route, state) => {

  let userService=inject(UserService);

  let userId=route.paramMap.get('id')!;
  console.log(userId);

  return userService.getUser(userId);

};
