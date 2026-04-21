import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyRaise } from './why-raise';

describe('WhyRaise', () => {
  let component: WhyRaise;
  let fixture: ComponentFixture<WhyRaise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhyRaise],
    }).compileComponents();

    fixture = TestBed.createComponent(WhyRaise);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
