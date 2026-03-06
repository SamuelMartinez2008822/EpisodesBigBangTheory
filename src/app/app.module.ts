import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { EpisodeCardComponent } from './components/episode-card/episode-card.component';
import { ListEpisodesComponent } from './components/list-episodes/list-episodes.component';

@NgModule({
  declarations: [
    AppComponent,
    EpisodeCardComponent,
    ListEpisodesComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
