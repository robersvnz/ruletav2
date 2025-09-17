import { Component } from '@angular/core';
import { PromocionService } from 'src/app/services/promocion.service';
import confetti from 'canvas-confetti';


@Component({
  selector: 'app-ruleta',
  templateUrl: './ruleta.component.html',
  styleUrls: ['./ruleta.component.css'],
})
export class RuletaComponent {
  loading = false;
  showRoulette = false;
  shrinking = false;
  currentRotation = 0;
  result = '';
  prizes = [
    'Premio 1',
    'Premio 2',
    'Premio 3',
    'Premio 4',
    'Premio 5',
    'Premio 6',
  ];
  countdown = 0; // para el 3,2,1
  showCountdown = false;

  // Variable para el número de documento
  numeroDocumento: string = '';
  correo: string = '';
  celular: string = '';

  errorCorreo: string = '';

  mensaje: string = '';
  mensajePendiente: string = '';
  mensajeError: string = '';
  dictamen: string = '';
  estado: boolean = false;
  showPremio = false;

  isOpenTerminos: boolean = false;

  constructor(private promocionService: PromocionService) {}

  startGame() {
    this.result = '';
    this.showRoulette = true;
    setTimeout(() => {
      this.spin();
    }, 100);
  }

  evaluarYJugar() {
    this.loading = true;

    // validar dni 8 dígitos numericos
    const dniRegex = /^\d{8}$/;
    if (!dniRegex.test(this.numeroDocumento)) {
      this.mensajeError =
        'Por favor, ingresa un número de DNI válido de 8 dígitos.';
      this.loading = false;
      return;
    }

    this.mensajeError = ''; // limpiar mensaje de error previo

    this.promocionService.obtenerEvaluacion(this.numeroDocumento, this.celular).subscribe({
      next: (data) => {
        console.log('Evaluación recibida:', data);
        this.dictamen = data.dictamen;
        this.estado = data.status;

        // Verificar si el estado es true para permitir jugar
        if (this.estado) {
          // Si el dictamen es APROBADO, iniciar el juego
          if (this.dictamen === 'APROBADO') {
            console.log('Crédito aprobado. Puedes jugar.');
            this.mensajePendiente = data.mensaje;
            this.startCountdown(); // inicia cuenta regresiva
          } else {
            this.showRoulette = false;
            this.mensaje = data.mensaje;
          }
        } else {
          // Si el estado es false, mostrar mensaje de no puede jugar o rechazado
          this.mensaje = data.mensaje;
        }
      },
      error: (err) => {
        console.error('Error en la evaluación:', err);
      },
      complete: () => {
        this.loading = false; // termina cargando
      },
    });
  }

  spin() {
    this.result = '';
    this.shrinking = false;

    const wheel = document.getElementById('wheel');
    if (!wheel) return;

    // giros aleatorios (3 vueltas completas + ángulo random)
    const randomDeg = 1080 + Math.floor(Math.random() * 360);
    this.currentRotation += randomDeg;

    // aplicamos rotación con variable CSS
    wheel.style.setProperty('--final-rotation', `${this.currentRotation}deg`);

    // calcular premio
    const actualDeg = ((this.currentRotation % 360) + 360) % 360;
    const prizeIndex = Math.floor((360 - actualDeg) / 60) % this.prizes.length;

    // cuando termina el giro (4s) → achicar
    setTimeout(() => {
      this.shrinking = true;

      setTimeout(() => {
        this.showRoulette = false;
        this.shrinking = false;

        // Mostrar el overlay con el premio
        this.showPremio = true;
        this.mensaje = this.mensajePendiente;
        this.mensajePendiente = '';
      }, 1000); // achicado dura 1s
    }, 4000); // giro dura 4s
  }

  startCountdown() {
    this.mensaje = ''; // limpiar mensaje previo
    this.countdown = 3;
    this.showCountdown = true;
    const interval = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        clearInterval(interval);
        this.showCountdown = false;
        this.startGame(); // iniciar el juego después de la cuenta regresiva
      }
    }, 1000); // cada segundo
  }

  cerrarPremio() {
    this.showPremio = false;
    this.mensaje = ''; // limpiar mensaje al cerrar
  }

  lanzarConfetti() {
    const duration = 2 * 1000; // 3 segundos
  const end = Date.now() + duration;

  (function frame() {
    // Lado izquierdo → hacia la derecha
    confetti({  
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 }
    });

    // Lado derecho → hacia la izquierda
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
  }

  enviarCorreo(){
    this.errorCorreo = '';

  // validar vacío
  if (!this.correo || this.correo.trim() === '') {
    this.errorCorreo = 'El correo es obligatorio';
    return;
  }

  // validar formato de correo
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexCorreo.test(this.correo)) {
    this.errorCorreo = 'Formato de correo inválido';
    return;
  }

  // ✅ aquí puedes continuar con tu lógica (ejemplo: enviar al backend)
  console.log('Correo válido:', this.correo);
    
  }

  openTerminos(){
    this.isOpenTerminos = true;
  }

  closeTerminos(){
    this.isOpenTerminos = false;
  }
}
