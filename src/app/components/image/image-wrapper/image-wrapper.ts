import { CommonModule } from '@angular/common';
import { Component, ElementRef, AfterViewInit, OnDestroy, ViewChild, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { complex } from 'ts-complex-numbers';
import { AppState } from '../../../store';
import { changeSize, requestZoom } from '../../../store/image/image.actions';
import { InnerImage } from "../inner-image/inner-image";
import { selectCenter, selectImage, selectImageUrl, selectImaginaryScale, selectRealScale } from '../../../store/image/image.selector';
import { firstValueFrom, lastValueFrom, take } from 'rxjs';
import { TimeInterval } from 'rxjs/internal/operators/timeInterval';
import { ValueChangeEvent } from '@angular/forms';

@Component({
  selector: 'app-image-wrapper',
  standalone: true,
  imports: [CommonModule, InnerImage],
  templateUrl: './image-wrapper.html',
  styleUrl: './image-wrapper.css',
})
@Injectable()
export class ImageWrapper implements AfterViewInit, OnDestroy {
  containerWidth = 0;
  containerHeight = 0;
  imageUrl: string | null = null;

  hasClicked: boolean = false;
  pointerDownTime: number = 0;
  clickThreshold: number = 200;


  @ViewChild('container', {static: false}) container!: ElementRef<HTMLDivElement>;

  private resizeObserver!: ResizeObserver;

  constructor(private store: Store<AppState>) {}

  ngAfterViewInit() {
    this.updateDimensions();

    this.resizeObserver = new ResizeObserver(() => this.updateDimensions());

    this.resizeObserver.observe(this.container.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.resizeObserver){
      this.resizeObserver.disconnect();
    }
  }

  onContainerPointerUp(event: PointerEvent) {
    const duration = Date.now() - this.pointerDownTime;
    if (duration < this.clickThreshold){
      this.onClick(event);
    }
  }

  onContainerPointerDown() {
    this.pointerDownTime = Date.now();
  }

  async onClick(event: PointerEvent) {
    const rect = this.container.nativeElement.getBoundingClientRect();

    console.log(event.x, event.y);
    
    let scaledX: number = (event.x) / rect.width - 0.5;
    let scaledY: number = 0.5 - (event.y - rect.top) / rect.height;

    let zoomFactor: number | null = 
      event.button === 0
      ? Math.pow(10, -0.2)
      : event.button === 2
      ? Math.pow(10, 0.2)
      : null;
       
    if (zoomFactor === null) {
      return;
    }

    this.store.dispatch(requestZoom(zoomFactor, new complex(scaledX, scaledY)));
  }

  onContextWindow(event: PointerEvent){
    event.preventDefault();
  }

  private updateDimensions() {
    const rect = this.container.nativeElement.getBoundingClientRect();
    this.containerHeight = rect.height;
    this.containerWidth = rect.width;

    this.store.dispatch(changeSize(this.containerWidth, this.containerHeight))
  }
}
