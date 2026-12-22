# Deploy to Netlify

1. In Netlify, choose **Add new project** and import the GitHub repository.
2. Select the `main` branch and deploy. The `netlify.toml` file supplies the build
   command, publish directory, Node version, and Nitro's Netlify server preset.
3. Future pushes to `main` will trigger production deployments when continuous
   deployment is enabled in Netlify.

The application uses server-side rendering. Deploy the generated Netlify
function together with the `dist` assets; uploading `dist` alone is not enough.
