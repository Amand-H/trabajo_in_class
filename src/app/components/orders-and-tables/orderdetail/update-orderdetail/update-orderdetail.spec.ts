import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateOrderdetail } from './update-orderdetail';

describe('UpdateOrderdetail', () => {
  let component: UpdateOrderdetail;
  let fixture: ComponentFixture<UpdateOrderdetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateOrderdetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateOrderdetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
