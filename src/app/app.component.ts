import { Component, OnDestroy, OnInit} from '@angular/core';
import { Episodes } from './interfaces/episodes.inteface';
import {map, Subscription } from 'rxjs';
import { EpisodesService } from './services/episodes.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy{
	episodes: Episodes[] = [];
	private subscription: Subscription;

	constructor(private episodesService: EpisodesService) {}

	ngOnInit(): void {
    this.subscription = this.episodesService
      .getEpisodes()
      .pipe(
        map((episodes) => {
          return episodes.map((episode) => {
            return {
              url: episode.url,
			  name: episode.name,
			  season: episode.season,
			  number: episode.number,
			  image: episode.image,
			  summary: episode.summary,
            };
          });
        }),
      )
      .subscribe({
        next: (data) => {
          this.episodes = data;
          console.log('Si cargó');
        },
        error: (error) => {
          console.log(error);
        },
        complete: () => {
          console.log('Proceso completado');
        },
      });
  }

  ngOnDestroy(): void {
	this.subscription.unsubscribe();
  }
}
