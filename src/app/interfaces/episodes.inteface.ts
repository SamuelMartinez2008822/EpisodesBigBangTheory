export interface Episodes {
    url: string;
    name:string;
    season: number;
    number: number;
    image: {
        medium: string;
        original: string;   
    }
    summary: string;
}
