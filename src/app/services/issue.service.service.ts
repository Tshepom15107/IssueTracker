import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IssueFilter, PagedResult, Issue, CreateIssueDto, UpdateIssueDto } from '../models/issue';
@Injectable({
  providedIn: 'root'
})
export class IssueServiceService {
private readonly apiUrl = 'https://localhost:7080/api/Issues';

  constructor(private http: HttpClient) {}

getIssues(filter: IssueFilter): Observable<PagedResult<Issue>> {
    let params = new HttpParams()
      .set('page', filter.page.toString())
      .set('pageSize', filter.pageSize.toString());

    if (filter.status !== undefined && filter.status !== null) {
      params = params.set('status', filter.status.toString());
    }
    if (filter.priority !== undefined && filter.priority !== null) {
      params = params.set('priority', filter.priority.toString());
    }
    if (filter.search && filter.search.trim()) {
      params = params.set('search', filter.search.trim());
    }

    return this.http.get<PagedResult<Issue>>(this.apiUrl, { params });
  }

  getIssue(id: number): Observable<Issue> {
    return this.http.get<Issue>(`${this.apiUrl}/${id}`);
  }

  createIssue(issue: CreateIssueDto): Observable<Issue> {
    return this.http.post<Issue>(this.apiUrl, issue);
  }

  updateIssues(id: number, issue: UpdateIssueDto): Observable<Issue> {
    return this.http.put<Issue>(`${this.apiUrl}/${id}`, issue);
  }

  deleteIssue(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}