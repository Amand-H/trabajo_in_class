import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateDishingredient } from './update-dishingredient';

describe('UpdateDishingredient', () => {
  let component: UpdateDishingredient;
  let fixture: ComponentFixture<UpdateDishingredient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateDishingredient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateDishingredient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
