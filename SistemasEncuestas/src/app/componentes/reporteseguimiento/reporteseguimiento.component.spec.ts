import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteseguimientoComponent } from './reporteseguimiento.component';

describe('ReporteseguimientoComponent', () => {
  let component: ReporteseguimientoComponent;
  let fixture: ComponentFixture<ReporteseguimientoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReporteseguimientoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReporteseguimientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
