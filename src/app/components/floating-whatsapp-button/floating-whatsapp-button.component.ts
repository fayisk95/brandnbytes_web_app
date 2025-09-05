import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <button 
      *ngIf="!routerLink" 
      class="btn" 
      [class]="'btn-' + variant"
      [type]="type"
      [disabled]="disabled"
      (click)="handleClick($event)">
      <ng-content></ng-content>
    </button>
    
    <a 
      *ngIf="routerLink" 
      [routerLink]="routerLink" 
      class="btn" 
      [class]="'btn-' + variant">
      <ng-content></ng-content>
    </a>
  `,
  styles: [`
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.75rem 2rem;
      border-radius: 8px;
      font-weight: 600;
      text-decoration: none;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 1rem;
      min-width: 120px;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-primary {
      background: linear-gradient(135deg, #004C97, #1976D2);
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background: linear-gradient(135deg, #1976D2, #42A5F5);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 76, 151, 0.3);
    }

    .btn-secondary {
      background: transparent;
      color: #004C97;
      border: 2px solid #004C97;
    }

    .btn-secondary:hover:not(:disabled) {
      background: #004C97;
      color: white;
      transform: translateY(-2px);
    }

    /* Special styling for secondary buttons on dark backgrounds */
    :host-context(.cta) .btn-primary {
      background: white;
      color: #004C97;
      border: 2px solid white;
      font-weight: 700;
    }

    :host-context(.cta) .btn-primary:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.9);
      color: #004C97;
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
    }

    :host-context(.cta) .btn-secondary {
      background: transparent;
      color: white;
      border: 2px solid white;
      font-weight: 700;
      backdrop-filter: blur(10px);
    }

    :host-context(.cta) .btn-secondary:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border-color: white;
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(255, 255, 255, 0.2);
    }

    :host-context(.footer) .btn-secondary {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(10px);
    }

    :host-context(.footer) .btn-secondary:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.2);
      color: #004C97;
      border-color: white;
      transform: translateY(-2px);
    }

    .btn-outline {
      background: transparent;
      color: #42A5F5;
      border: 2px solid #42A5F5;
    }

    .btn-outline:hover:not(:disabled) {
      background: #42A5F5;
      color: white;
      transform: translateY(-2px);
    }

    .btn-ghost {
      background: transparent;
      color: #6E6E6E;
      border: none;
    }

    .btn-ghost:hover:not(:disabled) {
      color: #004C97;
      background: rgba(0, 76, 151, 0.05);
    }

    @media (max-width: 768px) {
      .btn {
        padding: 0.6rem 1.5rem;
        font-size: 0.9rem;
        min-width: 100px;
      }
    }
  `]
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled: boolean = false;
  @Input() routerLink?: string;
  @Output() click = new EventEmitter<Event>();

  handleClick(event: Event) {
    if (!this.disabled) {
      this.click.emit(event);
    }
  }
}