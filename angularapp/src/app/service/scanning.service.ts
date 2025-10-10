import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScanningService {

  constructor() {}

  // Scanner Management
  getAllScanners(): Observable<any[]> {
    // Mock implementation since this API doesn't exist
    return of([]);
  }

  getScannerById(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, name: 'Mock Scanner', status: 'active' });
  }

  createScanner(scanner: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id: 1, ...scanner });
  }

  updateScanner(id: number, scanner: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, ...scanner });
  }

  deleteScanner(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  // Scan Session Management
  startScanSession(session: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ sessionId: 'mock-session-123', status: 'active' });
  }

  endScanSession(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  // Ticket Scanning
  scanTicket(scan: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true, ticketId: scan.ticketId, status: 'valid' });
  }

  getScanHistory(eventId: number): Observable<any[]> {
    // Mock implementation since this API doesn't exist
    return of([]);
  }

  getScanAnalytics(eventId: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ totalScans: 0, validScans: 0, invalidScans: 0 });
  }

  generateScanReport(eventId: number, reportType: string): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ reportId: 'mock-report-123', downloadUrl: '#' });
  }

  // Additional methods for ticket scanner component
  scanManualEntry(ticketCode: string): Observable<any> {
    // Mock implementation
    return of({ 
      success: true, 
      ticketId: ticketCode, 
      status: 'valid',
      eventName: 'Mock Event',
      attendeeName: 'Mock Attendee'
    });
  }

  getScanStatusColor(status: string): string {
    switch (status) {
      case 'valid': return '#10b981';
      case 'invalid': return '#ef4444';
      case 'already_used': return '#f59e0b';
      case 'expired': return '#6b7280';
      default: return '#6b7280';
    }
  }

  getScanStatusIcon(status: string): string {
    switch (status) {
      case 'valid': return '✓';
      case 'invalid': return '✗';
      case 'already_used': return '⚠';
      case 'expired': return '⏰';
      default: return '?';
    }
  }

  exportScanData(scanHistory: any[], format: string): void {
    // Mock implementation
    console.log('Exporting scan data in', format, 'format');
  }

  getScannerStatus(scanner: any): string {
    return scanner?.status || 'offline';
  }

  getScannerStatusColor(status: string): string {
    switch (status) {
      case 'online': return '#10b981';
      case 'offline': return '#ef4444';
      case 'maintenance': return '#f59e0b';
      default: return '#6b7280';
    }
  }
}