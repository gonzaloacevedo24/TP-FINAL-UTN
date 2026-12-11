export const INITIAL_USER = {
  name: 'Gonzalo Acevedo',
  status: 'Disponible',
  phone: '+54 9 11 4455-7788',
};

export const INITIAL_CHATS = [
  {
    id: '1',
    name: 'Maylo',
    phone: '+54 9 11 3214-9901',
    status: 'En línea',
    avatarColor: '#1d4ed8',
    unreadCount: 2,
    messages: [
      {
        id: 'm1',
        text: 'Che Gonza, ¿al final nos juntamos hoy a la noche?',
        sender: 'contact',
        time: '15:10',
      },
      {
        id: 'm2',
        text: 'Sí, termino unas cosas de la compu y salgo para allá.',
        sender: 'me',
        time: '15:14',
      },
      {
        id: 'm3',
        text: 'Joya, avisame cuando estés saliendo así pido algo para comer.',
        sender: 'contact',
        time: '15:16',
      },
      {
        id: 'm4',
        text: 'Traete algo para tomar si pasás por el kiosco.',
        sender: 'contact',
        time: '15:17',
      },
    ],
  },
  {
    id: '2',
    name: 'Genu',
    phone: '+54 9 11 5872-4410',
    status: 'Últ. vez hoy a las 17:20',
    avatarColor: '#0f766e',
    unreadCount: 1,
    messages: [
      {
        id: 'm5',
        text: '¿Pudiste descargar los apuntes que subieron ayer?',
        sender: 'contact',
        time: '12:05',
      },
      {
        id: 'm6',
        text: 'Sí! Ahí te los reenvío por mail apenas me siente.',
        sender: 'me',
        time: '12:12',
      },
      {
        id: 'm7',
        text: 'Buenísimo, mil gracias!',
        sender: 'contact',
        time: '12:15',
      },
    ],
  },
  {
    id: '3',
    name: 'Bruno',
    phone: '+54 9 11 6601-2389',
    status: 'En el trabajo',
    avatarColor: '#6d28d9',
    unreadCount: 0,
    messages: [
      {
        id: 'm8',
        text: 'Ahí te mandé el archivo que me pediste.',
        sender: 'contact',
        time: 'Ayer',
      },
      {
        id: 'm9',
        text: 'Recibido, después lo miro tranquilo. Gracias!',
        sender: 'me',
        time: 'Ayer',
      },
    ],
  },
];
