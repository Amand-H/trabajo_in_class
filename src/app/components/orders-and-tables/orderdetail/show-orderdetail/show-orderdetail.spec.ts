import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowOrderdetail } from './show-orderdetail';

describe('ShowOrderdetail', () => {
  let component: ShowOrderdetail;
  let fixture: ComponentFixture<ShowOrderdetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowOrderdetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowOrderdetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
