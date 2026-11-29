# Makefile for docs.nvisy.com

# Pretty output logging.
define print-make
@echo "[$(shell date '+%Y-%m-%d %H:%M:%S')] [MAKE] [$(MAKECMDGOALS)] $(1)"
endef

# OpenAPI specification sources.
OPENAPI_SPEC := ./openapi.json
OPENAPI_REMOTE_URL := https://api.nvisy.com/openapi.json
OPENAPI_LOCAL_URL := http://127.0.0.1:8080/api/openapi.json

.PHONY: install
install:
	$(call print-make, "Installing dependencies...")
	@npm install
	$(call print-make, "Dependencies installed!")

.PHONY: dev
dev:
	$(call print-make, "Starting the dev server on localhost:4321...")
	@npm run dev

.PHONY: build
build:
	$(call print-make, "Building the site into dist/...")
	@npm run build

# The build also validates every internal link and anchor
# (starlight-links-validator) and fails on a broken one.
.PHONY: check
check:
	$(call print-make, "Checking formatting and lint...")
	@npm run ci
	$(call print-make, "Checking types...")
	@npm run test:types
	$(call print-make, "Checking if the OpenAPI spec is valid...")
	@npm run --silent openapi:check -- $(OPENAPI_SPEC)
	$(call print-make, "Building and checking internal links...")
	@npm run build
	$(call print-make, "Checking links into the API reference...")
	@npm run --silent links:check

# Fetch the OpenAPI spec, pretty-print it (adding the api.nvisy.com server
# when the spec names none), and validate the result.
# $(1) source URL, $(2) human-readable label.
define fetch-openapi
	$(call print-make, "Checking connection to $(2) API...")
	@curl -sf $(1) -o /dev/null || (echo "Error: Cannot connect to $(1)" && exit 1)
	$(call print-make, "Generating OpenAPI specification from $(2) API...")
	@curl -sf $(1) | python3 scripts/add-servers.py > $(OPENAPI_SPEC).tmp || (rm -f $(OPENAPI_SPEC).tmp && echo "Error: Invalid JSON from $(1)" && exit 1)
	$(call print-make, "Validating generated specification...")
	@npm run --silent openapi:check -- $(OPENAPI_SPEC).tmp || (rm -f $(OPENAPI_SPEC).tmp && echo "Error: Invalid OpenAPI spec from $(1); keeping existing $(OPENAPI_SPEC)" && exit 1)
	@mv $(OPENAPI_SPEC).tmp $(OPENAPI_SPEC)
	$(call print-make, "OpenAPI specification written to $(OPENAPI_SPEC)")
endef

.PHONY: generate
generate:
	$(call fetch-openapi,$(OPENAPI_REMOTE_URL),production)

.PHONY: generate-local
generate-local:
	$(call fetch-openapi,$(OPENAPI_LOCAL_URL),local)

.PHONY: clean
clean:
	$(call print-make, "Removing build output...")
	@rm -rf dist .astro
