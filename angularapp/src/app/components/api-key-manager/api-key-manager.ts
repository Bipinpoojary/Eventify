import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { ApiConfigService } from '../../service/api-config.service';
import { RealtimeDataService } from '../../service/realtime-data.service';

@Component({
  selector: 'app-api-key-manager',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './api-key-manager.html',
  styleUrls: ['./api-key-manager.css']
})
export class ApiKeyManagerComponent implements OnInit {
  apiKeyForm: FormGroup;
  isRealTimeEnabled = false;
  connectionStatus = 'disconnected';
  testResults: { [key: string]: 'success' | 'error' | 'testing' | null } = {};

  constructor(
    private fb: FormBuilder,
    private apiConfig: ApiConfigService,
    private realtimeData: RealtimeDataService
  ) {
    this.apiKeyForm = this.fb.group({
      eventbriteApiKey: ['', Validators.required],
      eventbriteClientId: ['', Validators.required],
      ticketmasterApiKey: ['', Validators.required],
      seatgeekApiKey: ['', Validators.required],
      weatherApiKey: ['', Validators.required],
      mapsApiKey: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCurrentApiKeys();
    this.isRealTimeEnabled = this.realtimeData.isRealTimeEnabled();
  }

  loadCurrentApiKeys(): void {
    const config = this.apiConfig.getConfig();
    this.apiKeyForm.patchValue({
      eventbriteApiKey: config.eventbrite.apiKey,
      eventbriteClientId: config.eventbrite.clientId,
      ticketmasterApiKey: config.ticketmaster.apiKey,
      seatgeekApiKey: config.seatgeek.apiKey,
      weatherApiKey: config.weather.apiKey,
      mapsApiKey: config.maps.apiKey
    });
  }

  saveApiKeys(): void {
    if (this.apiKeyForm.valid) {
      const formValue = this.apiKeyForm.value;
      
      // Update API keys
      this.apiConfig.updateApiKey('eventbrite', formValue.eventbriteApiKey);
      this.apiConfig.updateApiKey('ticketmaster', formValue.ticketmasterApiKey);
      this.apiConfig.updateApiKey('seatgeek', formValue.seatgeekApiKey);
      this.apiConfig.updateApiKey('weather', formValue.weatherApiKey);
      this.apiConfig.updateApiKey('maps', formValue.mapsApiKey);

      // Update Eventbrite client ID
      const eventbriteConfig = this.apiConfig.getEventbriteConfig();
      eventbriteConfig.clientId = formValue.eventbriteClientId;

      alert('API keys saved successfully!');
    } else {
      alert('Please fill in all required fields.');
    }
  }

  testApiKey(service: string): void {
    this.testResults[service] = 'testing';
    
    // Simulate API key testing
    setTimeout(() => {
      const isValid = this.apiConfig.isApiKeyValid(service as any);
      this.testResults[service] = isValid ? 'success' : 'error';
    }, 2000);
  }

  testAllApis(): void {
    const services = ['eventbrite', 'ticketmaster', 'seatgeek', 'weather', 'maps'];
    services.forEach(service => this.testApiKey(service));
  }

  toggleRealTimeUpdates(): void {
    this.isRealTimeEnabled = !this.isRealTimeEnabled;
    if (this.isRealTimeEnabled) {
      this.realtimeData.startAutoRefresh();
    } else {
      this.realtimeData.stopAutoRefresh();
    }
  }

  getApiKeyStatus(service: string): 'valid' | 'invalid' | 'not_configured' {
    const isValid = this.apiConfig.isApiKeyValid(service as any);
    const config = this.apiConfig.getConfig();
    const apiKey = (config as any)[service]?.apiKey;
    
    if (!apiKey || apiKey.includes('YOUR_')) {
      return 'not_configured';
    }
    return isValid ? 'valid' : 'invalid';
  }

  getStatusIcon(status: 'valid' | 'invalid' | 'not_configured'): string {
    switch (status) {
      case 'valid': return '✅';
      case 'invalid': return '❌';
      case 'not_configured': return '⚠️';
      default: return '❓';
    }
  }

  getStatusText(status: 'valid' | 'invalid' | 'not_configured'): string {
    switch (status) {
      case 'valid': return 'API Key Valid';
      case 'invalid': return 'API Key Invalid';
      case 'not_configured': return 'Not Configured';
      default: return 'Unknown';
    }
  }

  getStatusColor(status: 'valid' | 'invalid' | 'not_configured'): string {
    switch (status) {
      case 'valid': return '#28a745';
      case 'invalid': return '#dc3545';
      case 'not_configured': return '#ffc107';
      default: return '#6c757d';
    }
  }

  getTestResultIcon(service: string): string {
    const result = this.testResults[service];
    switch (result) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'testing': return '⏳';
      default: return '';
    }
  }

  getTestResultText(service: string): string {
    const result = this.testResults[service];
    switch (result) {
      case 'success': return 'Test Passed';
      case 'error': return 'Test Failed';
      case 'testing': return 'Testing...';
      default: return 'Not Tested';
    }
  }

  getTestResultColor(service: string): string {
    const result = this.testResults[service];
    switch (result) {
      case 'success': return '#28a745';
      case 'error': return '#dc3545';
      case 'testing': return '#007bff';
      default: return '#6c757d';
    }
  }

  openApiKeyGuide(service: string): void {
    const guides: { [key: string]: string } = {
      eventbrite: 'https://www.eventbrite.com/platform/api-keys/',
      ticketmaster: 'https://developer.ticketmaster.com/products-and-docs/apis/getting-started/',
      seatgeek: 'https://platform.seatgeek.com/',
      weather: 'https://openweathermap.org/api',
      maps: 'https://developers.google.com/maps/documentation/javascript/get-api-key'
    };
    
    window.open(guides[service], '_blank');
  }
}
