import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Menu } from '../../layout/menu/menu';
import { Hero } from '../../layout/hero/hero';
import { Rodape } from '../../layout/rodape/rodape';

export interface GrupoMarca {
  codigo: string;
  nome: string;
  categoria: string;
  descricao: string;
  dominio: string;
  url?: string;
  logo?: string;
  stageBg?: string;
  platform?: string;
  wordmarkLead?: string;
  wordmarkTail?: string;
}

export interface PilarAbordagem {
  codigo: string;
  titulo: string;
  descricao: string;
}

export interface ProjetoArea {
  categoria: string;
  nome: string;
  id?: string;
  numero: string;
  unidade?: string;
  resumo: string;
  detalhe?: string;
  status: string;
  statusTag: 'operacao' | 'construcao' | 'beta' | 'expansao';
  arte: 'edge' | 'lorawan' | 'vpn' | 'mesh' | 'comsig';
}

export interface AreaProjeto {
  nome: string;
  tagline: string;
  projetos: ProjetoArea[];
}

@Component({
  selector: 'app-inicio',
  imports: [Menu, Hero, Rodape, RouterLink, NgTemplateOutlet],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
  readonly marcas: GrupoMarca[] = [
    {
      codigo: '01',
      categoria: 'Cloud & Alojamento',
      nome: 'Fluxo Digital',
      url: 'https://fluxo-digital.com',
      dominio: 'fluxo-digital.com',
      logo: '/img/marcas/fluxo-digital-logo.jpg',
      stageBg: '#ffffff',
      descricao: 'Infraestrutura cloud, alojamento e domínios desenhados para a operação digital moderna.'
    },
    {
      codigo: '02',
      categoria: 'Privacidade & ZTNA',
      nome: 'AngolanVPN',
      url: 'https://angolanvpn.com',
      dominio: 'angolanvpn.com',
      logo: '/img/marcas/angolanvpn-logo.png',
      stageBg: '#01e7cc',
      descricao: 'Acesso remoto seguro com identidade digital e IP angolano soberano em qualquer lugar.'
    },
    {
      codigo: '03',
      categoria: 'Redes Privadas',
      nome: 'Vextn',
      url: 'https://vextn.com',
      dominio: 'vextn.com',
      logo: '/img/marcas/vextn-logo.png',
      stageBg: '#7ed957',
      descricao: 'Redes privadas de nova geração para interligar equipas, sistemas e infraestruturas sem fricção.'
    },
    {
      codigo: '04',
      categoria: 'Telecomunicações',
      nome: 'COMSigma',
      dominio: 'Omni Telecommunications Platform',
      stageBg: '#0d1211',
      platform: 'Omni Telecommunications Platform',
      wordmarkLead: 'COM',
      wordmarkTail: 'Sigma',
      descricao: 'Uma plataforma única de telecomunicações, pensada para unir serviços de voz, dados e conectividade numa só camada operacional.'
    }
  ];

  readonly abordagem: PilarAbordagem[] = [
    {
      codigo: '01',
      titulo: 'Inteligência',
      descricao: 'Sistemas pensados para trazer clareza à complexidade e sustentar decisões críticas com precisão.'
    },
    {
      codigo: '02',
      titulo: 'Dados',
      descricao: 'Tratamos os dados como matéria viva — estruturados com contexto, soberania e direção.'
    },
    {
      codigo: '03',
      titulo: 'Infraestruturas',
      descricao: 'Construímos as fundações discretas e resilientes que permitem a marcas e organizações escalar.'
    }
  ];

  readonly areasProjeto: AreaProjeto[] = [
    {
      nome: 'Software',
      tagline: 'Inteligência e Dados',
      projetos: [
        {
          categoria: 'Comunicação',
          nome: 'COMSigma-OS',
          numero: 'B',
          unidade: 'beta',
          status: 'Em fase beta',
          statusTag: 'beta',
          arte: 'comsig',
          resumo: 'Sistemas de comunicação off-grid com encriptação de nível militar.',
          detalhe: 'Software — Inteligência e Dados'
        }
      ]
    },
    {
      nome: 'Infraestrutura',
      tagline: 'Computação · Rede · Acesso',
      projetos: [
        {
          categoria: 'Computação',
          nome: 'Edge DataCenters',
          id: 'spac-edc-la01',
          numero: '01',
          unidade: 'site edge',
          status: 'Em construção',
          statusTag: 'construcao',
          arte: 'edge',
          resumo: 'Data center edge junto à origem dos dados, em Morro Bento.',
          detalhe: 'Parceiro: Envictus Networks'
        },
        {
          categoria: 'Rede',
          nome: 'vextn',
          numero: '02/03',
          unidade: 'nós em operação',
          status: 'Em operação',
          statusTag: 'operacao',
          arte: 'lorawan',
          resumo: 'Nós luanda01 e luanda02 em operação; luanda03 em construção.'
        },
        {
          categoria: 'Rede',
          nome: 'AngolanVPN',
          numero: '+500',
          unidade: 'utilizadores',
          status: 'Em operação',
          statusTag: 'operacao',
          arte: 'vpn',
          resumo: 'Usuários em mais de 10 países.'
        },
        {
          categoria: 'Acesso',
          nome: 'SpaceallID',
          numero: '+14 km',
          unidade: 'cobertura',
          status: 'Em expansão',
          statusTag: 'expansao',
          arte: 'mesh',
          resumo: 'Redes mesh com subscrição única e múltiplos serviços.',
          detalhe: 'Spaceall Text · Spaceall Vision · Spaceall Talk — mais de 14 km de cobertura em Luanda e em expansão.'
        }
      ]
    }
  ];

  readonly unidadesNegocio: ProjetoArea[] = [
    {
      categoria: 'Desenvolvimento & Web Hosting',
      nome: 'Fluxodigital',
      numero: '01',
      unidade: 'unidade',
      status: '',
      statusTag: 'operacao',
      arte: 'comsig',
      resumo: 'Desenvolvimento de software e web hosting.'
    }
  ];

  readonly parceiros = [
    'Envictus Networks',
    'Quanto',
    'StatusCo'
  ];

  // Tabs das áreas de projetos com rotação automática
  readonly activeArea = signal(0);
  readonly previousArea = signal(-1);

  // Dropdowns das marcas
  readonly marcasAbertas: Record<string, boolean> = {};

  private readonly destroyRef = inject(DestroyRef);
  private rotationTimer: ReturnType<typeof setInterval> | undefined;
  private isBrowser = false;

  toggleMarca(codigo: string): void {
    this.marcasAbertas[codigo] = !this.marcasAbertas[codigo];
  }

  isMarcaAberta(codigo: string): boolean {
    return !!this.marcasAbertas[codigo];
  }

  selectArea(index: number): void {
    if (index === this.activeArea() || index < 0 || index >= this.areasProjeto.length) {
      return;
    }
    this.previousArea.set(this.activeArea());
    this.activeArea.set(index);
    if (this.isBrowser) {
      this.startAreaRotation();
    }
  }

  private startAreaRotation(): void {
    this.stopAreaRotation();
    this.rotationTimer = setInterval(() => {
      const next = (this.activeArea() + 1) % this.areasProjeto.length;
      this.previousArea.set(this.activeArea());
      this.activeArea.set(next);
    }, 3000);
  }

  private stopAreaRotation(): void {
    if (this.rotationTimer !== undefined) {
      clearInterval(this.rotationTimer);
      this.rotationTimer = undefined;
    }
  }

  constructor(
    private meta: Meta,
    private title: Title
  ) {
    this.title.setTitle('SPACEALL | Inteligência. Dados. Infraestruturas.');

    afterNextRender(() => {
      this.isBrowser = true;
      this.startAreaRotation();
    });

    this.destroyRef.onDestroy(() => {
      this.stopAreaRotation();
    });

    this.meta.addTag({
      name: 'description',
      content: 'Ecossistema SPACEALL: marcas de cloud, privacidade, redes privadas e telecomunicações, com projetos de infraestrutura em edge computing e LoRaWAN.'
    });

    this.meta.addTag({
      name: 'keywords',
      content: 'SPACEALL, inteligência, dados, infraestruturas, cloud, redes privadas, telecomunicações, edge data center, LoRaWAN'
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
      content: 'Um ecossistema de marcas e infraestruturas. A pensar o futuro.'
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
      content: 'Um ecossistema de marcas e infraestruturas. A pensar o futuro.'
    });

    this.meta.addTag({
      name: 'twitter:image',
      content: 'https://spaceall.net/images/cover-spaceall.jpg'
    });
  }
}
