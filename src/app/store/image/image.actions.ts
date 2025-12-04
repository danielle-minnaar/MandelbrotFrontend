import { createAction, props } from "@ngrx/store"
import { complex } from "ts-complex-numbers";

export const changeSize = createAction(
    '[Image] Change Size',
    (width: number, height: number) =>
    ({ width, height})
    
);

export const requestZoom = createAction(
    '[Image] Request Zoom',
    (factor: number, center: complex) =>
    ({ factor, center})
)

export const requestZoomSuccess = createAction(
    '[Image] Zoom Request Success',
    (center: complex, realScale: number) =>
    ({ center, realScale })
)

export const requestZoomFailure = createAction(
    '[Image] Zoom Request Failure',
    (error: string) =>
    ({ error })
)

export const generateImage = createAction(
    '[Image] Start Image Generation'
)

export const generateImageSuccess = createAction(
    '[Image] Image Generation Success',
    (imageUrl: string) =>
    ({ imageUrl })
)

export const generateImageFailure = createAction(
    '[Image] Image Generation Failure',
    (error: string) =>
    ({ error })
)