import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowIngredient } from './show-ingredient';

describe('ShowIngredient', () => {
  let component: ShowIngredient;
  let fixture: ComponentFixture<ShowIngredient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowIngredient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowIngredient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
