import { createReducer, on } from "@ngrx/store";
import { initialImageState } from "./image.state";
import { changeSize, generateImage, generateImageFailure, generateImageSuccess, requestZoomFailure, requestZoomSuccess } from "./image.actions";
import { complex } from "ts-complex-numbers";

export const imageReducer = createReducer(
    initialImageState,

    on(changeSize, (state, { width, height }) => ({
        ...state,
        width: Math.trunc(width),
        height: Math.trunc(height)
    })),

    on(requestZoomSuccess, (state, { center, realScale}) => ({
        ...state,
        realScale: realScale,
        center: new complex(center.real * realScale + state.center.real,
            center.img * state.realScale / state.width * state.height + state.center.img),
        error: null
    })),
    on(requestZoomFailure, (state, { error }) => ({
        ...state,
        isRequestingZoom: false,
        error: error
    })),

    on(generateImage, (state) => ({
        ...state,
        isGenerating: true,
    })),
    on(generateImageSuccess, (state, { imageUrl }) => ({
        ...state,
        isGenerating: false,
        error: null,
        imageUrl: imageUrl
    })),
    on(generateImageFailure, (state, {error}) => ({
        ...state,
        isGenerating: false,
        error: error
    }))
)