/**
 * Discours de la modératrice — privés : affichés uniquement dans /admin, jamais transmis à /live.
 * Syntaxe : **phrase importante** (surlignée) ; indications orales entre crochets :
 * [sourire] [pause] [caméra] [chat] [parole] [remercier] [respirer].
 * Les réponses scientifiques appartiennent au conférencier : aucun conseil médical n’est rédigé ici.
 */
import type { ScreenId } from './eventConfig'

export type NoteGroup = 'screen' | 'live' | 'backup' | 'questions'

export interface NoteDef {
  id: string
  label: string
  /** Screen this speech accompanies (followed automatically) */
  screen?: ScreenId
  group: NoteGroup
  text: string
}

export const DEFAULT_NOTES: NoteDef[] = [
  {
    id: 'welcome',
    screen: 'welcome',
    group: 'screen',
    label: 'Mot de bienvenue',
    text: `[sourire] [caméra]

Bonsoir à toutes et à tous !

C'est avec un réel plaisir que je vous retrouve ce soir pour un nouveau rendez-vous scientifique de Nutriome Labs.

Je tiens tout d'abord à vous remercier d'être parmi nous, malgré vos journées professionnelles souvent bien chargées.

Je suis particulièrement heureuse de retrouver les professionnels de santé qui nous accompagnent depuis nos premières rencontres, mais également d'accueillir celles et ceux qui nous rejoignent pour la première fois.

[pause]

Soyez les bienvenus !

N'hésitez pas à nous indiquer votre spécialité et votre ville dans le chat.

Nous serons ravis de faire votre connaissance.`,
  },
  {
    id: 'about',
    screen: 'about',
    group: 'screen',
    label: 'Qui sommes-nous ?',
    text: `Pour celles et ceux qui découvrent Nutriome Labs ce soir, permettez-moi de vous présenter brièvement notre laboratoire.

**Nutriome Labs** est un laboratoire tunisien spécialisé dans le développement de compléments alimentaires, avec une démarche axée sur la qualité, la rigueur scientifique et l'innovation.

Notre ambition est de proposer des solutions de micronutrition adaptées aux besoins de la pratique quotidienne des professionnels de santé.`,
  },
  {
    id: 'vision',
    screen: 'vision',
    group: 'screen',
    label: 'Mission et vision',
    text: `Chez Nutriome Labs, notre ambition va au-delà du développement de compléments alimentaires.

Nous souhaitons également contribuer au partage des connaissances scientifiques et accompagner les professionnels de santé dans une meilleure compréhension des approches nutritionnelles.

C'est précisément dans cet esprit que nous organisons nos rencontres scientifiques.`,
  },
  {
    id: 'collaborate',
    screen: 'collaborate',
    group: 'screen',
    label: 'Relation avec les professionnels de santé',
    text: `Nous accordons une importance particulière à la proximité avec les professionnels de santé.

Vos retours d'expérience, vos observations et vos interrogations sont essentiels pour mieux comprendre les besoins du terrain.

À travers ces rencontres, nous souhaitons construire une véritable relation de confiance, favoriser le dialogue scientifique et développer des collaborations durables.`,
  },
  {
    id: 'academy',
    screen: 'academy',
    group: 'screen',
    label: 'Nutriome Academy',
    text: `Dans cette même dynamique, nous avons également développé **Nutriome Academy**, un espace dédié aux professionnels de santé.

L'objectif est de prolonger nos échanges au-delà de ces rencontres, en vous donnant accès à des conférences, des replays et des ressources scientifiques.

Nous souhaitons en faire un véritable espace de partage, d'apprentissage et de collaboration.

Nous serons très heureux de vous y retrouver prochainement.`,
  },
  {
    id: 'theme',
    screen: 'theme',
    group: 'screen',
    label: 'Thématique scientifique',
    text: `En cette période hivernale, les infections respiratoires saisonnières occupent une place importante dans la pratique quotidienne des professionnels de santé.

La question de l'immunité, de la prévention et de la place de la micronutrition suscite également un intérêt croissant.

C'est dans ce contexte que nous avons choisi de consacrer notre rencontre de ce soir à une thématique particulièrement pertinente :

[pause]

**« Immunité et infections respiratoires hivernales : prévention et place de la micronutrition ».**

Nous aurons l'occasion d'explorer les données scientifiques disponibles, mais également d'échanger autour de leurs implications dans la pratique quotidienne.`,
  },
  {
    id: 'program',
    screen: 'program',
    group: 'screen',
    label: 'Programme de la soirée',
    text: `Pour vous présenter brièvement le déroulement de notre soirée, nous commencerons par une première intervention scientifique du **Dr Amin Gasmi**.

Nous retrouverons ensuite notre collègue **Malek** pour une présentation consacrée à notre gamme.

Le Dr Amin reprendra par la suite son intervention, avant de terminer par un temps d'échange et de questions-réponses.

Je vous invite donc à noter vos questions au fur et à mesure de la conférence.

Nous serons ravis de les aborder ensemble.`,
  },
  {
    id: 'speaker',
    screen: 'speaker',
    group: 'screen',
    label: 'Présentation du Dr Amin Gasmi',
    text: `Pour aborder cette thématique, nous avons le plaisir de retrouver le **Dr Amin Gasmi**, conférencier international.

Dr Amin, merci d'avoir accepté une nouvelle fois notre invitation et de nous accompagner dans cette démarche de partage scientifique.

C'est toujours un plaisir de vous recevoir et de bénéficier de votre expertise.

[sourire] [caméra] [parole]

Sans plus tarder, je vous laisse la parole.

À vous, Dr Amin !`,
  },
  {
    id: 'malek',
    screen: 'malek',
    group: 'screen',
    label: 'Transition vers Malek',
    text: `[remercier]

Merci beaucoup, Dr Amin, pour cette première partie particulièrement enrichissante.

Avant de poursuivre notre conférence, je vous propose de retrouver notre collègue **Malek**, qui va nous présenter brièvement notre gamme et notre démarche de formulation.

[parole]

Malek, je te laisse la parole.`,
  },
  {
    id: 'presentation',
    group: 'screen',
    label: 'Pendant la présentation des produits',
    text: `Pour celles et ceux qui viennent de nous rejoindre, soyez les bienvenus à cette rencontre scientifique de Nutriome Labs.

N'hésitez pas à partager vos éventuelles questions concernant nos formulations dans le chat.

Notre équipe reste également à votre disposition pour tout complément d'information.`,
  },
  {
    id: 'resume',
    screen: 'resume',
    group: 'screen',
    label: 'Reprise de la conférence',
    text: `[remercier]

Merci beaucoup, Malek, pour cette présentation.

Nous allons maintenant poursuivre notre rencontre scientifique et retrouver le Dr Amin pour la deuxième partie de son intervention.

[parole]

Dr Amin, à vous la parole.`,
  },
  {
    id: 'qa',
    screen: 'qa',
    group: 'screen',
    label: 'Questions-réponses',
    text: `[remercier]

Un grand merci, Dr Amin, pour cette intervention, pour la qualité de votre présentation et pour la richesse des connaissances que vous avez partagées avec nous ce soir.

[pause] [sourire]

Nous arrivons maintenant à un moment particulièrement important de notre rencontre : celui des échanges.

Chers docteurs, nous aimerions vous entendre, connaître vos interrogations, vos expériences cliniques et vos réflexions autour de cette thématique.

Vous pouvez écrire vos questions dans le chat ou lever la main pour intervenir directement.

[chat]

**La parole est à vous !**`,
  },
  {
    id: 'thanks',
    screen: 'thanks',
    group: 'screen',
    label: 'Remerciements',
    text: `Nous arrivons au terme de notre rencontre scientifique.

Au nom de toute l'équipe Nutriome Labs, je tiens à remercier chaleureusement le **Dr Amin Gasmi** pour sa disponibilité, son expertise et la qualité de son intervention.

Merci également à **Malek**, à toute notre équipe et, bien évidemment, à vous, chers médecins et professionnels de santé.

Votre présence, votre participation et la richesse de vos échanges donnent tout leur sens à ces rencontres.

Nous espérons que cette soirée vous aura apporté des éléments utiles à votre pratique quotidienne.`,
  },
  {
    id: 'next',
    screen: 'next',
    group: 'screen',
    label: 'Prochain rendez-vous',
    text: `Nous serons très heureux de vous retrouver prochainement pour de nouvelles rencontres scientifiques.

D'ici là, restez connectés avec Nutriome Labs et Nutriome Academy pour découvrir nos prochaines initiatives.

Encore une fois, merci pour votre confiance et votre fidélité.

[sourire] [caméra]

Je vous souhaite à toutes et à tous une excellente soirée.

Prenez soin de vous et à très bientôt !`,
  },
  {
    id: 'range',
    screen: 'range',
    group: 'screen',
    label: 'Notre gamme',
    text: `(Écran de la boucle d'attente — à dire seulement si besoin.)

Vous découvrez à l'écran notre gamme de compléments alimentaires.

Toutes les informations sont disponibles sur www.nutriome.tn.`,
  },
  {
    id: 'newcomers',
    screen: 'newcomers',
    group: 'screen',
    label: 'Présentez-vous dans le chat',
    text: `[chat] [sourire]

N'hésitez pas à vous présenter dans le chat : votre spécialité et votre ville.

Bienvenue à chacun d'entre vous !`,
  },
  {
    id: 'break',
    screen: 'break',
    group: 'screen',
    label: 'Courte pause',
    text: `Nous allons observer une très courte pause avant de poursuivre notre conférence.

Restez avec nous, nous revenons dans quelques instants.`,
  },

  // ── Modération en direct (n’ouvre pas d’écran /live) ──────────────
  {
    id: 'live-welcome',
    group: 'live',
    label: 'Accueillir les nouveaux',
    text: `Bienvenue à celles et ceux qui viennent de nous rejoindre.

Nous sommes très heureux de vous compter parmi nous.`,
  },
  {
    id: 'live-invite',
    group: 'live',
    label: 'Inviter à intervenir',
    text: `N'hésitez surtout pas à prendre la parole.

Ce moment d'échange vous est entièrement consacré.`,
  },
  {
    id: 'live-chat-q',
    group: 'live',
    label: 'Question du chat',
    text: `Nous avons une question très intéressante qui vient de nous parvenir dans le chat.`,
  },
  {
    id: 'live-floor',
    group: 'live',
    label: 'Donner la parole',
    text: `[parole]

Bonsoir Docteur, merci pour votre participation.

Nous vous écoutons.`,
  },
  {
    id: 'live-ask-amin',
    group: 'live',
    label: 'Solliciter Dr Amin',
    text: `Dr Amin, quel est votre éclairage sur cette question ?`,
  },
  {
    id: 'live-valorize',
    group: 'live',
    label: 'Valoriser une intervention',
    text: `Merci beaucoup, Docteur, pour ce partage d'expérience et pour la pertinence de votre intervention.`,
  },
  {
    id: 'live-relaunch',
    group: 'live',
    label: 'Relancer la discussion',
    text: `Y a-t-il d'autres questions, remarques ou retours d'expérience que vous souhaiteriez partager avec nous ?`,
  },
  {
    id: 'live-silence',
    group: 'live',
    label: 'En cas de silence',
    text: `En attendant vos questions, permettez-moi d'aborder un point qui pourrait intéresser plusieurs d'entre vous.`,
  },
  {
    id: 'live-last',
    group: 'live',
    label: 'Dernière question',
    text: `Le temps passe malheureusement très vite.

Nous allons prendre une dernière question avant de clôturer notre rencontre.`,
  },
  {
    id: 'live-thanks-amin',
    group: 'live',
    label: 'Remercier après une réponse',
    text: `Merci beaucoup, Dr Amin, pour ces précisions et cet éclairage.`,
  },

  // ── Secours ───────────────────────────────────────────────────────
  {
    id: 'backup-delay',
    group: 'backup',
    label: 'Retard du conférencier',
    text: `[sourire]

Nous allons patienter encore quelques instants avant de commencer notre intervention scientifique.

En attendant, je vous invite à vous présenter dans le chat en indiquant votre spécialité et votre ville.

Merci pour votre patience et votre compréhension.`,
  },
  {
    id: 'backup-tech',
    group: 'backup',
    label: 'Problème technique',
    text: `Nous rencontrons actuellement un petit souci technique.

Notre équipe est en train d'intervenir afin de rétablir la situation dans les meilleures conditions.

Nous vous remercions pour votre patience et restons avec vous.`,
  },
  {
    id: 'backup-time',
    group: 'backup',
    label: 'Temps dépassé',
    text: `Nos échanges sont particulièrement enrichissants ce soir.

Afin de respecter au mieux le temps de chacun, nous allons progressivement nous approcher de la clôture de notre rencontre.`,
  },

  // ── Questions (modératrice seule — pas de réponses médicales) ─────
  {
    id: 'questions',
    group: 'questions',
    label: 'Questions préparées',
    text: `(Si le chat est calme. Les réponses appartiennent au Dr Amin — ne pas y répondre à sa place.)

[pause]

Quels sont les principaux facteurs nutritionnels susceptibles d'influencer le fonctionnement du système immunitaire ?

[pause]

Quelle place peut occuper la micronutrition dans une stratégie globale de prévention des infections respiratoires saisonnières ?

[pause]

Quelles sont les données scientifiques actuellement disponibles concernant la vitamine D et les infections respiratoires ?

[pause]

Comment évaluer la pertinence d'une supplémentation en fonction du profil du patient ?

[pause]

Quelles précautions faut-il prendre chez les patients présentant des pathologies chroniques ou suivant plusieurs traitements ?

[pause]

Comment distinguer les résultats scientifiquement démontrés des hypothèses et des promesses commerciales ?

[pause]

Quelles recommandations pratiques peut-on retenir pour accompagner les patients pendant la période hivernale ?`,
  },
]
