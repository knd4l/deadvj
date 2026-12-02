import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportegeneralnotasComponent } from './reportegeneralnotas.component';

describe('ReportegeneralnotasComponent', () => {
  let component: ReportegeneralnotasComponent;
  let fixture: ComponentFixture<ReportegeneralnotasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportegeneralnotasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportegeneralnotasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
