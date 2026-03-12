import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FruitsSection } from './fruits-section';

describe('FruitsSection', () => {
  let component: FruitsSection;
  let fixture: ComponentFixture<FruitsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FruitsSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FruitsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
