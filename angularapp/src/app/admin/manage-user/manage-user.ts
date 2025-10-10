import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-user',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './manage-user.html',
  styleUrls: ['./manage-user.css']
})
export class ManageUserComponent implements OnInit {
  users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+91 98765 43210',
      joinDate: '2025-01-15',
      lastActive: '2025-09-21',
      status: 'Active',
      role: 'User',
      totalBookings: 5,
      totalSpent: 1250
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '+91 98765 43211',
      joinDate: '2025-02-20',
      lastActive: '2025-09-20',
      status: 'Active',
      role: 'User',
      totalBookings: 3,
      totalSpent: 850
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      phone: '+91 98765 43212',
      joinDate: '2025-03-10',
      lastActive: '2025-09-18',
      status: 'Inactive',
      role: 'User',
      totalBookings: 1,
      totalSpent: 299
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      phone: '+91 98765 43213',
      joinDate: '2025-04-05',
      lastActive: '2025-09-21',
      status: 'Active',
      role: 'Premium',
      totalBookings: 8,
      totalSpent: 2400
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david.brown@example.com',
      phone: '+91 98765 43214',
      joinDate: '2025-05-12',
      lastActive: '2025-09-19',
      status: 'Suspended',
      role: 'User',
      totalBookings: 2,
      totalSpent: 600
    }
  ];

  filteredUsers = [...this.users];
  searchQuery = '';
  selectedStatus = 'All';
  selectedRole = 'All';
  statuses = ['All', 'Active', 'Inactive', 'Suspended'];
  roles = ['All', 'User', 'Premium', 'Admin'];
  
  // Modal properties
  showAddModal = false;
  userForm = {
    name: '',
    email: '',
    phone: '',
    role: 'User',
    status: 'Active'
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    console.log('Loading users...');
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  navigateToHome(): void {
    this.router.navigate(['/user']);
  }

  filterUsers(): void {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           user.email.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           user.phone.includes(this.searchQuery);
      const matchesStatus = this.selectedStatus === 'All' || user.status === this.selectedStatus;
      const matchesRole = this.selectedRole === 'All' || user.role === this.selectedRole;
      
      return matchesSearch && matchesStatus && matchesRole;
    });
  }

  onSearchChange(): void {
    this.filterUsers();
  }

  onStatusChange(): void {
    this.filterUsers();
  }

  onRoleChange(): void {
    this.filterUsers();
  }

  updateUserStatus(userId: number, newStatus: string): void {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      user.status = newStatus;
      this.filterUsers();
    }
  }

  updateUserRole(userId: number, newRole: string): void {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      user.role = newRole;
      this.filterUsers();
    }
  }

  deleteUser(userId: number): void {
    if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      this.users = this.users.filter(user => user.id !== userId);
      this.filterUsers();
    }
  }

  addUser(): void {
    this.showAddModal = true;
    this.userForm = {
      name: '',
      email: '',
      phone: '',
      role: 'User',
      status: 'Active'
    };
  }

  saveUser(): void {
    const newUser = {
      id: Math.max(...this.users.map(u => u.id)) + 1,
      ...this.userForm,
      joinDate: new Date().toISOString().split('T')[0],
      lastActive: new Date().toISOString().split('T')[0],
      totalBookings: 0,
      totalSpent: 0
    };
    
    this.users.unshift(newUser);
    this.filterUsers();
    this.closeModal();
  }

  closeModal(): void {
    this.showAddModal = false;
    this.userForm = {
      name: '',
      email: '',
      phone: '',
      role: 'User',
      status: 'Active'
    };
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'active':
        return 'status-active';
      case 'inactive':
        return 'status-inactive';
      case 'suspended':
        return 'status-suspended';
      default:
        return 'status-default';
    }
  }

  getRoleClass(role: string): string {
    switch (role.toLowerCase()) {
      case 'premium':
        return 'role-premium';
      case 'admin':
        return 'role-admin';
      default:
        return 'role-user';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  }

  getDaysSinceLastActive(lastActive: string): number {
    const lastActiveDate = new Date(lastActive);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastActiveDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}