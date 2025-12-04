import { complex } from "ts-complex-numbers";

export interface ImageState {
    isGenerating: boolean;
    width: number;
    height: number;
    center: complex;
    realScale: number;
    imageUrl: string | null;
    error: string | null;
}

export const initialImageState: ImageState = {
    isGenerating: false,
    width: 960,
    height: 540,
    center: new complex(0, 0),
    realScale: 4,
    imageUrl: null,
    error: null
}