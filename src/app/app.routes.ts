import { Routes } from '@angular/router';
import { MainLayout } from './main-layout/main-layout';
import { LoginPage } from './login-page/login-page';
import { canActivateAuthRole } from './auth/auth.guard';
import { SamplePage } from './pages/sample-page/sample-page'; // added

export const routes: Routes = [
  { path: 'login', component: LoginPage },

  // MainLayout becomes the parent route; pages that should "inherit" the layout
  // are declared as its children so they render inside MainLayout's <router-outlet>.
  {
    path: '',
    component: MainLayout,
    canActivate: [canActivateAuthRole],
    children: [
      { path: 'sample', component: SamplePage },
      { path: '', pathMatch: 'full', redirectTo: 'sample' } // optional: change to your default child
    ]
  },

  { path: '**', redirectTo: '' }
];
