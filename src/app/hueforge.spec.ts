import { TestBed } from '@angular/core/testing';

import { Hueforge } from './hueforge';

describe('Hueforge', () => {
  let service: Hueforge;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Hueforge);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
