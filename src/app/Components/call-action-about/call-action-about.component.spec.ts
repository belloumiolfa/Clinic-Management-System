import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallActionABoutComponent } from './call-action-about.component';

describe('CallActionABoutComponent', () => {
  let component: CallActionABoutComponent;
  let fixture: ComponentFixture<CallActionABoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CallActionABoutComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CallActionABoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
