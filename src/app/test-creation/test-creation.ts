import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, TestDetail } from '../services/api.service';

@Component({
  selector: 'app-test-creation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './test-creation.html',
  styleUrls: ['./test-creation.css']
})
export class TestCreation {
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

  constructor(private api: ApiService, private router: Router) {}

  submit() {
    this.error = '';
    this.loading = true;

    this.api.createTest(this.test).subscribe({
      next: (result) => {
        this.loading = false;
        this.router.navigate(['/questions', result.id]);
      },
      error: () => {
        this.loading = false;
        this.error = 'Unable to create test. Please try again.';
      }
    });
  }
}
