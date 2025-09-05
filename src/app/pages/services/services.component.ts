import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Service } from '../../services/data.service';
import { SEOService } from '../../services/seo.service';
import { CardComponent } from '../../components/card/card.component';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
  template: `
    <div class="services-page">
      <!-- Hero Section -->
      <section class="page-hero">
        <div class="container">
          <div class="hero-content">
            <h1 class="page-title">Our Services</h1>
            <p class="page-description">
              Comprehensive digital solutions tailored to transform your business and drive growth
            </p>
          </div>
        </div>
      </section>

      <!-- Services Grid -->
      <section class="services-section">
        <div class="container">
          <div class="services-grid">
            <div class="service-card" *ngFor="let service of services">
              <app-card [title]="service.title" [icon]="service.icon" [hoverable]="true">
                <div class="service-content">
                  <p class="service-description">{{ service.description }}</p>
                  
                  <div class="service-features">
                    <h4 class="features-title">Key Features:</h4>
                    <ul class="features-list">
                      <li *ngFor="let feature of service.features">{{ feature }}</li>
                    </ul>
                  </div>

                  <div class="case-studies" *ngIf="service.caseStudies && service.caseStudies.length > 0">
                    <h4 class="case-studies-title">Success Story:</h4>
                    <div class="case-study" *ngFor="let caseStudy of service.caseStudies.slice(0, 1)">
                      <h5 class="case-study-title">{{ caseStudy.title }}</h5>
                      <p class="case-study-description">{{ caseStudy.description }}</p>
                      <p class="case-study-results"><strong>Results:</strong> {{ caseStudy.results }}</p>
                    </div>
                  </div>

                  <div class="service-actions">
                    <app-button variant="primary" routerLink="/contact">Get Started</app-button>
                    <app-button variant="ghost" routerLink="/contact">Learn More</app-button>
                  </div>
                </div>
              </app-card>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2 class="cta-title">Ready to Get Started?</h2>
            <p class="cta-description">
              Let's discuss your project and find the perfect solution for your business needs.
            </p>
            <app-button variant="primary" routerLink="/contact">Contact Us Today</app-button>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .services-page {
      min-height: 100vh;
      padding-top: 80px;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .page-hero {
      padding: 4rem 0;
      background: linear-gradient(135deg, #F8F9FA 0%, #E3F2FD 100%);
    }

    .hero-content {
      text-align: center;
      max-width: 800px;
      margin: 0 auto;
    }

    .page-title {
      font-size: 3rem;
      font-weight: 700;
      color: #004C97;
      margin-bottom: 1rem;
      background: linear-gradient(135deg, #004C97, #1976D2);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .page-description {
      font-size: 1.2rem;
      color: #6E6E6E;
      line-height: 1.6;
    }

    .services-section {
      padding: 5rem 0;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 3rem;
    }

    .service-card {
      height: 100%;
    }

    .service-content {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .service-description {
      font-size: 1.1rem;
      color: #6E6E6E;
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .service-features {
      margin-bottom: 2rem;
    }

    .features-title,
    .case-studies-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: #004C97;
      margin-bottom: 1rem;
    }

    .features-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .features-list li {
      color: #6E6E6E;
      margin-bottom: 0.5rem;
      position: relative;
      padding-left: 1.5rem;
    }

    .features-list li:before {
      content: '✓';
      position: absolute;
      left: 0;
      color: #42A5F5;
      font-weight: bold;
    }

    .case-studies {
      background: #F8F9FA;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 2rem;
    }

    .case-study-title {
      font-size: 1rem;
      font-weight: 600;
      color: #004C97;
      margin-bottom: 0.5rem;
    }

    .case-study-description {
      color: #6E6E6E;
      margin-bottom: 1rem;
      line-height: 1.5;
    }

    .case-study-results {
      color: #6E6E6E;
      font-size: 0.9rem;
      margin: 0;
    }

    .service-actions {
      margin-top: auto;
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .cta-section {
      padding: 5rem 0;
      background: linear-gradient(135deg, #004C97 0%, #1976D2 100%);
      color: white;
    }

    .cta-content {
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }

    .cta-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .cta-description {
      font-size: 1.2rem;
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    @media (max-width: 768px) {
      .services-page {
        padding-top: 70px;
      }

      .page-title {
        font-size: 2.5rem;
      }

      .services-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .service-actions {
        flex-direction: column;
      }

      .cta-title {
        font-size: 2rem;
      }
    }
  `]
})
export class ServicesComponent implements OnInit {
  services: Service[] = [];

  constructor(
    private dataService: DataService,
    private seoService: SEOService
  ) {}

  ngOnInit() {
    // Load SEO data
    this.dataService.getSEOData().subscribe(seoData => {
      this.seoService.updateSEO(seoData['services']);
    });

    // Load services data
    this.dataService.getServices().subscribe(data => {
      this.services = data;
    });
  }
}