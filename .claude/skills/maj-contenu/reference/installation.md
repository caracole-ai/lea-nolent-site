# Première fois : configurer le dossier de Léa

`npm run contenu -- dossier` répond « non configuré » : le dossier de contenu n'est pas encore relié
au site sur cette machine.

1. Demande à Léa si elle a déjà un dossier de contenu (une copie venue de son développeur, ou d'un
   ancien ordinateur), et où il est. Sinon, propose de le créer dans ses Documents :
   `~/Documents/Site Léa Nolent`. Elle peut aussi choisir un dossier synchronisé (iCloud Drive,
   OneDrive, Google Drive), ce qui en garde une copie : conseille-le-lui.
2. `npm run contenu -- initialiser "<chemin>"`. La commande relie le dossier au site
   (`contenu/dossier.local.json`, propre à la machine) puis y crée ce qui manque, sans rien écraser :
   le mode d'emploi `LISEZ-MOI.txt`, les modèles (`_Modèle projet`…), les trois rubriques, et un dossier
   par projet et par guide déjà en ligne, avec le texte de la page et ses photos.
3. `npm run contenu -- etat` doit répondre « Rien de nouveau ». Sinon, montre à Léa ce qui diffère
   avant toute autre chose : c'est sans doute un dossier plus ancien que le site.
4. Ouvre le dossier pour elle (`open "<chemin>"` ; sur Windows, `explorer "<chemin Windows>"`) et résume-lui le `LISEZ-MOI.txt` en trois phrases :
   un dossier par page, on range puis on prévient Claude, rien n'est publié sans son accord.

Si `npm run publier` répond que `deploy/.env.publication` manque, la mise en ligne n'a pas été configurée
sur cet ordinateur : c'est `deploy/installer.sh`, à lancer avec le développeur
(docs/CONTENU.md, « Installer chez Léa »).
