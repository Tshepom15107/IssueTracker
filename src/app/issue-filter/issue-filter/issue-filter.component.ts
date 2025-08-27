import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';
import { IssueFilter, IssueStatusLabels, PriorityLabels } from 'src/app/models/issue';
@Component({
  selector: 'app-issue-filter',
  templateUrl: './issue-filter.component.html',
  styleUrls: ['./issue-filter.component.css']
})
export class IssueFilterComponent   {
  @Output() filterChanged = new EventEmitter<Partial<IssueFilter>>();

  filterForm: FormGroup;
  statuses = Object.entries(IssueStatusLabels).map(([value, label]) => ({ value: Number(value), label }));
  priorities = Object.entries(PriorityLabels).map(([value, label]) => ({ value: Number(value), label }));

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      search: [''],
      status: [null],
      priority: [null]
    });

    this.filterForm.valueChanges
      .pipe(debounceTime(300))
      .subscribe(filters => {
        this.filterChanged.emit(filters);
      });
  }

  clearFilters(): void {
    this.filterForm.reset();
    this.filterChanged.emit({});
  }
}