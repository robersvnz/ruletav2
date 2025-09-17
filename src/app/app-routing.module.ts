import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RuletaComponent } from './components/ruleta/ruleta.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'ruleta',
    pathMatch: 'full'
  },
  {
    path: 'ruleta',
    component: RuletaComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
