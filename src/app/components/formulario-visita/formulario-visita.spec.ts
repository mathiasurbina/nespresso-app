import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioVisita } from './formulario-visita';

describe('FormularioVisita', () => {
  let component: FormularioVisita;
  let fixture: ComponentFixture<FormularioVisita>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioVisita],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioVisita);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
