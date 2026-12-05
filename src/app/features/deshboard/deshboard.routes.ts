import {Routes } from "@angular/router";
import { ProfileComponent } from "./components/profile/profile.component";
import { SettingComponent } from "./components/setting/setting.component";

export const dashboard_router : Routes = [
  {path : 'profile',component:ProfileComponent},
  {path : 'setting',component:SettingComponent},
];
