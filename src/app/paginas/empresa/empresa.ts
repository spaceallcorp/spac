import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { Menu } from '../../layout/menu/menu';
import { Rodape } from '../../layout/rodape/rodape';

@Component({
  selector: 'app-empresa',
  imports: [Menu, Rodape, RouterLink],
  templateUrl: './empresa.html',
  styleUrl: './empresa.css'
})
export class Empresa {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    this.title.setTitle('SPACEALL | Manifesto');
    this.meta.updateTag({
      name: 'description',
      content: 'Um manifesto sobre inteligência, dados e infraestruturas. A pensar o futuro.'
    });
  }
}
