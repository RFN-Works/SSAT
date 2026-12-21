# ═══════════════════════════════════════════════════════════
#  SSAT Website — Makefile
#  Run `make` or `make help` to list all available commands.
# ═══════════════════════════════════════════════════════════

.DEFAULT_GOAL := help

DEV_PORT    ?= 3000     # dev server port
PREVIEW_PORT ?= 4000    # production preview port

.PHONY: help install dev build preview clean distclean

help: ## Show all available commands
	@echo ""
	@echo "  SSAT Website — available commands:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "    \033[36m%-10s\033[0m %s\n", $$1, $$2}'
	@echo ""
	@echo "  First time?  →  make install"
	@echo "  Daily use    →  make dev"
	@echo "  Go live      →  make preview"
	@echo ""

# Install runs ONLY when node_modules is missing, the stamp is missing, or
# package.json / lock changed since the last successful install.
install: ## Install deps — auto-skipped when already up to date
	@if [ ! -d node_modules ] || [ ! -f .deps-installed ] \
		|| [ package.json -nt .deps-installed ] \
		|| [ package-lock.json -nt .deps-installed ]; then \
		echo "  → Installing dependencies…"; \
		npm install && touch .deps-installed; \
	else \
		echo "  ✓ Dependencies ready"; \
	fi

dev: install ## Start development server → http://localhost:$(DEV_PORT)
	npm run dev -- -H 0.0.0.0 -p $(DEV_PORT)

build: install ## Production build → ./out (static files)
	npm run build

preview: build ## Build then serve the production site → http://localhost:$(PREVIEW_PORT)
	@echo ""
	@echo "  ✓ Serving ./out on http://localhost:$(PREVIEW_PORT)"
	@echo ""
	python3 -m http.server $(PREVIEW_PORT) --bind 0.0.0.0 --directory out

clean: ## Remove build artifacts (.next, out)
	rm -rf .next out

distclean: clean ## Also remove node_modules (full reset)
	rm -rf node_modules .deps-installed
