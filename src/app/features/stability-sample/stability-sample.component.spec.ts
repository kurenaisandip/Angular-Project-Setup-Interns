import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StabilitySampleComponent } from './stability-sample.component';

describe('StabilitySampleComponent', () => {
  let component: StabilitySampleComponent;
  let fixture: ComponentFixture<StabilitySampleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StabilitySampleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StabilitySampleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
