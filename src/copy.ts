import type { ErrorType, ExampleKey, Language } from './types';

export interface ExampleCopy {
  label: string;
  aria: string;
  text: string;
}

export interface BilingualErrorPair {
  primary: string;
  secondary: string;
}

export interface LanguageCopy {
  skipLink: string;
  title: string;
  subtitle: string;
  seasonNote: string;
  inputHeading: string;
  photoInputLabel: string;
  uploadTitle: string;
  uploadSub: string;
  previewAlt: string;
  previewLabel: string;
  previewNote: string;
  remove: string;
  descLabel: string;
  descPlaceholder: string;
  examplesGroupLabel: string;
  examples: Record<ExampleKey, ExampleCopy>;
  exampleAdded: string;
  photoReadySr: string;
  photoRemovedSr: string;
  checkBtn: string;
  checkingBtn: string;
  resultHeading: string;
  tip1Title: string;
  tip1: string;
  tip2Title: string;
  tip2: string;
  tip3Title: string;
  tip3: string;
  whyHeading: string;
  fixHeading: string;
  badgeLabel: string;
  resetBtn: string;
  privacyStrong: string;
  privacyText: string;
  dnrText: string;
  bilingualErrors: Record<ErrorType, BilingualErrorPair>;
}

export const PROXY_ENDPOINT = '/api/check-light';

export const COPY: Record<Language, LanguageCopy> = {
  en: {
    skipLink: 'Skip to light checker',
    title: 'Sea Turtle Night Guardian',
    subtitle: 'Coastal Georgia Night Light Checker',
    seasonNote: 'Nesting season: May – October',
    inputHeading: '1. Show or describe a night light',
    photoInputLabel: 'Take or upload a photo of a night light',
    uploadTitle: 'Take or upload a photo',
    uploadSub: 'Porch light, window, flashlight, or phone',
    previewAlt: 'Selected night light preview',
    previewLabel: 'Photo ready',
    previewNote: 'Held in memory only. Never saved.',
    remove: 'Remove photo',
    descLabel: 'Or describe the light in words',
    descPlaceholder: 'Example: Bright white porch light facing the sand dunes...',
    examplesGroupLabel: 'Quick light examples',
    examples: {
      whitePorch: {
        label: 'Bright white porch light',
        aria: 'Use example: Bright white porch light facing the beach',
        text: 'Bright white porch light facing the beach',
      },
      amberShielded: {
        label: 'Shielded red/amber bulb',
        aria: 'Use example: Dim amber porch light with a downward shield',
        text: 'Dim amber porch light with a downward shield',
      },
      phoneBeach: {
        label: 'Phone flashlight on beach',
        aria: 'Use example: White phone flashlight shining on the sand at night',
        text: 'White phone flashlight shining on the sand at night',
      },
    },
    exampleAdded: 'Example added to the light description box.',
    photoReadySr: 'Photo ready to check.',
    photoRemovedSr: 'Photo removed.',
    checkBtn: 'Check This Light',
    checkingBtn: 'Checking light...',
    resultHeading: '2. Sea turtle safety check',
    tip1Title: 'Follow the moonlight',
    tip1: 'Baby turtles follow moonlight on the water. Bright house or phone lights pull them the wrong way.',
    tip2Title: 'Keep it low, shielded, and long',
    tip2: 'In coastal Georgia (May–October), turtle-safe lights are off, covered, or dim red/amber pointed down.',
    tip3Title: 'Earn a Guardian badge',
    tip3: 'Check your light to get an easy fix—or earn a Guardian badge if your light is turtle-safe.',
    whyHeading: 'Why this matters',
    fixHeading: 'One easy fix',
    badgeLabel: 'Guardian badge',
    resetBtn: 'Check Another Light',
    privacyStrong: 'Privacy:',
    privacyText: 'Photos are never stored and no personal info is collected.',
    dnrText: 'AI can make mistakes. Follow local lighting rules from the Georgia DNR.',
    bilingualErrors: {
      noInput: {
        primary: 'Please add a photo or write a short description of the light.',
        secondary: 'Por favor sube una foto o escribe cómo es la luz.',
      },
      imageRead: {
        primary:
          "We couldn't read that photo. Try another photo, or describe the light in words instead.",
        secondary:
          'No pudimos abrir esa foto. Prueba con otra foto, o cuéntanos cómo es la luz con palabras.',
      },
      apiPhotoFail: {
        primary:
          "We couldn't check that photo right now. Try removing the photo and describing the light in words, or wait a minute and try again.",
        secondary:
          'No pudimos revisar esa foto ahora. Prueba quitar la foto y describir la luz con palabras, o espera un minuto e inténtalo otra vez.',
      },
      apiGeneralFail: {
        primary:
          "The light checker couldn't answer right now. Please wait a minute and try again, or try a shorter description.",
        secondary:
          'El revisor no pudo responder en este momento. Espera un minuto e inténtalo otra vez, o usa una descripción más corta.',
      },
    },
  },
  es: {
    skipLink: 'Ir al revisor de luces',
    title: 'Guardián Nocturno de Tortugas',
    subtitle: 'Luz segura en las playas de Georgia',
    seasonNote: 'Temporada de anidación: mayo – octubre',
    inputHeading: '1. Muestra o describe una luz',
    photoInputLabel: 'Toma o sube una foto de una luz nocturna',
    uploadTitle: 'Toma o sube una foto',
    uploadSub: 'Luz de porche, ventana, linterna o celular',
    previewAlt: 'Vista previa de la luz elegida',
    previewLabel: 'Foto lista',
    previewNote: 'Solo está aquí por ahora. Nunca se guarda.',
    remove: 'Quitar foto',
    descLabel: 'O cuéntanos cómo es la luz',
    descPlaceholder: 'Ejemplo: Una luz blanca fuerte en el porche que da hacia la playa...',
    examplesGroupLabel: 'Ejemplos rápidos de luces',
    examples: {
      whitePorch: {
        label: 'Luz blanca en el porche',
        aria: 'Usar ejemplo: Luz blanca brillante en el porche que alumbra hacia la playa',
        text: 'Luz blanca brillante en el porche que alumbra hacia la playa',
      },
      amberShielded: {
        label: 'Foco rojo o ámbar tapado',
        aria: 'Usar ejemplo: Luz ámbar suave con pantalla que apunta hacia abajo',
        text: 'Luz ámbar suave con pantalla que apunta hacia abajo',
      },
      phoneBeach: {
        label: 'Linterna del celular',
        aria: 'Usar ejemplo: Linterna blanca del celular alumbrando la arena de noche',
        text: 'Linterna blanca del celular alumbrando la arena de noche',
      },
    },
    exampleAdded: 'Ejemplo agregado en el cuadro de descripción.',
    photoReadySr: 'Foto lista para revisar.',
    photoRemovedSr: 'Foto quitada.',
    checkBtn: 'Revisar esta luz',
    checkingBtn: 'Revisando la luz...',
    resultHeading: '2. Resultado para tortugas marinas',
    tip1Title: 'Siguen la luz de la luna',
    tip1: 'Las tortuguitas recién nacidas siguen el brillo de la luna sobre el mar. Las luces de casas o celulares las desvían del agua.',
    tip2Title: 'Baja, tapada y luz roja o ámbar',
    tip2: 'En la costa de Georgia (de mayo a octubre), lo seguro es apagar las luces, cerrar cortinas o usar focos rojos o ámbar apuntando hacia abajo.',
    tip3Title: 'Gana una insignia',
    tip3: 'Revisa tu luz para ver una solución sencilla—o gana una insignia si ya protege a las tortugas.',
    whyHeading: '¿Por qué importa?',
    fixHeading: 'Una solución fácil',
    badgeLabel: 'Insignia de guardián',
    resetBtn: 'Revisar otra luz',
    privacyStrong: 'Privacidad:',
    privacyText: 'Nunca guardamos tus fotos ni pedimos datos personales.',
    dnrText: 'La IA puede equivocarse. Sigue siempre las reglas locales del Georgia DNR.',
    bilingualErrors: {
      noInput: {
        primary: 'Por favor sube una foto o escribe cómo es la luz.',
        secondary: 'Please add a photo or write a short description of the light.',
      },
      imageRead: {
        primary:
          'No pudimos abrir esa foto. Prueba con otra foto, o cuéntanos cómo es la luz con palabras.',
        secondary:
          "We couldn't read that photo. Try another photo, or describe the light in words instead.",
      },
      apiPhotoFail: {
        primary:
          'No pudimos revisar esa foto ahora. Prueba quitar la foto y describir la luz con palabras, o espera un minuto e inténtalo otra vez.',
        secondary:
          "We couldn't check that photo right now. Try removing the photo and describing the light in words, or wait a minute and try again.",
      },
      apiGeneralFail: {
        primary:
          'El revisor no pudo responder en este momento. Espera un minuto e inténtalo otra vez, o usa una descripción más corta.',
        secondary:
          "The light checker couldn't answer right now. Please wait a minute and try again, or try a shorter description.",
      },
    },
  },
};

export const EXAMPLE_KEYS: ExampleKey[] = ['whitePorch', 'amberShielded', 'phoneBeach'];
