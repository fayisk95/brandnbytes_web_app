import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService, CompanyInfo } from '../../services/data.service';
import { SEOService } from '../../services/seo.service';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent],
  template: `
    <div class="contact-page">
      <!-- Hero Section -->
      <section class="page-hero">
        <div class="container">
          <div class="hero-content">
            <h1 class="page-title">Contact Us</h1>
            <p class="page-description">
              Ready to start your project? Get in touch with us and let's discuss how we can help transform your business.
            </p>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section class="contact-section">
        <div class="container">
          <div class="contact-grid">
            <!-- Contact Form -->
            <div class="contact-form-container">
              <h2 class="form-title">Send us a message</h2>
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
                <div class="form-group">
                  <label for="name" class="form-label">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    formControlName="name" 
                    class="form-input"
                    [class.error]="contactForm.get('name')?.invalid && contactForm.get('name')?.touched">
                  <div class="form-error" *ngIf="contactForm.get('name')?.invalid && contactForm.get('name')?.touched">
                    Name is required
                  </div>
                </div>

                <div class="form-group">
                  <label for="email" class="form-label">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    formControlName="email" 
                    class="form-input"
                    [class.error]="contactForm.get('email')?.invalid && contactForm.get('email')?.touched">
                  <div class="form-error" *ngIf="contactForm.get('email')?.invalid && contactForm.get('email')?.touched">
                    <span *ngIf="contactForm.get('email')?.errors?.['required']">Email is required</span>
                    <span *ngIf="contactForm.get('email')?.errors?.['email']">Please enter a valid email</span>
                  </div>
                </div>

                <div class="form-group">
                  <label for="subject" class="form-label">Subject</label>
                  <select id="subject" formControlName="subject" class="form-input">
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="services">Services</option>
                    <option value="products">Products</option>
                    <option value="support">Support</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </div>

                <div class="form-group">
                  <label for="message" class="form-label">Message *</label>
                  <textarea 
                    id="message" 
                    formControlName="message" 
                    rows="6" 
                    class="form-input"
                    [class.error]="contactForm.get('message')?.invalid && contactForm.get('message')?.touched"
                    placeholder="Tell us about your project or how we can help you..."></textarea>
                  <div class="form-error" *ngIf="contactForm.get('message')?.invalid && contactForm.get('message')?.touched">
                    Message is required
                  </div>
                </div>

                <div class="form-actions">
                  <app-button 
                    type="submit" 
                    variant="primary" 
                    [disabled]="contactForm.invalid || isSubmitting">
                    {{ isSubmitting ? 'Sending...' : 'Send Message' }}
                  </app-button>
                </div>
              </form>

              <div class="success-message" *ngIf="showSuccessMessage">
                <div class="success-icon">✅</div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
              </div>
            </div>

            <!-- Contact Info -->
            <div class="contact-info-container">
              <h2 class="info-title">Get in touch</h2>
              <div class="contact-info" *ngIf="companyInfo">
                <div class="contact-item">
                  <div class="contact-icon">📧</div>
                  <div class="contact-details">
                    <h4>Email</h4>
                    <a [href]="'mailto:' + companyInfo.contact.email">{{ companyInfo.contact.email }}</a>
                  </div>
                </div>

                <div class="contact-item">
                  <div class="contact-icon">📞</div>
                  <div class="contact-details">
                    <h4>Phone</h4>
                    <a [href]="'tel:' + companyInfo.contact.phone">{{ companyInfo.contact.phone }}</a>
                  </div>
                </div>

                <div class="contact-item">
                  <div class="contact-icon">📍</div>
                  <div class="contact-details">
                    <h4>Address</h4>
                    <p>{{ companyInfo.contact.address }}</p>
                  </div>
                </div>
              </div>

              <!-- Google Maps Placeholder -->
              <div class="map-container">
                <div class="map-placeholder">
                  <div class="map-content">
                    <div class="map-icon">🗺️</div>
                    <h4>Find Us Here</h4>
                    <p>Interactive map integration ready for Google Maps API</p>
                    <small>Coordinates: {{ companyInfo?.contact?.coordinates?.lat }}, {{ companyInfo?.contact?.coordinates?.lng }}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="faq-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Frequently Asked Questions</h2>
            <p class="section-subtitle">Quick answers to common questions</p>
          </div>
          <div class="faq-grid">
            <div class="faq-item">
              <h3 class="faq-question">How quickly can you start my project?</h3>
              <p class="faq-answer">We typically begin projects within 1-2 weeks of contract signing, depending on our current workload and project complexity.</p>
            </div>
            <div class="faq-item">
              <h3 class="faq-question">Do you provide ongoing support?</h3>
              <p class="faq-answer">Yes, we offer comprehensive support and maintenance packages to ensure your solution continues to perform optimally.</p>
            </div>
            <div class="faq-item">
              <h3 class="faq-question">What's your development process?</h3>
              <p class="faq-answer">We follow an agile methodology with regular client check-ins, ensuring transparency and flexibility throughout the project.</p>
            </div>
            <div class="faq-item">
              <h3 class="faq-question">Can you work with our existing systems?</h3>
              <p class="faq-answer">Absolutely! We specialize in integrating new solutions with existing infrastructure and legacy systems.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .contact-page {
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

    .contact-section {
      padding: 5rem 0;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: start;
    }

    /* Contact Form */
    .contact-form-container {
      background: white;
      padding: 3rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 76, 151, 0.08);
      position: relative;
    }

    .form-title {
      font-size: 2rem;
      font-weight: 700;
      color: #004C97;
      margin-bottom: 2rem;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-label {
      font-weight: 600;
      color: #004C97;
      margin-bottom: 0.5rem;
    }

    .form-input {
      padding: 0.75rem 1rem;
      border: 2px solid #E3F2FD;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
      background: #F8F9FA;
    }

    .form-input:focus {
      outline: none;
      border-color: #42A5F5;
      background: white;
    }

    .form-input.error {
      border-color: #f44336;
    }

    .form-error {
      color: #f44336;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }

    textarea.form-input {
      resize: vertical;
      min-height: 120px;
    }

    .form-actions {
      margin-top: 1rem;
    }

    .success-message {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: white;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      border-radius: 12px;
    }

    .success-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .success-message h3 {
      color: #004C97;
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }

    /* Contact Info */
    .contact-info-container {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .info-title {
      font-size: 2rem;
      font-weight: 700;
      color: #004C97;
      margin-bottom: 1rem;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1.5rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 76, 151, 0.08);
    }

    .contact-icon {
      font-size: 1.5rem;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
      border-radius: 50%;
      flex-shrink: 0;
    }

    .contact-details h4 {
      color: #004C97;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .contact-details a {
      color: #42A5F5;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .contact-details a:hover {
      color: #1976D2;
    }

    .contact-details p {
      color: #6E6E6E;
      margin: 0;
    }

    /* Map Container */
    .map-container {
      margin-top: 1rem;
    }

    .map-placeholder {
      background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
      border-radius: 12px;
      padding: 3rem;
      text-align: center;
      min-height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .map-content {
      color: #004C97;
    }

    .map-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .map-content h4 {
      font-size: 1.3rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .map-content p {
      margin-bottom: 1rem;
      color: #6E6E6E;
    }

    .map-content small {
      color: #6E6E6E;
      font-size: 0.8rem;
    }

    /* FAQ Section */
    .faq-section {
      padding: 5rem 0;
      background: #F8F9FA;
    }

    .section-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #004C97;
      margin-bottom: 1rem;
    }

    .section-subtitle {
      font-size: 1.2rem;
      color: #6E6E6E;
    }

    .faq-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .faq-item {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 76, 151, 0.08);
    }

    .faq-question {
      font-size: 1.2rem;
      font-weight: 600;
      color: #004C97;
      margin-bottom: 1rem;
    }

    .faq-answer {
      color: #6E6E6E;
      line-height: 1.6;
      margin: 0;
    }

    @media (max-width: 768px) {
      .contact-page {
        padding-top: 70px;
      }

      .page-title {
        font-size: 2.5rem;
      }

      .section-title {
        font-size: 2rem;
      }

      .contact-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .contact-form-container {
        padding: 2rem;
      }

      .form-title,
      .info-title {
        font-size: 1.5rem;
      }

      .faq-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent implements OnInit {
  contactForm: FormGroup;
  companyInfo?: CompanyInfo;
  isSubmitting = false;
  showSuccessMessage = false;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private seoService: SEOService
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: [''],
      message: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Load SEO data
    this.dataService.getSEOData().subscribe(seoData => {
      this.seoService.updateSEO(seoData['contact']);
    });

    // Load company info
    this.dataService.getCompanyInfo().subscribe(data => {
      this.companyInfo = data;
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        console.log('Form submitted:', this.contactForm.value);
        this.isSubmitting = false;
        this.showSuccessMessage = true;
        this.contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.showSuccessMessage = false;
        }, 5000);
      }, 2000);
    }
  }
}