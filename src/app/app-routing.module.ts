import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';

const routes: Routes = [
  {path:'home' , component:HomeComponent },
  {path:'##', component:NotFoundComponent},
  { path: 'suggestion', loadChildren: () => import('./suggestion/suggestion.module').then(m => m.ListSuggestioComponent ) },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
