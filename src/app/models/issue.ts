export interface Issue {
  id: number;
  title: string;
  description?: string;
  status: IssueStatus;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
}

export interface CreateIssueDto {
  title: string;
  description?: string;
  priority: Priority;
}

export interface UpdateIssueDto {
  title: string;
  description?: string;
  status: IssueStatus;
  priority: Priority;
}

export interface IssueFilter {
  status?: IssueStatus;
  priority?: Priority;
  search?: string;
  page: number;
  pageSize: number;
}

export interface PagedResult<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export enum IssueStatus {
  Open = 0,
  InProgress = 1,
  Resolved = 2,
  Closed = 3
}

export enum Priority {
  Low = 0,
  Medium = 1,
  High = 2,
  Critical = 3
}

export const IssueStatusLabels = {
  [IssueStatus.Open]: 'Open',
  [IssueStatus.InProgress]: 'In Progress',
  [IssueStatus.Resolved]: 'Resolved',
  [IssueStatus.Closed]: 'Closed'
};

export const PriorityLabels = {
  [Priority.Low]: 'Low',
  [Priority.Medium]: 'Medium',
  [Priority.High]: 'High',
  [Priority.Critical]: 'Critical'
};