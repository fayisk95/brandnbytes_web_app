import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, CompanyInfo, TeamMember } from '../../services/data.service';
import { SEOService } from '../../services/seo.service';
import { CardComponent } from '../../components/card/card.component';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent],
  template: `
    <div class="about-page">
      <!-- Hero Section -->
      <section class="page-hero">
        <div class="container">
          <div class="hero-content">
            <h1 class="page-title">About brandnbytes</h1>
            <p class="page-description" *ngIf="companyInfo">
              {{ companyInfo.story }}
            </p>
          </div>
        </div>
      </section>

      <!-- Mission & Vision -->
      <section class="mission-vision" *ngIf="companyInfo">
        <div class="container">
          <div class="mission-vision-grid">
            <app-card title="Our Mission" icon="🎯" [hoverable]="false">
              <p class="mission-text">{{ companyInfo.mission }}</p>
            </app-card>
            <app-card title="Our Vision" icon="🚀" [hoverable]="false">
              <p class="vision-text">{{ companyInfo.vision }}</p>
            </app-card>
          </div>
        </div>
      </section>

      <!-- Company Timeline -->
      <section class="timeline-section" *ngIf="companyInfo?.timeline?.length">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Our Journey</h2>
            <p class="section-subtitle">Key milestones in our growth story</p>
          </div>
          <div class="timeline">
            <div class="timeline-item" *ngFor="let event of companyInfo?.timeline; let i = index">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-year">{{ event.year }}</div>
                <h3 class="timeline-title">{{ event.title }}</h3>
                <p class="timeline-description">{{ event.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Team Section -->
      <section class="team-section" *ngIf="teamMembers.length > 0">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Meet Our Team</h2>
            <p class="section-subtitle">The talented individuals behind brandnbytes</p>
          </div>
          <div class="team-grid">
            <div class="team-member" *ngFor="let member of teamMembers">
              <app-card [hoverable]="true">
                <div class="member-content">
                  <img [src]="member.avatar" [alt]="member.name" class="member-avatar">
                  <h3 class="member-name">{{ member.name }}</h3>
                  <p class="member-position">{{ member.position }}</p>
                  <p class="member-bio">{{ member.bio }}</p>
                  <div class="member-social" *ngIf="member.social">
                    <a *ngIf="member.social.linkedin" [href]="member.social.linkedin" target="_blank" class="social-link">
                      💼
                    </a>
                    <a *ngIf="member.social.twitter" [href]="member.social.twitter" target="_blank" class="social-link">
                      🐦
                    </a>
                  </div>
                </div>
              </app-card>
            </div>
          </div>
        </div>
      </section>

      <!-- Values Section -->
      <section class="values-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">Our Values</h2>
            <p class="section-subtitle">The principles that guide everything we do</p>
          </div>
          <div class="values-grid">
            <app-card title="Innovation" icon="💡" [hoverable]="true">
              <p>We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.</p>
            </app-card>
            <app-card title="Quality" icon="⭐" [hoverable]="true">
              <p>Excellence is not negotiable. We maintain the highest standards in everything we create.</p>
            </app-card>
            <app-card title="Collaboration" icon="🤝" [hoverable]="true">
              <p>We believe in the power of teamwork and building lasting partnerships with our clients.</p>
            </app-card>
            <app-card title="Integrity" icon="🛡️" [hoverable]="true">
              <p>Transparency, honesty, and ethical practices are the foundation of our business.</p>
            </app-card>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2 class="cta-title">Ready to Work With Us?</h2>
            <p class="cta-description">
              Join the growing list of satisfied clients who trust brandnbytes with their digital transformation.
            </p>
            <div class="cta-buttons">
              <app-button variant="primary" routerLink="/contact">Start Your Project</app-button>
              <app-button variant="secondary" routerLink="/services">Explore Services</app-button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .about-page {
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

    section {
      padding: 5rem 0;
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
      max-width: 600px;
      margin: 0 auto;
    }

    /* Mission & Vision */
    .mission-vision-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 3rem;
    }

    .mission-text,
    .vision-text {
      font-size: 1.1rem;
      color: #6E6E6E;
      line-height: 1.6;
      margin: 0;
    }

    /* Timeline */
    .timeline-section {
      background: #F8F9FA;
    }

    .timeline {
      position: relative;
      max-width: 800px;
      margin: 0 auto;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 2px;
      background: linear-gradient(to bottom, #004C97, #42A5F5);
      transform: translateX(-50%);
    }

    .timeline-item {
      position: relative;
      margin-bottom: 4rem;
      display: flex;
      align-items: center;
    }

    .timeline-item:nth-child(odd) {
      flex-direction: row;
    }

    .timeline-item:nth-child(even) {
      flex-direction: row-reverse;
    }

    .timeline-marker {
      position: absolute;
      left: 50%;
      width: 20px;
      height: 20px;
      background: linear-gradient(135deg, #004C97, #42A5F5);
      border-radius: 50%;
      transform: translateX(-50%);
      z-index: 1;
    }

    .timeline-content {
      flex: 1;
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 76, 151, 0.08);
      margin: 0 3rem;
    }

    .timeline-year {
      font-size: 1.2rem;
      font-weight: 700;
      color: #42A5F5;
      margin-bottom: 0.5rem;
    }

    .timeline-title {
      font-size: 1.3rem;
      font-weight: 600;
      color: #004C97;
      margin-bottom: 1rem;
    }

    .timeline-description {
      color: #6E6E6E;
      line-height: 1.6;
      margin: 0;
    }

    /* Team Section */
    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .member-content {
      text-align: center;
    }

    .member-avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 1.5rem;
      border: 4px solid #E3F2FD;
    }

    .member-name {
      font-size: 1.3rem;
      font-weight: 600;
      color: #004C97;
      margin-bottom: 0.5rem;
    }

    .member-position {
      font-size: 1rem;
      color: #42A5F5;
      font-weight: 500;
      margin-bottom: 1rem;
    }

    .member-bio {
      color: #6E6E6E;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }

    .member-social {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    .social-link {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: #F8F9FA;
      border-radius: 50%;
      text-decoration: none;
      transition: all 0.3s ease;
    }

    .social-link:hover {
      background: #E3F2FD;
      transform: translateY(-2px);
    }

    /* Values Section */
    .values-section {
      background: #F8F9FA;
    }

    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    /* CTA Section */
    .cta-section {
      background: linear-gradient(135deg, #004C97 0%, #1976D2 100%);
      color: white;
    }

    .cta-content {
      text-align: center;
      max-width: 700px;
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

    .cta-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    @media (max-width: 768px) {
      .about-page {
        padding-top: 70px;
      }

      .page-title {
        font-size: 2.5rem;
      }

      .section-title {
        font-size: 2rem;
      }

      .mission-vision-grid,
      .team-grid,
      .values-grid {
        grid-template-columns: 1fr;
      }

      .timeline::before {
        left: 20px;
      }

      .timeline-item {
        flex-direction: column;
        align-items: flex-start;
      }

      .timeline-item:nth-child(even) {
        flex-direction: column;
      }

      .timeline-marker {
        left: 20px;
      }

      .timeline-content {
        margin: 0 0 0 3rem;
      }

      .cta-title {
        font-size: 2rem;
      }

      .cta-buttons {
        flex-direction: column;
        align-items: center;
      }
    }
  `]
})
export class AboutComponent implements OnInit {
  companyInfo?: CompanyInfo;
  teamMembers: TeamMember[] = [];

  constructor(
    private dataService: DataService,
    private seoService: SEOService
  ) {}

  ngOnInit() {
    // Load SEO data
    this.dataService.getSEOData().subscribe(seoData => {
      this.seoService.updateSEO(seoData['about']);
    });

    // Load company info
    this.dataService.getCompanyInfo().subscribe(data => {
      this.companyInfo = data;
    });

    // Load team members
    this.dataService.getTeamMembers().subscribe(data => {
      this.teamMembers = data;
    });
  }
}