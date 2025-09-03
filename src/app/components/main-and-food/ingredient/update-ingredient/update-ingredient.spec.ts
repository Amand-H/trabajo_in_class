import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateIngredient } from './update-ingredient';

describe('UpdateIngredient', () => {
  let component: UpdateIngredient;
  let fixture: ComponentFixture<UpdateIngredient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateIngredient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateIngredient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
