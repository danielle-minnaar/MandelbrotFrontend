import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InnerImage } from './inner-image';

describe('InnerImage', () => {
  let component: InnerImage;
  let fixture: ComponentFixture<InnerImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InnerImage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InnerImage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
