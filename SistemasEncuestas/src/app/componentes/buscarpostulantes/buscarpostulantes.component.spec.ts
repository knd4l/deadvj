import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarpostulantesComponent } from './buscarpostulantes.component';

describe('BuscarpostulantesComponent', () => {
  let component: BuscarpostulantesComponent;
  let fixture: ComponentFixture<BuscarpostulantesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BuscarpostulantesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BuscarpostulantesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
