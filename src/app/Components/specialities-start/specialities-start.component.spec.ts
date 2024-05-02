import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialitiesStartComponent } from './specialities-start.component';

describe('SpecialitiesStartComponent', () => {
  let component: SpecialitiesStartComponent;
  let fixture: ComponentFixture<SpecialitiesStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpecialitiesStartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SpecialitiesStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
