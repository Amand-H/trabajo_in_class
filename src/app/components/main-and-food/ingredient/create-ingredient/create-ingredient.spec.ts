import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateIngredient } from './create-ingredient';

describe('CreateIngredient', () => {
  let component: CreateIngredient;
  let fixture: ComponentFixture<CreateIngredient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateIngredient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateIngredient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
