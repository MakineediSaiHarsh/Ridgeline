# Publishing this static prototype

The live demonstration address is https://makineedisaiharsh.github.io/Ridgeline/.

Update the repository files on `main`, including any newly added JavaScript and CSS. Keep `index.html` and its relative asset paths at the publishing root.

In repository **Settings > Pages > Build and deployment**, choose **Deploy from a branch**, **main**, **/(root)**. A `.nojekyll` file is included; no build workflow is required.

After GitHub finishes deploying, refresh the page and check:

- https://makineedisaiharsh.github.io/Ridgeline/?demo=quick — the two-minute route for the case slide.
- https://makineedisaiharsh.github.io/Ridgeline/?demo=full — the complete walkthrough.
- https://makineedisaiharsh.github.io/Ridgeline/#brand — the brand-facing action report.

The updated files must be published before the new routes are available. This package does not change the remote repository by itself.

Official GitHub Pages instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
