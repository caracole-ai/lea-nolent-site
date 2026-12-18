# Première fois : configurer le dossier de Léa

`npm run contenu -- dossier` répond « non configuré » : le dossier de contenu n'est pas encore relié
au site sur cette machine.

1. Le dossier de contenu se crée dans le dossier du site, sous le nom « Mon contenu » : Léa n'a ainsi
   qu'un seul dossier à connaître. Ne lui demande pas où le mettre. Seule exception : si elle te dit
   d'elle-même qu'elle a déjà un dossier de contenu ailleurs (un ancien ordinateur), utilise-le
   (`npm run contenu -- initialiser "<chemin>"`).
2. `npm run contenu -- initialiser` (sans chemin). La commande crée « Mon contenu », le relie au site
   (`contenu/dossier.local.json`, propre à la machine) puis y crée ce qui manque, sans rien écraser :
   le mode d'emploi `LISEZ-MOI.txt`, les modèles (`_Modèle projet`…), les trois rubriques, et un dossier
   par projet et par guide déjà en ligne, avec le texte de la page et ses photos.
3. `npm run contenu -- etat` doit répondre « Rien de nouveau ». Sinon, montre à Léa ce qui diffère
   avant toute autre chose : c'est sans doute un dossier plus ancien que le site.
4. Ouvre le dossier pour elle (`open "<chemin>"` ; sur Windows, `explorer "<chemin Windows>"`) et résume-lui le `LISEZ-MOI.txt` en trois phrases :
   un dossier par page, on range puis on prévient Claude, rien n'est publié sans son accord.
   Dis-lui aussi que ce dossier n'est copié nulle part ailleurs : ses textes et photos publiés sont
   sauvegardés avec le site, mais pas ses originaux ni ses brouillons. Qu'elle en garde une copie de
   temps en temps (clé USB, disque, ou un glisser-déposer vers OneDrive ou iCloud).

Si `npm run publier` répond que `deploy/.env.publication` manque, la mise en ligne n'a pas été configurée
sur cet ordinateur : c'est `deploy/installer.sh`, à lancer avec le développeur
(docs/CONTENU.md, « Installer chez Léa »).
