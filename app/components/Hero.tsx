export default function Hero() {
    return (
        <section
            style={{
                position: "relative",
                height: "60vh",
                minHeight: "400px", // ✅ mobile fix
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(0,0,0,0.5)",
                }}
            />

            <div
                style={{
                    position: "relative",
                    maxWidth: "1200px",
                    margin: "0 auto",
                    padding: "60px 20px", // ✅ smaller padding on mobile
                    color: "white",
                }}
            >
                <p
                    style={{
                        fontSize: "clamp(14px, 3vw, 18px)", // ✅ responsive text
                        marginBottom: "10px",
                    }}
                >
                    Welcome to MyBlog
                </p>

                <h1
                    style={{
                        fontSize: "clamp(24px, 6vw, 42px)", // ✅ responsive
                        fontWeight: "700",
                        lineHeight: "1.3",
                        maxWidth: "600px",
                    }}
                >
                    Insights & Stories Powered by WordPress & Next.js
                </h1>

                <button
                    style={{
                        marginTop: "20px",
                        padding: "12px 24px",
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "14px", // ✅ smaller on mobile
                        width: "fit-content",
                    }}
                >
                    Read More
                </button>
            </div>
        </section>
    );
}