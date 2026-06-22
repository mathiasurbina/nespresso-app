import { TestBed } from '@angular/core/testing';

import { Punto } from './punto';

describe('Punto', () => {
  let service: Punto;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Punto);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
