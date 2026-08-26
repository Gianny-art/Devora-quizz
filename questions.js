// 50 questions DEVora Challenge — 5 niveaux x 10 questions (sens business, difficulté élevée).
// Distracteurs calibrés en longueur/plausibilité pour éviter tout biais de position ou de longueur.
export const QUESTIONS = [
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Quand on te demande \"Qui sont tes clients ?\", quelle réponse démontre la meilleure compréhension de son marché ?",
    "options": [
      "Les personnes qui pourraient un jour avoir besoin de mon produit.",
      "Les utilisateurs qui suivent déjà la marque sur les réseaux sociaux.",
      "Un persona précis : besoins concrets, secteur, taille, comportement d'achat.",
      "Toute personne prête à payer un prix raisonnable pour le produit."
    ],
    "correctIndex": 2,
    "explanation": "Une réponse solide repose sur un persona précis, pas une cible vague."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Que signifie le sigle \"TAM\" utilisé pour estimer combien de clients existent sur un marché ?",
    "options": [
      "La taille totale du marché théoriquement adressable par l'offre.",
      "Le taux moyen d'abandon des clients sur douze mois.",
      "Le montant total investi par les fondateurs au lancement.",
      "Le temps moyen nécessaire pour acquérir un nouveau client."
    ],
    "correctIndex": 0,
    "explanation": "Le TAM mesure le potentiel total du marché avant segmentation."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Pourquoi est-il risqué de répondre \"mon marché, c'est tout le monde\" ?",
    "options": [
      "Un marché trop large fait automatiquement fuir les investisseurs les plus prudents.",
      "Les autorités limitent légalement la taille du marché qu'une jeune entreprise peut viser.",
      "Ça oblige à vendre uniquement en ligne, sans jamais ouvrir de point de vente physique.",
      "Sans segmentation précise, le message et les canaux ne peuvent pas être ciblés efficacement."
    ],
    "correctIndex": 3,
    "explanation": "Un ciblage flou rend toute stratégie d'acquisition inefficace."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Un concurrent qui vend un produit totalement différent mais qui répond au même besoin fondamental est un concurrent...",
    "options": [
      "Direct.",
      "Indirect.",
      "Structurel.",
      "Secondaire."
    ],
    "correctIndex": 1,
    "explanation": "La concurrence indirecte répond au même besoin par une autre solution."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Face à la question \"Pourquoi tes clients achèteraient chez toi plutôt que chez ton concurrent ?\", quelle réponse est la plus solide ?",
    "options": [
      "Une proposition de valeur qui résout le problème mieux, plus vite ou moins cher.",
      "Une histoire de marque authentique, racontée avec sincérité et constance dans le temps.",
      "Un service client disponible vingt-quatre heures sur vingt-quatre, tous les jours de l'année.",
      "Une offre légèrement moins chère que celle proposée par le principal concurrent identifié."
    ],
    "correctIndex": 0,
    "explanation": "Seule une proposition de valeur concrète convainc un client rationnel."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Que désigne un \"avantage concurrentiel durable\" ?",
    "options": [
      "Une remise commerciale appliquée en continu sur l'ensemble du catalogue de produits.",
      "Un brevet déposé, quelle que soit sa portée réelle face aux usages du marché visé.",
      "Un atout difficile à copier sur le long terme (technologie, réseau, marque, données).",
      "Une campagne publicitaire relancée chaque mois, sans jamais varier son message central."
    ],
    "correctIndex": 2,
    "explanation": "La durabilité vient de la difficulté à être imité, pas d'un coup ponctuel."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Une entreprise qui ignore totalement sa concurrence lors de la construction de son offre risque surtout de...",
    "options": [
      "Développer un produit techniquement trop avancé pour les besoins réels de son marché.",
      "Se positionner sur une promesse déjà largement occupée sans s'en rendre compte.",
      "Attirer trop de clients dès les premiers mois, au point de saturer sa capacité.",
      "Voir ses coûts de production augmenter sans raison apparente liée à ses fournisseurs."
    ],
    "correctIndex": 1,
    "explanation": "Ignorer la concurrence mène souvent à un positionnement déjà saturé."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Quelle méthode permet de mieux estimer \"combien\" de clients sont réellement atteignables, au-delà du marché théorique total ?",
    "options": [
      "Le ROI, le retour sur investissement moyen de la première année.",
      "Le NPS, la note de recommandation donnée par les clients existants.",
      "Le KPI, l'indicateur clé choisi arbitrairement par l'équipe fondatrice.",
      "Le SOM, la part du marché réellement accessible avec les ressources actuelles."
    ],
    "correctIndex": 3,
    "explanation": "Le SOM ramène l'estimation théorique à une cible réaliste et actionnable."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Un client qui a un problème mais ne cherche pas activement de solution est dans quelle situation ?",
    "options": [
      "Un client perdu, qu'il vaut mieux exclure du ciblage marketing.",
      "Un client fidèle, qui reviendra naturellement sans effort commercial.",
      "Un besoin latent, qu'il faut aider à identifier avant de vendre.",
      "Un client saturé, déjà équipé par plusieurs concurrents à la fois."
    ],
    "correctIndex": 2,
    "explanation": "Un besoin latent nécessite d'abord une phase de prise de conscience."
  },
  {
    "level": 1,
    "category": "clients-marche",
    "question": "Pourquoi une étude de la concurrence doit-elle inclure les alternatives \"artisanales\" (le client qui se débrouille seul, un tableur, etc.) ?",
    "options": [
      "Le statu quo ou le \"fait maison\" est souvent le vrai concurrent d'un nouveau produit.",
      "Ces alternatives finissent toujours par devenir des partenaires commerciaux.",
      "Elles représentent la plus grande part du marché dans tous les secteurs.",
      "La réglementation impose de les mentionner dans un business plan."
    ],
    "correctIndex": 0,
    "explanation": "Le vrai concurrent est souvent l'inaction ou la solution improvisée du client."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Une \"proposition de valeur\" doit avant tout répondre à quelle question ?",
    "options": [
      "Combien de temps faudra-t-il pour rentabiliser le développement du produit ?",
      "Quel canal publicitaire génère le plus de clics sur l'offre ?",
      "Pourquoi choisir cette solution plutôt que ne rien faire ou une alternative ?",
      "Quelle certification qualité le produit devrait-il obtenir en priorité ?"
    ],
    "correctIndex": 2,
    "explanation": "La proposition de valeur justifie le choix du client face à ses alternatives."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Le \"MVP\" (Minimum Viable Product) sert principalement à...",
    "options": [
      "Tester une hypothèse business avec le minimum de ressources avant d'investir plus.",
      "Réduire les coûts de production le plus possible dès les tout premiers mois.",
      "Présenter la version la plus aboutie et la plus complète possible aux investisseurs.",
      "Remplacer entièrement l'étude de marché par un simple prototype technique."
    ],
    "correctIndex": 0,
    "explanation": "Le MVP valide une hypothèse avant un investissement plus lourd."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Une stratégie de prix basée sur la valeur perçue par le client plutôt que sur le coût de production s'appelle...",
    "options": [
      "Le pricing dynamique.",
      "Le pricing au coût majoré.",
      "Le pricing promotionnel.",
      "Le pricing par la valeur."
    ],
    "correctIndex": 3,
    "explanation": "Le value-based pricing fixe le prix selon la valeur perçue, pas le coût."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Pourquoi baisser systématiquement ses prix pour battre la concurrence est souvent une mauvaise stratégie à long terme ?",
    "options": [
      "Ça oblige légalement à revoir l'ensemble des contrats fournisseurs déjà en cours.",
      "Ça peut déclencher une guerre des prix qui réduit les marges sans fidéliser réellement.",
      "Ça réduit automatiquement la qualité perçue du produit aux yeux des investisseurs.",
      "Ça complique uniquement la comptabilité interne réalisée en fin d'exercice."
    ],
    "correctIndex": 1,
    "explanation": "Une guerre des prix érode les marges sans construire de fidélité durable."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Qu'est-ce qu'une \"USP\" (Unique Selling Proposition) ?",
    "options": [
      "L'élément unique qui distingue une offre de toutes les alternatives du marché.",
      "Le budget marketing minimum nécessaire pour lancer une offre.",
      "Le segment de clientèle qui génère le plus de revenus.",
      "Le canal de vente principal utilisé par la majorité des concurrents."
    ],
    "correctIndex": 0,
    "explanation": "L'USP est ce qui rend une offre réellement unique aux yeux du client."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Un produit qui essaie de plaire à absolument tout le monde risque surtout de...",
    "options": [
      "Devenir rapidement une référence incontournable et reconnue sur son marché.",
      "Réduire ses délais de production grâce à une demande devenue plus stable.",
      "Ne convaincre personne en profondeur, faute de message clair et différenciant.",
      "Attirer davantage l'attention des médias spécialisés du secteur concerné."
    ],
    "correctIndex": 2,
    "explanation": "Vouloir plaire à tous dilue le message et l'impact auprès de chacun."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Pourquoi la \"douleur\" (pain point) du client doit-elle être clairement identifiée avant de construire une offre ?",
    "options": [
      "C'est une étape obligatoire imposée par la loi pour déposer une marque commerciale.",
      "Un client paie pour résoudre un problème réel et urgent, pas une fonctionnalité en soi.",
      "Ça permet uniquement de fixer à l'avance le nombre d'employés à recruter.",
      "Ça détermine surtout la charte graphique et les couleurs choisies pour le produit."
    ],
    "correctIndex": 1,
    "explanation": "Le client achète la résolution d'un problème, pas une liste de fonctionnalités."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Un concurrent baisse fortement ses prix. Quelle réaction est stratégiquement la plus pertinente avant d'agir ?",
    "options": [
      "Aligner immédiatement ses prix sur les siens, sans prendre le temps d'analyser.",
      "Communiquer publiquement pour dénoncer une concurrence jugée déloyale envers ses clients.",
      "Retirer temporairement le produit du marché, le temps d'observer la situation.",
      "Analyser si la baisse est soutenable pour lui et ce que cherchent vraiment ses clients."
    ],
    "correctIndex": 3,
    "explanation": "Réagir sans analyse peut déclencher une guerre des prix inutile."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Que signifie \"se différencier par la niche\" ?",
    "options": [
      "Proposer systématiquement le prix le plus bas du marché.",
      "Élargir son offre à un maximum de secteurs différents.",
      "Se concentrer sur un segment de clientèle précis et sous-servi.",
      "Copier la stratégie du principal acteur déjà en place."
    ],
    "correctIndex": 2,
    "explanation": "La stratégie de niche cible un segment précis mal servi par les autres."
  },
  {
    "level": 2,
    "category": "construire-offre",
    "question": "Une offre \"freemium\" consiste à...",
    "options": [
      "Proposer une version gratuite limitée puis convertir une partie vers le payant.",
      "Offrir gratuitement le produit à vie, sans jamais proposer la moindre contrepartie.",
      "Vendre le produit uniquement pendant des périodes de promotion ponctuelles et limitées.",
      "Faire payer l'accès au produit avant même de permettre au client de le tester."
    ],
    "correctIndex": 0,
    "explanation": "Le freemium attire large puis convertit une partie des utilisateurs en payants."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Le \"CAC\" (coût d'acquisition client) désigne...",
    "options": [
      "Le chiffre d'affaires cumulé sur les douze derniers mois.",
      "Le capital total apporté par les investisseurs au lancement.",
      "Le montant moyen dépensé pour acquérir un nouveau client.",
      "Le coût moyen de fabrication d'une unité de produit."
    ],
    "correctIndex": 2,
    "explanation": "Le CAC mesure le coût réel pour gagner un client, tous canaux confondus."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Pourquoi comparer le CAC à la LTV (valeur vie client) est essentiel pour la survie d'un business ?",
    "options": [
      "Si le coût d'acquisition dépasse ce que rapporte un client, le modèle n'est pas viable.",
      "Cette comparaison sert surtout à fixer les salaires de l'équipe commerciale en poste.",
      "Elle sert uniquement à obtenir des réductions fiscales sur les bénéfices déclarés.",
      "Elle est exigée par la loi avant toute opération officielle de levée de fonds."
    ],
    "correctIndex": 0,
    "explanation": "Un CAC supérieur à la LTV signale un modèle économique intenable."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Une entreprise qui grandit très vite sans avoir de modèle économique rentable est en danger de...",
    "options": [
      "Devenir automatiquement le leader incontesté et durablement protégé de son marché.",
      "Réduire naturellement ses charges fixes au fur et à mesure de son expansion.",
      "Attirer plus facilement des talents grâce à la notoriété gagnée en chemin.",
      "Croissance non soutenable, menant à un manque de trésorerie malgré de nombreux clients."
    ],
    "correctIndex": 3,
    "explanation": "Beaucoup de clients ne suffit pas si chaque client fait perdre de l'argent."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Le \"bouche-à-oreille\" comme canal d'acquisition est particulièrement puissant quand...",
    "options": [
      "Chaque recommandation client est directement rémunérée en argent par l'entreprise.",
      "L'expérience produit est si forte que les clients deviennent prescripteurs spontanément.",
      "Le produit proposé est identique en tous points à celui de tous ses concurrents.",
      "L'entreprise dispose déjà d'un budget publicitaire conséquent dès son lancement."
    ],
    "correctIndex": 1,
    "explanation": "Le bouche-à-oreille organique naît d'une expérience client remarquable."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Que signifie atteindre le \"product-market fit\" ?",
    "options": [
      "Le moment où l'offre répond si bien au marché que la demande devient forte et organique.",
      "Le moment où l'identité visuelle complète du produit est enfin finalisée.",
      "Le moment où l'entreprise obtient officiellement son tout premier financement externe.",
      "Le moment où le produit atteint le prix de vente le plus bas jamais pratiqué."
    ],
    "correctIndex": 0,
    "explanation": "Le product-market fit marque l'adéquation forte entre l'offre et la demande."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Un \"canal d'acquisition scalable\" est un canal qui...",
    "options": [
      "Nécessite un investissement initial très élevé avant tout résultat.",
      "Fonctionne uniquement pour des produits vendus en boutique physique.",
      "Peut générer beaucoup plus de clients sans que les coûts augmentent au même rythme.",
      "Dépend exclusivement des recommandations personnelles de l'équipe fondatrice."
    ],
    "correctIndex": 2,
    "explanation": "La scalabilité permet de croître sans que les coûts explosent au même rythme."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Pourquoi diversifier ses canaux d'acquisition (au lieu de dépendre d'une seule plateforme) est une stratégie plus résiliente ?",
    "options": [
      "Ça permet de réduire automatiquement le prix de chaque campagne publicitaire.",
      "Un changement sur un seul canal peut couper brutalement le flux de nouveaux clients.",
      "Ça évite d'avoir à mesurer précisément les résultats de chaque canal.",
      "Ça garantit un taux de conversion identique sur tous les canaux utilisés."
    ],
    "correctIndex": 1,
    "explanation": "Dépendre d'un seul canal expose à un risque brutal en cas de changement externe."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Un taux de \"churn\" (attrition) élevé signifie que...",
    "options": [
      "L'entreprise recrute rapidement de nouveaux clients chaque mois grâce à sa notoriété.",
      "Le produit rencontre une demande si forte qu'elle devient impossible à satisfaire.",
      "Les fournisseurs renégocient fréquemment leurs conditions de vente avec l'entreprise.",
      "Une part importante des clients arrête d'utiliser le service sur une période donnée."
    ],
    "correctIndex": 3,
    "explanation": "Le churn mesure la perte de clients, pas le gain."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Pourquoi une entreprise qui vise \"tous les pays du monde\" dès son lancement prend-elle souvent un risque stratégique majeur ?",
    "options": [
      "Elle doit obligatoirement changer de statut juridique dans chaque pays visé.",
      "Elle s'expose à des taxes plus élevées dès le premier mois.",
      "Elle disperse ses ressources limitées au lieu de dominer un marché précis d'abord.",
      "Elle ne peut légalement pas facturer dans plusieurs devises différentes."
    ],
    "correctIndex": 2,
    "explanation": "Disperser ses ressources sur trop de marchés affaiblit chaque conquête locale."
  },
  {
    "level": 3,
    "category": "strategie-croissance",
    "question": "Un \"partenariat stratégique\" avec un acteur déjà présent sur le marché cible sert avant tout à...",
    "options": [
      "Accéder plus rapidement à une base de clients ou une crédibilité déjà existante.",
      "Remplacer totalement le besoin de construire une proposition de valeur claire.",
      "Garantir automatiquement l'obtention d'un prêt bancaire favorable pour l'entreprise.",
      "Éviter durablement toute forme de concurrence directe sur le marché visé."
    ],
    "correctIndex": 0,
    "explanation": "Un bon partenariat accélère l'accès à une base de clients déjà constituée."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Le \"runway\" d'une entreprise désigne...",
    "options": [
      "Le délai moyen de livraison négocié à l'avance avec l'ensemble des fournisseurs.",
      "La durée légale minimale imposée pour tout contrat commercial signé entre parties.",
      "Le nombre de mois restants avant l'épuisement de la trésorerie au rythme actuel.",
      "Le temps nécessaire pour former correctement un nouvel employé recruté."
    ],
    "correctIndex": 2,
    "explanation": "Le runway indique combien de temps il reste avant d'être à court de trésorerie."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Le \"burn rate\" correspond à...",
    "options": [
      "La vitesse à laquelle l'entreprise dépense sa trésorerie chaque mois.",
      "Le taux de satisfaction mesuré auprès des clients chaque trimestre.",
      "Le pourcentage de produits retournés après achat.",
      "Le rythme d'embauche prévu sur les douze prochains mois."
    ],
    "correctIndex": 0,
    "explanation": "Le burn rate mesure le rythme mensuel de dépense de trésorerie."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Une marge brute négative sur chaque vente signifie que...",
    "options": [
      "L'entreprise doit revoir uniquement sa stratégie de communication.",
      "La situation est normale tant que le volume de ventes progresse.",
      "Le problème concerne seulement la présentation comptable, pas la rentabilité réelle.",
      "L'entreprise perd de l'argent à chaque unité vendue, avant même ses frais fixes."
    ],
    "correctIndex": 3,
    "explanation": "Une marge brute négative signifie perdre de l'argent dès la première vente."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Pourquoi un investisseur s'intéresse-t-il davantage aux \"unit economics\" (rentabilité par client) qu'au chiffre d'affaires total brut ?",
    "options": [
      "Le chiffre d'affaires total est rarement communiqué avant une levée de fonds officielle.",
      "Un chiffre d'affaires élevé peut cacher un modèle qui perd de l'argent sur chaque transaction.",
      "Les unit economics sont simplement plus faciles à présenter visuellement en pitch.",
      "Le chiffre d'affaires total dépend uniquement de facteurs externes totalement incontrôlables."
    ],
    "correctIndex": 1,
    "explanation": "Un gros chiffre d'affaires ne garantit rien si chaque vente est déficitaire."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Une entreprise qui ne provisionne aucune réserve financière pour les imprévus (rupture d'un fournisseur, panne, litige) s'expose surtout à...",
    "options": [
      "Une fragilité opérationnelle pouvant l'arrêter dès le premier incident sérieux.",
      "Une augmentation mécanique de ses impôts sur les bénéfices.",
      "Une obligation de fermeture administrative après six mois d'activité.",
      "Une perte automatique de son statut d'entreprise innovante."
    ],
    "correctIndex": 0,
    "explanation": "L'absence de réserve rend l'entreprise vulnérable au moindre imprévu."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Face à un investisseur qui demande \"Que se passe-t-il si votre principal fournisseur double ses prix demain ?\", la meilleure réponse démontre...",
    "options": [
      "Que ce scénario est trop improbable pour mériter une vraie réponse.",
      "Qu'il suffira de répercuter intégralement la hausse sur le client final.",
      "Que le risque a été anticipé, avec un plan B concret.",
      "Que l'entreprise renégociera le contrat une fois la hausse appliquée."
    ],
    "correctIndex": 2,
    "explanation": "Un plan B concret montre une vraie anticipation des risques fournisseurs."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Diversifier ses sources de revenus (plusieurs produits/services/segments de clients) protège surtout l'entreprise contre...",
    "options": [
      "La nécessité de recruter rapidement une équipe commerciale dédiée à ce segment.",
      "Une dépendance excessive à un seul client ou marché en cas de disparition.",
      "Les fluctuations normales du taux de change appliqué aux marchés internationaux.",
      "L'obligation de proposer un support client disponible en plusieurs langues."
    ],
    "correctIndex": 1,
    "explanation": "La diversification limite l'impact de la perte d'un client ou marché unique."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Pourquoi un plan financier trop optimiste (croissance de 300% par mois sans justification) affaiblit-il la crédibilité d'un pitch devant un jury ?",
    "options": [
      "Les membres du jury préfèrent toujours par principe des chiffres modestes.",
      "Un plan trop optimiste oblige surtout à revoir le statut juridique de l'entreprise.",
      "Cela allonge automatiquement la durée de présentation autorisée pendant le pitch.",
      "Des hypothèses non réalistes suggèrent un manque de rigueur dans l'analyse du marché."
    ],
    "correctIndex": 3,
    "explanation": "Des hypothèses irréalistes trahissent un manque de rigueur analytique."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Qu'est-ce que le \"point mort\" (seuil de rentabilité) d'une entreprise ?",
    "options": [
      "Le moment précis où l'entreprise cesse totalement toute activité commerciale.",
      "Le pourcentage exact de charges fixes non couvertes par les ventes réalisées.",
      "Le niveau de chiffre d'affaires qui couvre exactement tous les coûts, sans perte ni profit.",
      "La date à partir de laquelle les impôts sur les bénéfices ne s'appliquent plus."
    ],
    "correctIndex": 2,
    "explanation": "Le point mort est l'équilibre exact entre coûts totaux et revenus."
  },
  {
    "level": 4,
    "category": "finances-resilience",
    "question": "Un jury demande : \"Vous perdez votre plus gros client demain, que faites-vous ?\" — quelle réponse illustre le mieux une bonne gestion du risque ?",
    "options": [
      "Expliquer un plan de diversification déjà pensé et le poids réel de ce client dans le chiffre d'affaires total.",
      "Expliquer que ce type de risque n'existe tout simplement pas dans ce secteur d'activité précis.",
      "Proposer poliment de revenir vers le jury un peu plus tard avec une réponse plus précise et chiffrée.",
      "Affirmer avec beaucoup d'assurance que l'entreprise trouverait vite un client tout aussi important."
    ],
    "correctIndex": 0,
    "explanation": "Une réponse chiffrée et un plan de diversification rassurent sur la résilience."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Pendant le live final, un membre du fan club adverse te demande en direct : \"Pourquoi votre projet mérite-t-il de gagner plutôt que le nôtre ?\" Quelle réponse est la plus solide stratégiquement ?",
    "options": [
      "Souligner poliment, un par un, chacun des points faibles réels du projet adverse.",
      "Répondre que les deux projets se valent globalement et laisser le jury seul en décider.",
      "Mettre en avant des preuves concrètes (traction, résultats, différenciation) sans dénigrer l'adversaire.",
      "Insister longuement sur la motivation sincère et la passion démontrée par toute l'équipe."
    ],
    "correctIndex": 2,
    "explanation": "Convaincre avec des preuves solides est plus fort que dénigrer l'adversaire."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Le jury interrompt ton pitch pour demander tes chiffres exacts de rentabilité par client. Que révèle une hésitation prolongée à cet instant ?",
    "options": [
      "Un manque de maîtrise des unit economics, souvent perçu comme un signal d'alarme.",
      "Un simple trac passager sans lien avec la solidité réelle du projet.",
      "Une volonté de garder ces chiffres confidentiels face à la concurrence.",
      "Une question hors sujet à laquelle il n'est pas utile de répondre en direct."
    ],
    "correctIndex": 0,
    "explanation": "Hésiter sur ses propres chiffres trahit un manque de maîtrise du dossier."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Un membre du jury pose une question à laquelle tu n'as pas la réponse exacte en direct. Quelle attitude est la plus professionnelle ?",
    "options": [
      "Donner rapidement une estimation approximative présentée comme un chiffre définitif et exact.",
      "Rediriger immédiatement la question vers un autre membre de l'équipe présent sur scène.",
      "Expliquer longuement pourquoi cette donnée précise n'est pas encore mesurée à ce stade.",
      "Reconnaître ne pas avoir le chiffre exact, expliquer la méthode pour le trouver, et proposer d'y revenir."
    ],
    "correctIndex": 3,
    "explanation": "L'honnêteté suivie d'une méthode claire inspire plus confiance qu'une invention."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Pendant le live TikTok, les commentaires du fan club adverse tentent de te déstabiliser avec des messages négatifs en direct. Quelle est la meilleure stratégie ?",
    "options": [
      "Répondre brièvement à quelques commentaires pour désamorcer la tension.",
      "Rester concentré sur l'argumentaire préparé et le jury, sans se laisser distraire.",
      "Demander aux modérateurs de bloquer temporairement les commentaires visés.",
      "Adresser un message calme à l'ensemble des spectateurs avant de continuer."
    ],
    "correctIndex": 1,
    "explanation": "Garder son cap face au bruit extérieur est essentiel en direct."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Un juré affirme (à tort) que ton marché cible n'existe pas vraiment. Quelle réponse démontre la meilleure maîtrise du dossier ?",
    "options": [
      "Présenter calmement des données concrètes (chiffres de marché, retours clients réels) qui contredisent l'affirmation.",
      "Remercier poliment le juré pour sa remarque pertinente et noter le point pour plus tard.",
      "Demander directement au public présent de confirmer en direct l'existence réelle de ce marché.",
      "Reformuler longuement toute la vision du projet sans apporter la moindre nouvelle preuve chiffrée."
    ],
    "correctIndex": 0,
    "explanation": "Des preuves concrètes, présentées calmement, désamorcent une objection erronée."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Lors de la défense du business plan, pourquoi est-il risqué de présenter une seule source de revenus comme garantie absolue de succès ?",
    "options": [
      "Une seule source de revenus complique uniquement la présentation visuelle du pitch.",
      "Cela oblige légalement à revoir la structure juridique de l'entreprise.",
      "Un jury expérimenté identifiera l'absence de plan de secours en cas d'échec de cette source.",
      "Cela réduit uniquement la durée de vie estimée du produit sur le marché."
    ],
    "correctIndex": 2,
    "explanation": "Une seule source de revenus sans plan B inquiète un jury expérimenté."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Le jury te demande de résumer toute ta proposition de valeur en une seule phrase, en direct, sans préparation. Que teste réellement cette question ?",
    "options": [
      "La capacité du candidat à improviser une phrase percutante et mémorable, en direct.",
      "La clarté de la compréhension du projet par le porteur lui-même, au-delà d'un discours mémorisé.",
      "La rapidité de réaction générale du candidat face à une question totalement imprévue.",
      "La cohérence globale entre le discours prononcé et les supports visuels préparés."
    ],
    "correctIndex": 1,
    "explanation": "Résumer sans préparation révèle la vraie compréhension du projet, pas le par-cœur."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Un adversaire affirme publiquement pendant le live que sa solution est objectivement meilleure sur tous les points. Quelle réponse est la plus efficace ?",
    "options": [
      "Contester chaque point avancé, un par un, avec des arguments jugés équivalents.",
      "Proposer un débat en tête-à-tête, organisé juste après la diffusion du live.",
      "Rappeler publiquement au public que ce type d'affirmation n'est pas autorisé.",
      "Recentrer le débat sur les preuves factuelles et les besoins clients réels."
    ],
    "correctIndex": 3,
    "explanation": "Recentrer sur les faits désamorce une comparaison purement émotionnelle."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "Pourquoi le jury pose-t-il souvent des questions volontairement difficiles ou déstabilisantes en fin de pitch ?",
    "options": [
      "Pour respecter un temps de passage identique imposé à tous les candidats.",
      "Pour départager les candidats en cas d'égalité stricte sur les autres critères.",
      "Pour évaluer la capacité réelle du porteur de projet à gérer la pression et les imprévus.",
      "Pour tester la connaissance générale du secteur, indépendamment du projet présenté."
    ],
    "correctIndex": 2,
    "explanation": "Ces questions simulent la pression réelle que vivra tout entrepreneur."
  },
  {
    "level": 5,
    "category": "grand-live-final",
    "question": "En conclusion du grand live, quelle combinaison illustre le mieux un porteur de projet prêt à convaincre un jury exigeant face à la concurrence ?",
    "options": [
      "Maîtrise des chiffres, clarté de la proposition de valeur, calme sous pression, honnêteté.",
      "Discours parfaitement mémorisé, débit rapide et grande confiance affichée.",
      "Forte présence sur les réseaux sociaux et soutien massif du public en direct.",
      "Expérience professionnelle antérieure dans un secteur proche du projet présenté."
    ],
    "correctIndex": 0,
    "explanation": "C'est la combinaison rigueur + clarté + sang-froid + honnêteté qui convainc un jury."
  }
];

