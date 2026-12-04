import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonItem,
  IonThumbnail,
  IonLabel,
  IonButton,
  GestureController,
  Gesture
} from '@ionic/angular';
import { ProdFont } from '../../interfaces/prod-font';

@Component({
  selector: 'app-prod-font-item',
  templateUrl: './prod-font-item.component.html',
  styleUrls: ['./prod-font-item.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonButton
  ]
})
export class ProdFontItemComponent implements AfterViewInit, OnDestroy {
  @Input() prod_font!: ProdFont;
  @Output() alVer = new EventEmitter<ProdFont>();
  @Output() alEliminar = new EventEmitter<ProdFont>();

  @ViewChild('filaProducto', { read: ElementRef }) filaProducto!: ElementRef;

  private gesture?: Gesture;

  constructor(private gestureCtrl: GestureController) {}

  ngAfterViewInit() {
    if (!this.filaProducto?.nativeElement) {
      return;
    }

    const elemento = this.filaProducto.nativeElement;

    this.gesture = this.gestureCtrl.create({
      el: elemento,
      gestureName: 'swipe-delete',
      threshold: 15,
      onStart: () => {
        elemento.style.transition = 'none';
      },
      onMove: (ev) => {
        if (ev.deltaX < 0) {
          elemento.style.transform = `translateX(${ev.deltaX}px)`;
        }
      },
      onEnd: (ev) => {
        const umbralEliminacion = elemento.offsetWidth * 0.4;

        if (ev.deltaX < 0 && Math.abs(ev.deltaX) > umbralEliminacion) {
          elemento.style.transition = '.2s ease-out';
          elemento.style.transform = 'translateX(-100%)';
          console.log(`¡Eliminar producto ${this.prod_font.id} (${this.prod_font.nombre})!`);

          setTimeout(() => {
            this.alEliminar.emit(this.prod_font);
          }, 200);
        } else {
          elemento.style.transition = '.2s ease-out';
          elemento.style.transform = 'translateX(0px)';
        }
      }
    });

    this.gesture.enable(true);
  }

  ngOnDestroy() {
    this.gesture?.destroy();
  }

  verProducto(producto: ProdFont) {
    this.alVer.emit(producto);
  }
}