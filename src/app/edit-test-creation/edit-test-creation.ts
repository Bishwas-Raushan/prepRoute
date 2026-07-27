import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService, TestDetail } from '../services/api.service';

@Component({
  selector: 'app-edit-test-creation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-test-creation.html',
  styleUrls: ['./edit-test-creation.css']
})
export class EditTestCreation implements OnInit {
  testId = '';
  test: TestDetail = {
    name: '',
    subject: '',
    topic: '',
    subTopic: '',
    duration: 0,
    difficulty: 'Easy',
    marking: {
      wrongAnswer: -1,
      unattempted: 0,
      correctAnswer: 5,
      totalQuestions: 0,
      totalMarks: 0
    }
  };
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.testId = this.route.snapshot.paramMap.get('id') || '';
    if (this.testId) {
      this.loadTest();
    }
  }

  loadTest() {
    this.loading = true;
    this.api.getTest(this.testId).subscribe({
      next: (data) => {
        this.test = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load test details.';
        this.loading = false;
      }
    });
  }

  save() {
    this.loading = true;
    this.api.updateTest(this.testId, this.test).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/questions', this.testId]);
      },
      error: () => {
        this.loading = false;
        this.error = 'Unable to update test.';
      }
    });
  }
}
