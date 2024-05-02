import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrandStartComponent } from './brand-start.component';

describe('BrandStartComponent', () => {
  let component: BrandStartComponent;
  let fixture: ComponentFixture<BrandStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandStartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BrandStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
