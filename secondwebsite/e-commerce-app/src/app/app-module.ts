import { APP_INITIALIZER, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProductList } from './components/product-list/product-list';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { Navigation } from './components/navigation/navigation';
import { RouterModule, Routes } from '@angular/router';
import { Cart } from './components/cart/cart';
import { ProductDetail } from './components/product-detail/product-detail';
import { LoginStatus } from './components/login-status/login-status';
import { Utils } from './utils/utils';


const routes: Routes = [
    {path: 'category/:id', component: ProductList},
    {path: 'category', component: ProductList},
    {path: 'products/:id', component: ProductDetail},
    {path: 'products', component: ProductList},
    {path: 'search/:name', component: ProductList},
    {path: '', redirectTo: 'products', pathMatch: 'full'},
    {path: '**', redirectTo: 'products', pathMatch: 'full'}
]

@NgModule({
  declarations: [
    App,
    ProductList,
    Navigation,
    Cart,
    ProductDetail,
    LoginStatus
  ],
  imports: [
    RouterModule.forRoot(routes),
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    // need this for using httpClient
    provideHttpClient(withFetch())
  ],
  bootstrap: [App]
})
export class AppModule { }
