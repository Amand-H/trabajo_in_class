import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDishingredient } from './create-dishingredient';

describe('CreateDishingredient', () => {
  let component: CreateDishingredient;
  let fixture: ComponentFixture<CreateDishingredient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateDishingredient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateDishingredient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
