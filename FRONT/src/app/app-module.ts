import { NgModule, Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app';

/* Importación del módulo que permite realizar peticiones HTTP (GET/POST) a nuestra API de Node.js */
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    /* Habilita el servicio HttpClient en toda la aplicación para consumir el catálogo de la BD */
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})

export class AppModule { }
