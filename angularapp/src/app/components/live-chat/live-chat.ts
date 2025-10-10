import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';

interface ChatMessage {
  id: string;
  message: string;
  sender: 'user' | 'support';
  timestamp: Date;
  isRead: boolean;
}

@Component({
  selector: 'app-live-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './live-chat.html',
  styleUrls: ['./live-chat.css']
})
export class LiveChatComponent implements OnInit, OnDestroy {
  isOpen = false;
  messages: ChatMessage[] = [];
  newMessage = '';
  isTyping = false;
  supportOnline = true;
  chatId = '';

  constructor(private apiService: ApiService) {
    this.chatId = this.generateChatId();
  }

  ngOnInit(): void {
    this.initializeChat();
    this.loadChatHistory();
  }

  ngOnDestroy(): void {
    this.closeChat();
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.scrollToBottom();
    }
  }

  sendMessage(): void {
    if (!this.newMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: this.generateMessageId(),
      message: this.newMessage.trim(),
      sender: 'user',
      timestamp: new Date(),
      isRead: true
    };

    this.messages.push(userMessage);
    this.newMessage = '';
    this.scrollToBottom();

    // Simulate support response
    this.simulateSupportResponse(userMessage.message);
  }

  private initializeChat(): void {
    // Add welcome message
    this.messages.push({
      id: this.generateMessageId(),
      message: 'Hi! I\'m your Eventify support assistant. How can I help you today?',
      sender: 'support',
      timestamp: new Date(),
      isRead: true
    });
  }

  private loadChatHistory(): void {
    // In a real app, this would load from API
    const savedMessages = localStorage.getItem(`chat_${this.chatId}`);
    if (savedMessages) {
      this.messages = JSON.parse(savedMessages);
    }
  }

  private saveChatHistory(): void {
    localStorage.setItem(`chat_${this.chatId}`, JSON.stringify(this.messages));
  }

  private simulateSupportResponse(userMessage: string): void {
    this.isTyping = true;
    
    setTimeout(() => {
      const responses = this.getSupportResponses(userMessage);
      const response: ChatMessage = {
        id: this.generateMessageId(),
        message: responses[Math.floor(Math.random() * responses.length)],
        sender: 'support',
        timestamp: new Date(),
        isRead: false
      };
      
      this.messages.push(response);
      this.isTyping = false;
      this.scrollToBottom();
      this.saveChatHistory();
    }, 1000 + Math.random() * 2000);
  }

  private getSupportResponses(message: string): string[] {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('booking') || lowerMessage.includes('ticket')) {
      return [
        'I can help you with booking tickets! What event are you interested in?',
        'For booking assistance, please let me know which event you\'d like to attend.',
        'I\'ll help you find the perfect event and book your tickets. What type of event are you looking for?'
      ];
    }
    
    if (lowerMessage.includes('refund') || lowerMessage.includes('cancel')) {
      return [
        'I understand you need help with a refund. Let me check your booking details.',
        'For cancellation and refund requests, I\'ll need your booking reference number.',
        'I can help you with the refund process. What\'s your booking ID?'
      ];
    }
    
    if (lowerMessage.includes('payment') || lowerMessage.includes('pay')) {
      return [
        'I can help you with payment issues. What payment method are you using?',
        'For payment assistance, please describe the issue you\'re experiencing.',
        'Let me help you resolve the payment problem. What error message are you seeing?'
      ];
    }
    
    if (lowerMessage.includes('event') || lowerMessage.includes('venue')) {
      return [
        'I can provide information about our events and venues. What would you like to know?',
        'For event details, I can help you find the perfect event based on your preferences.',
        'I\'ll help you discover amazing events! What type of experience are you looking for?'
      ];
    }
    
    return [
      'Thank you for your message! I\'m here to help with any questions about Eventify.',
      'I understand your concern. Let me help you with that.',
      'That\'s a great question! I\'ll do my best to assist you.',
      'I\'m here to help! Can you provide more details about what you need?'
    ];
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const chatContainer = document.querySelector('.chat-messages');
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    }, 100);
  }

  private generateChatId(): string {
    return 'chat_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private generateMessageId(): string {
    return 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private closeChat(): void {
    this.saveChatHistory();
  }

  formatTime(timestamp: Date): string {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  hasUnreadMessages(): boolean {
    return this.messages.some(m => m.sender === 'support' && !m.isRead);
  }
}
