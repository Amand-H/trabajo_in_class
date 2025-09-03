import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dishingredient } from './dishingredient';

describe('Dishingredient', () => {
  let component: Dishingredient;
  let fixture: ComponentFixture<Dishingredient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dishingredient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dishingredient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
