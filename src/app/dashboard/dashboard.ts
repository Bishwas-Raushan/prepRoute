import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, TestSummary } from '../services/api.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {
  tests: TestSummary[] = [];
  loading = false;
  error = '';

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit() {
    this.fetchTests();
  }

  fetchTests() {
    this.loading = true;
    this.api.getTests().subscribe({
      next: (tests) => {
        this.tests = tests;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load tests.';
        this.loading = false;
      }
    });
  }

  logout() {
    this.auth.clearToken();
  }
}
