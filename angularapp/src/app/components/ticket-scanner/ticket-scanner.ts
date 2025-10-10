import { Component, OnInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScanningService } from '../../service/scanning.service';
import { TicketScan, ScanSession, TicketScanner } from '../../model/scanning.model';

@Component({
  selector: 'app-ticket-scanner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-scanner.html',
  styleUrls: ['./ticket-scanner.css']
})
export class TicketScannerComponent implements OnInit, OnDestroy {
  @Input() eventId: number = 0;
  @Input() venueId: number = 0;
  @Input() scannerId: number = 0;
  @Output() scanResult = new EventEmitter<TicketScan>();
  @Output() sessionStarted = new EventEmitter<ScanSession>();
  @Output() sessionEnded = new EventEmitter<ScanSession>();

  // Scanner state
  isScanning = false;
  currentSession: ScanSession | null = null;
  activeScanners: TicketScanner[] = [];
  selectedScanner: TicketScanner | null = null;

  // Scan data
  scanHistory: TicketScan[] = [];
  recentScans: TicketScan[] = [];
  scanStats = {
    totalScans: 0,
    validScans: 0,
    invalidScans: 0,
    duplicateScans: 0,
    expiredScans: 0
  };

  // Manual entry
  manualTicketCode = '';
  showManualEntry = false;

  // Camera and scanning
  cameraStream: MediaStream | null = null;
  videoElement: HTMLVideoElement | null = null;
  canvasElement: HTMLCanvasElement | null = null;
  scanningInterval: any;

  // UI state
  loading = false;
  error = '';
  showHistory = false;
  showStats = false;

  // Real-time updates
  updateInterval: any;

  constructor(private scanningService: ScanningService) {}

  ngOnInit(): void {
    this.loadScanners();
    this.setupRealTimeUpdates();
  }

  ngOnDestroy(): void {
    this.stopScanning();
    this.endCurrentSession();
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
  }

  loadScanners(): void {
    this.scanningService.getAllScanners().subscribe({
      next: (scanners) => {
        this.activeScanners = scanners.filter(scanner => scanner.isActive);
        if (this.activeScanners.length > 0) {
          this.selectedScanner = this.activeScanners[0];
        }
      },
      error: (error) => {
        console.error('Error loading scanners:', error);
        this.error = 'Failed to load scanners';
      }
    });
  }

  setupRealTimeUpdates(): void {
    this.updateInterval = setInterval(() => {
      this.loadScanHistory();
      this.updateScanStats();
    }, 5000); // Update every 5 seconds
  }

  startScanning(): void {
    if (!this.selectedScanner) {
      this.error = 'No scanner selected';
      return;
    }

    this.loading = true;
    this.error = '';

    // Start scan session
    const session: ScanSession = {
      scannerId: this.selectedScanner.id || 0,
      eventId: this.eventId,
      venueId: this.venueId,
      startedAt: new Date().toISOString(),
      totalScans: 0,
      validScans: 0,
      invalidScans: 0,
      duplicateScans: 0,
      status: 'active'
    };

    this.scanningService.startScanSession(session).subscribe({
      next: (startedSession) => {
        this.currentSession = startedSession;
        this.isScanning = true;
        this.loading = false;
        this.sessionStarted.emit(startedSession);
        this.startCamera();
      },
      error: (error) => {
        console.error('Error starting scan session:', error);
        this.error = 'Failed to start scanning session';
        this.loading = false;
      }
    });
  }

  stopScanning(): void {
    this.isScanning = false;
    this.stopCamera();
    
    if (this.scanningInterval) {
      clearInterval(this.scanningInterval);
    }
  }

  endCurrentSession(): void {
    if (this.currentSession) {
      this.scanningService.endScanSession(this.currentSession.id || 0).subscribe({
        next: (endedSession) => {
          this.sessionEnded.emit(endedSession);
          this.currentSession = null;
        },
        error: (error) => {
          console.error('Error ending scan session:', error);
        }
      });
    }
  }

  startCamera(): void {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      }).then(stream => {
        this.cameraStream = stream;
        this.videoElement = document.getElementById('scanner-video') as HTMLVideoElement;
        this.canvasElement = document.getElementById('scanner-canvas') as HTMLCanvasElement;
        
        if (this.videoElement) {
          this.videoElement.srcObject = stream;
          this.videoElement.play();
        }
        
        // Start scanning for QR codes
        this.startQRCodeDetection();
      }).catch(error => {
        console.error('Error accessing camera:', error);
        this.error = 'Camera access denied. Please enable camera permissions.';
        this.loading = false;
      });
    } else {
      this.error = 'Camera not supported on this device';
      this.loading = false;
    }
  }

  stopCamera(): void {
    if (this.cameraStream) {
      this.cameraStream.getTracks().forEach(track => track.stop());
      this.cameraStream = null;
    }
    
    if (this.videoElement) {
      this.videoElement.srcObject = null;
    }
  }

  startQRCodeDetection(): void {
    // In a real implementation, you would use a QR code detection library
    // For now, we'll simulate QR code detection
    this.scanningInterval = setInterval(() => {
      this.simulateQRCodeScan();
    }, 2000);
  }

  simulateQRCodeScan(): void {
    // Simulate QR code detection
    const mockQRCode = `TICKET_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.processScannedCode(mockQRCode);
  }

  processScannedCode(code: string): void {
    const scan: TicketScan = {
      ticketId: 0, // This would be resolved from the code
      scannerId: this.selectedScanner?.id || 0,
      sessionId: this.currentSession?.id,
      eventId: this.eventId,
      venueId: this.venueId,
      scannedAt: new Date().toISOString(),
      status: {
        id: 1,
        status: 'valid',
        description: 'Ticket validated successfully'
      },
      location: this.selectedScanner?.location || 'Main Entrance',
      deviceInfo: {
        deviceId: this.selectedScanner?.deviceId || 'unknown',
        deviceName: this.selectedScanner?.name || 'Unknown Device',
        os: 'Web',
        osVersion: '1.0',
        appVersion: '1.0'
      },
      isValid: true,
      metadata: {
        scanMethod: 'qr',
        scanDuration: Math.random() * 1000,
        retryCount: 0,
        networkLatency: Math.random() * 100,
        offlineMode: false,
        syncPending: false
      }
    };

    this.scanningService.scanTicket(scan).subscribe({
      next: (result) => {
        this.recentScans.unshift(result);
        this.scanHistory.unshift(result);
        this.updateScanStats();
        this.scanResult.emit(result);
        
        // Update session stats
        if (this.currentSession) {
          this.currentSession.totalScans++;
          if (result.isValid) {
            this.currentSession.validScans++;
          } else {
            this.currentSession.invalidScans++;
          }
        }
      },
      error: (error) => {
        console.error('Error processing scan:', error);
        this.error = 'Failed to process ticket scan';
      }
    });
  }

  scanManualEntry(): void {
    if (!this.manualTicketCode.trim()) {
      this.error = 'Please enter a ticket code';
      return;
    }

    this.scanningService.scanManualEntry(this.manualTicketCode).subscribe({
      next: (result) => {
        this.recentScans.unshift(result);
        this.scanHistory.unshift(result);
        this.updateScanStats();
        this.scanResult.emit(result);
        this.manualTicketCode = '';
        this.showManualEntry = false;
      },
      error: (error) => {
        console.error('Error processing manual scan:', error);
        this.error = 'Invalid ticket code';
      }
    });
  }

  loadScanHistory(): void {
    if (this.eventId) {
      this.scanningService.getScanHistory(this.eventId).subscribe({
        next: (history) => {
          this.scanHistory = history;
          this.recentScans = history.slice(0, 10);
        },
        error: (error) => {
          console.error('Error loading scan history:', error);
        }
      });
    }
  }

  updateScanStats(): void {
    this.scanStats = {
      totalScans: this.scanHistory.length,
      validScans: this.scanHistory.filter(scan => scan.isValid).length,
      invalidScans: this.scanHistory.filter(scan => !scan.isValid).length,
      duplicateScans: this.scanHistory.filter(scan => scan.status?.status === 'already_used').length,
      expiredScans: this.scanHistory.filter(scan => scan.status?.status === 'expired').length
    };
  }

  selectScanner(scanner: TicketScanner): void {
    this.selectedScanner = scanner;
  }

  toggleManualEntry(): void {
    this.showManualEntry = !this.showManualEntry;
    this.error = '';
  }

  toggleHistory(): void {
    this.showHistory = !this.showHistory;
    if (this.showHistory) {
      this.loadScanHistory();
    }
  }

  toggleStats(): void {
    this.showStats = !this.showStats;
  }

  clearError(): void {
    this.error = '';
  }

  // Utility methods
  getScanStatusColor(status: string): string {
    return this.scanningService.getScanStatusColor(status);
  }

  getScanStatusIcon(status: string): string {
    return this.scanningService.getScanStatusIcon(status);
  }

  formatScanTime(timestamp: string): string {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }

  getSuccessRate(): number {
    if (this.scanStats.totalScans === 0) return 0;
    return Math.round((this.scanStats.validScans / this.scanStats.totalScans) * 100);
  }

  exportScanData(): void {
    this.scanningService.exportScanData(this.scanHistory, 'csv');
  }

  // Scanner status
  getScannerStatus(scanner: TicketScanner): string {
    return this.scanningService.getScannerStatus(scanner);
  }

  getScannerStatusColor(status: string): string {
    return this.scanningService.getScannerStatusColor(status);
  }

  // Real-time indicators
  isSessionActive(): boolean {
    return this.currentSession?.status === 'active';
  }

  getSessionDuration(): string {
    if (!this.currentSession) return '0:00';
    
    const start = new Date(this.currentSession.startedAt);
    const now = new Date();
    const diff = Math.floor((now.getTime() - start.getTime()) / 1000);
    
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;
    
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}
