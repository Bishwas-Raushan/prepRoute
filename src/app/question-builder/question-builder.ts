import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService, Question } from '../services/api.service';

@Component({
  selector: 'app-question-builder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './question-builder.html',
  styleUrls: ['./question-builder.css']
})
export class QuestionBuilder implements OnInit {
  testId = '';
  questionText = '';
  options = ['', '', '', ''];
  correctIndex = 0;
  questions: Question[] = [];
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService
  ) {}

  ngOnInit() {
    this.testId = this.route.snapshot.paramMap.get('id') || '';
  }

  addQuestion() {
    if (!this.questionText.trim() || this.options.some((value) => !value.trim())) {
      this.error = 'Please enter the question and all options.';
      return;
    }

    this.error = '';
    const question: Question = {
      questionText: this.questionText,
      options: this.options.map((text, index) => ({ text, isCorrect: index === this.correctIndex }))
    };
    this.loading = true;

    this.api.addQuestion(this.testId, question).subscribe({
      next: (result) => {
        this.questions.push(result);
        this.questionText = '';
        this.options = ['', '', '', ''];
        this.correctIndex = 0;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to save question. Please try again.';
        this.loading = false;
      }
    });
  }

  goToPreview() {
    this.router.navigate(['/preview', this.testId]);
  }
}
