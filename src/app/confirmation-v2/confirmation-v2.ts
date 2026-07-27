import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-confirmation-v2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmation-v2.html',
  styleUrls: ['./confirmation-v2.css']
})
export class ConfirmationV2 implements OnInit {
  testId = '';
  loading = false;
  error = '';
  success = '';

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    this.testId = this.route.snapshot.paramMap.get('id') || '';
  }

  confirm() {
    this.error = '';
    this.success = '';
    this.loading = true;

    if (!this.testId) {
      this.error = 'Missing test identifier.';
      this.loading = false;
      return;
    }

    this.api.publishTest(this.testId).subscribe({
      next: () => {
        this.success = 'Test published successfully.';
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to publish test. Please try again.';
        this.loading = false;
      }
    });
  }
}
