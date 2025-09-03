import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowDishingredient } from './show-dishingredient';

describe('ShowDishingredient', () => {
  let component: ShowDishingredient;
  let fixture: ComponentFixture<ShowDishingredient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowDishingredient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowDishingredient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
