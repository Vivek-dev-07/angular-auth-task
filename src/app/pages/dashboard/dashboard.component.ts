import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  userEmail: string | null = null;

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.userEmail = this.auth.getUserEmail();
  }

  logout() {
    this.auth.logout();
  }
}
