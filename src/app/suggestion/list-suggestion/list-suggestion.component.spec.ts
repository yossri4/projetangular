import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSuggestioComponent } from './list-suggestion.component';

describe('ListSuggestioComponent', () => {
  let component: ListSuggestioComponent;
  let fixture: ComponentFixture<ListSuggestioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListSuggestioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSuggestioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
