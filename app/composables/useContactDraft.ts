// Ce que le visiteur a déjà écrit sur la page Contact, partagé entre le formulaire « Écrivez-moi »
// (ContactForm) et la prise de rendez-vous (ContactCreneau) : rempli d'un côté, il est déjà là de
// l'autre, et part avec le rendez-vous pour que Léa sache de quoi on va parler.
// Mêmes clés que la demande de rendez-vous (shared/booking/validate.ts). Rien n'est stocké :
// l'état vit le temps de la visite.
import { PROJECT_TYPES, type ProjectType } from '#shared/booking/rules'

export interface ContactDraft {
  name: string
  city: string
  email: string
  phone: string
  project: ProjectType
  message: string
}

export function useContactDraft() {
  return useState<ContactDraft>('contact-draft', () => ({
    name: '',
    city: '',
    email: '',
    phone: '',
    // la maquette affiche la première puce sélectionnée
    project: PROJECT_TYPES[0],
    message: '',
  }))
}
