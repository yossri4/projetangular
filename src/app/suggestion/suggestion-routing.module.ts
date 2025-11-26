import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListSuggestioComponent } from './list-suggestion/list-suggestion.component';

const routes: Routes = [
  { path: '', component: ListSuggestioComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuggestionRoutingModule {}
