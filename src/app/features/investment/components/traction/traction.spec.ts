import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Traction } from './traction';

describe('Traction', () => {
  let component: Traction;
  let fixture: ComponentFixture<Traction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Traction],
    }).compileComponents();

    fixture = TestBed.createComponent(Traction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
