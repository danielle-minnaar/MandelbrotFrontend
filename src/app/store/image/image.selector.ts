import { createSelector } from "@ngrx/store";
import { AppState } from "..";
import { ImageState } from "./image.state";

export const selectImage = (state: AppState) => state.image;

export const selectImageUrl = createSelector(
    selectImage,
    (state: ImageState) => state.imageUrl
)

export const selectIsGenerating = createSelector(
    selectImage,
    (state: ImageState) => state.isGenerating
)

export const selectRealScale = createSelector(
    selectImage,
    (state: ImageState) => state.realScale
)

export const selectImaginaryScale = createSelector(
    selectImage,
    (state: ImageState) => state.realScale / state.width * state.height
)

export const selectCenter = createSelector(
    selectImage,
    (state: ImageState) => state.center
)