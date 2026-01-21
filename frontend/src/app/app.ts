import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ApiService } from './services/api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  template: `
    <h1>Mi Aplicación</h1>
    <p>{{ mensajeBackend }}</p>
  `,
  styles: []
})
export class App implements OnInit {
  mensajeBackend: string = 'Probando conexión con el backend...';

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.apiService.testBackend().subscribe({
      next: (response) => {
        this.mensajeBackend = response;
      },
      error: (error) => {
        this.mensajeBackend = 'Error al conectar con el backend: ' + error.message;
        console.error('Error:', error);
      }
    });
  }
}
