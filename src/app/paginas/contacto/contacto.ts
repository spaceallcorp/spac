import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Menu } from '../../layout/menu/menu';
import { Rodape } from '../../layout/rodape/rodape';
import { Form } from '../../layout/form/form';

@Component({
  selector: 'app-contacto',
  imports: [
    Menu, Rodape, Form
  ],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {

  constructor(
    private meta: Meta,
    private title: Title
  ) {
    this.title.setTitle('SPACEALL | Contacto');

    this.meta.addTag({
      name: 'description',
      content: 'Fale com a SPACEALL sobre as nossas marcas, parcerias ou novos projetos.'
    });

    this.meta.addTag({
      name: 'keywords',
      content: 'Contacto SPACEALL, Fluxo Digital, AngolanVPN, Vextn, Operativuz, parcerias'
    });

    this.meta.addTag({
      name: 'robots',
      content: 'index, follow'
    });

    this.meta.addTag({
      name: 'author',
      content: 'SPACEALL'
    });

    this.meta.addTag({
      property: 'og:title',
      content: 'SPACEALL | Contacto'
    });

    this.meta.addTag({
      property: 'og:description',
      content: 'Entre em contacto com a SPACEALL. Respondemos com atenção.'
    });

    this.meta.addTag({
      property: 'og:type',
      content: 'website'
    });

    this.meta.addTag({
      property: 'og:image',
      content: 'https://spaceall.net/img/contacto-banner.jpg'
    });

    this.meta.addTag({
      property: 'og:url',
      content: 'https://spaceall.net/contacto'
    });

    this.meta.addTag({
      name: 'twitter:card',
      content: 'summary_large_image'
    });

    this.meta.addTag({
      name: 'twitter:title',
      content: 'SPACEALL | Contacto'
    });

    this.meta.addTag({
      name: 'twitter:description',
      content: 'Fale connosco sobre marcas, parcerias ou projetos.'
    });

    this.meta.addTag({
      name: 'twitter:image',
      content: 'https://spaceall.net/img/contacto-banner.jpg'
    });
  }

}
