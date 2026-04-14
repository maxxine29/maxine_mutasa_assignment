'use client';

import { useState, useEffect } from "react";

export default function Header() {
    const [isMobile, setIsMobile] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <>
            <header
                style={{
                    padding: "16px 40px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "#fff",
                    borderBottom: "1px solid #eee",
                }}
            >
                {/* Logo */}
                <h1 style={{ fontWeight: "800", fontSize: "22px", color: "#111", margin: 0 }}>Logo</h1>

                {/* Desktop Nav — centered via absolute or auto margins */}
                {!isMobile && (
                    <nav style={{ display: "flex", gap: "36px", position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
                        <a style={{ fontWeight: 500, fontSize: "15px", color: "#111", cursor: "pointer", textDecoration: "none" }}>Home</a>
                        <a style={{ fontWeight: 500, fontSize: "15px", color: "#111", cursor: "pointer", textDecoration: "none" }}>About</a>
                        <a style={{ fontWeight: 500, fontSize: "15px", color: "#111", cursor: "pointer", textDecoration: "none" }}>Contact</a>
                    </nav>
                )}

                {/* Desktop Button */}
                {!isMobile && (
                    <button
                        style={{
                            padding: "10px 20px",
                            background: "#2563eb",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            fontSize: "15px",
                            fontWeight: "600",
                            cursor: "pointer",
                        }}
                    >
                        Get Started
                    </button>
                )}

                {/* Mobile Hamburger */}
                {isMobile && (
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                            gap: "5px",
                            padding: "4px",
                        }}
                    >
                        <span style={{ display: "block", width: "24px", height: "2px", background: "#111" }} />
                        <span style={{ display: "block", width: "24px", height: "2px", background: "#111" }} />
                        <span style={{ display: "block", width: "24px", height: "2px", background: "#111" }} />
                    </button>
                )}
            </header>

            {/* Mobile Dropdown Menu */}
            {isMobile && menuOpen && (
                <div
                    style={{
                        background: "#fff",
                        borderBottom: "1px solid #eee",
                        padding: "16px 40px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                    }}
                >
                    <a style={{ fontWeight: 500, fontSize: "15px", color: "#111", cursor: "pointer", textDecoration: "none" }}>Home</a>
                    <a style={{ fontWeight: 500, fontSize: "15px", color: "#111", cursor: "pointer", textDecoration: "none" }}>About</a>
                    <a style={{ fontWeight: 500, fontSize: "15px", color: "#111", cursor: "pointer", textDecoration: "none" }}>Contact</a>
                    <button
                        style={{
                            padding: "10px 20px",
                            background: "#2563eb",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            fontSize: "15px",
                            fontWeight: "600",
                            cursor: "pointer",
                            alignSelf: "flex-start",
                        }}
                    >
                        Get Started
                    </button>
                </div>
            )}
        </>
    );
}