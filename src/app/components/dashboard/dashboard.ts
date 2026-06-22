import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// Apuntamos al archivo real 'punto' que acaba de crear tu terminal
import { PuntoService } from '../../services/punto'; 

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  stats: any = null;
  loading: boolean = true;

  constructor(private puntoService: PuntoService) {}

  ngOnInit(): void {
    this.puntoService.getStatsDashboard().subscribe({
      next: (data: any) => {
        this.stats = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error conectando a Django:', err);
        this.loading = false;
      }
    });
  }
}