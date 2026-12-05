import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.component.scss',
  templateUrl: './user.component.html',
})
export class UserComponent {
  router = inject(ActivatedRoute);

  user=input<any>();

  id1= this.router.snapshot.params['id'];//see the change after render the page

  params =toSignal(this.router.paramMap);

  id2=computed(()=>this.params()?.get('id')); // see the change when have

  id=input(); //when i use withComponentInputBinding ,must have the same name of variable will git from link
  constructor() {
    console.log(this.id);
    console.log(this.id2());
  }
}
