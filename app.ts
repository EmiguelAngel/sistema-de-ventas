import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './core/layout/header/header';
import { SidebarComponent } from './core/layout/sidebar/sidebar'; // Agregar

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, SidebarComponent], // Agregar SidebarComponent
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  title = 'Sistema de Ventas';
  isLoading = false;

  ngOnInit(): void {
    this.checkBackendConnection();
  }

  private checkBackendConnection(): void {
    console.log('🚀 Sistema de Ventas iniciado');
  }
}
