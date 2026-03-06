import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Episodes } from '../interfaces/episodes.inteface';

@Injectable({
  providedIn: 'root'
})
export class EpisodesService {
  episodesUrl: string;

  constructor(private http: HttpClient) {
  this.episodesUrl = 'https://api.tvmaze.com/shows/66/episodes';
  }

  getEpisodes() {
    return this.http.get<Episodes[]>(this.episodesUrl);
  }
}
