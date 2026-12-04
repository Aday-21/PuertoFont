import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonList,
  IonItem,
  IonInput,
  IonButtons,
  IonIcon,
  IonThumbnail,
  IonSkeletonText,
  ToastController,
  AlertController
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { settingsOutline, listOutline } from 'ionicons/icons';

import { ProdFont } from '../interfaces/prod-font';
import { ProdFontItemComponent } from '../components/prod-font-item/prod-font-item.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonList,
    IonItem,
    IonInput,
    IonButtons,
    IonIcon,
    IonThumbnail,
    IonSkeletonText,
    ProdFontItemComponent
  ],
})
export class HomePage {
  public cargando: boolean = true;

  private readonly imagenPorDefecto = 'https://picsum.photos/seed/new/200/200';

  private readonly productosIniciales: ProdFont[] = [
    { id: 1, nombre: "Tuberia de Cobre", cantidad: 10, imagen: "assets/img/tuberia_de_cobre.png" },
    { id: 2, nombre: "Tuberia de PVC", cantidad: 10, imagen: "assets/img/tuberia_pvc.png" },
    { id: 3, nombre: "Tuberia Multicapa", cantidad: 10, imagen: "assets/img/tuberia_multicapa.png" },
    { id: 4, nombre: "Codo de Cobre", cantidad: 10, imagen: "assets/img/codo_cobre.png" },
    { id: 5, nombre: "Codo de PVC", cantidad: 10, imagen: "assets/img/codo_pvc.png" },
    { id: 6, nombre: "Llave de Paso", cantidad: 10, imagen: "assets/img/llave_de_paso.png" },
    { id: 7, nombre: "Grifo de Cocina", cantidad: 10, imagen: "assets/img/grifo_cocina.png" },
    { id: 8, nombre: "Grifo de Baño", cantidad: 10, imagen: "assets/img/grifo_baño.png" },
    { id: 9, nombre: "Sifon de Lavabo", cantidad: 10, imagen: "assets/img/sifon_lavabo.png" },
    { id: 10, nombre: "Sifon de Fregadero", cantidad: 10, imagen: "assets/img/sifon_fregadero.png" },
    { id: 11, nombre: "Valvula de Desague", cantidad: 10, imagen: "assets/img/valvula_desague.png" },
    { id: 12, nombre: "Junta de Goma", cantidad: 10, imagen: "assets/img/junta_goma.png" },
    { id: 13, nombre: "Cinta de Teflon", cantidad: 10, imagen: "assets/img/cinta_teflon.png" },
    { id: 14, nombre: "Latiguillo Flexible", cantidad: 10, imagen: "https://picsum.photos/seed/97/200/200" },
    { id: 15, nombre: "Manguito de PVC", cantidad: 10, imagen: "https://picsum.photos/seed/98/200/200" },
    { id: 16, nombre: "Tapon de PVC", cantidad: 10, imagen: "https://picsum.photos/seed/99/200/200" },
    { id: 17, nombre: "Tuberia de Polietileno", cantidad: 10, imagen: "https://picsum.photos/seed/100/200/200" },
    { id: 18, nombre: "Reductor de PVC", cantidad: 10, imagen: "https://picsum.photos/seed/101/200/200" },
    { id: 19, nombre: "Te de PVC", cantidad: 10, imagen: "https://picsum.photos/seed/102/200/200" },
    { id: 20, nombre: "Abrazadera para Tuberia", cantidad: 10, imagen: "https://picsum.photos/seed/103/200/200" },
    { id: 21, nombre: "Vaso de Expansion", cantidad: 10, imagen: "https://picsum.photos/seed/104/200/200" },
    { id: 22, nombre: "Valvula Antirretorno", cantidad: 10, imagen: "https://picsum.photos/seed/105/200/200" },
    { id: 23, nombre: "Flexible de Ducha", cantidad: 10, imagen: "https://picsum.photos/seed/106/200/200" },
    { id: 24, nombre: "Cabezal de Ducha", cantidad: 10, imagen: "https://picsum.photos/seed/107/200/200" },
    { id: 25, nombre: "Flotador de Cisterna", cantidad: 10, imagen: "https://picsum.photos/seed/108/200/200" },
    { id: 26, nombre: "Inodoro", cantidad: 10, imagen: "https://picsum.photos/seed/109/200/200" },
    { id: 27, nombre: "Lavabo", cantidad: 10, imagen: "https://picsum.photos/seed/110/200/200" },
    { id: 28, nombre: "Fregadero", cantidad: 10, imagen: "https://picsum.photos/seed/111/200/200" },
    { id: 29, nombre: "Termo Electrico", cantidad: 10, imagen: "https://picsum.photos/seed/112/200/200" },
    { id: 30, nombre: "Calentador de Agua", cantidad: 10, imagen: "https://picsum.photos/seed/113/200/200" },
    { id: 31, nombre: "Bomba de Agua", cantidad: 10, imagen: "https://picsum.photos/seed/114/200/200" },
    { id: 32, nombre: "Manometro", cantidad: 10, imagen: "https://picsum.photos/seed/115/200/200" },
    { id: 33, nombre: "Valvula de Seguridad", cantidad: 10, imagen: "https://picsum.photos/seed/116/200/200" },
    { id: 34, nombre: "Racor de Laton", cantidad: 10, imagen: "https://picsum.photos/seed/117/200/200" },
    { id: 35, nombre: "Manguito de Cobre", cantidad: 10, imagen: "https://picsum.photos/seed/118/200/200" },
    { id: 36, nombre: "Pegamento para PVC", cantidad: 10, imagen: "https://picsum.photos/seed/119/200/200" },
    { id: 37, nombre: "Desatascador", cantidad: 10, imagen: "https://picsum.photos/seed/120/200/200" },
    { id: 38, nombre: "Llave Inglesa", cantidad: 10, imagen: "https://picsum.photos/seed/121/200/200" },
    { id: 39, nombre: "Junta de Silicona", cantidad: 10, imagen: "https://picsum.photos/seed/122/200/200" },
    { id: 40, nombre: "Valvula de Esfera", cantidad: 10, imagen: "https://picsum.photos/seed/123/200/200" },
    { id: 41, nombre: "Radiador", cantidad: 10, imagen: "https://picsum.photos/seed/124/200/200" },
    { id: 42, nombre: "Termostato", cantidad: 10, imagen: "https://picsum.photos/seed/125/200/200" },
    { id: 43, nombre: "Bote Sifonico", cantidad: 10, imagen: "https://picsum.photos/seed/126/200/200" },
    { id: 44, nombre: "Arqueta de PVC", cantidad: 10, imagen: "https://picsum.photos/seed/127/200/200" },
    { id: 45, nombre: "Sumidero de Suelo", cantidad: 10, imagen: "https://picsum.photos/seed/128/200/200" },
    { id: 46, nombre: "Tubo Corrugado", cantidad: 10, imagen: "https://picsum.photos/seed/129/200/200" },
    { id: 47, nombre: "Aireador para Grifo", cantidad: 10, imagen: "https://picsum.photos/seed/130/200/200" },
    { id: 48, nombre: "Cartucho para Grifo", cantidad: 10, imagen: "https://picsum.photos/seed/131/200/200" },
    { id: 49, nombre: "Llave de Escuadra", cantidad: 10, imagen: "https://picsum.photos/seed/132/200/200" },
    { id: 50, nombre: "Desague de Ducha", cantidad: 10, imagen: "https://picsum.photos/seed/133/200/200" }
  ];

  listaDeProductosFont: ProdFont[] = [];

  public nuevoProducto: ProdFont = {
    id: 0,
    nombre: "",
    cantidad: null as any,
    imagen: ""
  };

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ settingsOutline, listOutline });
    this.cargarProductos();
  }

  cargarProductos() {
    this.cargando = true;
    setTimeout(() => {
      this.listaDeProductosFont = [...this.productosIniciales];
      this.cargando = false;
      this.cdr.detectChanges();
    }, 2000);
  }

  // Convierte una imagen seleccionada desde el dispositivo a Data URL para previsualizar y guardar
  onArchivoImagenSeleccionado(event: Event) {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    if (!archivo) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        this.nuevoProducto.imagen = reader.result;
        this.cdr.detectChanges();
      }
    };
    reader.readAsDataURL(archivo);
  }

  agregarProducto() {
    if (!this.nuevoProducto.nombre || this.nuevoProducto.nombre.trim().length === 0) {
      this.mostrarToast('Escribe un nombre para el producto.', 'warning');
      return;
    }

    const imagenFinal = this.nuevoProducto.imagen?.trim()
      ? this.nuevoProducto.imagen.trim()
      : this.imagenPorDefecto;

    const productoParaAnadir: ProdFont = {
      ...this.nuevoProducto,
      id: Date.now(),
      cantidad: this.nuevoProducto.cantidad ?? 0,
      imagen: imagenFinal
    };

    this.listaDeProductosFont.unshift(productoParaAnadir);
    this.mostrarToast(`Añadido: ${productoParaAnadir.nombre}`, 'secondary');

    this.nuevoProducto = {
      id: 0,
      nombre: "",
      cantidad: null as any,
      imagen: ""
    };
  }

  eliminarProducto(producto: ProdFont) {
    this.listaDeProductosFont = this.listaDeProductosFont.filter(
      (item) => item.id !== producto.id
    );
    this.mostrarToast(`Producto "${producto.nombre}" eliminado.`, 'danger');
  }

  async mostrarToast(mensaje: string = '¡Hola! Esto es una notificación Toast.', color: string = 'secondary') {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 2000,
      position: 'bottom',
      color: color,
      buttons: ['OK']
    });
    await toast.present();
  }

  async mostrarAlertaSimple() {
    const alert = await this.alertController.create({
      header: 'Información de contacto',
      subHeader: 'Contactame',
      message: `Teléfono; +34 655 34 82 83 | Correo; puertofont11@gmail.com`,
      buttons: ['Entendido']
    });
    await alert.present();
  }

  async mostrarAlertaConfirmacion() {
    const alert = await this.alertController.create({
      header: '¿Estás seguro?',
      message: 'Esta acción no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            console.log('Cancelado');
          }
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          handler: () => {
            console.log('Confirmado: Elemento eliminado');
            this.mostrarToast('Confirmado: Elemento eliminado', 'primary');
          }
        }
      ]
    });
    await alert.present();
  }
}