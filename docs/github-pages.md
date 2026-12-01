# Publish the Pressroom prototypes

The submission workflow publishes V1, V2, and V3 from main. V1 and V2 also run locally:
`npm start` → http://localhost:4183/; choose /v1/ or /v2/.

1. Merge the reviewed deployment change into main to trigger GitHub Pages.
2. In Settings → Pages, choose GitHub Actions as source. The checked-in workflow
   `.github/workflows/pages.yml` runs on pushes to main and publishes all three versions together.
3. If the github-pages environment restricts branches, allow main in that environment.
4. Rerun the push-triggered workflow if initial setup blocked it. Manual dispatch
   becomes available once this workflow also exists on the default branch.
5. Verify the actual deployment output. Expected URLs for this unchanged repository:
   - https://carlpatel.github.io/HW3-Spec-Driven-Development/v1/
   - https://carlpatel.github.io/HW3-Spec-Driven-Development/v2/
   - https://carlpatel.github.io/HW3-Spec-Driven-Development/v3/

Only the built comparison index and app assets are uploaded from `_site/`. Class
PDFs, interviews, specs and evaluation evidence are excluded. Asset/module URLs are
relative and work under the repository subpath. `npm run build` validates V1 frozen
checksums and generates `dist/v1` and `dist/v2`. The Pages workflow checks out the
tested revision of `a4-discarded-carlpatel` separately and passes its `frontend/`
directory to `npm run build -- <v3-frontend-directory>` to also generate `dist/v3`.
`node scripts/prepare-pages.mjs` copies the combined site to `_site`.

The older branch workflows can publish stale content if manually rerun or pushed.
Use the combined main workflow for the submission. Both v1 and v2 branches remain
preserved as source versions; main contains the complete submission and learning log.

Pages publishes only `_site/`; repository access is separate. Keep the assignment
repository private and grant the instructor read access if they do not already have it.
