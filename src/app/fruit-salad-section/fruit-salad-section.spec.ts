import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FruitSaladSection } from './fruit-salad-section';

describe('FruitSaladSection', () => {
  let component: FruitSaladSection;
  let fixture: ComponentFixture<FruitSaladSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FruitSaladSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FruitSaladSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
