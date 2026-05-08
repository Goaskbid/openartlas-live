# openARTlas quick start for Windows

1. Unzip this file.
2. Create a new GitHub repository named `openartlas`.
3. Upload the unzipped contents, not the ZIP file.
4. In GitHub, open Settings > Pages.
5. Set Source to GitHub Actions.
6. Open Actions.
7. Run `Evergreen refresh and deploy openARTlas V34`.
8. Wait for a green check.
9. Add `openARTlas.com` under Settings > Pages > Custom domain.
10. Add the Namecheap DNS records from the deployment guide.

This bootstrap package has a compact seed so the GitHub web uploader accepts it. The GitHub Action generates the full data files on the server.
