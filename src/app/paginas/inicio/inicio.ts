import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Menu } from '../../layout/menu/menu';
import { Hero } from '../../layout/hero/hero';
import { Rodape } from '../../layout/rodape/rodape';

@Component({
  selector: 'app-inicio',
  imports: [
    Menu, Hero, Rodape
  ],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {

  constructor(
    private meta: Meta,
    private title: Title
  ) {
    this.title.setTitle('SPACEALL | Inteligência. Dados. Infraestruturas.');

    this.meta.addTag({
      name: 'description',
      content: 'Um manifesto sobre inteligência, dados e infraestruturas. A pensar o futuro.'
    });

    this.meta.addTag({
      name: 'keywords',
      content: 'SPACEALL, inteligência, dados, infraestruturas, futuro, tecnologia'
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
      content: 'SPACEALL | Inteligência. Dados. Infraestruturas.'
    });

    this.meta.addTag({
      property: 'og:description',
      content: 'Um manifesto sobre inteligência, dados e infraestruturas. A pensar o futuro.'
    });

    this.meta.addTag({
      property: 'og:type',
      content: 'website'
    });

    this.meta.addTag({
      property: 'og:image',
      content: 'https://spaceall.net/images/cover-spaceall.jpg'
    });

    this.meta.addTag({
      property: 'og:url',
      content: 'https://spaceall.net/'
    });

    this.meta.addTag({
      name: 'twitter:card',
      content: 'summary_large_image'
    });

    this.meta.addTag({
      name: 'twitter:title',
      content: 'SPACEALL | Inteligência. Dados. Infraestruturas.'
    });

    this.meta.addTag({
      name: 'twitter:description',
      content: 'Um manifesto sobre inteligência, dados e infraestruturas.'
    });

    this.meta.addTag({
      name: 'twitter:image',
      content: 'https://spaceall.net/images/cover-spaceall.jpg'
    });
  }

}
