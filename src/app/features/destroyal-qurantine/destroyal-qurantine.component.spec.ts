import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DestroyalQurantineComponent } from './destroyal-qurantine.component';

describe('DestroyalQurantineComponent', () => {
  let component: DestroyalQurantineComponent;
  let fixture: ComponentFixture<DestroyalQurantineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DestroyalQurantineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DestroyalQurantineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
