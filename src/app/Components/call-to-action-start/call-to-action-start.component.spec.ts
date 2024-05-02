import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallToActionStartComponent } from './call-to-action-start.component';

describe('CallToActionStartComponent', () => {
  let component: CallToActionStartComponent;
  let fixture: ComponentFixture<CallToActionStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CallToActionStartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CallToActionStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
