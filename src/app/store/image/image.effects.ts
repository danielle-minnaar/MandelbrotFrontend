import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects"; 

import { requestZoom, generateImage, requestZoomFailure, requestZoomSuccess, generateImageSuccess, generateImageFailure } from "./image.actions";
import { AppState } from "..";
import { Store } from "@ngrx/store";
import { selectImage } from "./image.selector";
import { catchError, map, of, switchMap, withLatestFrom } from "rxjs";
import { ImageApiService } from "./image-api.service";



@Injectable()
export class ImageEffects{
    requestZoom$;
    generateImage$;
    constructor(
        private actions$: Actions,
        private store: Store<AppState>,
        private imageApiService: ImageApiService
    ){
        this.requestZoom$ = createEffect(() =>
            this.actions$.pipe(
                ofType(requestZoom),
                withLatestFrom(this.store.select(selectImage)),
                switchMap(([action, state]) => {
                    if (state.isGenerating) {
                        return of(requestZoomFailure('no generation happening'));
                    }
                    return [
                        requestZoomSuccess( action.center, state.realScale * action.factor),
                        generateImage()
                    ]
                })
            ));
        
        this.generateImage$ = createEffect(() =>
            this.actions$.pipe(
                ofType(generateImage),
                withLatestFrom(this.store.select(selectImage)),
                switchMap(([__, state]) => {

                    return imageApiService.generateImage({
                        center: { real: state.center.real, imaginary: state.center.img},
                        real_scale: state.realScale,
                        image_width: state.width,
                        image_height: state.height
                    }).pipe(
                        map(imageUrl => generateImageSuccess(imageUrl)),
                        catchError(error => of(generateImageFailure(error)))
                    )

                })
            ))
    }
}