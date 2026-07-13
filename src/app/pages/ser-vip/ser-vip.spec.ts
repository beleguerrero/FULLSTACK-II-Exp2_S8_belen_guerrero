import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouterModule } from '@angular/router';

import { SerVip } from './ser-vip';

describe('SerVip', () => {
  let component: SerVip;
  let fixture: ComponentFixture<SerVip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SerVip,
        RouterModule.forRoot([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SerVip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
