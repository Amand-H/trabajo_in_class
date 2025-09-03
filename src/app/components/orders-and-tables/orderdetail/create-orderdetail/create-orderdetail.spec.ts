import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateOrderdetail } from './create-orderdetail';

describe('CreateOrderdetail', () => {
  let component: CreateOrderdetail;
  let fixture: ComponentFixture<CreateOrderdetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateOrderdetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateOrderdetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
