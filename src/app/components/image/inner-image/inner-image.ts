import { Store } from '@ngrx/store';
import { Component } from '@angular/core';
import { AppState } from '../../../store';
import { Observable } from 'rxjs';
import { selectImageUrl, selectIsGenerating } from '../../../store/image/image.selector';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inner-image',
  imports: [CommonModule],
  templateUrl: './inner-image.html',
  styleUrl: './inner-image.css',
})
export class InnerImage {
  imageUrl$: Observable<string | null>;
  isGenerating$: Observable<boolean>;

  constructor(private store: Store<AppState>) {
    this.imageUrl$ = store.select(selectImageUrl);
    this.isGenerating$ = store.select(selectIsGenerating);
  }
}
