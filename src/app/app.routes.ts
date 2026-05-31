import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Projects } from './projects/projects';
import { Skilld } from './skilld/skilld';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    {path:'about',component:About},
    {path:'projects',component:Projects},
    {path:'skills',component:Skilld}
];
