import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {
  readonly messages = [
    {
      prefix: 'A inteligência começa na ',
      highlight: 'infraestrutura',
      suffix: '.',
      description: 'Construímos as bases silenciosas onde os dados ganham sentido e o futuro toma forma.'
    },
    {
      prefix: 'Dados são matéria-prima de ',
      highlight: 'possibilidade',
      suffix: '.',
      description: 'Não os guardamos apenas. Damos-lhes caminho, contexto e direção.'
    },
    {
      prefix: 'Desenhamos sistemas para um amanhã ',
      highlight: 'aberto',
      suffix: '.',
      description: 'Tecnologia como estrutura. Visão como método. O resto é consequência.'
    }
  ];

  readonly currentMessage = signal(0);
  readonly previousMessage = signal(-1);

  private readonly destroyRef = inject(DestroyRef);
  private rotationTimer: ReturnType<typeof setInterval> | undefined;
  private isBrowser = false;

  constructor() {
    afterNextRender(() => {
      this.isBrowser = true;
      this.startRotation();
    });

    this.destroyRef.onDestroy(() => {
      this.stopRotation();
    });
  }

  selectMessage(index: number): void {
    if (index === this.currentMessage() || index < 0 || index >= this.messages.length) {
      return;
    }
    this.previousMessage.set(this.currentMessage());
    this.currentMessage.set(index);
    if (this.isBrowser) {
      this.startRotation();
    }
  }

  scrollToMarcas(event: Event): void {
    if (typeof document === 'undefined') {
      return;
    }
    const target = document.getElementById('marcas');
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  private startRotation(): void {
    this.stopRotation();
    this.rotationTimer = setInterval(() => {
      const nextMessage = (this.currentMessage() + 1) % this.messages.length;
      this.previousMessage.set(this.currentMessage());
      this.currentMessage.set(nextMessage);
    }, 7000);
  }

  private stopRotation(): void {
    if (this.rotationTimer !== undefined) {
      clearInterval(this.rotationTimer);
      this.rotationTimer = undefined;
    }
  }
}
