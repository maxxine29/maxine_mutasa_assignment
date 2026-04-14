import { client } from "../../../lib/graphql";
import { gql } from "graphql-request";
import Header from "../../components/Header";
import Link from "next/link";

const GET_POST = gql`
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
`;

export default async function PostPage({ params }: any) {
    const { slug } = await params;

    if (!slug) {
        return <div className="p-10">Post not found</div>;
    }

    const data = await client.request(GET_POST, { slug });
    const post = data.post;

    return (
        <div>
            <Header />

            <main className="px-6 md:px-10 py-12 max-w-3xl mx-auto">
                <Link href="/" className="text-blue-600 text-sm mb-6 inline-block">
                    ← Back to posts
                </Link>

                <h1
                    className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
                    dangerouslySetInnerHTML={{ __html: post.title }}
                />

                <p className="text-gray-500 text-sm mb-6">
                    Published on {new Date(post.date).toDateString()}
                </p>

                <img
                    src={post.featuredImage?.node?.sourceUrl}
                    className="w-full h-[350px] object-cover rounded-lg mb-8 shadow"
                    alt=""
                />

                <div
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />
            </main>
        </div>
    );
}