import { TestBed } from '@angular/core/testing';

import { FilterpipeService } from './filterpipe.service';

describe('FilterpipeService', () => {
  let service: FilterpipeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FilterpipeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
