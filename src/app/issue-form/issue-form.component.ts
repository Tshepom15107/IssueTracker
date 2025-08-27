import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PriorityLabels, IssueStatusLabels, Issue, Priority, IssueStatus, UpdateIssueDto, CreateIssueDto } from '../models/issue';

@Component({
  selector: 'app-issue-form',
  templateUrl: './issue-form.component.html',
  styleUrls: ['./issue-form.component.css']
})
export class IssueFormComponent implements OnInit {

issueForm: FormGroup;
  priorities = Object.entries(PriorityLabels).map(([value, label]) => ({ value: Number(value), label }));
  statuses = Object.entries(IssueStatusLabels).map(([value, label]) => ({ value: Number(value), label }));

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<IssueFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { issue?: Issue }
  ) {
    this.issueForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: [''],
      priority: [Priority.Medium, Validators.required],
      status: [IssueStatus.Open]
    });
  }

  ngOnInit(): void {
    if (this.data.issue) {
      this.issueForm.patchValue({
        title: this.data.issue.title,
        description: this.data.issue.description,
        priority: this.data.issue.priority,
        status: this.data.issue.status
      });
    }
  }

  onSubmit(): void {
    if (this.issueForm.valid) {
      const formValue = this.issueForm.value;
    if (this.data.issue) {
  const updateDto: UpdateIssueDto = {
    title: formValue.title,
    description: formValue.description,
    status: formValue.status,
    priority: formValue.priority
  };
  this.dialogRef.close({ action: 'update', id: this.data.issue.id, data: updateDto });
}


       else {
        const createDto: CreateIssueDto = {
          title: formValue.title,
          description: formValue.description,
          priority: formValue.priority
        };
        this.dialogRef.close({ action: 'create', data: createDto });
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}