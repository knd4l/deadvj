import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportepostulantestematicasComponent } from './reportepostulantestematicas.component';

describe('ReportepostulantestematicasComponent', () => {
  let component: ReportepostulantestematicasComponent;
  let fixture: ComponentFixture<ReportepostulantestematicasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportepostulantestematicasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportepostulantestematicasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
