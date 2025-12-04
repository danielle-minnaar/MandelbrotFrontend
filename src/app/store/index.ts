import { ActionReducerMap } from "@ngrx/store";
import { ImageState } from "./image/image.state";
import { imageReducer } from "./image/image.reducer";

export interface AppState {
    image: ImageState;
}

export const reducers: ActionReducerMap<AppState> = {
    image: imageReducer,
}