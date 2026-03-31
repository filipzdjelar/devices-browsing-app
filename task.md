Using the public REST API at https://restful-api.dev/, build the following in **Next.js** with **TypeScript**.

---

## 0. TypeScript Interface

Define a TypeScript interface that accurately represents the API response. The interface should account for the fact that each product's `data` field has **no guaranteed structure**.

## 1. Product List Page

Create a Next.js page that:

- Fetches the list of all products from the API at request time
- Renders each product using the **Product Card Component** (see below)
- Gracefully handles the case where no data is returned

**Product Card Component**

Create a component that:

- Accepts a product as a prop
- Displays the product's name
- Includes a **"View Product"** link that navigates to the product's dedicated page (see Part 2)

## 2. Single Product Page

Create a dedicated **dynamic route page** that:

- Accepts a **product ID** via the route parameter
- Fetches the product's details on load (refer to the [API documentation](https://restful-api.dev/))
- Displays the product's name and all available `data`
- Handles the case where a product has no `data`

---

> **Note:**

- All data fetching is highly encouraged, but not required, to be done server-side using Next.js SSR patterns.
- A working Next.js App is **NOT** necessary. But If you wish to make one, you may use this command:
  >

```bash
npx create-next-app@latest my-app --empty --ts --eslint --react-compiler --tailwind --src-dir --app --import-alias "@/*"
```
