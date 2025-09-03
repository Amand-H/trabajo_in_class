import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowDealer } from './show-dealer';

describe('ShowDealer', () => {
  let component: ShowDealer;
  let fixture: ComponentFixture<ShowDealer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowDealer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowDealer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
