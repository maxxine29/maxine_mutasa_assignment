# 🧠 Headless WordPress Blog – Elementor + Next.js + WPGraphQL

This project is a **headless blog application** built using **WordPress as a CMS** and **Next.js as the frontend**, with data fetched via **WPGraphQL**.

It demonstrates how to separate content management from presentation by leveraging a modern frontend stack while maintaining WordPress as the content source.

---

## 🚀 Overview

The project consists of two parts:

1. **WordPress + Elementor**
   A static homepage layout built using Elementor to match the provided design.

2. **Next.js + WPGraphQL**
   A dynamic frontend that consumes WordPress data via GraphQL and recreates the same layout.

---

## ✨ Features

* Homepage built with **Elementor** (design reference)
* Headless CMS setup using **WordPress + WPGraphQL**
* Dynamic blog grid powered by GraphQL
* Single post pages with full content rendering
* Responsive design (desktop and mobile)
* Component-based architecture in Next.js
* Error handling for data fetching

---

## 🏗️ Tech Stack

### Backend (CMS)

* WordPress
* Elementor
* WPGraphQL

### Frontend

* Next.js (App Router)
* TypeScript
* GraphQL (`graphql-request`)

---

## 📸 Screenshots

All screenshots are available in the `/screenshots` folder and include:

* Elementor homepage layout
* Next.js homepage (dynamic)
* Single post page
* Mobile responsiveness

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/maxxine29/maxine_mutasa_assignment.git
cd maxine_mutasa_assignment
```

---

## 🧩 WordPress Setup

1. Set up WordPress locally (e.g., LocalWP or XAMPP)

2. Install and activate:

   * Elementor
   * WPGraphQL

3. Create at least **6 blog posts**

4. Ensure the GraphQL endpoint is accessible:

```
http://your-wordpress-site/graphql
```

---

## 💻 Next.js Setup

### Install dependencies

```bash
npm install
```

---

### Configure GraphQL endpoint

Update the GraphQL client:

```ts
// lib/graphql.ts
import { GraphQLClient } from "graphql-request";

export const client = new GraphQLClient("YOUR_GRAPHQL_ENDPOINT");
```

---

### If using protected endpoints (Basic Auth)

```ts
const credentials = Buffer.from("username:password").toString("base64");

export const client = new GraphQLClient("YOUR_GRAPHQL_ENDPOINT", {
  headers: {
    Authorization: `Basic ${credentials}`,
  },
});
```

---

### Run development server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 📄 Pages

### Homepage

* Fetches posts via GraphQL
* Displays blog grid
* Matches Elementor layout

### Single Post Page

* Dynamic route: `/post/[slug]`
* Fetches post by slug
* Displays full content

---

## 🔗 GraphQL Queries

### Get Posts

```graphql
query GetPosts {
  posts(first: 6) {
    nodes {
      id
      title
      excerpt
      slug
      date
      featuredImage {
        node {
          sourceUrl
        }
      }
    }
  }
}
```

---

### Get Single Post

```graphql
query GetPost($slug: ID!) {
  post(id: $slug, idType: SLUG) {
    title
    content
    date
    featuredImage {
      node {
        sourceUrl
      }
    }
  }
}
```

---

## 📦 Project Structure

```
app/
  components/
    Header.tsx
    Hero.tsx
    PostCard.tsx
    PostGrid.tsx
  post/
    [slug]/
      page.tsx
  page.tsx

lib/
  graphql.ts
```

---

## 🎯 Requirements Covered

✔ WordPress used as CMS
✔ Elementor used for layout
✔ Next.js frontend
✔ Data fetched using WPGraphQL
✔ No REST API used
✔ Homepage recreated in both environments
✔ Single post page implemented

---

## 🎁 Bonus Features

* Responsive design
* TypeScript usage
* Reusable components
* Clean code structure
* Error handling for API requests

---

## 🌍 Live Demo

Frontend (Next.js on Vercel):

```
https://maxine-mutasa-assignment.vercel.app/
```

---

## 🧩 Elementor Implementation

The Elementor version of the homepage was built locally and is included via screenshots in the `/screenshots` folder.

This version was used as the design reference for the Next.js implementation.

---

## ⚠️ Notes

* The WordPress backend is exposed using LocalWP Live Link
* The Live Link is protected with basic authentication
* The frontend includes the required authorization headers to access the GraphQL API
* The LocalWP environment must remain running for the API to function

---

## 👨‍💻 Author

Developed by Rumbidzayi as part of a technical assessment.
