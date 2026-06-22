import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapaVisitas } from './mapa-visitas';

describe('MapaVisitas', () => {
  let component: MapaVisitas;
  let fixture: ComponentFixture<MapaVisitas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapaVisitas],
    }).compileComponents();

    fixture = TestBed.createComponent(MapaVisitas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
