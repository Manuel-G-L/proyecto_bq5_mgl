import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

// Importación de HttpClient para consumir la API de Node.js */
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: false
})
export class AppComponent implements OnInit {

  /* Array para almacenar los resultados del catálogo */
  tramos: any[] = [];

  /* Variable necesaria para el funcionamiento de la ventana modal obligatoria */
  tramoSeleccionado: any = null;

  /* URL del endpoint que devuelve todo el catálogo desde Oracle */
  readonly API_URL = 'http://localhost:3000/api/tramos';

  /* URL base para servir imágenes estáticas desde el BACK */
  readonly IMG_URL = 'http://localhost:3000/';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {

    /* Petición a la API usando el método GET */
    this.http.get(this.API_URL).subscribe({

      next: (data: any) => {

        /* Asignación de datos al modelo para su visualización */
        this.tramos = data;
        this.cdr.detectChanges();
      },

      /* Manejo de errores de conexión con el servidor */
      error: (err) => console.error('Error de conexión:', err)
    });
  }

  /* Lógica para abrir el modal de detalles */
  abrirModal(tramo: any) { this.tramoSeleccionado = tramo; }

  /* Lógica para cerrar el modal y limpiar el estado */
  cerrarModal() { this.tramoSeleccionado = null; }
}
