import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateDealer } from './update-dealer';

describe('UpdateDealer', () => {
  let component: UpdateDealer;
  let fixture: ComponentFixture<UpdateDealer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateDealer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateDealer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
