import { CaseLayout, Reveal, TextBlock } from '@/app/components/case/CaseLayout';
import { projects } from '@/app/data/projects';
import type { Language } from '@/app/data/translations';

interface PinarRosaCaseProps {
  language: Language;
}

// Colores que usa la web publicada de Pinar Rosa (la marca ya existía antes del proyecto)
const PR = {
  slate: '#2e3742',
  ink: '#0b0e10',
  soft: '#F1F2F4',
};

export const PR_IMAGES = {
  home: '/pinar-rosa/home.png',
  studio: '/pinar-rosa/estudio.png',
  developments: '/pinar-rosa/desarrollos.png',
  blog: '/pinar-rosa/blog.png',
  contact: '/pinar-rosa/contacto.png',
  instagram: '/pinar-rosa/instagram-perfil.jpg',
};

const content = {
  es: {
    linkLabel: 'Ver sitio',
    descriptionLabel: 'Descripción',
    description:
      'Sitio web de Pinar Rosa, estudio de arquitectura y desarrolladora, para mostrar sus tres casas en venta en Pinamar y recibir consultas o nuevos proyectos.',
    serviceLabel: 'Servicio',
    service: ['Diseño UX/UI', 'Desarrollo web', 'Contenido para Instagram'],
    yearLabel: 'Año',
    platformLabel: 'Plataforma',
    platform: 'Web',
    languageLabel: 'Idioma',
    language: 'Español',
    heroAlt: 'Inicio del sitio de Pinar Rosa con una casa de hormigón y vidrio entre pinos',
    context: {
      label: '01. Contexto',
      text: 'Pinar Rosa es un estudio de arquitectura y desarrolladora que estaba lanzando tres casas en Pinamar Norte. Necesitaban un sitio donde mostrar cada desarrollo y que los interesados, ya sea para comprar o para encargar un proyecto propio, los contactaran directamente.',
    },
    structure: {
      label: '02. Estructura',
      text: 'El cliente definió las secciones: Inicio, El Estudio, Desarrollos, Blog y Contacto, con WhatsApp e Instagram siempre a mano. Mi trabajo fue ordenar esa información para que se lea rápido y lleve al contacto.',
      items: ['Inicio', 'El Estudio', 'Desarrollos', 'Blog', 'Contacto'],
    },
    home: {
      label: '03. Inicio',
      text: 'La portada abre con las casas: una galería de renders a pantalla completa y una frase corta que resume la propuesta, tomada de la voz que ya tenía la marca.',
    },
    studio: {
      label: '04. El Estudio',
      text: 'Explica cómo trabajan, desde la compra del lote hasta la entrega de la casa terminada, y presenta sus tres servicios: exteriores, interiorismo y arquitectura. Para encargos propios, un botón lleva directo al contacto.',
    },
    developments: {
      label: '05. Desarrollos',
      text: 'Las tres casas en venta, Casa 5, 6 y 7, con su ubicación y una ficha de cada una. Es la sección central del sitio, y todo el recorrido termina en una invitación a consultar.',
    },
    blog: {
      label: '06. Blog',
      text: 'Un espacio para contar la obra y las decisiones de arquitectura, con notas sobre materiales y sobre cómo se implanta una casa entre los pinos.',
    },
    contact: {
      label: '07. Contacto',
      text: 'Un formulario corto con el motivo de la consulta, para saber si preguntan por una casa o por un proyecto propio, además de WhatsApp con un mensaje ya escrito y el mail del estudio.',
    },
    instagram: {
      label: '08. Contenido para Instagram',
      text: 'Además de la web, armé dos meses de contenido para la cuenta de Instagram: carruseles, reels, historias y destacadas, con un calendario por semana y una grilla pensada para que el perfil se lea como arquitectura. Todo con la identidad visual que la marca ya tenía.',
      alt: 'Perfil de Instagram de Pinar Rosa con la grilla de publicaciones',
    },
    process: {
      label: '09. Proceso',
      text: 'La web se armó con las fichas de venta de las casas y el sitio anterior, y se priorizó siempre lo que el cliente quería mostrar, incluso cuando propuse otras opciones.',
    },
    result: {
      label: '10. Resultado',
      text: 'Un sitio en español, simple y claro, que presenta los tres desarrollos y deja el contacto a un clic en cada pantalla.',
    },
  },
  en: {
    linkLabel: 'View site',
    descriptionLabel: 'Description',
    description:
      'Website for Pinar Rosa, an architecture studio and developer, to showcase its three houses for sale in Pinamar and receive inquiries or new projects.',
    serviceLabel: 'Service',
    service: ['UX/UI design', 'Web development', 'Instagram content'],
    yearLabel: 'Year',
    platformLabel: 'Platform',
    platform: 'Web',
    languageLabel: 'Language',
    language: 'Spanish',
    heroAlt: 'Pinar Rosa home page with a concrete and glass house among pine trees',
    context: {
      label: '01. Context',
      text: 'Pinar Rosa is an architecture studio and developer launching three houses in Pinamar Norte. They needed a site to present each development and let interested people, whether buying or commissioning their own project, get in touch directly.',
    },
    structure: {
      label: '02. Structure',
      text: 'The client defined the sections: Home, The Studio, Developments, Blog and Contact, with WhatsApp and Instagram always at hand. My job was to organize that information so it reads quickly and leads to contact.',
      items: ['Home', 'The Studio', 'Developments', 'Blog', 'Contact'],
    },
    home: {
      label: '03. Home',
      text: 'The home page opens with the houses: a full-screen gallery of renders and a short line that sums up the proposal, taken from the voice the brand already had.',
    },
    studio: {
      label: '04. The Studio',
      text: 'It explains how they work, from buying the lot to handing over the finished house, and presents their three services: exteriors, interiors and architecture. For custom commissions, a button leads straight to contact.',
    },
    developments: {
      label: '05. Developments',
      text: 'The three houses for sale, House 5, 6 and 7, with their location and a sheet for each. It is the core section of the site, and the whole path ends with an invitation to get in touch.',
    },
    blog: {
      label: '06. Blog',
      text: 'A space to tell the story of the build and the architecture decisions, with notes on materials and on how a house is placed among the pines.',
    },
    contact: {
      label: '07. Contact',
      text: 'A short form with the reason for the inquiry, to tell whether they ask about a house or a custom project, plus WhatsApp with a ready-made message and the studio email.',
    },
    instagram: {
      label: '08. Instagram content',
      text: 'Beyond the website, I built two months of content for the Instagram account: carousels, reels, stories and highlights, with a weekly calendar and a grid designed so the profile reads as architecture. All with the visual identity the brand already had.',
      alt: 'Pinar Rosa Instagram profile with the post grid',
    },
    process: {
      label: '09. Process',
      text: 'The site was built from the sales sheets of the houses and the previous website, always prioritizing what the client wanted to show, even when I suggested other options.',
    },
    result: {
      label: '10. Result',
      text: 'A simple, clear Spanish-language site that presents the three developments and keeps contact one click away on every screen.',
    },
  },
} as const;

const LIVE_URL = projects.find((project) => project.id === 'pinar-rosa')?.liveUrl;

// Captura de una página dentro de un marco de navegador
function BrowserShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-full max-w-[640px] overflow-hidden rounded-md shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] bg-white">
      <div className="flex items-center gap-1.5 px-3 py-2" style={{ backgroundColor: '#e9ebee' }}>
        <span className="w-2 h-2 rounded-full bg-black/20" />
        <span className="w-2 h-2 rounded-full bg-black/20" />
        <span className="w-2 h-2 rounded-full bg-black/20" />
      </div>
      <img src={src} alt={alt} className="w-full h-auto block" loading="lazy" />
    </div>
  );
}

// Captura dentro de un marco de celular
function PhoneShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="mx-auto w-full max-w-[300px] rounded-[44px] p-[10px] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.55)]"
      style={{ backgroundColor: PR.ink }}
    >
      <div className="relative overflow-hidden rounded-[34px] bg-white">
        <span className="absolute left-1/2 top-2 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-full" style={{ backgroundColor: PR.ink }} />
        <img src={src} alt={alt} className="w-full h-auto block" loading="lazy" />
      </div>
    </div>
  );
}

export function PinarRosaCase({ language }: PinarRosaCaseProps) {
  const t = content[language];

  const pages = [
    { block: t.studio, src: PR_IMAGES.studio, dark: false },
    { block: t.developments, src: PR_IMAGES.developments, dark: true },
    { block: t.blog, src: PR_IMAGES.blog, dark: false },
    { block: t.contact, src: PR_IMAGES.contact, dark: true },
  ];

  return (
    <CaseLayout
      title="Pinar Rosa"
      descriptionLabel={t.descriptionLabel}
      description={t.description}
      meta={[
        { label: t.serviceLabel, values: t.service },
        { label: t.yearLabel, values: ['2026'] },
        { label: t.platformLabel, values: [t.platform] },
        { label: t.languageLabel, values: [t.language] },
      ]}
      link={{ label: t.linkLabel, href: LIVE_URL }}
      intro={
        <div className="overflow-hidden" style={{ backgroundColor: PR.slate }}>
          <img src={PR_IMAGES.home} alt={t.heroAlt} className="w-full h-auto block" />
        </div>
      }
    >
      {/* 01 · Contexto */}
      <Reveal className="p-8 md:p-12 min-h-[280px] flex items-center" style={{ backgroundColor: PR.slate }}>
        <TextBlock label={t.context.label} dark>
          {t.context.text}
        </TextBlock>
      </Reveal>

      {/* 02 · Estructura */}
      <Reveal className="p-8 md:p-12" style={{ backgroundColor: PR.soft }}>
        <TextBlock label={t.structure.label}>{t.structure.text}</TextBlock>
        <ul className="mt-8 flex flex-wrap gap-2">
          {t.structure.items.map((item) => (
            <li
              key={item}
              className="px-4 py-2 rounded-full"
              style={{ fontSize: '13px', letterSpacing: '0.04em', textTransform: 'uppercase', border: `1px solid ${PR.ink}`, color: PR.ink }}
            >
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* 03 · Inicio */}
      <Reveal className="p-8 md:p-12 min-h-[220px] flex items-center" style={{ backgroundColor: PR.ink }}>
        <TextBlock label={t.home.label} dark>
          {t.home.text}
        </TextBlock>
      </Reveal>

      {/* 04 a 07 · Páginas */}
      {pages.map(({ block, src, dark }) => (
        <Reveal
          key={block.label}
          className="p-8 md:p-12 flex flex-col gap-10"
          style={{ backgroundColor: dark ? PR.slate : '#fff' }}
        >
          <TextBlock label={block.label} dark={dark}>
            {block.text}
          </TextBlock>
          <BrowserShot src={src} alt={block.label} />
        </Reveal>
      ))}

      {/* 08 · Instagram */}
      <Reveal className="p-8 md:p-12 flex flex-col gap-10" style={{ backgroundColor: PR.soft }}>
        <TextBlock label={t.instagram.label}>{t.instagram.text}</TextBlock>
        <PhoneShot src={PR_IMAGES.instagram} alt={t.instagram.alt} />
      </Reveal>

      {/* 09 · Proceso */}
      <Reveal className="p-8 md:p-12 min-h-[260px] flex items-center" style={{ backgroundColor: PR.slate }}>
        <TextBlock label={t.process.label} dark>
          {t.process.text}
        </TextBlock>
      </Reveal>

      {/* 10 · Resultado */}
      <Reveal className="p-8 md:p-12 min-h-[220px] flex items-center" style={{ backgroundColor: PR.soft }}>
        <TextBlock label={t.result.label}>{t.result.text}</TextBlock>
      </Reveal>
    </CaseLayout>
  );
}
