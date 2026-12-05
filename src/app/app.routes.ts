import { Routes } from '@angular/router';// package in angular
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { UserComponent } from './components/user/user.component';
import { userResolver } from './resolver/user-resolver';
import { PostsComponent } from './components/posts/posts.component';
import { postsResolver } from './resolver/posts-resolver';
import { DeshboardComponent } from './features/deshboard/components/deshboard/deshboard.component';
import { dashboard_router } from './features/deshboard/deshboard.routes';


export const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'about', loadComponent:()=> import('./components/about/about.component').then((f)=>f.AboutComponent) },
  {path:'gallery',component:GalleryComponent},
  {path:'user/:id',component:UserComponent ,resolve:{user : userResolver}},
  {path:'user/:id/posts', component:PostsComponent, resolve:{user : userResolver, posts :postsResolver}},
  {path : 'dashboard' , component:DeshboardComponent, children:dashboard_router},
  {path:'**',component:PageNotFoundComponent},
];
