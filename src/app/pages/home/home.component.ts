import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Service, Product, Testimonial, CompanyInfo } from '../../services/data.service';
import { SEOService } from '../../services/seo.service';
import { CardComponent } from '../../components/card/card.component';
import { ButtonComponent } from '../../components/button/button.component';
import { TestimonialCardComponent } from '../../components/testimonial-card/testimonial-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent, TestimonialCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  services?: Service[];
  products?: Product[];
  testimonials?: Testimonial[];
  companyInfo?: CompanyInfo;

  constructor(
    private dataService: DataService,
    private seoService: SEOService
  ) { }

  ngOnInit() {
    // Load SEO data
    this.dataService.getSEOData().subscribe(seoData => {
      this.seoService.updateSEO(seoData['home']);
    });

    // Load content data
    this.dataService.getServices().subscribe(data => {
      this.services = data;
    });

    this.dataService.getProducts().subscribe(data => {
      this.products = data;
    });

    this.dataService.getTestimonials().subscribe(data => {
      this.testimonials = data;
    });

    this.dataService.getCompanyInfo().subscribe(data => {
      this.companyInfo = data;
    });
  }
}