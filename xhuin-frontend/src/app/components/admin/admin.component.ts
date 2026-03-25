import { Component } from '@angular/core';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html'
})
export class AdminComponent {
  // Objeto para guardar lo que escribimos en el formulario
  nuevoEvento = {
    titulo: '',
    descripcion: '',
    fecha: '',
    imagen_url: ''
  };

  constructor(private dataService: DataService) {}

  enviarEvento() {
    this.dataService.addEvento(this.nuevoEvento).subscribe(res => {
      alert('¡Evento guardado con éxito!');
      // Limpiamos el formulario
      this.nuevoEvento = { titulo: '', descripcion: '', fecha: '', imagen_url: '' };
    });
  }
}