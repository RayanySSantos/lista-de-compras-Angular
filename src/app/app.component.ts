import { Component } from '@angular/core';
import { ListaComprasComponent } from './lista-compras/lista-compras.component';

const COMPONENTS = [ ListaComprasComponent]
@Component({
  selector: 'app-root',
  imports: [...COMPONENTS],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'lista-de-compras';
}
