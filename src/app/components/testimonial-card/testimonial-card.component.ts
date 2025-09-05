import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Testimonial } from '../../services/data.service';

@Component({
  selector: 'app-testimonial-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="testimonial-card">
      <div class="testimonial-content">
        <div class="quote-icon">❝</div>
        <p class="testimonial-message">{{ testimonial.message }}</p>
        <div class="testimonial-rating">
          <span class="star" *ngFor="let star of getStars(testimonial.rating)">⭐</span>
        </div>
      </div>
      <div class="testimonial-author">
        <img 
          [src]="testimonial.avatar || 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'" 
          [alt]="testimonial.name"
          class="author-avatar">
        <div class="author-info">
          <h4 class="author-name">{{ testimonial.name }}</h4>
          <p class="author-company">{{ testimonial.company }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .testimonial-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 20px rgba(0, 76, 151, 0.08);
      transition: all 0.3s ease;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .testimonial-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 40px rgba(0, 76, 151, 0.15);
    }

    .testimonial-content {
      flex: 1;
      margin-bottom: 1.5rem;
    }

    .quote-icon {
      font-size: 3rem;
      color: #42A5F5;
      opacity: 0.3;
      line-height: 1;
      margin-bottom: 1rem;
    }

    .testimonial-message {
      font-size: 1.1rem;
      line-height: 1.6;
      color: #333333;
      font-style: italic;
      margin-bottom: 1rem;
    }

    .testimonial-rating {
      display: flex;
      gap: 0.2rem;
      margin-bottom: 1rem;
    }

    .star {
      font-size: 1.2rem;
    }

    .testimonial-author {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .author-avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #F8F9FA;
    }

    .author-info {
      flex: 1;
    }

    .author-name {
      font-size: 1.1rem;
      font-weight: 600;
      color: #004C97;
      margin: 0 0 0.25rem 0;
    }

    .author-company {
      color: #6E6E6E;
      margin: 0;
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .testimonial-card {
        padding: 1.5rem;
      }
      
      .quote-icon {
        font-size: 2.5rem;
      }
      
      .testimonial-message {
        font-size: 1rem;
      }
      
      .author-avatar {
        width: 50px;
        height: 50px;
      }
    }
  `]
})
export class TestimonialCardComponent {
  @Input() testimonial!: Testimonial;

  getStars(rating: number): any[] {
    return Array(rating).fill(0);
  }
}