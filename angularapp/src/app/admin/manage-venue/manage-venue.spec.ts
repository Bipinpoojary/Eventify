import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageVenue } from './manage-venue';

describe('ManageVenue', () => {
  let component: ManageVenue;
  let fixture: ComponentFixture<ManageVenue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageVenue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageVenue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
