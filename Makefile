.PHONY: install dev api build test coverage ci docker-build docker-up docker-down

install:
	npm ci

dev:
	npm run dev

api:
	npm run api

build:
	npm run build

test:
	npm test

coverage:
	npm run test:coverage

ci:
	npx tsc --noEmit
	npm test
	npm run build

docker-build:
	docker build -t gatimarg-web .

docker-up:
	docker compose up --build -d

docker-down:
	docker compose down
