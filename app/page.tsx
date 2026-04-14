import { client } from "../lib/graphql";
import { gql } from "graphql-request";

import Header from "./components/Header";
import Hero from "./components/Hero";
import PostGrid from "./components/PostGrid";

const GET_POSTS = gql`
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
`;

export default async function Home() {
    let posts = [];
    let error = false;

    try {
        const data = await client.request(GET_POSTS);
        posts = data?.posts?.nodes || [];
    } catch (err) {
        console.error("GRAPHQL ERROR:", err);
        error = true;
    }

    return (
        <div>
            <Header />
            <Hero />

            {error ? (
                <div className="p-10 text-red-500">
                    Failed to load posts
                </div>
            ) : (
                <PostGrid posts={posts} />
            )}
        </div>
    );
}