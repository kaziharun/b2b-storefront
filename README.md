# B2B Storefront

This is a **Next.js** project connecting to a Magento backend and displaying Contentful content.  
The app includes:

- Product Listing Page (PLP) with filters, sorting, and infinite scroll
- Product Detail Page (PDP) with images, price, description, and related products
- Dynamic content from Contentful

---

## Getting Started

### 1. Install Dependencies

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install


### 2. Run Development Server

# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev

Open http://localhost:3000
 in your browser.

### 3. Build for Production

# Using npm
npm run build
npm run start


### 4. Deployment on Vercel

1. Go to Vercel
 and log in.

2. Click New Project and import your Git repository.

3. Set Framework Preset to Next.js.

4. Add environment variables:

MAGENTO_API_URL
CONTENTFUL_SPACE_ID
CONTENTFUL_ACCESS_TOKEN


5. Click Deploy.
Your live URL will be available, e.g., https://your-project.vercel.app.


### 5. Project Structure

app/ – Next.js pages and layouts

components/ – Reusable UI components

lib/ – Services (Magento, Contentful) and utils

public/ – Static assets

tests/ – Unit and integration tests


### 6. Environment Variables

Create a .env.local file in the root of the project (do not commit this file) and add:

NEXT_PUBLIC_MAGENTO_ENDPOINT=https://b2b.benuta.com/graphql
MAGENTO_STORE_CODE=benuta_eu
CONTENTFUL_SPACE_ID=h7glvg73k3lu
CONTENTFUL_ACCESS_TOKEN=z_7sXvFIBly4R5cQ-xcZLsAgg4JcFxhw1VrWnych9bQ