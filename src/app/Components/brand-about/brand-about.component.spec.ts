import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrandAboutComponent } from './brand-about.component';

describe('BrandAboutComponent', () => {
  let component: BrandAboutComponent;
  let fixture: ComponentFixture<BrandAboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandAboutComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BrandAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
