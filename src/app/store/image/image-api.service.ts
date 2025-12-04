import { HttpClient, HttpHeaders, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, of } from "rxjs";
import { complex } from "ts-complex-numbers";

export interface ImageRequest {
    center: { real: number; imaginary: number};
    real_scale: number;
    image_width: number;
    image_height: number;
}

@Injectable({ providedIn: 'root' })
export class ImageApiService {
    private uri: string = 'http://localhost:5220/api/images'

    constructor(private http: HttpClient) {}

    generateImage(request: ImageRequest) {
        const headers = new HttpHeaders({
            'accept': 'text/plain',
            'Content-Type': 'application/json'
        });

        
        let result = this.http.post<any>(
            this.uri,
            request,
            { headers, observe: 'response' })
            .pipe(
            map((response: HttpResponse<any>) => {
                const location = response.headers.get('Location');
                if (!location){
                    throw new Error('Location header missing.');
                }

                const result = `http://localhost:5220${location}`;
                return result;
            })
        );

        return result;
    }
}