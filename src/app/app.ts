import { Component, ElementRef, afterNextRender, inject, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly host = inject(ElementRef<HTMLElement>);

  protected readonly envoye = signal(false);

  protected readonly stats = [
    { valeur: '1 200 m²', libelle: 'de surface de grimpe' },
    { valeur: '15 m', libelle: 'de hauteur de voie' },
    { valeur: '300+', libelle: 'blocs renouvelés' },
  ];

  protected readonly prises = [
    { w: 60, h: 46, x: '14%', y: '8%', c: '#3d9ee6' },
    { w: 48, h: 40, x: '34%', y: '26%', c: '#ff8a3d' },
    { w: 64, h: 48, x: '60%', y: '40%', c: '#59c8a5' },
    { w: 44, h: 38, x: '48%', y: '58%', c: '#7a5af0' },
    { w: 56, h: 44, x: '70%', y: '74%', c: '#3d9ee6' },
    { w: 40, h: 34, x: '22%', y: '70%', c: '#ffd23d' },
    { w: 46, h: 38, x: '76%', y: '14%', c: '#ff6b8b' },
  ];

  protected readonly atouts = [
    { icone: '🧗', titre: 'Espace bloc', texte: 'Plus de 300 blocs de toutes difficultés, rouverts chaque semaine par nos ouvreurs.' },
    { icone: '🪢', titre: 'Voies de grande hauteur', texte: "Des voies jusqu'à 15 m, avec relais automatiques et dévers pour tous les styles." },
    { icone: '🎓', titre: 'Cours & stages', texte: 'Initiation, perfectionnement, enfants : des moniteurs diplômés vous accompagnent.' },
    { icone: '☕', titre: 'Bar & détente', texte: 'Un espace lounge baigné de lumière pour souffler entre deux ascensions.' },
  ];

  protected readonly niveaux = [
    { nom: 'Découverte', detail: '3 à 4 · idéal premiers pas', classe: 'l1' },
    { nom: 'Intermédiaire', detail: '5a à 6a · prendre confiance', classe: 'l2' },
    { nom: 'Avancé', detail: '6b à 7a · techniques & force', classe: 'l3' },
    { nom: 'Expert', detail: '7b et + · projets durs', classe: 'l4' },
  ];

  protected readonly tarifs = [
    { nom: 'Séance', prix: '14€', unite: '', populaire: false, bouton: 'Choisir', lignes: ['Accès bloc & voie', 'Valable 1 jour', 'Location en option'] },
    { nom: 'Abonnement mensuel', prix: '39€', unite: '/mois', populaire: true, bouton: "Je m'abonne", lignes: ['Accès illimité', '1 invité offert / mois', '-10 % sur les cours'] },
    { nom: 'Carte 10 entrées', prix: '115€', unite: '', populaire: false, bouton: 'Choisir', lignes: ['Valable 1 an', 'Partageable', 'Bloc & voie'] },
  ];

  protected readonly horaires = [
    { jour: 'Lundi – Vendredi', heures: '10h – 23h' },
    { jour: 'Samedi', heures: '9h – 21h' },
    { jour: 'Dimanche & jours fériés', heures: '9h – 19h' },
  ];

  constructor() {
    // Apparition progressive au défilement (navigateur uniquement, pas côté serveur)
    afterNextRender(() => {
      const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('show');
          io.unobserve(e.target);
        }
      }), { threshold: 0.15 });
      this.host.nativeElement.querySelectorAll('.reveal').forEach((el: Element) => io.observe(el));
    });
  }

  protected envoyer(event: Event) {
    event.preventDefault();
    this.envoye.set(true);
  }
}
