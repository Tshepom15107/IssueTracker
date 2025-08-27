import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { IssueFormComponent } from 'src/app/issue-form/issue-form.component';
import { Issue, PagedResult, IssueFilter, IssueStatus, IssueStatusLabels, Priority, PriorityLabels } from 'src/app/models/issue';
import { IssueServiceService } from 'src/app/services/issue.service.service';
@Component({
  selector: 'app-issue-list',
  templateUrl: './issue-list.component.html',
  styleUrls: ['./issue-list.component.css']
})
export class IssueListComponent implements OnInit {
 issues: Issue[] = [];
  pagedResult: PagedResult<Issue> | null = null;
  loading = false;
  currentFilter: IssueFilter = {
    page: 1,
    pageSize: 10
  };

  constructor(
    private issueService: IssueServiceService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadIssues();
  }

  loadIssues(): void {
    this.loading = true;
    this.issueService.getIssues(this.currentFilter).subscribe({
      next: (result) => {
        this.pagedResult = result;
        this.issues = result.data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading issues:', error);
        this.showMessage('Error loading issues');
        this.loading = false;
      }
    });
  }

  onFilterChanged(filters: Partial<IssueFilter>): void {
    this.currentFilter = {
      ...this.currentFilter,
      ...filters,
      page: 1 // Reset to first page when filtering
    };
    this.loadIssues();
  }

  onPageChanged(event: any): void {
    this.currentFilter = {
      ...this.currentFilter,
      page: event.pageIndex + 1,
      pageSize: event.pageSize
    };
    this.loadIssues();
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(IssueFormComponent, {
      width: '600px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.action === 'create') {
        this.createIssue(result.data);
      }
    });
  }

  openEditDialog(issue: Issue): void {
    const dialogRef = this.dialog.open(IssueFormComponent, {
      width: '600px',
      data: { issue }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.action === 'update') {
        this.updateIssue(issue.id, result.data);
      }
    });
  }

  createIssue(createDto: any): void {
    this.issueService.createIssue(createDto).subscribe({
      next: () => {
        this.showMessage('Issue created successfully');
        this.loadIssues();
      },
      error: () => {
        this.showMessage('Error creating issue');
      }
    });
  }

  updateIssue(id: number, updateDto: any): void {
    this.issueService.updateIssues(id, updateDto).subscribe({
      next: () => {
        this.showMessage('Issue updated successfully');
        this.loadIssues();
      },
      error: () => {
        this.showMessage('Error updating issue');
      }
    });
  }

  deleteIssue(issue: Issue): void {
    if (confirm(`Are you sure you want to delete "${issue.title}"?`)) {
      this.issueService.deleteIssue(issue.id).subscribe({
        next: () => {
          this.showMessage('Issue deleted successfully');
          this.loadIssues();
        },
        error: () => {
          this.showMessage('Error deleting issue');
        }
      });
    }
  }

  getStatusLabel(status: IssueStatus): string {
    return IssueStatusLabels[status];
  }

  getPriorityLabel(priority: Priority): string {
    return PriorityLabels[priority];
  }

  getStatusClass(status: IssueStatus): string {
    return IssueStatus[status].toLowerCase();
  }

  getPriorityClass(priority: Priority): string {
    return Priority[priority].toLowerCase();
  }

  getStatusIcon(status: IssueStatus): string {
    const icons = {
      [IssueStatus.Open]: 'radio_button_unchecked',
      [IssueStatus.InProgress]: 'hourglass_empty',
      [IssueStatus.Resolved]: 'check_circle',
      [IssueStatus.Closed]: 'check_circle_outline'
    };
    return icons[status];
  }

  getPriorityIcon(priority: Priority): string {
    const icons = {
      [Priority.Low]: 'keyboard_arrow_down',
      [Priority.Medium]: 'remove',
      [Priority.High]: 'keyboard_arrow_up',
      [Priority.Critical]: 'priority_high'
    };
    return icons[priority];
  }

  getIssueAge(createdAt: string): string {
    const created = new Date(createdAt);
    const now = new Date();
    const diffMs = now.getTime() - created.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''}`;
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''}`;
    } else {
      return 'Just now';
    }
  }

  getStartRecord(): number {
    if (!this.pagedResult || this.pagedResult.totalCount === 0) return 0;
    return (this.currentFilter.page - 1) * this.currentFilter.pageSize + 1;
  }

  getEndRecord(): number {
    if (!this.pagedResult) return 0;
    return Math.min(
      this.currentFilter.page * this.currentFilter.pageSize,
      this.pagedResult.totalCount
    );
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }
}