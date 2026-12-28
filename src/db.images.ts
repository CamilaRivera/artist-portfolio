import { sampleSize } from 'lodash';
import { getArtworkAssets } from './image.assets';

export const imageFilenames = [
  {
    name: 'Atom.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a long-eared dog with a white chest and a red collar against blue.',
      es: 'Retrato de un perro de orejas largas, pecho blanco y collar rojo sobre un fondo azul.',
    },
  },
  {
    name: 'Baco.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a black dog with tan markings above the eyes and a buckled collar.',
      es: 'Retrato de un perro negro con manchas color canela sobre los ojos y un collar con hebilla.',
    },
  },
  {
    name: 'Bowie.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of Bowie, a dog with curly ears and a blue-and-white checked bandana.',
      es: 'Retrato de Bowie, un perro de orejas rizadas con un pañuelo de cuadros azules y blancos.',
    },
  },
  {
    name: 'Briso.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of Briso, a tabby cat with golden eyes against a brown background.',
      es: 'Retrato de Briso, un gato atigrado de ojos dorados, sobre un fondo marrón.',
    },
  },
  {
    name: 'caballo.jpg',
    subjects: 1,
    alt: {
      en: 'Close-up portrait of a brown horse with a small white marking on its forehead.',
      es: 'Primer plano de un caballo de pelaje castaño con una pequeña marca blanca en la frente.',
    },
  },
  {
    name: 'Cano.jpg',
    subjects: 1,
    alt: {
      en: 'A reddish-brown dog gazes to one side, front paws in the foreground against a green background.',
      es: 'Retrato de un perro de pelaje rojizo con las patas delanteras en primer plano sobre un fondo verde.',
    },
  },
  {
    name: 'Coca.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a white dog with a long muzzle and a black patch around one eye.',
      es: 'Retrato de un perro blanco de hocico largo con una mancha negra alrededor de un ojo.',
    },
  },
  {
    name: 'IMG_20210820_090530.jpg',
    subjects: 2,
    alt: {
      en: 'Framed portrait of two dogs, one golden and one black and white, on a studio desk.',
      es: 'Retrato enmarcado de dos perros, uno dorado y otro blanco y negro, sobre una mesa de trabajo.',
    },
  },
  {
    name: 'img019.jpg',
    subjects: 1,
    alt: {
      en: 'Drawing of a sleeping orange-and-white cat with its tail curled beside its nose.',
      es: 'Dibujo de un gato naranja y blanco dormido con la cola junto al hocico.',
    },
  },
  {
    name: 'img025.jpg',
    subjects: 2,
    alt: {
      en: 'Portrait of a calico cat behind a black-and-white cat against a peach background.',
      es: 'Retrato de dos gatos, uno tricolor y otro blanco y negro, sobre un fondo durazno.',
    },
  },
  {
    name: 'img035.jpg',
    subjects: 1,
    alt: {
      en: 'Profile of a black dog lifting its muzzle, with a speckled neck and a tan collar.',
      es: 'Retrato de perfil de un perro negro de cuello moteado y collar beige con el hocico en alto.',
    },
  },
  {
    name: 'img038.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a dog with upright ears, a black muzzle and a pink collar.',
      es: 'Retrato de un perro de orejas erguidas, hocico negro y collar rosado.',
    },
  },
  {
    name: 'img039.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a short-muzzled white dog with a purple collar against terracotta.',
      es: 'Retrato de un perro blanco de hocico corto y collar morado sobre un fondo terracota.',
    },
  },
  {
    name: 'img041.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a small tricolor dog in a colorful knitted sweater.',
      es: 'Retrato de un perro pequeño de pelaje tricolor con un suéter tejido de varios colores.',
    },
  },
  {
    name: 'img048.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a shaggy black dog with a white chest against beige.',
      es: 'Retrato de un perro de pelo largo y negro con el pecho blanco sobre un fondo beige.',
    },
  },
  {
    name: 'img054.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a brown dog tilting its head, with a white blaze and a dark collar.',
      es: 'Retrato de un perro café con una franja blanca en la frente, la cabeza ladeada y un collar oscuro.',
    },
  },
  {
    name: 'img091.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a white cat with gray markings, one green eye and one blue eye.',
      es: 'Retrato de un gato blanco con manchas grises, un ojo verde y el otro azul.',
    },
  },
  {
    name: 'img094.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a long-haired black cat with golden eyes against ochre.',
      es: 'Retrato de un gato negro de pelo largo y ojos dorados sobre un fondo ocre.',
    },
  },
  {
    name: 'img095.jpg',
    subjects: 1,
    alt: {
      en: 'White dog against a green background, one ear up and the other folded.',
      es: 'Retrato de un perro blanco con una oreja levantada y la otra doblada sobre un fondo verde.',
    },
  },
  {
    name: 'jack.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of Jack, a white dog with a black patch over one eye and a red tag.',
      es: 'Retrato de Jack, un perro blanco con una mancha negra sobre un ojo y una placa roja.',
    },
  },
  {
    name: 'Komatsu.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a black-and-tan dog with upright ears and its tongue out.',
      es: 'Retrato de un perro de pelaje negro y café con las orejas erguidas y la lengua afuera.',
    },
  },
  {
    name: 'lukas2.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a long-haired gray-and-white cat with amber eyes against a dark background.',
      es: 'Retrato de un gato blanco y gris de pelo largo y ojos ámbar sobre un fondo oscuro.',
    },
  },
  {
    name: 'Malu.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of Malu, a gray dog with a brown collar, looking up.',
      es: 'Retrato de Malu, un perro de pelaje gris y collar café, mirando hacia arriba.',
    },
  },
  {
    name: 'Negrita.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a black-and-white dog with a red collar, looking to one side.',
      es: 'Retrato de un perro de pelo negro y blanco con un collar rojo, mirando hacia un lado.',
    },
  },
  {
    name: 'sammy_y_benito_tiny.jpg',
    subjects: 2,
    alt: {
      en: 'Sammy and Benito, two white dogs with pointed ears, drawn side by side.',
      es: 'Retrato de Sammy y Benito, dos perros blancos de orejas puntiagudas, uno junto al otro.',
    },
  },
  {
    name: 'Valentin.jpg',
    subjects: 1,
    alt: {
      en: 'Portrait of a white dog with curly fur and dark eyes against a gray background.',
      es: 'Retrato de un perro blanco de pelo rizado y ojos oscuros sobre un fondo gris.',
    },
  },
].map((image) => {
  const assets = getArtworkAssets(image.name);
  return { ...image, assets, dimension: { w: assets.width, h: assets.height } };
});

export const getRandomDrawings = (count = 7, subjects?: number) => {
  const imagesToUse = subjects
    ? imageFilenames.filter((image) => image.subjects === subjects)
    : imageFilenames;
  return sampleSize(imagesToUse, count);
};

export const featuredDrawings = [
  { name: 'Bowie.jpg', slug: 'bowie' },
  { name: 'Briso.jpg', slug: 'briso' },
  { name: 'caballo.jpg', slug: 'caballo' },
  { name: 'sammy_y_benito_tiny.jpg', slug: 'sammy-benito' },
  { name: 'Malu.jpg', slug: 'malu' },
  { name: 'Baco.jpg', slug: 'baco' },
].map(({ name, slug }) => {
  const image = imageFilenames.find((item) => item.name === name);
  if (!image) throw new Error(`Unknown featured portrait: ${name}`);
  return { ...image, slug, path: `/gallery/${slug}` };
});

export const galleryDrawings = [
  ...featuredDrawings,
  ...imageFilenames.filter(
    (image) => !featuredDrawings.some((item) => item.name === image.name),
  ),
];
