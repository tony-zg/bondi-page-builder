I. How to Run the Project

🛠️ Prerequisites

- Node.js (v18 or later)

- npm or yarn

▶️ Steps

1. Clone the repository

   ```
   git clone https://github.com/tony-zg/bondi-page-builder.git

   cd bondi-page-builder
   ```

2. Install dependencies

   ```
   npm install
   ```

   or

   ```
   yarn install
   ```

3. Run the development server

   ```
   npm run dev
   ```

   The project will be available at:

   ```
    http://localhost:3000
   ```

4. Run tests (optional)

   Uses Vitest for unit testing.

   ```
   npm run test
   ```

5. Build for production
   ```
   npm run build
   ```
6. Live Demo

   Check out the deployed project here:

   ```
   https://bondi-page-builder.netlify.app/
   ```

II. Assumptions & Simplifications

- Page data is sourced from a local JSON file (public/data/pageData.json).

- Implemented five main section components:

  - HeroSection

  - TextBlock

  - FeatureGrid

  - Testimonial

  - CtaBanner

- Components are styled with CSS Modules for scoped, maintainable styles.

- TypeScript interfaces define section schemas for type safety.

- The page layout is flat, it renders sections sequentially based on the JSON order.

- No routing, authentication, or CMS connection, data is static for simplicity.

III. Extending for Full CMS Integration

To integrate with a headless CMS (e.g., Kontent.ai):

1. Use the CMS SDK – Integrate the official SDK (e.g., `@kontent-ai/delivery-sdk`) instead of plain fetch for type-safe queries, filtering, and modular content support.

   ```
   npm install @kontent-ai/delivery-sdk
   ```

   or

   ```
   yarn add @kontent-ai/delivery-sdk
   ```

2. Model Components in the CMS. Each React component (Hero, FeatureGrid, etc.) corresponds to a content type in the CMS. Editors create pages by adding or reordering these content modules.

3. Dynamic Page Routing. Fetch page data based on the slug (e.g., /home, /about) so routes automatically reflect new pages created in the CMS.

4. TypeScript Models. Generate or define interfaces for each content type to ensure strong typing and predictable props across components.

5. Preview Mode. Enable CMS preview URLs so editors can see content changes instantly in the front end.

6. Caching and Revalidation. Use SWR or Next.js getStaticProps with Incremental Static Regeneration (ISR) to cache data and revalidate pages automatically when content changes.
