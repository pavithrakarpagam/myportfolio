import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Skilld } from './skilld';

describe('Skilld', () => {
  let component: Skilld;
  let fixture: ComponentFixture<Skilld>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skilld],
    }).compileComponents();

    fixture = TestBed.createComponent(Skilld);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
