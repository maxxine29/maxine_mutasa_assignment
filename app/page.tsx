import { client } from "../lib/graphql";
import { gql } from "graphql-request";

import Header from "./components/Header";
import Hero from "./components/Hero";
import PostGrid from "./components/PostGrid";

const GET_POSTS = gql`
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
`;

export default async function Home() {
    let data;

    try {
        data = await client.request(GET_POSTS);
    } catch (error) {
        return <div className="p-10">Failed to load posts</div>;
    }

    return (
        <div>
            <Header />
            <Hero />
            <PostGrid posts={data.posts.nodes} />
        </div>
    );
}