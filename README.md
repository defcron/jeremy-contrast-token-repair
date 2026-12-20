# Contrast Token Repair

A browser-only tool for checking six-digit foreground and background colors against WCAG contrast ratios. It suggests a nearby color along a path toward black or white. The search minimizes RGB distance among the two candidate paths, so it does not guarantee the perceptually closest color.

## Run locally

Run `python3 -m http.server 8765` and open http://localhost:8765. Run `node --test contrast.test.mjs` for unit tests.

## Scope

The tool calculates contrast for opaque solid colors. It does not evaluate gradients, images, transparency, typography, or full accessibility compliance. The C$150 review covers up to 20 supplied token pairs with a findings CSV and suggested replacements. Contact jeremy@jeremycarter.ca to agree on scope and delivery.

## Batch review

Run `node review.mjs example.csv` to produce a findings CSV. The input must have the header `foreground,background` and two unquoted six-digit hex values per row. Redirect output to a new file to save it. Suggestions use a 4.5:1 target.
