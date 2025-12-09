import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhysicalIntegrityTestComponent } from './physical-integrity-test.component';

describe('PhysicalIntegrityTestComponent', () => {
  let component: PhysicalIntegrityTestComponent;
  let fixture: ComponentFixture<PhysicalIntegrityTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhysicalIntegrityTestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhysicalIntegrityTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
