import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    data: { preload: true },
    title: 'Uma Shankar - Software Engineer'
  },
  {
    path: 'work',
    loadComponent: () => import('./features/work/work.component').then(m => m.WorkComponent),
    data: { preload: true },
    title: 'Work - Uma Shankar'
  },
  {
    path: 'about',
    loadChildren: () => import('./features/about/about.module').then(m => m.AboutModule),
    data: { preload: true },
    title: 'About - Uma Shankar'
  },
  {
    path: 'projects',
    redirectTo: 'work',
    pathMatch: 'full'
  },
  {
    path: 'contact',
    loadChildren: () => import('./features/contact/contact.module').then(m => m.ContactModule),
    data: { preload: false },
    title: 'Contact - Uma Shankar'
  },
  {
    path: 'demo',
    loadComponent: () => import('./features/demo/demo.component').then(m => m.DemoComponent),
    title: 'Demo - Uma Shankar'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
