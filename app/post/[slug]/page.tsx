import { client } from "../../../lib/graphql";
import { gql } from "graphql-request";
import Header from "../../components/Header";
import Link from "next/link";

const GET_POST_BY_ID = gql`
  query GetPost($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      title
      content
      date
      slug
      featuredImage {
        node {
          sourceUrl
        }
      }
    }
  }
`;

const GET_POST_FALLBACK = gql`
  query GetPostFallback($slug: String!) {
    posts(where: { search: $slug }) {
      nodes {
        title
        content
        date
        slug
        featuredImage {
          node {
            sourceUrl
          }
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

    let post = null;

    try {
        // ✅ First try the proper GraphQL method (works locally)
        const data = await client.request(GET_POST_BY_ID, { slug });
        post = data?.post || null;

        // ✅ Fallback for Live Link / production issues
        if (!post) {
            const fallbackData = await client.request(GET_POST_FALLBACK, { slug });

            post =
                fallbackData?.posts?.nodes?.find((p: any) => p.slug === slug) ||
                null;
        }
    } catch (error) {
        console.error("GRAPHQL ERROR:", error);
    }

    if (!post) {
        return <div className="p-10">Post not found</div>;
    }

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

                {post.featuredImage?.node?.sourceUrl && (
                    <img
                        src={post.featuredImage.node.sourceUrl}
                        className="w-full h-[350px] object-cover rounded-lg mb-8 shadow"
                        alt=""
                    />
                )}

                <div
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />
            </main>
        </div>
    );
}