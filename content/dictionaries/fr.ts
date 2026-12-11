import type { Dictionary } from "./en";
import type { LegalDocument, LegalIndexGroup } from "./types";

const primzPrivacy: LegalDocument = {
  eyebrow: "Primz",
  title: "Politique de confidentialité",
  updated: "1er juin 2026",
  lead: "Comment l’application mobile Primz traite les informations, et pourquoi la plupart ne quittent jamais votre appareil.",
  translationNote:
    "Version française de ce document. La [version anglaise](/primz/privacy) est également disponible.",
  sections: [
    {
      id: "introduction",
      heading: "Introduction",
      blocks: [
        {
          p: "La présente politique de confidentialité décrit la manière dont l’application mobile **Primz** (« l’Application ») traite les informations lorsque vous l’utilisez. Primz est développée par **Code and Sorcery** (« nous »).",
        },
        {
          p: "Primz est un journal privé, sur votre téléphone, dédié aux enfants qui vous sont proches : premières fois, moments du quotidien, photos, notes courtes et contenus associés. L’Application est conçue pour conserver vos données principales sur votre appareil, et non sur nos serveurs.",
        },
      ],
    },
    {
      id: "local-first",
      heading: "Le local d’abord, par conception",
      blocks: [
        {
          p: "Primz stocke vos contenus **sur votre appareil**, dans l’espace de stockage privé de l’Application. Selon votre usage, cela peut comprendre :",
        },
        {
          ul: [
            "**Profils** : nom, date de naissance facultative, photo de profil ;",
            "**Premières fois** : entrées de jalons, dates, notes et médias liés ;",
            "**Souvenirs** : moments que vous choisissez de conserver, avec titres, catégories, dates et médias ;",
            "**Perles** : brefs temps forts avec un titre, une description facultative, une date et des médias ;",
            "**Réglages de l’application** : langue, thème, options d’accessibilité, préférences de notification et verrouillage de l’application.",
          ],
        },
        {
          p: "Nous n’exploitons pas de système de compte utilisateur dans l’Application permettant de synchroniser vos contenus personnels vers nos serveurs, et l’Application n’est pas conçue pour transférer l’ensemble de vos données à Code and Sorcery aux fins de stockage ou de traitement.",
        },
        {
          p: "Vos données principales restant sur l’appareil, vous les maîtrisez via l’Application et les réglages de votre appareil, par exemple en modifiant ou supprimant des entrées, en exportant des médias, en utilisant les options de nettoyage ou en désinstallant l’Application.",
        },
      ],
    },
    {
      id: "permissions",
      heading: "Autorisations",
      blocks: [
        {
          p: "Selon votre usage, l’Application peut demander l’accès aux éléments suivants :",
        },
        {
          ul: [
            "**Photos et bibliothèque de médias** : pour choisir des images et des vidéos (photo de profil, médias liés à une entrée). Vous pouvez refuser l’accès ; certaines fonctionnalités seront alors indisponibles.",
            "**Appareil photo** : pour prendre des photos ou filmer directement dans l’Application. Vous pouvez refuser l’accès ; les fonctions de capture seront alors indisponibles.",
            "**Microphone** : pour enregistrer du son lorsque vous filmez ou ajoutez un média audio. Vous pouvez refuser l’accès ; les fonctions concernées seront alors indisponibles.",
            "**Notifications** : pour afficher les rappels locaux que vous activez dans l’Application (par exemple des rappels mensuels de jalons). Vous pouvez les refuser ou les désactiver dans l’Application ou dans les réglages du système.",
            "**Authentification biométrique** (là où elle est prise en charge) : uniquement pour déverrouiller l’Application sur votre appareil, via les API sécurisées de la plateforme. Nous ne recevons pas vos données biométriques.",
          ],
        },
        {
          p: "Lorsque l’Application propose de **copier** un média dans son propre dossier, cette copie est conservée localement afin de rester disponible hors ligne ; vos originaux dans la galerie restent sous votre contrôle.",
        },
      ],
    },
    {
      id: "notifications",
      heading: "Notifications",
      blocks: [
        {
          p: "Si vous activez les notifications, Primz planifie des **rappels locaux sur votre appareil** : par exemple des rappels mensuels de jalons calculés à partir de la date de naissance d’un profil. Ces notifications sont générées et délivrées sur votre appareil ; nous n’envoyons pas de notifications push depuis nos serveurs et nous ne recevons pas le contenu de votre journal par le biais des notifications.",
        },
      ],
    },
    {
      id: "no-advertising",
      heading: "Ni publicité ni pistage",
      blocks: [
        {
          p: "Primz **n’intègre pas** de publicité tierce, ne vend pas vos données personnelles et n’utilise pas de pistage inter-applications à des fins marketing. L’usage courant de l’Application n’exige pas de créer un compte auprès de Code and Sorcery ni de nous transmettre votre journal ou vos médias.",
        },
      ],
    },
    {
      id: "data-you-send",
      heading: "Données que vous pourriez nous transmettre",
      blocks: [
        {
          p: "L’Application est construite de sorte que son usage quotidien **n’exige pas** de nous envoyer vos contenus. Si vous nous contactez (par courriel, par exemple) pour une question, un retour ou une demande d’assistance, nous traiterons les informations que vous choisissez d’inclure dans ce message, comme votre adresse électronique et le contenu de votre demande, afin d’y répondre et, le cas échéant, d’améliorer nos services.",
        },
      ],
    },
    {
      id: "app-stores",
      heading: "Magasins d’applications et services système",
      blocks: [
        {
          p: "Lorsque vous téléchargez ou mettez à jour l’Application depuis l’App Store d’Apple ou Google Play, ces sociétés traitent certaines informations conformément à leurs propres politiques (par exemple des métadonnées d’appareil et de téléchargement). Votre usage de l’Application est également soumis aux conditions de la plateforme applicables à votre appareil.",
        },
      ],
    },
    {
      id: "children",
      heading: "Enfants et familles",
      blocks: [
        {
          p: "Primz vise à aider les familles à documenter des jalons. Si vous ajoutez des informations relatives à un enfant, vous ne devez le faire qu’en qualité de parent ou de représentant légal, ou avec le consentement approprié, et dans le respect des lois qui vous sont applicables. Nous ne sollicitons pas sciemment d’informations personnelles auprès d’enfants à des fins de profilage ou de marketing via l’Application.",
        },
      ],
    },
    {
      id: "retention",
      heading: "Export, conservation et suppression",
      blocks: [
        {
          p: "Les données enregistrées dans l’Application restent sur votre appareil jusqu’à ce que vous les supprimiez (par exemple en modifiant ou supprimant des entrées ou des profils, en utilisant les fonctions de nettoyage ou de réinitialisation, ou en désinstallant l’Application).",
        },
        {
          p: "L’Application peut proposer des options d’export, par exemple l’export des médias copiés sous forme de fichier que vous pouvez enregistrer ou partager depuis votre appareil. L’export est déclenché par vous ; une fois partagée hors de l’Application, cette copie est sous votre contrôle.",
        },
        {
          p: "La désinstallation peut supprimer les données locales de l’Application selon les règles de votre plateforme. Utilisez les options d’export ou de sauvegarde avant toute suppression si vous souhaitez conserver une copie.",
        },
      ],
    },
    {
      id: "security",
      heading: "Sécurité",
      blocks: [
        {
          p: "Nous concevons l’Application pour que vos données restent dans son bac à sable privé sur l’appareil. Les préférences sensibles (comme les réglages de verrouillage de l’application) peuvent être stockées via les API de stockage sécurisé de la plateforme.",
        },
        {
          p: "Aucune méthode de stockage ou de transmission n’est sûre à 100 %. Il vous appartient de protéger votre appareil par un code, la biométrie et les mises à jour du système, et d’éviter de prêter un appareil déverrouillé à des personnes de confiance incertaine.",
        },
      ],
    },
    {
      id: "international",
      heading: "Utilisateurs à l’étranger",
      blocks: [
        {
          p: "L’Application est distribuée via des places de marché mondiales. Si vous nous contactez depuis un autre pays, votre message sera traité conformément à la présente politique et au droit applicable. Les lois locales relatives à la vie privée peuvent vous conférer des droits supplémentaires.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Modifications de la présente politique",
      blocks: [
        {
          p: "Nous pouvons mettre à jour la présente politique de confidentialité de temps à autre. La date de dernière mise à jour indiquée en tête de page sera alors modifiée. Nous vous invitons à consulter cette page périodiquement. La poursuite de l’utilisation de l’Application après une modification vaut acceptation de la politique mise à jour, dans la limite permise par la loi.",
        },
      ],
    },
    {
      id: "terms",
      heading: "Conditions d’utilisation",
      blocks: [
        {
          p: "Votre usage de l’Application est également régi par nos [conditions d’utilisation](/fr/primz/terms). En cas de contradiction entre la présente politique et les conditions d’utilisation sur des questions de données personnelles, la présente politique prévaut sur ces questions.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          p: "Pour toute question relative à la présente politique ou à Primz, vous pouvez écrire à Code and Sorcery : [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
        },
      ],
    },
  ],
};

const primzTerms: LegalDocument = {
  eyebrow: "Primz",
  title: "Conditions d’utilisation",
  updated: "1er juin 2026",
  lead: "La licence, les responsabilités et les règles juridiques qui accompagnent l’usage de Primz.",
  translationNote:
    "Version française de ce document. La [version anglaise](/primz/terms) est également disponible.",
  sections: [
    {
      id: "acceptance",
      heading: "Introduction et acceptation",
      blocks: [
        {
          p: "Les présentes conditions d’utilisation (« Conditions ») régissent votre accès à l’application mobile **Primz** (« l’Application »), éditée par **Code and Sorcery** (« nous »), et son utilisation.",
        },
        {
          p: "En téléchargeant, installant ou utilisant l’Application, vous acceptez d’être lié par les présentes Conditions. Si vous ne les acceptez pas, vous ne devez pas utiliser l’Application.",
        },
      ],
    },
    {
      id: "service",
      heading: "Description du service",
      blocks: [
        {
          p: "Primz est une application mobile permettant de documenter et d’organiser des moments qui comptent, premières fois, souvenirs, photos, notes et contenus associés, au sujet d’enfants ou de personnes que vous suivez.",
        },
        {
          p: "L’Application est conçue selon une approche **locale d’abord** : vos contenus sont principalement stockés **sur votre appareil**, dans l’espace privé de l’Application. Primz n’est pas conçue pour synchroniser l’ensemble de vos données vers des serveurs de Code and Sorcery, ni pour offrir un compte en ligne de sauvegarde.",
        },
        { p: "Les fonctionnalités peuvent notamment inclure :" },
        {
          ul: [
            "la création et la gestion de profils ;",
            "l’enregistrement de premières fois, de souvenirs et de perles sur une frise chronologique ;",
            "l’ajout de médias (photos, vidéos, audio) ;",
            "des options d’export et de gestion des données ;",
            "le verrouillage de l’application par biométrie ou code de l’appareil ;",
            "des notifications locales, selon vos réglages.",
          ],
        },
      ],
    },
    {
      id: "eligibility",
      heading: "Éligibilité et autorisations",
      blocks: [
        {
          p: "L’Application est destinée aux **personnes majeures** capables de conclure un contrat contraignant au regard du droit applicable. Si vous utilisez Primz pour le compte d’un mineur ou pour documenter des informations concernant un enfant, vous déclarez être parent, représentant légal, ou autrement autorisé à le faire.",
        },
        {
          p: "Primz est disponible sur **iOS** et **Android**. Il vous appartient d’utiliser un appareil compatible et de maintenir votre système d’exploitation raisonnablement à jour.",
        },
        {
          p: "Certaines fonctionnalités requièrent des autorisations système (photos, appareil photo, microphone, notifications, authentification biométrique, entre autres). Vous pouvez refuser ces autorisations ; les fonctionnalités concernées peuvent alors être indisponibles ou limitées.",
        },
      ],
    },
    {
      id: "license",
      heading: "Licence d’utilisation",
      blocks: [
        {
          p: "Sous réserve des présentes Conditions et des règles du magasin d’applications concerné, nous vous accordons une licence **personnelle, non exclusive, non transférable, révocable et limitée** d’utilisation de l’Application à des fins **privées et non commerciales**.",
        },
        { p: "Sans notre autorisation écrite préalable, vous ne pouvez pas :" },
        {
          ul: [
            "copier, modifier, adapter, traduire, désassembler, décompiler ou tenter d’extraire le code source de l’Application, sauf dans les cas permis par la loi ;",
            "vendre, louer, sous-licencier ou distribuer l’Application ;",
            "utiliser l’Application à des fins illicites, frauduleuses ou contrefaisantes ;",
            "contourner les mesures de sécurité ou de contrôle d’accès de l’Application ;",
            "utiliser l’Application pour développer un produit ou service concurrent de manière déloyale.",
          ],
        },
      ],
    },
    {
      id: "your-content",
      heading: "Vos contenus et votre responsabilité",
      blocks: [
        {
          p: "Vous conservez l’ensemble des droits sur les contenus que vous saisissez, importez ou créez dans l’Application (textes, dates, médias, profils et éléments similaires) (« Vos Contenus »).",
        },
        {
          p: "Vous êtes seul responsable de Vos Contenus et de la détention des droits nécessaires pour les enregistrer, les reproduire et les conserver, y compris lorsqu’ils concernent des tiers ou des enfants.",
        },
        {
          p: "Vous ne devez pas utiliser Primz pour stocker ou partager des contenus illicites, diffamatoires, injurieux, haineux, violents, pornographiques, ou portant atteinte à la vie privée, au droit à l’image ou à la propriété intellectuelle.",
        },
        {
          p: "Vos Contenus restant sur votre appareil, Code and Sorcery n’examine pas de façon routinière ce que vous stockez dans l’Application et n’est pas responsable des contenus que vous y ajoutez.",
        },
      ],
    },
    {
      id: "children",
      heading: "Enfants et familles",
      blocks: [
        {
          p: "Primz est conçue pour aider les familles à documenter des jalons. Si vous enregistrez des informations concernant un enfant, vous devez le faire dans le respect du droit applicable et avec les consentements requis. L’Application n’est pas destinée à un usage par des enfants sans surveillance.",
        },
      ],
    },
    {
      id: "local-storage",
      heading: "Stockage local, sauvegarde et perte de données",
      blocks: [
        {
          p: "Vos contenus sont principalement conservés **sur votre appareil**. Vous reconnaissez que la perte, le vol, la panne ou le remplacement de l’appareil, ou la désinstallation de l’Application, peuvent entraîner une **perte définitive** de vos données si vous ne les avez pas exportées ou sauvegardées.",
        },
        {
          p: "Les fonctions d’export (par exemple l’export de médias) sont fournies pour vous aider à conserver une copie, mais elles **ne constituent pas** une sauvegarde automatique. Code and Sorcery n’est pas responsable des pertes de données résultant d’une absence de sauvegarde, d’un problème d’appareil ou de vos propres actions (suppression, réinitialisation et actions similaires).",
        },
      ],
    },
    {
      id: "export",
      heading: "Export, partage et suppression",
      blocks: [
        {
          p: "L’Application peut vous permettre d’exporter ou de partager des contenus via les fonctions système de votre appareil. Une fois exporté ou partagé, ce contenu se trouve hors de l’Application et sous votre contrôle.",
        },
        {
          p: "Vous pouvez supprimer Vos Contenus, réinitialiser certains réglages ou désinstaller l’Application à tout moment. La suppression peut être irréversible.",
        },
      ],
    },
    {
      id: "security",
      heading: "Verrouillage, notifications et sécurité",
      blocks: [
        {
          p: "Si vous activez le verrouillage de l’application (Face ID, Touch ID, empreinte digitale ou équivalent), celui-ci repose sur les API sécurisées de votre appareil. Nous ne recevons pas vos données biométriques.",
        },
        {
          p: "L’Application peut envoyer des **notifications locales** selon vos réglages. Vous pouvez les activer ou les désactiver dans l’Application et/ou dans les réglages de l’appareil.",
        },
        {
          p: "La protection de vos contenus dépend aussi de la sécurisation de votre appareil (code d’accès, mises à jour, et le fait de ne pas confier un appareil déverrouillé à des personnes non autorisées). Aucune méthode de stockage n’est totalement sûre.",
        },
      ],
    },
    {
      id: "support",
      heading: "Assistance et retours",
      blocks: [
        {
          p: "Vous pouvez nous contacter pour toute question sur l’Application ou les présentes Conditions (voir [Contact](#contact)). Si vous envoyez un signalement, une demande d’assistance ou un retour, évitez d’y inclure des informations personnelles sensibles qui ne sont pas nécessaires au traitement de votre demande, sauf si vous choisissez de le faire.",
        },
      ],
    },
    {
      id: "ip",
      heading: "Propriété intellectuelle",
      blocks: [
        {
          p: "L’Application, son nom, son logo, son interface, son design, son code, sa documentation et tous les éléments associés (à l’exclusion de Vos Contenus) appartiennent à Code and Sorcery ou à ses concédants et sont protégés par les lois applicables en matière de propriété intellectuelle.",
        },
        {
          p: "Aucune stipulation des présentes Conditions ne vous confère de droit de propriété sur l’Application ou sur nos marques.",
        },
      ],
    },
    {
      id: "third-parties",
      heading: "Magasins d’applications et services tiers",
      blocks: [
        {
          p: "L’Application est distribuée via l’App Store d’Apple et/ou Google Play. Votre usage est également soumis aux conditions et politiques du magasin et de la plateforme concernés.",
        },
        {
          p: "Certaines fonctionnalités reposent sur des services tiers ou système (système d’exploitation, partage, stockage local, entre autres). Nous ne sommes pas responsables des services tiers ni de leurs conditions.",
        },
      ],
    },
    {
      id: "updates",
      heading: "Mises à jour et évolutions du service",
      blocks: [
        {
          p: "Nous pouvons mettre à jour, modifier, suspendre ou interrompre tout ou partie de l’Application pour des raisons de maintenance, de sécurité, de conformité ou d’amélioration. Des mises à jour peuvent être nécessaires pour continuer à utiliser certaines fonctionnalités.",
        },
      ],
    },
    {
      id: "warranties",
      heading: "Exclusion de garanties",
      blocks: [
        {
          p: "Dans la limite maximale permise par le droit applicable, l’Application est fournie **« en l’état »** et **« selon disponibilité »**, sans garantie expresse ou implicite de performance, d’adéquation à un usage particulier, de fonctionnement sans erreur ou de disponibilité ininterrompue.",
        },
        {
          p: "Les règles impératives de protection des consommateurs demeurent applicables lorsque la loi ne permet pas d’y renoncer.",
        },
      ],
    },
    {
      id: "liability",
      heading: "Limitation de responsabilité",
      blocks: [
        {
          p: "Dans la limite maximale permise par le droit applicable, Code and Sorcery ainsi que ses dirigeants, salariés et partenaires ne sauraient être tenus responsables des dommages indirects, accessoires, spéciaux ou consécutifs, des pertes de données, des pertes de profits, ni des préjudices résultant de Vos Contenus, de votre usage de l’Application ou de son usage par un tiers sur votre appareil.",
        },
        {
          p: "Dans la limite permise par la loi, notre responsabilité totale au titre de toute réclamation liée à l’Application ou aux présentes Conditions est limitée au montant que vous avez payé pour l’Application au cours des douze (12) mois précédant le fait générateur, ou à zéro si l’Application est gratuite.",
        },
      ],
    },
    {
      id: "termination",
      heading: "Résiliation",
      blocks: [
        {
          p: "Vous pouvez cesser d’utiliser l’Application à tout moment en la désinstallant. Nous pouvons suspendre ou retirer l’accès en cas de manquement aux présentes Conditions ou si la loi l’exige.",
        },
        {
          p: "Les clauses qui, par nature, doivent survivre (propriété intellectuelle, exclusions de garanties, limitations de responsabilité, droit applicable et clauses similaires) continuent de s’appliquer après que vous avez cessé d’utiliser l’Application.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Modifications des présentes Conditions",
      blocks: [
        {
          p: "Nous pouvons mettre à jour les présentes Conditions de temps à autre. La date de dernière mise à jour indiquée en tête de page sera alors modifiée. La poursuite de l’utilisation de l’Application après l’entrée en vigueur des modifications vaut acceptation des Conditions mises à jour, dans la limite permise par la loi.",
        },
      ],
    },
    {
      id: "law",
      heading: "Droit applicable et litiges",
      blocks: [
        {
          p: "Les présentes Conditions sont régies par le **droit français**, sous réserve des règles impératives de protection des consommateurs de votre pays de résidence.",
        },
        {
          p: "À défaut de résolution amiable, les tribunaux français sont compétents, sous réserve des règles impératives de compétence en matière de consommation.",
        },
      ],
    },
    {
      id: "privacy",
      heading: "Politique de confidentialité",
      blocks: [
        {
          p: "Le traitement des informations en lien avec l’Application est décrit dans notre [politique de confidentialité](/fr/primz/privacy). En cas de contradiction entre les présentes Conditions et la politique de confidentialité sur des questions de données personnelles, la politique de confidentialité prévaut sur ces questions.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          p: "Pour toute question relative aux présentes Conditions ou à Primz, écrivez à Code and Sorcery : [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
        },
      ],
    },
  ],
};

const lancePrivacy: LegalDocument = {
  eyebrow: "Lancé",
  title: "Politique de confidentialité",
  updated: "2 décembre 2026",
  lead: "Comment l’application de dés Lancé traite les informations : votre partie reste sur votre téléphone, Jouer ensemble passe d’un téléphone à l’autre, et seuls les rapports d’erreur et les problèmes que vous signalez nous parviennent.",
  translationNote:
    "Version française de ce document. La [version anglaise](/lance/privacy) est également disponible.",
  sections: [
    {
      id: "introduction",
      heading: "Introduction",
      blocks: [
        {
          p: "La présente politique de confidentialité décrit la manière dont l’application mobile **Lancé** (« l’Application ») traite les informations lorsque vous l’utilisez, sur iOS et Android. Lancé est éditée par **Code and Sorcery**, SASU immatriculée en France (« nous »), responsable des traitements de données personnelles décrits ici.",
        },
        {
          p: "Lancé est un plateau de dés en 3D : vous lancez les dés d’un toucher, d’un glissement ou d’une secousse, composez vos lancers, gardez favoris et historique, et pouvez jouer ensemble avec les téléphones proches. Elle fonctionne sans compte, et tout ce que vous faites en partie reste sur votre appareil. Cette politique couvre l’Application.",
        },
      ],
    },
    {
      id: "on-device",
      heading: "Ce qui reste sur votre appareil",
      blocks: [
        {
          p: "L’Application enregistre les éléments suivants **uniquement sur votre appareil**, dans son espace de stockage privé :",
        },
        {
          ul: [
            "**Lancers et historique** : les dés lancés, leurs résultats et leur date ;",
            "**Favoris** : les lancers que vous enregistrez, avec leurs dés, bonus et options ;",
            "**Mode Harmonisé** : l’état des sacs de probabilités qui équilibrent les résultats dans ce mode ;",
            "**Sets** : les dés et plateaux que vous possédez, ceux que vous avez équipés, et les sets que vous avez débloqués avec des bons ;",
            "**Journal des achats** : pour chaque achat, l’article, sa référence auprès du store, son état et, lorsque le store les fournit, sa date, son montant et ses remboursements, tels qu’affichés dans la page Achats ;",
            "**Réglages** : langue, apparence, lancer en secouant, vibrations, préférences d’affichage et le pseudo que vous utilisez dans Jouer ensemble.",
          ],
        },
        {
          p: "Rien de tout cela ne nous est envoyé, et nous n’y avons pas accès. Sur Android, l’Application exclut ses données des sauvegardes automatiques de Google. Sur iOS, elles peuvent figurer dans les sauvegardes de votre iPhone réalisées avec iCloud ou un ordinateur, selon vos réglages Apple.",
        },
      ],
    },
    {
      id: "motion",
      heading: "Mouvement, Bluetooth et autorisations",
      blocks: [
        {
          p: "Le lancer en secouant reste désactivé tant que vous ne l’activez pas dans Réglages. Activé, il fait lire à Lancé les **capteurs de mouvement** de votre téléphone (accéléromètre et gyroscope) pour qu’une secousse lance les dés. Le mouvement est traité en temps réel sur l’appareil, pour animer les dés, et n’est jamais enregistré ni transmis. Le bouton Lancer et le glissement fonctionnent sans lui.",
        },
        {
          p: "Jouer ensemble utilise le **Bluetooth** (voir ci-dessous). iOS demande l’accès au Bluetooth la première fois que vous ouvrez Jouer ensemble ; à partir d’Android 12, l’Application demande l’autorisation « Appareils à proximité », déclarée de sorte que le Bluetooth ne serve jamais à déduire votre position. L’Application ne demande accès ni à votre position, ni à vos contacts, photos, appareil photo ou micro. Sur Android, elle déclare l’accès au réseau, pour les échanges décrits ci-dessous, la permission de facturation de Google Play, pour les achats, le Bluetooth, pour Jouer ensemble, et la vibration, pour le retour haptique, que vous pouvez couper dans Réglages.",
        },
      ],
    },
    {
      id: "play-together",
      heading: "Jouer ensemble",
      blocks: [
        {
          p: "**Jouer ensemble** relie dans un salon des téléphones proches les uns des autres, en Bluetooth Low Energy, sans Internet ni serveur. Votre pseudo et vos lancers vont **directement aux téléphones de votre salon** ; rien n’est envoyé à Code and Sorcery ni à personne d’autre. Cela n’a lieu que lorsque vous êtes dans un salon, à votre demande.",
        },
        {
          p: "Les lancers des autres joueurs restent dans la mémoire de l’Application et s’effacent quand vous quittez le salon : seuls vos propres lancers sont conservés, dans votre Historique. Le code d’un salon tient les tables voisines à l’écart, mais ne **chiffre pas** ce qui s’échange : un appareil proche à l’écoute du Bluetooth pourrait le capter, alors ne mettez rien de privé dans votre pseudo. Sur iOS, un salon reste relié écran verrouillé.",
        },
      ],
    },
    {
      id: "no-tracking",
      heading: "Sans compte, sans publicité, sans suivi",
      blocks: [
        {
          p: "Lancé n’a **pas de compte** et ne vous demande ni nom, ni adresse e-mail, ni aucune autre information sur votre identité. Elle ne contient **aucune publicité**, aucun identifiant publicitaire et aucun outil de mesure d’audience ou de suivi : nous ne suivons pas votre façon de jouer, ne constituons aucun profil, et ne vendons ni ne louons aucune donnée.",
        },
      ],
    },
    {
      id: "crash-reports",
      heading: "Rapports d’erreur",
      blocks: [
        {
          p: "Lorsque l’Application rencontre une erreur inattendue, plante ou se fige, elle nous envoie un **rapport technique** pour que nous puissions trouver et corriger le problème. Un rapport contient :",
        },
        {
          ul: [
            "le message d’erreur et sa pile d’appels (le code qui s’exécutait) et, pour une erreur d’affichage, le nom des composants d’écran concernés ;",
            "la version et le numéro de build de l’Application, et le fait que l’erreur l’ait fermée ou non ;",
            "le système d’exploitation et sa version, ainsi que le modèle de l’appareil sur Android, ou son type (téléphone ou tablette) sur iOS ;",
            "pour un plantage survenu hors du code JavaScript de l’Application, le fil d’exécution concerné et la mémoire qu’elle utilisait ; pour un plantage ou un gel, l’écran affiché et, pour un gel, sa durée ;",
            "l’heure de l’erreur.",
          ],
        },
        {
          p: "Un rapport ne contient **aucune donnée de jeu** (ni lancers, ni favoris, ni achats), aucun identifiant vous concernant ou concernant votre appareil, et aucune information de compte. Une erreur est envoyée au moment où elle survient, un gel une fois qu’il prend fin ; un plantage ou un gel que l’Application n’a pas pu signaler à temps part au lancement suivant. Sur iOS, ces plantages sont remis à l’Application par MetricKit, le service de diagnostic d’Apple. L’Application limite le nombre de rapports envoyés et ne signale qu’une fois une erreur qui se répète.",
        },
        {
          p: "Les rapports transitent par une connexion chiffrée (HTTPS) vers un canal privé de **Discord**, messagerie exploitée par Discord Inc. (États-Unis), que nous utilisons pour les recevoir. Comme tout serveur qui reçoit une requête sur Internet, Discord reçoit l’adresse IP de la connexion, dans le cadre de sa propre [politique de confidentialité](https://discord.com/privacy).",
        },
        {
          p: "Ce traitement repose sur notre **intérêt légitime** à garder l’Application stable. Nous conservons les rapports le temps de corriger l’erreur, et au plus **12 mois** après leur réception. Vous pouvez vous opposer à ce traitement en nous écrivant (voir Contact).",
        },
      ],
    },
    {
      id: "problem-reports",
      heading: "Signalements de problème",
      blocks: [
        {
          p: "Depuis Réglages, vous pouvez **signaler un problème**. Le signalement nous transmet le titre et la description que vous écrivez, la version et le numéro de build de l’Application, le système d’exploitation et sa version, le modèle de l’appareil sur Android ou son type sur iOS, la langue de l’Application et, **seulement si vous la donnez**, votre adresse e-mail pour que nous puissions vous répondre. L’Application vous montre ces informations avant l’envoi. Un signalement ne contient aucune donnée de jeu ni d’achat.",
        },
        {
          p: "Les signalements transitent par une connexion chiffrée (HTTPS) vers le même canal privé Discord que les rapports d’erreur. Nous les traitons pour donner suite à votre signalement et vous répondre, à votre demande. Nous conservons un signalement le temps de le traiter et d’en assurer le suivi, et au plus **3 ans** après notre dernier échange.",
        },
      ],
    },
    {
      id: "purchases",
      heading: "Achats, abonnement et bons",
      blocks: [
        {
          p: "Des sets de dés et de plateaux sont vendus sous forme d’achats intégrés définitifs, et un abonnement prête tous les sets en vente tant qu’il est actif. **Le paiement et le renouvellement sont entièrement gérés par Google Play ou l’App Store**, qui traitent vos coordonnées bancaires et la preuve d’achat selon leurs propres règles. L’Application vérifie, confirme et restaure vos achats et votre abonnement **sur votre appareil, directement auprès du store** ; **aucune information d’achat n’est envoyée à Code and Sorcery**, qui n’en conserve aucune copie. Un article remboursé ou révoqué par le store est retiré à la vérification suivante ; quand l’abonnement prend fin, seuls les sets qu’il prêtait sont retirés. Les bons, et les sets que vous débloquez avec eux, sont comptés et enregistrés sur votre appareil uniquement. Le journal des achats affiché dans l’Application reste sur votre appareil.",
        },
      ],
    },
    {
      id: "store-services",
      heading: "Stores et services système",
      blocks: [
        {
          p: "À l’ouverture, l’Application demande à son store si une **nouvelle version** est disponible : sur Android via le service de mise à jour intégré de Google Play, sur iOS via la recherche publique de l’App Store, avec l’identifiant de l’Application et le pays de votre App Store. Aucun identifiant vous concernant n’accompagne cette demande.",
        },
        {
          p: "Sur Android, l’Application demande aussi à Google Play, à l’ouverture, votre **tranche d’âge** (par exemple 13 à 15 ans, ou 18 ans et plus) et, pour un compte supervisé, l’accord de vos parents à ses changements importants, comme l’exigent certaines lois, notamment au Texas. Google Play ne les communique que là où une loi le prévoit, et peut d’abord vous demander si vous acceptez de les partager. L’Application les garde en mémoire le temps de la session, sans les enregistrer ni nous les envoyer, et ne s’en sert que pour adapter ce qu’elle propose à votre âge : ni publicité, ni statistiques, ni profil.",
        },
        {
          p: "Les téléchargements, mises à jour, avis et paiements sont gérés par Google ou Apple selon leurs propres règles : [règles de confidentialité de Google](https://policies.google.com/privacy?hl=fr), [politique de confidentialité d’Apple](https://www.apple.com/fr/legal/privacy/). Si vous avez accepté, dans les réglages de votre appareil, de partager des données d’utilisation et de diagnostic avec les développeurs, Google ou Apple peuvent aussi nous fournir des statistiques **agrégées** de plantages et de performances, qui ne vous identifient pas.",
        },
      ],
    },
    {
      id: "messages",
      heading: "Vos messages",
      blocks: [
        {
          p: "Si vous nous écrivez, par exemple pour obtenir de l’aide, nous traitons votre adresse e-mail et ce que vous choisissez d’inclure, afin de vous répondre. N’y joignez ni preuve d’achat complète, ni jeton, ni coordonnées bancaires : la référence affichée dans la page Achats de l’Application suffit pour retrouver un achat. Nous conservons ces échanges le temps de traiter votre demande et son suivi, et au plus 3 ans après notre dernier échange.",
        },
      ],
    },
    {
      id: "recipients",
      heading: "Destinataires",
      blocks: [
        {
          p: "Nous ne vendons, ne louons ni ne partageons vos données à des fins publicitaires. Dans les limites décrites ci-dessus, les données ne parviennent qu’à :",
        },
        {
          ul: [
            "**Code and Sorcery**, qui développe et exploite l’Application ;",
            "**Google** et **Apple**, pour le paiement, la vérification des achats, les mises à jour et les services de leurs stores ;",
            "**Discord**, qui nous achemine les rapports d’erreur et les signalements ;",
            "**les joueurs de votre salon Jouer ensemble**, qui reçoivent votre pseudo et vos lancers directement depuis votre téléphone.",
          ],
        },
        {
          p: "Nous pouvons aussi communiquer des données lorsque la loi l’impose, par exemple sur demande d’une autorité compétente.",
        },
      ],
    },
    {
      id: "international",
      heading: "Transferts hors de l’Union européenne",
      blocks: [
        {
          p: "Google, Apple et Discord peuvent traiter des données hors de l’Union européenne, notamment aux États-Unis. Ces transferts s’appuient sur les garanties prévues par le RGPD, comme la décision d’adéquation de la Commission européenne pour les entreprises certifiées au Data Privacy Framework UE–États-Unis, ou des clauses contractuelles types.",
        },
      ],
    },
    {
      id: "retention",
      heading: "Durées de conservation",
      blocks: [
        {
          ul: [
            "**Données sur votre appareil** : jusqu’à ce que vous les effaciez dans l’Application ou que vous la désinstalliez ;",
            "**Rapports d’erreur** : 12 mois au plus ;",
            "**Signalements de problème** : 3 ans au plus après notre dernier échange ;",
            "**Lancers des autres joueurs dans Jouer ensemble** : jusqu’à ce que vous quittiez le salon ;",
            "**Vos messages** : 3 ans au plus après notre dernier échange.",
          ],
        },
      ],
    },
    {
      id: "rights",
      heading: "Vos choix et vos droits",
      blocks: [
        {
          p: "Dans l’Application, vous pouvez activer ou désactiver le lancer en secouant et les vibrations dans Réglages, et effacer les lancers enregistrés depuis Historique. Effacer l’historique ne réinitialise pas les sacs du mode Harmonisé et ne retire pas vos achats. Désinstaller l’Application supprime ses données locales ; vos achats peuvent ensuite être restaurés avec le même compte du store.",
        },
        {
          p: "Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de rectification et d’effacement de vos données, d’un droit à la limitation et d’opposition à leur traitement et, le cas échéant, d’un droit à la portabilité. Vous pouvez aussi définir des directives relatives au sort de vos données après votre décès. Pour exercer ces droits, écrivez à [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr) ; nous répondons dans un délai d’un mois.",
        },
        {
          p: "Lancé n’a pas de compte et ne nous transmet aucune donnée d’achat : les seules données que nous détenons sont les rapports d’erreur, qui ne contiennent aucun identifiant, les signalements que vous envoyez et vos e-mails. Pour exercer vos droits sur un signalement, indiquez-nous l’adresse e-mail qu’il portait, ou son titre et sa date. Vos achats sont gérés par Google Play ou l’App Store : pour exercer vos droits à leur sujet, adressez-vous à Google ou à Apple.",
        },
        {
          p: "Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la **CNIL** ([cnil.fr](https://www.cnil.fr)) ou de l’autorité de protection des données de votre pays de résidence.",
        },
      ],
    },
    {
      id: "deletion",
      heading: "Supprimer vos données",
      blocks: [
        {
          p: "Voici ce que vous pouvez supprimer, et comment :",
        },
        {
          ul: [
            "**Les données sur votre appareil** (lancers, favoris, sacs, réglages, sets débloqués avec des bons, journal des achats) ne nous parviennent jamais : effacez l’historique dans l’Application, ou désinstallez-la pour tout supprimer.",
            "**Les rapports d’erreur** ne contiennent aucun identifiant : nous ne pouvons pas retrouver ceux qui vous concernent. Ils sont supprimés automatiquement au plus tard 12 mois après leur réception.",
            "**Les signalements de problème** : écrivez-nous avec l’adresse e-mail que portait le signalement, ou son titre et sa date. Nous le supprimons et vous le confirmons dans le mois qui suit.",
            "**Jouer ensemble** : les lancers des autres joueurs s’effacent quand vous quittez le salon. Ceux que vous avez envoyés ne restent sur les autres téléphones que jusqu’à ce que leurs joueurs le quittent.",
            "**Vos e-mails** : écrivez à [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr) avec l’objet « Lancé – suppression de données ». Nous supprimons nos échanges et vous le confirmons dans le mois qui suit.",
            "**Vos achats** sont conservés par Google Play ou l’App Store, selon leurs propres règles : nous n’en détenons aucune copie.",
          ],
        },
      ],
    },
    {
      id: "children",
      heading: "Enfants",
      blocks: [
        {
          p: "Lancé est une application de dés pour joueurs de tous âges. Elle ne demande aucune information sur votre identité, et nous ne collectons pas sciemment de données personnelles d’enfants. Si vous pensez qu’un enfant nous a transmis des données personnelles, par exemple par e-mail, contactez-nous : nous les supprimerons.",
        },
      ],
    },
    {
      id: "security",
      heading: "Sécurité",
      blocks: [
        {
          p: "Les rapports d’erreur et les signalements sont transmis par une connexion chiffrée (HTTPS). Les échanges de Jouer ensemble entre téléphones ne sont pas chiffrés (voir Jouer ensemble). Les données locales restent dans l’espace privé de l’Application sur votre appareil, et les achats sont vérifiés auprès du store par les services de facturation du système. Aucune méthode de stockage ou de transmission n’est sûre à 100 % : protégez votre appareil par un verrouillage d’écran et maintenez son système à jour.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Modifications de cette politique",
      blocks: [
        {
          p: "Nous mettrons cette politique à jour lorsque l’Application ou ses services évoluent, par exemple si une fonctionnalité se met à traiter de nouvelles données. La date de « Dernière mise à jour » ci-dessus indique la version en vigueur ; en cas de changement important, nous vous en informerons aussi dans l’Application ou dans ses notes de version.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          p: "Pour toute question sur cette politique ou toute demande concernant vos données : Code and Sorcery, SASU immatriculée en France, [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
        },
      ],
    },
  ],
};

const lanceTerms: LegalDocument = {
  eyebrow: "Lancé",
  title: "Conditions d’utilisation",
  updated: "2 décembre 2026",
  lead: "Les règles de la table : ce que Lancé propose, ce que vous y achetez, et ce dont chacun répond.",
  translationNote:
    "Version française de ce document. La [version anglaise](/lance/terms) est également disponible.",
  sections: [
    {
      id: "about",
      heading: "À propos des présentes Conditions",
      blocks: [
        {
          p: "Les présentes conditions d’utilisation (« Conditions ») régissent votre utilisation de l’application mobile **Lancé** (« l’Application ») sur iOS et Android. Lancé est éditée par **Code and Sorcery**, SASU immatriculée en France (« nous »).",
        },
        {
          p: "En installant ou en utilisant l’Application, vous acceptez les présentes Conditions. Si vous ne les acceptez pas, n’utilisez pas l’Application. Sur l’App Store, le contrat de licence standard d’Apple pour les applications s’applique également, aux côtés des présentes Conditions.",
        },
      ],
    },
    {
      id: "the-app",
      heading: "Ce qu’est Lancé",
      blocks: [
        {
          p: "Lancé est un lanceur de dés en 3D pour les jeux de rôle et les jeux de société. Vous composez un lancer, jetez les dés d’une touche, d’un glissement ou d’une secousse, et gardez vos lancers favoris et un historique. Elle ne demande aucun compte et n’affiche aucune publicité.",
        },
        {
          p: "Lancé est faite pour jouer. Elle n’est pas conçue pour les jeux d’argent, les paris ou toute décision comportant un enjeu d’argent ou un autre enjeu réel, et ne doit pas y servir.",
        },
      ],
    },
    {
      id: "results",
      heading: "Comment les résultats sont tirés",
      blocks: [
        {
          p: "En **mode physique**, les dés roulent dans une simulation physique et la face du dessus donne le résultat. En **mode harmonisé**, les résultats sont tirés de sacs de valeurs qui les équilibrent sur une série de lancers : ils forment alors volontairement moins de séries, et ne sont plus indépendants d’un lancer à l’autre. Vous choisissez le mode dans l’Application.",
        },
        {
          p: "Les dés et les plateaux, inclus ou achetés, changent l’apparence du jeu, **jamais les probabilités**. Ni nous ni les autres joueurs ne pouvons orienter un résultat.",
        },
      ],
    },
    {
      id: "license",
      heading: "Votre licence d’utilisation",
      blocks: [
        {
          p: "Sous réserve des présentes Conditions et des règles de votre store, nous vous accordons une licence **personnelle, non exclusive, non transférable et révocable** d’utilisation de l’Application pour vos propres parties. Montrer l’Application pendant que vous jouez, y compris dans des vidéos ou des diffusions en direct de vos parties, fait partie de cet usage.",
        },
        { p: "Sauf autorisation écrite de notre part, vous ne pouvez pas :" },
        {
          ul: [
            "copier, modifier, décompiler ou désassembler l’Application, hors des cas permis par la loi ;",
            "extraire ses modèles 3D, textures, sons ou autres ressources, ni les utiliser hors de l’Application ;",
            "vendre, louer, sous-licencier ou distribuer l’Application ou son contenu ;",
            "contourner ses vérifications d’achat, ni débloquer du contenu payant autrement que par les moyens que l’Application propose elle-même ;",
            "utiliser l’Application à des fins illicites ou frauduleuses.",
          ],
        },
      ],
    },
    {
      id: "purchases",
      heading: "Sets et achats",
      blocks: [
        {
          p: "Certains dés et plateaux sont inclus pour tous. D’autres sont vendus en **sets** : chaque set est un achat unique qui vous reste acquis. Le prix est celui que votre store affiche dans l’Application, taxes comprises lorsqu’elles s’appliquent.",
        },
        {
          p: "Le paiement, les reçus et la preuve d’achat sont gérés par **Google Play** ou l’**App Store**, selon leurs propres conditions : nous ne voyons jamais vos coordonnées bancaires. Un achat appartient au compte du store qui l’a effectué, et se restaure depuis l’Application avec ce compte. Les achats faits sur Google Play et sur l’App Store sont distincts.",
        },
        {
          p: "Un achat remboursé ou révoqué par le store est retiré de l’Application à sa vérification suivante. Vos droits légaux de consommateur, y compris tout droit de rétractation ou de remboursement que la loi vous accorde, ne sont pas affectés.",
        },
      ],
    },
    {
      id: "subscription",
      heading: "Abonnement",
      blocks: [
        {
          p: "L’abonnement vous prête tous les sets en vente tant qu’il est actif. Il est payé d’avance, au prix affiché lors de la souscription, et **se renouvelle automatiquement** à la fin de chaque période, sauf si vous le résiliez avant depuis votre compte Google Play ou Apple. L’Application mène à la page du store où vous le gérez.",
        },
        {
          p: "La résiliation prend effet à la fin de la période déjà payée. Quand l’abonnement prend fin, les sets qu’il prêtait sont retirés ; les sets que vous avez achetés ou débloqués avec un bon restent. Les périodes déjà payées ne sont remboursées que lorsque la politique du store ou la loi le prévoit. Un changement de prix est annoncé par le store, selon ses règles, avant de s’appliquer à vous.",
        },
        {
          p: "Désinstaller l’Application **ne résilie pas** l’abonnement : résiliez-le depuis votre compte du store.",
        },
      ],
    },
    {
      id: "vouchers",
      heading: "Bons",
      blocks: [
        {
          p: "L’Application peut vous offrir des **bons**, par exemple pour vous accueillir ou au fil de vos achats de sets, aux conditions qu’elle indique. Un bon débloque le set de votre choix, pour toujours, après confirmation.",
        },
        {
          p: "Les bons sont un cadeau : ils ne sont jamais vendus, n’ont **aucune valeur monétaire**, et ne peuvent être ni échangés contre de l’argent, ni transférés, ni utilisés hors de l’Application.",
        },
        {
          p: "Les sets débloqués avec des bons sont enregistrés **sur votre appareil uniquement**. Si les données de l’Application sont effacées, par exemple quand vous la désinstallez ou changez de téléphone, ces choix sont perdus et vos bons sont recomptés à partir de vos achats. Si un achat qui vous a valu un bon est remboursé, ce bon est retiré et, s’il a servi, le dernier set débloqué avec un bon l’est aussi.",
        },
        {
          p: "Nous pouvons changer la façon d’obtenir des bons dans une version future. Les sets déjà débloqués le restent.",
        },
      ],
    },
    {
      id: "play-together",
      heading: "Jouer ensemble",
      blocks: [
        {
          p: "**Jouer ensemble** relie en Bluetooth les téléphones proches dans un salon, sans Internet ni serveur. Les joueurs de votre salon voient votre pseudo et vos lancers.",
        },
        {
          p: "Choisissez un pseudo qui n’offense personne et n’usurpe l’identité de personne, et jouez loyalement. Ce que les joueurs échangent va directement d’un téléphone à l’autre : nous ne le voyons pas et ne le modérons pas. Le code d’un salon tient les tables voisines à l’écart, mais ne chiffre pas ce qui s’échange : n’y partagez rien de privé.",
        },
      ],
    },
    {
      id: "safety",
      heading: "Secouer sans risque",
      blocks: [
        {
          p: "Lancer en secouant, option à activer dans Réglages, c’est bouger votre téléphone. Tenez-le fermement et faites attention aux personnes et aux objets autour de vous. Le bouton Lancer et le glissement jettent les dés tout aussi bien. Vous restez responsable de la façon dont vous manipulez votre téléphone.",
        },
      ],
    },
    {
      id: "your-data",
      heading: "Votre partie sur votre appareil",
      blocks: [
        {
          p: "Vos lancers, favoris, historique, réglages et les sacs du mode harmonisé restent sur votre appareil. Désinstaller l’Application ou effacer ses données les supprime définitivement, et nous ne pouvons pas les récupérer. Les achats et l’abonnement se restaurent depuis le store.",
        },
      ],
    },
    {
      id: "reports",
      heading: "Signalements et messages",
      blocks: [
        {
          p: "Vous pouvez signaler un problème depuis Réglages ou nous écrire. Donnez ce qui nous aide à le comprendre, mais rien de sensible : jamais de coordonnées bancaires, de jeton ni de preuve d’achat complète. Quand l’Application rencontre une erreur, elle nous envoie aussi un rapport technique. Ce que nous recevons et combien de temps nous le gardons est décrit dans la [politique de confidentialité](/fr/lance/privacy).",
        },
        {
          p: "Nous pouvons utiliser les idées et retours que vous nous envoyez pour améliorer l’Application, sans obligation ni rémunération à ce titre.",
        },
      ],
    },
    {
      id: "ip",
      heading: "Propriété intellectuelle",
      blocks: [
        {
          p: "L’Application, son nom et son logo, ses dés, plateaux, modèles 3D, textures, sons, textes et code appartiennent à Code and Sorcery ou à ses concédants, et sont protégés par le droit de la propriété intellectuelle. Les composants open source qu’utilise l’Application, et leurs licences, sont listés dans l’Application, sous Licences et crédits.",
        },
        {
          p: "Acheter un set vous donne le droit de l’utiliser dans l’Application, pas la propriété de son design.",
        },
      ],
    },
    {
      id: "updates",
      heading: "Mises à jour et disponibilité",
      blocks: [
        {
          p: "Nous pouvons mettre à jour l’Application, modifier ou retirer des fonctionnalités, et changer les sets en vente, pour des raisons de maintenance, de sécurité, de conformité ou d’amélioration. Un set que nous cessons de vendre reste disponible pour ceux qui l’ont acheté. Certaines fonctionnalités, comme Jouer ensemble, demandent un matériel compatible ou une version récente du système.",
        },
      ],
    },
    {
      id: "warranties",
      heading: "Conformité et garanties",
      blocks: [
        {
          p: "Nous veillons à la stabilité de l’Application, mais ne pouvons pas garantir qu’elle sera exempte d’erreurs ni toujours disponible.",
        },
        {
          p: "En tant que consommateur, vous bénéficiez de la **garantie légale de conformité** applicable aux contenus et services numériques, ainsi que des autres protections que la loi vous accorde. Rien dans les présentes Conditions ne les limite.",
        },
      ],
    },
    {
      id: "liability",
      heading: "Responsabilité",
      blocks: [
        {
          p: "Dans la limite permise par la loi, Code and Sorcery n’est pas responsable des dommages indirects, de la perte de données que vous n’avez pas conservées, de l’utilisation de l’Application par un tiers sur votre appareil, ni de l’issue d’une partie ou d’une décision fondée sur un résultat.",
        },
        {
          p: "Lorsque la loi le permet, notre responsabilité totale pour toute réclamation liée à l’Application est limitée au montant que vous avez payé pour elle au cours des douze (12) mois précédant le fait générateur. Rien de ceci ne limite la responsabilité pour faute intentionnelle ou faute lourde, pour dommage corporel, ni aucune autre responsabilité que la loi interdit de limiter.",
        },
      ],
    },
    {
      id: "ending",
      heading: "Fin de l’utilisation",
      blocks: [
        {
          p: "Vous pouvez cesser d’utiliser l’Application à tout moment en la désinstallant ; pensez à résilier l’abonnement à part, depuis votre compte du store. Les clauses qui, par nature, survivent à votre utilisation (propriété intellectuelle, responsabilité, droit applicable) continuent ensuite de s’appliquer.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Modifications des présentes Conditions",
      blocks: [
        {
          p: "Nous mettrons à jour les présentes Conditions quand l’Application ou son offre évoluent. La date de dernière mise à jour, en tête de page, indique la version en vigueur ; pour un changement important, nous vous en informerons aussi dans l’Application ou dans ses notes de version. Un changement ne reprend pas les achats déjà effectués. Continuer à utiliser l’Application après l’entrée en vigueur d’un changement vaut acceptation des Conditions mises à jour, dans la limite permise par la loi.",
        },
      ],
    },
    {
      id: "law",
      heading: "Droit applicable et litiges",
      blocks: [
        {
          p: "Les présentes Conditions sont régies par le **droit français**, sans vous priver des protections impératives du droit de la consommation du pays où vous résidez.",
        },
        {
          p: "En cas de réclamation, écrivez-nous d’abord : la plupart des problèmes se règlent ainsi. À défaut de solution amiable, les tribunaux compétents sont ceux que désignent les règles de compétence en matière de consommation.",
        },
      ],
    },
    {
      id: "privacy",
      heading: "Confidentialité",
      blocks: [
        {
          p: "La façon dont l’Application traite les informations est décrite dans sa [politique de confidentialité](/fr/lance/privacy). Si les présentes Conditions et la politique de confidentialité diffèrent sur les données personnelles, la politique de confidentialité prévaut.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          p: "Pour toute question sur les présentes Conditions ou sur Lancé : Code and Sorcery, SASU immatriculée en France, [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
        },
      ],
    },
  ],
};

const legalIndexGroups: LegalIndexGroup[] = [
      {
        slug: "primz",
        name: "Primz",
        note: "iOS & Android · en développement",
        entries: [
          {
            title: "Politique de confidentialité",
            body: "Ce que Primz stocke, ce pour quoi elle demande l’autorisation, et pourquoi presque rien ne nous parvient.",
            path: "/primz/privacy",
          },
          {
            title: "Conditions d’utilisation",
            body: "Licence, responsabilités, limitation de responsabilité et droit applicable.",
            path: "/primz/terms",
          },
        ],
      },
      {
        slug: "lance",
        name: "Lancé",
        note: "iOS & Android · en développement",
        entries: [
          {
            title: "Politique de confidentialité",
            body: "Ce qui reste sur le téléphone, ce qui nous parvient et parvient aux autres joueurs, et comment le supprimer.",
            path: "/lance/privacy",
          },
          {
            title: "Conditions d’utilisation",
            body: "Achats, abonnement et bons, Jouer ensemble, responsabilité et droit applicable.",
            path: "/lance/terms",
          },
        ],
      },
      {
        slug: "env-checker",
        name: "Env Checker",
        note: "VS Code · MIT",
        entries: [
          {
            title: "Pas de politique distincte",
            body: "L’extension fonctionne entièrement dans votre éditeur, sans compte, sans télémétrie et sans appel réseau. Une politique de confidentialité n’aurait rien à décrire, et il n’y a pas de conditions à accepter au-delà de la licence.",
          },
          {
            title: "Licence MIT",
            body: "Le code source est public et le texte de la licence se trouve dans le dépôt.",
            href: "https://github.com/Code-and-Sorcery/vscode-env-checker/blob/main/LICENSE",
          },
        ],
      },
      {
        name: "Code and Sorcery",
        note: "SASU · France",
        entries: [
          {
            title: "Éditeur",
            body: "Code and Sorcery, SASU immatriculée en France, édite les applications listées ci-dessus. Demandes écrites et notifications légales : [contact@codeandsorcery.fr](mailto:contact@codeandsorcery.fr).",
          },
        ],
      },
    ];

export const fr: Dictionary = {
  htmlLang: "fr",
  localeName: "Français",
  switchLanguage: "Lire cette page en anglais",

  nav: {
    apps: "Apps",
    studio: "Studio",
    legal: "Mentions",
    home: "Accueil",
    skipToContent: "Aller au contenu",
    menu: "Menu",
    theme: "Changer de thème",
    close: "Fermer",
  },

  common: {
    updated: "Dernière mise à jour",
    onThisPage: "Sur cette page",
    copy: "Copier",
    copied: "Copié",
    copyAria: "Copier dans le presse-papiers",
    open: "Ouvrir",
    readMore: "En savoir plus",
    contact: "Contact",
    backHome: "Retour à l’entrée",
    backToApps: "Retour aux applications",
    license: "Licence",
    status: "Statut",
    platform: "Plateforme",
    stack: "Stack",
    external: "s’ouvre dans un nouvel onglet",
  },

  status: {
    live: "Publiée",
    building: "En développement",
  },

  splash: {
    tagline: "Studio de développement indépendant",
    subtitle: "Applications, outils, onchain, avec un peu de magie.",
    enter: "Voir les applications",
    contact: "Me contacter",
  },

  studio: {
    eyebrow: "Le studio",
    titleParts: ["Conjurer le sort"],
    lead: "Code and Sorcery est un studio de développement à une personne, immatriculé en France sous forme de SASU. Je conçois, construis et livre des produits de bout en bout, et je publie mes propres applications sous le même nom.",
    facts: [
      { label: "Structure", value: "SASU · France" },
      { label: "Terrain", value: "Web · Mobile · Onchain" },
      { label: "Langues", value: "Français · Anglais" },
    ],
    workTitle: "Ce que je construis",
    work: [
      {
        title: "Ingénierie produit",
        body: "Je développe des applications web complètes, de l’interface utilisateur aux API et aux bases de données, avec TypeScript, Next.js et Node.js.",
      },
      {
        title: "Applications mobiles",
        body: "Je crée des applications iOS et Android avec React Native et Expo. Le stockage local et le fonctionnement hors ligne sont intégrés lorsque le projet en a besoin.",
      },
      {
        title: "Travail onchain",
        body: "Je développe des smart contracts en Solidity et les interfaces web qui permettent de les utiliser, du prototype à la préparation d’un audit.",
      },
      {
        title: "La qualité comme fonctionnalité",
        body: "Je mets en place des tests automatisés, une documentation des composants et des contrôles avant livraison pour prévenir les régressions et faciliter la maintenance.",
      },
    ],
    stackTitle: "Composants de l’incantation",
    elsewhereTitle: "Liens",
    elsewhere: [
      { label: "GitHub", value: "Varadiell", key: "github" },
      { label: "LinkedIn", value: "williamsimonvezo", key: "linkedin" },
      { label: "CV", value: "Curriculum vitae", key: "resume" },
    ],
    ctaTitle: "Quelque chose à construire ?",
    ctaBody:
      "Travail produit, projet à partir de zéro, audit, ou base de code qui a grandi plus vite que ses fondations, dites-moi ce que vous avez en face de vous.",
    ctaAction: "Me contacter",
  },

  apps: {
    eyebrow: "Catalogue",
    title: "Les applications forgées",
    lead: "Tout ce que Code and Sorcery a publié ou s’apprête à publier. Les documents légaux de chacune se trouvent dans la section Mentions.",
    entries: {
      "env-checker": {
        tagline: "Lire, documenter et comparer les fichiers .env dans VS Code.",
        summary:
          "Un éditeur personnalisé qui transforme un fichier dotenv en tableau : les commentaires deviennent de la documentation, et un second fichier montre exactement quelles clés manquent ou sont en trop.",
      },
      primz: {
        tagline: "Gardez la trace de toutes les premières fois.",
        summary:
          "Un journal privé pour les enfants qui vous sont proches, premières fois, souvenirs, photos, audio et notes courtes, gardés sur le téléphone et nulle part ailleurs.",
      },
      lance: {
        tagline: "Tous vos dés, dans votre poche.",
        summary:
          "Un plateau de dés avec une vraie physique : D4 à D100 lancés d’un toucher, d’un glissement ou d’une secousse, lancers composés avec bonus, avantage et dés gardés, favoris et historique conservés sur le téléphone, et un salon pour jouer ensemble entre téléphones proches. Aucun compte, aucune publicité.",
      },
    },
    forgeTitle: "Encore sur l’enclume",
    forgeBody:
      "En cours de martelage, pas encore publiées. Chacune rejoindra le catalogue quand elle sera prête, pas avant.",
  },

  envChecker: {
    eyebrow: "Extension VS Code",
    lead: "Ouvrez un fichier .env dans une vue structurée. Les commentaires deviennent la documentation de chaque clé, et la comparaison de deux variantes montre d’un coup d’œil ce qui manque ou ce qui traîne.",
    screenshotCaption:
      ".env comparé à .env.example, clés communes, une clé en trop et deux clés manquantes.",
    installTitle: "Installation",
    installNote:
      "Ou cherchez « Env Checker » dans la vue Extensions de votre éditeur.",
    requirements: "VS Code 1.85.0 ou plus récent",
    featuresTitle: "Fonctionnalités",
    features: [
      {
        title: "Éditeur personnalisé",
        body: "L’ouverture d’un fichier .env ou .env.* passe par la vue Env Checker. Une commande ramène à l’éditeur de texte classique quand vous le souhaitez.",
      },
      {
        title: "Tableau formaté",
        body: "Clés, valeurs et documentation fusionnée depuis les lignes # au-dessus de la clé et le commentaire en ligne facultatif après la valeur.",
      },
      {
        title: "Comparaison côte à côte",
        body: "Choisissez un fichier de base et un fichier de comparaison dans le même dossier. Quand les deux existent, .env face à .env.example est le défaut.",
      },
      {
        title: "Mise à jour en direct",
        body: "Modifier un fichier env du dossier rafraîchit la vue, et le contenu non enregistré est utilisé quand le fichier est ouvert dans un onglet.",
      },
      {
        title: "Langage dotenv",
        body: "Un identifiant de langage dotenv est enregistré pour les motifs de noms habituels : l’édition en texte brut se comporte correctement aussi.",
      },
      {
        title: "Valeurs masquées",
        body: "Les valeurs sont masquées par défaut dans le tableau. Affichez-les à la demande avec le bouton dédié, puis masquez-les de nouveau en un clic.",
      },
    ],
    commandsTitle: "Commandes",
    commandsPalette: "Palette de commandes · VS Code",
    commandsHelp: "Dans VS Code, appuyez sur F1, puis recherchez « Env Checker » pour lancer l’une de ces commandes.",
    commandsNote:
      "Également accessibles depuis le menu contextuel de l’explorateur et la barre de titre de l’éditeur quand le fichier est un fichier env.",
    commands: [
      {
        name: "Env Checker: Open formatted view",
        body: "Ouvre le panneau de comparaison pour le fichier env actif.",
      },
      {
        name: "Env Checker: Compare with .env.example (and related)",
        body: "Le même panneau, centré sur vos fichiers d’exemple et apparentés.",
      },
      {
        name: "Env Checker: Compare env files…",
        body: "Choisissez les fichiers dans une boîte de dialogue ; la première sélection fixe le dossier de contexte.",
      },
      {
        name: "Env Checker: Reopen as text editor",
        body: "Ouvre le même fichier dans l’éditeur de texte par défaut.",
      },
    ],
    settingsTitle: "Réglages",
    settingsLead: "Dans les paramètres de VS Code, recherchez « Env Checker » pour personnaliser les fichiers proposés à la comparaison.",
    settingKeyLabel: "Paramètre",
    settingTypeLabel: "Valeur attendue",
    settingsExampleLabel: "Exemple · settings.json",
    settings: [
      {
        name: "envChecker.relatedFileNames",
        title: "Ajouter des fichiers à la comparaison",
        valueType: "Liste de noms de fichiers",
        body: "Indiquez les noms des fichiers à proposer en plus des fichiers .env et .env.*. Ils doivent se trouver dans le même dossier que le fichier actif.",
        exampleValues: [".env.example", "config.env"],
        exampleNote: "Avec cet exemple, config.env est aussi proposé à la comparaison. Remplacez ce nom par celui de votre fichier.",
      },
    ],
    parserTitle: "Notes sur l’analyseur",
    parser: [
      "Un `export` facultatif avant `KEY=value` est pris en charge.",
      "Les lignes de commentaire juste au-dessus d’une clé s’y rattachent comme documentation ; deux lignes vides consécutives ou plus rompent ce lien, une seule reste acceptée.",
      "Les valeurs entre guillemets gèrent l’échappement comme les implémentations dotenv courantes.",
    ],
    privacyTitle: "Rien ne quitte l’éditeur",
    privacyBody:
      "Env Checker lit les fichiers que vous ouvrez, et rien d’autre. Aucun compte, aucune télémétrie, aucun appel réseau : c’est pourquoi elle n’a pas de politique de confidentialité distincte. Le code source est public, sous licence MIT.",
  },

  primz: {
    eyebrow: "iOS & Android",
    lead: "Un journal privé pour les enfants qui vous sont proches. Premières fois, souvenirs, photos, audio et notes courtes, gardés sur le téléphone, sans compte et sans serveur au milieu.",
    statusTitle: "Pas encore sur les stores",
    statusBody:
      "Primz est encore en développement. Ses conditions et sa politique de confidentialité sont déjà publiées ici pour que l’application pointe vers une adresse stable dès le premier jour.",
    pillarsTitle: "L’idée",
    pillars: [
      {
        title: "Le local d’abord, pas le cloud",
        body: "Aucun compte à créer, aucune synchro à qui faire confiance. Votre frise vit dans le stockage privé de l’application sur votre appareil, et l’application n’est pas faite pour l’envoyer ailleurs.",
      },
      {
        title: "Chaque première fois, gardée",
        body: "Premières fois, souvenirs et perles sur une seule frise, avec photos, vidéo, audio et dates, et un profil par enfant.",
      },
      {
        title: "À vous de les sortir",
        body: "Exportez ce que vous voulez, partagez avec un téléphone à proximité en Bluetooth sans serveur, ou transformez un souvenir en objet imprimé.",
      },
    ],
    featuresTitle: "Dans l’application",
    features: [
      { title: "Frise", body: "Chaque entrée dans l’ordre, par profil." },
      { title: "Premières fois", body: "Jalons avec dates, notes et médias." },
      { title: "Souvenirs", body: "Les moments à garder, par catégorie." },
      { title: "Perles", body: "Temps forts courts, une ligne et une image." },
      { title: "Album", body: "Tout le visuel, au même endroit." },
      { title: "Notes audio", body: "La voix, pas seulement les mots." },
      { title: "Calendrier", body: "Revenir par date plutôt que par liste." },
      { title: "Accomplissements", body: "De quoi garder le journal vivant." },
      { title: "Cartes & tirages", body: "Transformer un souvenir en papier." },
      { title: "Partage à proximité", body: "Passage en Bluetooth, sans serveur." },
      { title: "Verrouillage", body: "Face ID, Touch ID ou empreinte." },
      { title: "Rappels", body: "Notifications locales, planifiées sur l’appareil." },
    ],
    legalTitle: "Mentions légales",
    legalBody:
      "Les deux documents sont publiés à des adresses stables, référencées depuis l’application et les stores.",
  },

  lance: {
    eyebrow: "iOS & Android",
    lead: "Un lanceur de dés 3D pour le jeu de rôle et les jeux de plateau. Les dés roulent vraiment sur un plateau, du D4 au D100, vos jets, vos favoris et votre historique restent sur votre téléphone, et vos amis autour de la table vous rejoignent, chacun sur son téléphone. Sans compte, sans publicité.",
    statusTitle: "Pas encore sur les stores",
    statusBody:
      "Lancé se prépare pour Google Play et l’App Store. Sa politique de confidentialité et ses conditions d’utilisation sont déjà publiées ici, pour que les stores pointent vers des adresses stables dès le premier jour.",
    galleryTitle: "Un aperçu",
    galleryLabel: "Écrans de Lancé",
    previous: "Écran précédent",
    next: "Écran suivant",
    gallery: [
      "Tous vos dés, dans votre poche : un D20 ivoire, un D6 émeraude gardé et un D4 sur le plateau, 29 avec un bonus de +3.",
      "Du D4 au D100, avec bonus et avantage : le choix des dés d’un lancer, un D4, un D6 et un D20 dans un même groupe.",
      "Les réussites critiques se fêtent : un 20 naturel sur le D20, dans un éclat de lumière.",
      "Vos jets habituels à portée de main : attaque à l’épée avec avantage, dégâts de feu, initiative.",
      "Physique ou Harmonisé, choisissez votre hasard : le mode Harmonisé tire chaque résultat dans deux sacs de valeurs.",
      "Chaque lancer a son histoire : les lancers d’aujourd’hui et d’hier, avec le mode de chacun.",
      "Jouez ensemble, chacun sur son téléphone : la table de Camille, quatre joueurs et les lancers du salon.",
      "Clair ou sombre, à votre goût : les réglages d’apparence en thème sombre.",
    ],
    pillarsTitle: "L’idée",
    pillars: [
      {
        title: "Des dés qui roulent vraiment",
        body: "Touchez Lancer, glissez le doigt sur le plateau ou, une fois l’option activée, secouez le téléphone. Les dés rebondissent, se cognent et s’arrêtent : la face du dessus donne le résultat.",
      },
      {
        title: "Vos jets, à votre façon",
        body: "Mélangez des dés du D4 au D100 dans un même lancer, ajoutez un bonus, lancez le D20 avec avantage ou désavantage, gardez les bons dés et relancez les autres.",
      },
      {
        title: "Votre partie reste à vous",
        body: "Sans compte, sans publicité, sans besoin de réseau. Jets, favoris et historique restent sur l’appareil, et Jouer ensemble passe d’un téléphone à l’autre. Seuls les rapports d’erreur, et les problèmes que vous choisissez de signaler, nous parviennent.",
      },
    ],
    featuresTitle: "Dans l’application",
    features: [
      { title: "Du D4 au D100", body: "Sept types de dés, à combiner dans un lancer." },
      { title: "Bonus & avantage", body: "Modificateurs, avantage et désavantage." },
      { title: "Garder & relancer", body: "Gardez les bons dés, relancez les autres." },
      { title: "Favoris", body: "Vos jets habituels, nommés, à un toucher." },
      { title: "Historique", body: "Chaque lancer, avec le résultat de chaque dé." },
      { title: "Mode Physique", body: "La face du dessus décide." },
      { title: "Mode Harmonisé", body: "Des résultats tirés dans deux sacs de valeurs." },
      { title: "Critiques", body: "Réussites et échecs critiques mis en valeur." },
      { title: "Clair & sombre", body: "Deux thèmes, ou celui du système." },
      { title: "Accessibilité", body: "Grands résultats, contraste renforcé, un bouton pour chaque geste." },
      { title: "Jouer ensemble", body: "Un salon en Bluetooth, chacun sur son téléphone." },
      { title: "Sets & plateaux", body: "Certains inclus, d’autres en boutique, sans changer le hasard." },
    ],
    legalTitle: "Mentions légales",
    legalBody:
      "La politique de confidentialité et les conditions d’utilisation sont publiées à des adresses stables, référencées depuis l’application et les stores.",
  },

  legalIndex: {
    eyebrow: "Mentions",
    title: "Documents des applications",
    lead: "Conditions d’utilisation, politiques de confidentialité et licences de tout ce que publie Code and Sorcery.",
    groups: legalIndexGroups,
  },

  legal: {
    primzPrivacy,
    primzTerms,
    lancePrivacy,
    lanceTerms,
  },

  notFound: {
    eyebrow: "404",
    title: "Rien à ce sceau",
    lead: "La page demandée n’est pas ici. Elle a peut-être été renommée, ou n’a jamais existé.",
  },

  footer: {
    tagline: "Studio de développement indépendant. Applications, outils et onchain.",
    siteTitle: "Site",
    appsTitle: "Applications",
    elsewhereTitle: "Liens",
    legalTitle: "Mentions",
    rights: "Code and Sorcery · SASU immatriculée en France",
  },
};
