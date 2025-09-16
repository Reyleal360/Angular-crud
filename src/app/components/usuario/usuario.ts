import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuario.html',
  styleUrls: ['./usuario.css']
})
export class UsuarioComponent implements OnInit {
  usuarios: Usuario[] = [];
  usuarioSeleccionado: Usuario = { nombre: '', email: '', edad: 0 , telefono: 0};
  editando = false;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit() {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.obtenerUsuarios().subscribe(
      usuarios => this.usuarios = usuarios
    );
  }

  guardarUsuario() {
    if (this.editando && this.usuarioSeleccionado.id) {
      this.usuarioService.actualizarUsuario(this.usuarioSeleccionado.id, this.usuarioSeleccionado)
        .subscribe(() => {
          this.cargarUsuarios();
          this.resetearFormulario();
        });
    } else {
      this.usuarioService.crearUsuario(this.usuarioSeleccionado)
        .subscribe(() => {
          this.cargarUsuarios();
          this.resetearFormulario();
        });
    }
  }

  editarUsuario(usuario: Usuario) {
    this.usuarioSeleccionado = { ...usuario };
    this.editando = true;
  }

  eliminarUsuario(id: number) {
    this.usuarioService.eliminarUsuario(id)
      .subscribe(() => this.cargarUsuarios());
  }

  resetearFormulario() {
    this.usuarioSeleccionado = { nombre: '', email: '', edad: 0, telefono: 0 };
    this.editando = false;
  }
}
