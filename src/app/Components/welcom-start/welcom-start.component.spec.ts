import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WelcomStartComponent } from './welcom-start.component';

describe('WelcomStartComponent', () => {
  let component: WelcomStartComponent;
  let fixture: ComponentFixture<WelcomStartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WelcomStartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WelcomStartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
