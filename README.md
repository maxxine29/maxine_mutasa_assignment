# 🧠 Headless WordPress Blog – Elementor + Next.js + WPGraphQL

This project is a headless blog application built using **WordPress as a CMS** and **Next.js as the frontend**, with data fetched via **WPGraphQL**.

It consists of two parts:

1. **WordPress + Elementor** → Static homepage layout
2. **Next.js + WPGraphQL** → Dynamic frontend consuming WordPress data

---

## 🚀 Features

* Fully designed homepage using **Elementor**
* Headless CMS setup using **WordPress + WPGraphQL**
* Dynamic blog grid powered by GraphQL
* Single post pages with full content rendering
* Responsive design (desktop + mobile)
* Clean component-based architecture in Next.js

---

## 🏗️ Tech Stack

### Backend (CMS)

* WordPress
* Elementor
* WPGraphQL

### Frontend

* Next.js (App Router)
* TypeScript
* GraphQL (graphql-request)

---

## 📸 Screenshots

### Homepage (Elementor)

* Navigation header
* Hero section
* Blog post grid

### Homepage (Next.js)

* Same layout recreated dynamically

### Single Post Page

* Title
* Featured image
* Content
* Date

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

---

## 🧩 WordPress Setup

1. Install WordPress locally (e.g., LocalWP / XAMPP)

2. Install and activate:

   * Elementor
   * WPGraphQL

3. Create at least **6 blog posts**

4. Ensure GraphQL endpoint is accessible:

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

Inside:

```
lib/graphql.ts
```

Update:

```ts
export const client = new GraphQLClient("http://your-wordpress-site/graphql");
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
* Displays grid layout

### Single Post Page

* Dynamic route: `/post/[slug]`
* Fetches post by slug
* Displays full content

---

## 🔗 GraphQL Queries Used

### Get Posts

```graphql
query {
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
* Clean project structure

---

## 🌍 Live Demo

Frontend:

```
https://your-vercel-url.vercel.app
```

WordPress (if deployed):

```
https://your-wordpress-url.com
```

---

## 📌 Notes

* Ensure WordPress GraphQL endpoint is publicly accessible when deploying
* If running locally, use tools like ngrok for external access

---

## 👨‍💻 Author

Developed as part of a technical assessment.
