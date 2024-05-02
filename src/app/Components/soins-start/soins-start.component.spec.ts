import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoinsStartComponent } from './soins-start.component';

describe('SoinsStartComponent', () => {
  let component: SoinsStartComponent;
  let fixture: ComponentFixture<SoinsStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoinsStartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SoinsStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
