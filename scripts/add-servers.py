"""Gives an OpenAPI document a default `servers` entry when it has none.

    python3 scripts/add-servers.py < raw.json > openapi.json

The server does not emit `servers`, and without it the endpoint pages'
request samples fall back to https://example.com. Reads JSON on stdin and
writes it to stdout in `python3 -m json.tool` formatting, so the diff stays
the same shape as a plain fetch. A `servers` list the server does send is
left untouched.
"""

import json
import sys

DEFAULT_SERVERS = [{"url": "https://api.nvisy.com", "description": "Nvisy Cloud"}]

spec = json.load(sys.stdin)
if not spec.get("servers"):
    # Keep the conventional key order: servers right after info.
    ordered = {}
    for key, value in spec.items():
        if key == "servers":
            continue  # an empty list; replaced below
        ordered[key] = value
        if key == "info":
            ordered["servers"] = DEFAULT_SERVERS
    ordered.setdefault("servers", DEFAULT_SERVERS)
    spec = ordered

json.dump(spec, sys.stdout, indent=4)
sys.stdout.write("\n")
