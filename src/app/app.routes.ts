import { Routes } from '@angular/router';
import { HomePageComponent } from './features/home/pages/home-page/home-page.component';
import { NotfoundPageComponent } from './shared/components/notfound-page/notfound-page.component';
import { ProductpageComponent } from './features/product/pages/product-page/product-page.component';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:HomePageComponent},
    {path:'products',component:ProductpageComponent},
    {path:'**',component:NotfoundPageComponent}
];
