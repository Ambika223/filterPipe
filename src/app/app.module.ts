import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FilterpipePipe } from './shared/pipe/filterpipe.pipe';
import { ProductComponent } from './shared/component/product/product.component';

@NgModule({
  declarations: [
    AppComponent,
    FilterpipePipe,
    ProductComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
