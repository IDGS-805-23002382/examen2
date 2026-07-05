import { Routes } from '@angular/router';
import { App } from './app';
import { ProductosComponent } from './productos/productos-component';

export const routes: Routes = [
    { path: '', component: App },
    { path: 'productos', component: ProductosComponent },
    { path: 'admin', component: App },
    { path: '**', redirectTo: '' }
];