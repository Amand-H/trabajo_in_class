import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowHome } from './show-home';

describe('ShowHome', () => {
  let component: ShowHome;
  let fixture: ComponentFixture<ShowHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
