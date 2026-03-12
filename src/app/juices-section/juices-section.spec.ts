import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JuicesSection } from './juices-section';

describe('JuicesSection', () => {
  let component: JuicesSection;
  let fixture: ComponentFixture<JuicesSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuicesSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JuicesSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
