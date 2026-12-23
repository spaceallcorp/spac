import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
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

  constructor() {
    let rotationTimer: ReturnType<typeof setInterval> | undefined;

    afterNextRender(() => {
      rotationTimer = setInterval(() => {
        const nextMessage = (this.currentMessage() + 1) % this.messages.length;
        this.previousMessage.set(this.currentMessage());
        this.currentMessage.set(nextMessage);
      }, 7000);
    });

    this.destroyRef.onDestroy(() => {
      if (rotationTimer !== undefined) {
        clearInterval(rotationTimer);
      }
    });
  }
}
