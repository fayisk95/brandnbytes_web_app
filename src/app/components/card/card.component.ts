import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card" [class.hoverable]="hoverable">
      <div class="card-header" *ngIf="icon || title">
        <div class="card-icon" *ngIf="icon">{{ icon }}</div>
        <h3 class="card-title" *ngIf="title">{{ title }}</h3>
      </div>
      <div class="card-content">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 20px rgba(0, 76, 151, 0.08);
      transition: all 0.3s ease;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .card.hoverable:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 40px rgba(0, 76, 151, 0.15);
    }

    .card-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      margin-bottom: 1.5rem;
    }

    .card-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
      background: linear-gradient(135deg, #004C97, #42A5F5);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .card-title {
      font-size: 1.3rem;
      font-weight: 600;
      color: #004C97;
      margin: 0;
      line-height: 1.3;
    }

    .card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    @media (max-width: 768px) {
      .card {
        padding: 1.5rem;
      }
      
      .card-icon {
        font-size: 2.5rem;
      }
      
      .card-title {
        font-size: 1.2rem;
      }
    }
  `]
})
export class CardComponent {
  @Input() title?: string;
  @Input() icon?: string;
  @Input() hoverable: boolean = true;
}