# Research Brief Board

A small browser app for the G05 project brief: **Aspect-Based Sentiment Analysis of Student Feedback Using Hybrid NLP Features**. It organizes the research question, metrics, required results tables and figures, topic-specific outputs, and split/fairness rule in one searchable brief.

## Run it

Open `index.html` in a browser, or run `npm start` and visit `http://localhost:4173`.

### Nix Development Environment

If you have [Nix](https://nixos.org/download.html) and [direnv](https://direnv.net/) installed:

1. Allow the `.envrc` to load the Nix shell automatically:
   ```bash
   direnv allow
   ```
2. Or enter the shell manually:
   ```bash
   nix develop .nix
   ```

Then start the application:

```bash
bun start
```

## Use it

The G05 brief is preloaded. Add another with **New brief**; filter by group or search across all fields. Entries are stored in this browser's local storage.
