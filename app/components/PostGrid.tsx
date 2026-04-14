import PostCard from "./PostCard";

export default function PostGrid({ posts }: any) {
    return (
        <section
            style={{
                maxWidth: "1200px",
                margin: "40px auto", // ✅ reduced spacing
                padding: "0 16px", // ✅ tighter mobile padding
            }}
        >
            <h2
                style={{
                    fontSize: "clamp(20px, 4vw, 28px)",
                    marginBottom: "16px",
                }}
            >
                Latest Posts
            </h2>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "16px",
                }}
            >
                {posts.map((post: any) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </section>
    );
}