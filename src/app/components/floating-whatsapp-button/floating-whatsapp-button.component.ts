import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-floating-whatsapp-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="whatsapp-float" *ngIf="whatsappNumber" (click)="openWhatsApp()">
      <div class="whatsapp-icon">💬</div>
    </div>
  `,
  styles: [`
    .whatsapp-float {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #25D366, #128C7E);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
      transition: all 0.3s ease;
      z-index: 1000;
      animation: pulse 2s infinite;
    }

    .whatsapp-float:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 30px rgba(37, 211, 102, 0.5);
    }

    .whatsapp-icon {
      font-size: 1.5rem;
      color: white;
    }

    @keyframes pulse {
      0% {
        box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
      }
      50% {
        box-shadow: 0 4px 20px rgba(37, 211, 102, 0.5), 0 0 0 10px rgba(37, 211, 102, 0.1);
      }
      100% {
        box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
      }
    }

    @media (max-width: 768px) {
      .whatsapp-float {
        bottom: 1rem;
        right: 1rem;
        width: 50px;
        height: 50px;
      }
      
      .whatsapp-icon {
        font-size: 1.2rem;
      }
    }
  `]
})
export class FloatingWhatsappButtonComponent implements OnInit {
  whatsappNumber: string = '';

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getWhatsAppNumber().subscribe(data => {
      this.whatsappNumber = data.number;
    });
  }

  openWhatsApp() {
    if (this.whatsappNumber) {
      const message = encodeURIComponent('Hello! I would like to know more about your services.');
      window.open(`https://wa.me/${this.whatsappNumber}?text=${message}`, '_blank');
    }
  }
}