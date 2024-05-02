import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainSliderStartComponent } from './main-slider-start.component';

describe('MainSliderStartComponent', () => {
  let component: MainSliderStartComponent;
  let fixture: ComponentFixture<MainSliderStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainSliderStartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MainSliderStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
