# Hackathon-web

---

Application web symfony pour gerer des hackathons et s'inscrire à des hackathons.

---

## Contexte :
Vous travaillez sur l’écosystème Hackat’Innov : une suite d’apps pour organiser des hackathons (inscriptions, équipes, planning, etc.). Pour ce TP, on ne gère que l’entité Participant (profil réutilisable d’un inscrit). Pas de jury, pas de notes, pas d’équipes : focus CRUD propre et testable.

## Lancer l'application :
 - Exectuer la commande : composer install
 - Ajouter un fichier .env.local, dans celui-ci mettre le lien de votre base de données (dans HACKATHON_API_BASE), voici un exemple de .env.local :
   - APP_ENV=dev
   - APP_DEBUG=1
   - HTTP_VERIFY_PEER=0
   - HACKATHON_API_BASE="http://127.0.0.1:8000"
 - Executer la commande : symfony server:start, une URL vous sera donné par exemple : http://127.0.0.1:8001
 - Une fois cette URL en votre possession, vous pouvez naviguer sur l'application en vous y rendant.

