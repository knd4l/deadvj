import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalificarpostulanteComponent } from './calificarpostulante.component';

describe('CalificarpostulanteComponent', () => {
  let component: CalificarpostulanteComponent;
  let fixture: ComponentFixture<CalificarpostulanteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CalificarpostulanteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CalificarpostulanteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
