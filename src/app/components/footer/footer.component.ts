import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-content">
          <div class="footer-section">
            <h3 class="footer-brand">brand<span class="brand-accent">n</span>bytes</h3>
            <p class="footer-description">
              Crafting innovative software solutions and compelling digital experiences for businesses worldwide.
            </p>
            <div class="social-links">
              <a href="#" class="social-link" aria-label="LinkedIn">
                <i class="social-icon">💼</i>
              </a>
              <a href="#" class="social-link" aria-label="Twitter">
                <i class="social-icon">🐦</i>
              </a>
              <a href="#" class="social-link" aria-label="GitHub">
                <i class="social-icon">💻</i>
              </a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-title">Services</h4>
            <ul class="footer-links">
              <li><a routerLink="/services" class="footer-link">Custom Software Development</a></li>
              <li><a routerLink="/services" class="footer-link">Web Design</a></li>
              <li><a routerLink="/services" class="footer-link">Digital Marketing</a></li>
              <li><a routerLink="/services" class="footer-link">Branding</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-title">Company</h4>
            <ul class="footer-links">
              <li><a routerLink="/about" class="footer-link">About Us</a></li>
              <li><a routerLink="/products" class="footer-link">Products</a></li>
              <li><a routerLink="/contact" class="footer-link">Contact</a></li>
              <li><a href="#" class="footer-link">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-title">Contact Info</h4>
            <div class="contact-info">
              <p class="contact-item">📧 info&#64;brandnbytes.com</p>
              <p class="contact-item">📞 +1 (555) 123-4567</p>
              <p class="contact-item">📍 123 Tech Street, Digital City, DC 12345</p>
            </div>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p class="copyright">© 2025 brandnbytes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, #004C97 0%, #1976D2 100%);
      color: white;
      padding: 3rem 0 1rem;
      margin-top: auto;
    }

    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer-brand {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
      color: white;
    }

    .brand-accent {
      color: #42A5F5;
    }

    .footer-description {
      margin-bottom: 1.5rem;
      line-height: 1.6;
      opacity: 0.9;
    }

    .social-links {
      display: flex;
      gap: 1rem;
    }

    .social-link {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      color: white;
      text-decoration: none;
      transition: all 0.3s ease;
    }

    .social-link:hover {
      background: rgba(66, 165, 245, 0.3);
      transform: translateY(-2px);
    }

    .footer-title {
      font-size: 1.2rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: white;
    }

    .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-links li {
      margin-bottom: 0.5rem;
    }

    .footer-link {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .footer-link:hover {
      color: #42A5F5;
    }

    .contact-info {
      opacity: 0.9;
    }

    .contact-item {
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      padding-top: 2rem;
      text-align: center;
    }

    .copyright {
      opacity: 0.8;
      margin: 0;
    }

    @media (max-width: 768px) {
      .footer-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `]
})
export class FooterComponent {}