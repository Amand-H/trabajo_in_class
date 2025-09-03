import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPromotion } from './show-promotion';

describe('ShowPromotion', () => {
  let component: ShowPromotion;
  let fixture: ComponentFixture<ShowPromotion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowPromotion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowPromotion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
