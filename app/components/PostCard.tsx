export default function PostCard({ post }: any) {
    return (
        <div
            style={{
                borderRadius: "10px",
                overflow: "hidden",
                background: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                transition: "all 0.3s ease",
            }}
        >
            <div style={{ overflow: "hidden" }}>
                <img
                    src={post.featuredImage?.node?.sourceUrl}
                    style={{
                        width: "100%",
                        height: "160px",
                        objectFit: "cover",
                    }}
                />
            </div>

            <div style={{ padding: "12px" }}> {/*  reduced padding */}
                <h3
                    style={{
                        fontSize: "16px",
                        fontWeight: "600",
                        lineHeight: "1.3",
                    }}
                >
                    {post.title}
                </h3>

                <p
                    style={{
                        fontSize: "13px", // ✅ smaller text
                        color: "#666",
                        margin: "8px 0",
                    }}
                >
                    {post.excerpt?.replace(/<[^>]+>/g, "").slice(0, 80)}...
                </p>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "12px",
                        color: "#888",
                        flexWrap: "wrap",
                        gap: "4px",
                    }}
                >
                    <span>John Doe</span>
                    <span>{new Date(post.date).toDateString()}</span>
                </div>
            </div>
        </div>
    );
}