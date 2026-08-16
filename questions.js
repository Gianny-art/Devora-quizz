// 50 questions DEVora Challenge — 5 niveaux x 10 questions.
export const QUESTIONS = [
  {
    "level": 1,
    "category": "decouverte",
    "question": "Quelle phrase résume le mieux la mission de DEVora ?",
    "options": [
      "Vendre des sites web clé en main aux entreprises.",
      "Remplacer les agences de recrutement.",
      "Permettre à une personne ayant une compétence de découvrir les entreprises qui pourraient en avoir besoin.",
      "Servir uniquement les développeurs freelances."
    ],
    "correctIndex": 2,
    "explanation": "DEVora part de la compétence de l'utilisateur pour identifier les entreprises qui pourraient en avoir besoin."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "Quel problème DEVora cherche-t-il principalement à résoudre ?",
    "options": [
      "Le fait que beaucoup de personnes ont des compétences mais ne savent pas où trouver leurs prochaines opportunités.",
      "Le manque de formations en ligne.",
      "Le manque de matériel informatique.",
      "La lenteur d'internet dans certaines régions."
    ],
    "correctIndex": 0,
    "explanation": "C'est le problème de départ énoncé dans la vision de DEVora."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "À qui DEVora est-il particulièrement utile ?",
    "options": [
      "Uniquement aux développeurs.",
      "Uniquement aux graphistes.",
      "Uniquement aux grandes entreprises.",
      "Développeurs, freelances, designers, community managers, consultants, entrepreneurs et plus généralement toute personne ayant une compétence à proposer."
    ],
    "correctIndex": 3,
    "explanation": "DEVora vise un public large, au-delà des seuls développeurs."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "Quelle formule résume la boucle de fonctionnement de DEVora ?",
    "options": [
      "CHERCHER → POSTULER → ATTENDRE",
      "SCAN → ANALYSE → OPPORTUNITÉ → ACTION",
      "INSCRIRE → PAYER → CONTACTER",
      "PUBLIER → PARTAGER → VENDRE"
    ],
    "correctIndex": 1,
    "explanation": "C'est la boucle centrale du Business Scanner."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "Que veut dire DEVora quand il parle de \"radar à opportunités\" ?",
    "options": [
      "Une manière de détecter automatiquement des opportunités professionnelles autour de l'utilisateur.",
      "Un outil de géolocalisation classique.",
      "Un radar météo pour les entreprises.",
      "Un système de notation des clients."
    ],
    "correctIndex": 0,
    "explanation": "L'image du radar illustre la détection automatique d'opportunités."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "Quelle phrase illustre le mieux la vision globale de DEVora ?",
    "options": [
      "\"Le premier arrivé est le premier servi.\"",
      "\"Chacun pour soi sur le marché du travail.\"",
      "\"Ne plus seulement attendre les opportunités. Apprendre à les détecter.\"",
      "\"Il faut toujours répondre aux annonces publiées.\""
    ],
    "correctIndex": 2,
    "explanation": "C'est l'une des phrases de positionnement clés de DEVora."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "DEVora s'adresse-t-il uniquement aux professionnels de l'informatique ?",
    "options": [
      "Oui, exclusivement.",
      "Non, la vision inclut toute personne possédant une compétence monétisable (designer, community manager, consultant...).",
      "Oui, uniquement les développeurs web.",
      "Non, uniquement les graphistes."
    ],
    "correctIndex": 1,
    "explanation": "La grande vision de DEVora dépasse le seul secteur informatique."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "Que peut découvrir un designer grâce à DEVora ?",
    "options": [
      "Des offres d'emploi salarié uniquement.",
      "Des formations en graphisme.",
      "Des concours de design.",
      "Des entreprises ayant besoin d'une identité visuelle."
    ],
    "correctIndex": 3,
    "explanation": "Chaque compétence a ses propres opportunités détectables."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "Que peut détecter un community manager grâce à DEVora ?",
    "options": [
      "Le nombre d'abonnés d'un influenceur.",
      "Les tendances TikTok du moment.",
      "Une entreprise dont la présence sur les réseaux sociaux pourrait être améliorée.",
      "Le tarif moyen des publicités Facebook."
    ],
    "correctIndex": 2,
    "explanation": "Exemple donné dans la vision de DEVora pour les community managers."
  },
  {
    "level": 1,
    "category": "decouverte",
    "question": "Quel est l'objectif final de DEVora pour ses utilisateurs ?",
    "options": [
      "Leur permettre de détecter des opportunités qu'ils n'auraient peut-être même pas pensé à rechercher.",
      "Les rendre dépendants d'une seule plateforme.",
      "Leur garantir un emploi salarié.",
      "Remplacer leur besoin de compétences techniques."
    ],
    "correctIndex": 0,
    "explanation": "C'est la promesse centrale de DEVora."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Qu'est-ce que le Business Scanner de DEVora ?",
    "options": [
      "Un outil de comptabilité pour entreprises.",
      "Un scanner de documents papier.",
      "Une fonctionnalité qui analyse les entreprises d'une zone donnée pour identifier des opportunités.",
      "Un antivirus pour sites web."
    ],
    "correctIndex": 2,
    "explanation": "Le Business Scanner est la fonctionnalité centrale de DEVora."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Que peut analyser le Business Scanner dans la présence numérique d'une entreprise ?",
    "options": [
      "L'absence de site web, une présence numérique faible, une identité visuelle à améliorer, entre autres.",
      "Uniquement son chiffre d'affaires.",
      "Uniquement son adresse postale.",
      "Le nombre d'employés."
    ],
    "correctIndex": 0,
    "explanation": "Ce sont les signaux cités dans le fonctionnement du Business Scanner."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Que signifie un score d'opportunité élevé calculé par le Business Scanner ?",
    "options": [
      "L'entreprise n'a besoin de rien.",
      "L'entreprise est en faillite.",
      "L'entreprise a déjà un excellent site web.",
      "L'entreprise présente probablement un besoin numérique non comblé."
    ],
    "correctIndex": 3,
    "explanation": "Le score d'opportunité mesure le potentiel de besoin numérique."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Le Business Scanner permet-il d'examiner des entreprises situées \"autour\" de l'utilisateur ?",
    "options": [
      "Non, seulement les entreprises internationales.",
      "Oui, il analyse les entreprises présentes dans une zone donnée.",
      "Non, uniquement les entreprises déjà clientes.",
      "Non, seulement celles inscrites sur DEVora."
    ],
    "correctIndex": 1,
    "explanation": "Le scan porte sur une zone géographique choisie par l'utilisateur."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Quelle est la boucle logique suivie par le Business Scanner ?",
    "options": [
      "SCAN → ANALYSE → OPPORTUNITÉ → ACTION",
      "VENTE → LIVRAISON → FACTURE",
      "INSCRIPTION → PAIEMENT → ACCÈS",
      "RECHERCHE → CANDIDATURE → ENTRETIEN"
    ],
    "correctIndex": 0,
    "explanation": "C'est la boucle résumant le fonctionnement de DEVora."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "À quoi sert concrètement le score d'opportunité pour l'utilisateur ?",
    "options": [
      "À payer moins cher son abonnement.",
      "À noter la qualité de son propre profil.",
      "À savoir quelles entreprises pourraient être intéressantes à contacter en priorité.",
      "À calculer ses impôts."
    ],
    "correctIndex": 2,
    "explanation": "Le score aide à prioriser les entreprises à approcher."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Une entreprise sans site web est-elle un signal pertinent pour le Business Scanner ?",
    "options": [
      "Non, ce n'est jamais pertinent.",
      "Oui, l'absence de site web est un des éléments analysés pour détecter une opportunité.",
      "Non, seul le nombre d'avis compte.",
      "Oui, mais uniquement pour les grandes entreprises."
    ],
    "correctIndex": 1,
    "explanation": "C'est l'un des exemples cités explicitement."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Le Business Scanner nécessite-t-il que l'entreprise ait publié une offre ou une demande d'aide ?",
    "options": [
      "Oui, toujours.",
      "Oui, sinon l'entreprise n'apparaît pas.",
      "Non, mais uniquement pour les entreprises payantes.",
      "Non, il peut détecter un besoin potentiel même sans annonce publiée."
    ],
    "correctIndex": 3,
    "explanation": "C'est ce qui distingue DEVora de la prospection classique."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Quel type d'élément visuel le Business Scanner peut-il juger perfectible chez une entreprise ?",
    "options": [
      "La couleur des murs de son local.",
      "Le logo de ses concurrents.",
      "Son identité visuelle (logo, image de marque).",
      "La météo de sa région."
    ],
    "correctIndex": 2,
    "explanation": "L'identité visuelle fait partie des éléments analysés."
  },
  {
    "level": 2,
    "category": "business-scanner",
    "question": "Quelle est la finalité ultime du parcours SCAN → ANALYSE → OPPORTUNITÉ → ACTION ?",
    "options": [
      "Permettre à l'utilisateur de passer à l'action en contactant les entreprises les plus prometteuses.",
      "Générer un rapport administratif.",
      "Bloquer l'accès à l'entreprise scannée.",
      "Envoyer automatiquement une facture."
    ],
    "correctIndex": 0,
    "explanation": "Le but final est toujours le passage à l'action."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "Quel est le rôle principal de l'intelligence artificielle dans DEVora ?",
    "options": [
      "Remplacer complètement l'utilisateur.",
      "Gérer uniquement la facturation.",
      "Analyser les entreprises et transformer des données en informations exploitables.",
      "Créer des logos automatiquement pour toutes les entreprises."
    ],
    "correctIndex": 2,
    "explanation": "L'IA transforme des observations en informations exploitables."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "Que doit progressivement pouvoir faire l'IA de DEVora, au-delà de lister des entreprises ?",
    "options": [
      "Indiquer quelles entreprises présentent les opportunités les plus intéressantes, et pourquoi.",
      "Se contenter d'afficher un nombre total d'entreprises.",
      "Choisir à la place de l'utilisateur qui contacter.",
      "Bloquer les entreprises non intéressantes."
    ],
    "correctIndex": 0,
    "explanation": "L'IA doit expliquer le pourquoi, pas seulement lister."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "Complétez : \"DEVora ne doit pas seulement dire 'Voici 50 entreprises', il doit dire...\"",
    "options": [
      "\"Voici la liste complète sans aucune analyse.\"",
      "\"Voici le classement des entreprises les plus riches.\"",
      "\"Voici uniquement les entreprises qui ont payé.\"",
      "\"Voici les entreprises qui semblent présenter les opportunités les plus intéressantes et voici pourquoi.\""
    ],
    "correctIndex": 3,
    "explanation": "Citation directe de la vision du rôle de l'IA."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "L'IA de DEVora sert-elle uniquement à générer du texte ?",
    "options": [
      "Oui, uniquement.",
      "Non, elle aide surtout à analyser des observations pour en tirer des opportunités exploitables.",
      "Oui, elle ne fait que traduire des messages.",
      "Non, elle sert uniquement à la sécurité informatique."
    ],
    "correctIndex": 1,
    "explanation": "Le rôle de l'IA va au-delà de la simple génération de texte."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "Pourquoi l'IA est-elle importante dans la détection d'opportunités selon DEVora ?",
    "options": [
      "Parce qu'elle transforme des données et observations en informations exploitables pour l'utilisateur.",
      "Parce qu'elle remplace le contact humain.",
      "Parce qu'elle permet d'automatiser les paiements.",
      "Parce qu'elle génère des publicités."
    ],
    "correctIndex": 0,
    "explanation": "C'est la définition même du rôle de l'IA dans DEVora."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "Quand DEVora recommande d'utiliser l'IA, dans quel esprit doit-elle être présentée ?",
    "options": [
      "Comme une solution magique qui remplace toute compétence humaine.",
      "Comme un simple gadget sans réel intérêt.",
      "Comme un outil qui apporte réellement quelque chose, pas comme un argument marketing exagéré.",
      "Comme un outil réservé aux experts en data science."
    ],
    "correctIndex": 2,
    "explanation": "Il faut parler de l'IA seulement quand elle apporte une vraie valeur."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "L'IA peut-elle aider à comprendre pourquoi une entreprise est une bonne opportunité ?",
    "options": [
      "Non, jamais.",
      "Oui, c'est justement l'un de ses rôles centraux dans DEVora.",
      "Non, seul un humain peut le faire.",
      "Oui, mais uniquement pour les entreprises internationales."
    ],
    "correctIndex": 1,
    "explanation": "Expliquer le \"pourquoi\" est un rôle clé de l'IA ici."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "Que permet l'IA en complément du simple scan d'entreprises ?",
    "options": [
      "De remplacer entièrement le Business Scanner.",
      "De supprimer le besoin de compétences chez l'utilisateur.",
      "De garantir un contrat signé automatiquement.",
      "De transformer une liste brute en pistes d'action priorisées."
    ],
    "correctIndex": 3,
    "explanation": "L'IA priorise et rend la liste exploitable."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "Le rôle de l'IA dans DEVora concerne-t-il aussi la compréhension des besoins numériques d'une entreprise ?",
    "options": [
      "Non, elle ne s'occupe que du design.",
      "Non, elle ne s'occupe que des paiements.",
      "Oui, elle aide à comprendre quelles solutions numériques pourraient être pertinentes.",
      "Oui, mais uniquement pour les entreprises technologiques."
    ],
    "correctIndex": 2,
    "explanation": "L'IA aide à identifier les solutions numériques pertinentes."
  },
  {
    "level": 3,
    "category": "ia",
    "question": "En résumé, quelle transformation l'IA opère-t-elle dans DEVora ?",
    "options": [
      "Données et observations → informations exploitables.",
      "Argent → temps.",
      "Utilisateurs → administrateurs.",
      "Entreprises → concurrents."
    ],
    "correctIndex": 0,
    "explanation": "C'est le résumé du rôle de l'IA donné dans la vision de DEVora."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "DEVora doit-il être présenté comme un concurrent direct de LinkedIn ?",
    "options": [
      "Oui, il vise à le remplacer.",
      "Oui, c'est son objectif affiché.",
      "Non, DEVora part d'une question différente et ne remplace pas LinkedIn.",
      "Non, DEVora n'a aucun lien avec le réseau professionnel."
    ],
    "correctIndex": 2,
    "explanation": "Il faut éviter de présenter DEVora comme un simple concurrent de LinkedIn."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Comment LinkedIn est-il positionné dans le brief de DEVora ?",
    "options": [
      "Chercher des personnes, des professionnels ou des services.",
      "\"Et si je ne savais même pas encore qui était mon prochain client ?\"",
      "Détecter des besoins numériques cachés.",
      "Scanner des entreprises locales."
    ],
    "correctIndex": 0,
    "explanation": "C'est la description donnée du positionnement de LinkedIn."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Quelle est la question de départ que pose DEVora, différente de LinkedIn ?",
    "options": [
      "\"Qui est mon prochain employeur ?\"",
      "\"Comment développer mon réseau ?\"",
      "\"Quel poste dois-je viser ?\"",
      "\"Et si je ne savais même pas encore qui était mon prochain client ?\""
    ],
    "correctIndex": 3,
    "explanation": "C'est la question de positionnement propre à DEVora."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Comment les outils de prospection B2B comme Apollo sont-ils positionnés par rapport à DEVora ?",
    "options": [
      "Ils sont identiques à DEVora.",
      "Ils sont davantage orientés recherche, qualification et prospection de prospects déjà identifiés.",
      "Ils remplacent totalement le Business Scanner.",
      "Ils n'ont aucun rapport avec la prospection."
    ],
    "correctIndex": 1,
    "explanation": "C'est la description donnée des outils de prospection classiques."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Quelle est la différence clé entre DEVora et la prospection classique ?",
    "options": [
      "DEVora intervient en amont, en détectant des opportunités qu'on n'avait pas forcément pensé à chercher.",
      "DEVora ne fait que qualifier des prospects déjà identifiés.",
      "DEVora se limite à l'envoi d'emails automatiques.",
      "DEVora ne fonctionne que pour de grandes entreprises."
    ],
    "correctIndex": 0,
    "explanation": "DEVora agit en amont de la prospection classique."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Une entreprise doit-elle obligatoirement publier \"Je cherche un développeur\" pour que DEVora la repère ?",
    "options": [
      "Oui, c'est obligatoire.",
      "Oui, sinon l'entreprise est ignorée.",
      "Non, DEVora cherche à détecter un besoin numérique potentiel même sans annonce publiée.",
      "Non, mais uniquement si elle est cliente payante."
    ],
    "correctIndex": 2,
    "explanation": "C'est l'exemple donné pour illustrer la différenciation."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Quelle phrase de positionnement illustre le mieux cette différenciation ?",
    "options": [
      "\"DEVora est un simple annuaire d'entreprises.\"",
      "\"DEVora ne veut pas seulement vous aider à chercher des clients. Il veut vous aider à découvrir ceux que vous ne cherchiez même pas encore.\"",
      "\"DEVora remplace complètement les réseaux sociaux professionnels.\"",
      "\"DEVora est réservé aux grandes agences.\""
    ],
    "correctIndex": 1,
    "explanation": "Phrase de positionnement préférée du fondateur."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Est-il recommandé de dire que \"DEVora remplace LinkedIn\" ?",
    "options": [
      "Oui, c'est le message principal à communiquer.",
      "Oui, dans toutes les présentations.",
      "Cela n'a pas d'importance.",
      "Non, il faut éviter les affirmations exagérées de ce type."
    ],
    "correctIndex": 3,
    "explanation": "Le brief demande explicitement d'éviter ce type d'affirmation."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Quel terme résume le positionnement de DEVora par rapport à la prospection classique ?",
    "options": [
      "Recrutement automatisé.",
      "Publicité ciblée.",
      "Prospection intelligente / détection d'opportunités en amont.",
      "Vente directe."
    ],
    "correctIndex": 2,
    "explanation": "Ce sont des mots-clés de positionnement cités dans le brief."
  },
  {
    "level": 4,
    "category": "differenciation",
    "question": "Pourquoi ne faut-il pas transformer DEVora en simple outil de recherche de clients ?",
    "options": [
      "Parce que sa vraie valeur est la détection d'opportunités, pas uniquement la recherche active.",
      "Parce que ce serait illégal.",
      "Parce que les clients n'existent pas encore.",
      "Parce que DEVora n'a pas de clients cibles."
    ],
    "correctIndex": 0,
    "explanation": "La détection d'opportunités est le cœur de la valeur de DEVora."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "À quel concours DEVora participe-t-il ?",
    "options": [
      "Le Salon du Numérique.",
      "Startup Weekend.",
      "La Maison de l'Étudiant — Saison 1.",
      "Hackathon National."
    ],
    "correctIndex": 2,
    "explanation": "C'est le concours mentionné dans le brief."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Quel est le thème demandé pour l'épisode 2 du concours ?",
    "options": [
      "\"Donner envie d'en savoir plus.\"",
      "\"Présenter son équipe.\"",
      "\"Décrire son business plan.\"",
      "\"Lister ses concurrents.\""
    ],
    "correctIndex": 0,
    "explanation": "C'est le thème explicitement donné pour l'épisode 2."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Quelle est la durée recommandée pour la vidéo de présentation ?",
    "options": [
      "10 à 15 minutes.",
      "30 secondes maximum.",
      "Aucune limite précise.",
      "Environ 1 min 30 à 2 min 30."
    ],
    "correctIndex": 3,
    "explanation": "C'est la durée indiquée dans le brief du concours."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Quelle structure narrative est recommandée pour construire un speech DEVora efficace ?",
    "options": [
      "INTRODUCTION → CONCLUSION uniquement.",
      "ACCROCHE → PROBLÈME → SOLUTION → DIFFÉRENCIATION → VISION → CURIOSITÉ → ACTION.",
      "PRIX → PROMOTION → VENTE.",
      "HISTOIRE → BLAGUE → SLOGAN."
    ],
    "correctIndex": 1,
    "explanation": "C'est la structure recommandée pour les speechs du concours."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Quel est le rôle du Fan Club WhatsApp de DEVora ?",
    "options": [
      "Mobiliser la communauté, partager les vidéos, obtenir réactions et votes pendant le concours.",
      "Remplacer l'application DEVora.",
      "Vendre des abonnements premium.",
      "Servir de support technique uniquement."
    ],
    "correctIndex": 0,
    "explanation": "C'est le rôle décrit du Fan Club."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Le concours accorde-t-il de l'importance à la mobilisation de la communauté ?",
    "options": [
      "Non, seule la vidéo compte.",
      "Non, c'est un critère secondaire sans impact.",
      "Oui, la mobilisation de la communauté est très importante dans le concours.",
      "Oui, mais uniquement le nombre d'abonnés Instagram."
    ],
    "correctIndex": 2,
    "explanation": "Le concours valorise fortement la mobilisation communautaire."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Que doit ressentir une personne qui découvre DEVora pour la première fois à la fin de la vidéo ?",
    "options": [
      "De l'indifférence.",
      "L'envie d'en savoir plus, une forme de curiosité et de surprise.",
      "De la confusion totale.",
      "Le besoin de fermer immédiatement la vidéo."
    ],
    "correctIndex": 1,
    "explanation": "C'est l'objectif de l'accroche décrit dans le brief."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Le DEVora Challenge (ce quiz) a-t-il pour but de remplacer le Fan Club WhatsApp ?",
    "options": [
      "Oui, il doit totalement le remplacer.",
      "Oui, WhatsApp sera supprimé.",
      "Non, il n'a aucun lien avec le Fan Club.",
      "Non, il sert uniquement à rendre la communauté plus interactive, en complément du Fan Club."
    ],
    "correctIndex": 3,
    "explanation": "Le Challenge complète le Fan Club, il ne le remplace pas."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Quel est l'objectif du système de quiz avec badges et niveaux ?",
    "options": [
      "Uniquement divertir sans rapport avec DEVora.",
      "Remplacer les entretiens d'embauche.",
      "Mesurer si la communauté comprend réellement le projet qu'elle soutient.",
      "Servir de moyen de paiement."
    ],
    "correctIndex": 2,
    "explanation": "C'est l'objectif explicite donné pour le système de quiz."
  },
  {
    "level": 5,
    "category": "concours",
    "question": "Quelle boucle d'apprentissage est décrite entre le quiz et le Fan Club ?",
    "options": [
      "Quiz → erreur → question posée → partagée dans le Fan Club → réponse → communauté apprend → retour au quiz.",
      "Quiz → suppression du compte.",
      "Quiz → paiement obligatoire.",
      "Quiz → blocage définitif en cas d'erreur."
    ],
    "correctIndex": 0,
    "explanation": "C'est la boucle d'apprentissage décrite dans le brief."
  }
];

