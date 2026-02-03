.PHONY: up down restart logs build clean ps

# Démarrer les conteneurs en arrière-plan
up:
	docker compose up -d

# Arrêter et supprimer les conteneurs
down:
	docker compose down

# Redémarrer les conteneurs
restart:
	docker compose restart

# Afficher les logs (suivre en temps réel)
logs:
	docker compose logs -f

# Reconstruire et démarrer
build:
	docker compose up -d --build

# Arrêter et supprimer les conteneurs + volumes
clean:
	docker compose down -v --remove-orphans

# Afficher l'état des conteneurs
ps:
	docker compose ps

# Ouvrir dans le navigateur (macOS)
open:
	open http://localhost:8080
