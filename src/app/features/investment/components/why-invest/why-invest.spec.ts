import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyInvest } from './why-invest';

describe('WhyInvest', () => {
  let component: WhyInvest;
  let fixture: ComponentFixture<WhyInvest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhyInvest],
    }).compileComponents();

    fixture = TestBed.createComponent(WhyInvest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
