import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  caseStudies?: CaseStudy[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  features: string[];
  learnMoreUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  message: string;
  avatar?: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  avatar: string;
  social?: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  mission: string;
  vision: string;
  story: string;
  founded: string;
  timeline: TimelineEvent[];
  contact: {
    phone: string;
    email: string;
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  title: string;
  description: string;
  results: string;
}

export interface SEOData {
  [key: string]: {
    title: string;
    description: string;
    keywords: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private baseUrl = '/assets/data';

  constructor(private http: HttpClient) {}

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.baseUrl}/services.json`);
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products.json`);
  }

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.baseUrl}/testimonials.json`);
  }

  getTeamMembers(): Observable<TeamMember[]> {
    return this.http.get<TeamMember[]>(`${this.baseUrl}/team.json`);
  }

  getCompanyInfo(): Observable<CompanyInfo> {
    return this.http.get<CompanyInfo>(`${this.baseUrl}/company.json`);
  }

  getSEOData(): Observable<SEOData> {
    return this.http.get<SEOData>(`${this.baseUrl}/seo.json`);
  }

  getWhatsAppNumber(): Observable<{number: string}> {
    return this.http.get<{number: string}>(`${this.baseUrl}/whatsapp.json`);
  }
}