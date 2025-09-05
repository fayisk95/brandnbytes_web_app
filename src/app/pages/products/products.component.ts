import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Product } from '../../services/data.service';
import { SEOService } from '../../services/seo.service';
import { CardComponent } from '../../components/card/card.component';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
  template: `
    <div class="products-page">
      <!-- Hero Section -->
      <section class="page-hero">
        <div class="container">
          <div class="hero-content">
            <h1 class="page-title">Our Products</h1>
            <p class="page-description">
              Innovative software solutions designed to solve real-world business challenges
            </p>
          </div>
        </div>
      </section>

      <!-- Products Grid -->
      <section class="products-section">
        <div class="container">
          <div class="products-grid" *ngIf="products.length > 0; else noProducts">
            <div class="product-card" *ngFor="let product of products">
              <app-card [title]="product.name" [hoverable]="true">
                <div class="product-content">
                  <img [src]="product.image" [alt]="product.name" class="product-image">
                  <p class="product-description">{{ product.description }}</p>
                  
                  <div class="product-features">
                    <h4 class="features-title">Key Features:</h4>
                    <ul class="features-list">
                      <li *ngFor="let feature of product.features">{{ feature }}</li>
                    </ul>
                  </div>

                  <div class="product-actions">
                    <app-button variant="primary" (click)="learnMore(product)">Learn More</app-button>
                    <app-button variant="outline" routerLink="/contact">Request Demo</app-button>
                  </div>
                </div>
              </app-card>
            </div>
          </div>

          <ng-template #noProducts>
            <div class="no-products">
              <div class="no-products-content">
                <div class="no-products-icon">🚀</div>
                <h3 class="no-products-title">Exciting Products Coming Soon!</h3>
                <p class="no-products-description">
                  We're currently developing innovative solutions that will revolutionize how businesses operate. 
                  Stay tuned for updates on our upcoming product launches.
                </p>
                <app-button variant="primary" routerLink="/contact">Get Notified</app-button>
              </div>
            </div>
          </ng-template>
        </div>
      </section>

      <!-- Custom Development CTA -->
      <section class="custom-development-cta">
        <div class="container">
          <div class="cta-content">
            <h2 class="cta-title">Need a Custom Solution?</h2>
            <p class="cta-description">
              Our products are just the beginning. We also create custom software solutions 
              tailored specifically to your business requirements.
            </p>
            <div class="cta-buttons">
              <app-button variant="primary" routerLink="/services">View Services</app-button>
              <app-button variant="secondary" routerLink="/contact">Discuss Your Needs</app-button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .products-page {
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

    .products-section {
      padding: 5rem 0;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 3rem;
    }

    .product-card {
      height: 100%;
    }

    .product-content {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .product-image {
      width: 100%;
      height: 250px;
      object-fit: cover;
      border-radius: 8px;
      margin-bottom: 1.5rem;
    }

    .product-description {
      font-size: 1.1rem;
      color: #6E6E6E;
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .product-features {
      margin-bottom: 2rem;
    }

    .features-title {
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

    .product-actions {
      margin-top: auto;
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .no-products {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }

    .no-products-content {
      text-align: center;
      max-width: 500px;
    }

    .no-products-icon {
      font-size: 4rem;
      margin-bottom: 1.5rem;
    }

    .no-products-title {
      font-size: 2rem;
      font-weight: 700;
      color: #004C97;
      margin-bottom: 1rem;
    }

    .no-products-description {
      font-size: 1.1rem;
      color: #6E6E6E;
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .custom-development-cta {
      padding: 5rem 0;
      background: linear-gradient(135deg, #F8F9FA 0%, #E3F2FD 100%);
    }

    .cta-content {
      text-align: center;
      max-width: 700px;
      margin: 0 auto;
    }

    .cta-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #004C97;
      margin-bottom: 1rem;
    }

    .cta-description {
      font-size: 1.2rem;
      color: #6E6E6E;
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    @media (max-width: 768px) {
      .products-page {
        padding-top: 70px;
      }

      .page-title {
        font-size: 2.5rem;
      }

      .products-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .product-actions,
      .cta-buttons {
        flex-direction: column;
      }

      .cta-title {
        font-size: 2rem;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private dataService: DataService,
    private seoService: SEOService
  ) {}

  ngOnInit() {
    // Load SEO data
    this.dataService.getSEOData().subscribe(seoData => {
      this.seoService.updateSEO(seoData['products']);
    });

    // Load products data
    this.dataService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  learnMore(product: Product) {
    if (product.learnMoreUrl) {
      window.open(product.learnMoreUrl, '_blank');
    } else {
      // Redirect to contact page with product info
      // In a real app, you might want to pass the product info as query params
      alert(`More information about ${product.name} coming soon! Please contact us for details.`);
    }
  }
}