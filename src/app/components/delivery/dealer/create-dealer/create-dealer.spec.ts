import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDealer } from './create-dealer';

describe('CreateDealer', () => {
  let component: CreateDealer;
  let fixture: ComponentFixture<CreateDealer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateDealer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateDealer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
