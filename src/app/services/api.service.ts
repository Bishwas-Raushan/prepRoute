import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_BASE = '/api';

export interface LoginPayload {
  userId: string;
  password: string;
}

export interface LoginResponse {
  status: string;
  message: string;
  data: {
    token: string;
  };
}

export interface TestSummary {
  id: string;
  name: string;
  subject: string;
  topic: string;
  status: string;
}

export interface TestDetail {
  id?: string;
  name: string;
  subject: string;
  topic: string;
  subTopic: string;
  duration: number;
  difficulty: 'Easy' | 'Medium' | 'Difficult';
  marking: {
    wrongAnswer: number;
    unattempted: number;
    correctAnswer: number;
    totalQuestions: number;
    totalMarks: number;
  };
}

export interface Question {
  id?: string;
  questionText: string;
  options: Array<{ text: string; isCorrect: boolean }>;
  correctIndex?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API_BASE}/auth/login`, payload);
  }

  getTests(): Observable<TestSummary[]> {
    return this.http.get<TestSummary[]>(`${API_BASE}/tests`);
  }

  getTest(id: string): Observable<TestDetail> {
    return this.http.get<TestDetail>(`${API_BASE}/tests/${id}`);
  }

  createTest(test: TestDetail): Observable<TestDetail> {
    return this.http.post<TestDetail>(`${API_BASE}/tests`, test);
  }

  updateTest(id: string, test: TestDetail): Observable<TestDetail> {
    return this.http.put<TestDetail>(`${API_BASE}/tests/${id}`, test);
  }

  addQuestion(testId: string, question: Question): Observable<Question> {
    return this.http.post<Question>(`${API_BASE}/tests/${testId}/questions`, question);
  }

  publishTest(id: string): Observable<unknown> {
    return this.http.post(`${API_BASE}/tests/${id}/publish`, {});
  }
}
