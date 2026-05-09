
"use client"
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { create } from "zustand";

// ─── Zustand Store ────────────────────────────────────────────────────────────
const useStore = create((set) => ({
    selectedService: null,
    isModalOpen: false,
    toast: null,
    openModal: (service) => set({ selectedService: service, isModalOpen: true }),
    closeModal: () => set({ isModalOpen: false, selectedService: null }),
    showToast: (msg, type = "success") => {
        set({ toast: { msg, type } });
        setTimeout(() => set({ toast: null }), 4000);
    },
}));

// ─── Data ─────────────────────────────────────────────────────────────────────
const SERVICES = [
    { id: 1, name: "Window Cleaning", icon: "🪟", color: "#E0F2FE", accent: "#0284C7", desc: "Crystal-clear windows inside & out, streak-free guaranteed." },
    { id: 2, name: "Office Cleaning", icon: "🏢", color: "#F0FDF4", accent: "#16A34A", desc: "Pristine workspaces that boost productivity and morale." },
    { id: 3, name: "Carpet & Upholstery", icon: "🛋️", color: "#FFF7ED", accent: "#EA580C", desc: "Deep-clean restoration for carpets, sofas, and fabric surfaces." },
    { id: 4, name: "Residential / Move-in", icon: "🏠", color: "#FDF4FF", accent: "#9333EA", desc: "Thorough move-in/move-out cleaning for a spotless fresh start." },
    { id: 5, name: "Corporate & Events", icon: "🎉", color: "#FFFBEB", accent: "#D97706", desc: "Before, during, and after event cleaning — we handle it all." },
    { id: 6, name: "Post-Construction", icon: "🏗️", color: "#FEF2F2", accent: "#DC2626", desc: "Removing dust, debris, and grime after renovation or build." },
    { id: 7, name: "Yard Maintenance", icon: "🌿", color: "#F0FDF4", accent: "#15803D", desc: "Lawn care, trimming, and outdoor upkeep for beautiful grounds." },
    { id: 8, name: "Pavement & Driveway", icon: "🛤️", color: "#F8FAFC", accent: "#475569", desc: "High-pressure washing for driveways, paths, and paved areas." },
    { id: 9, name: "Solar Panel Cleaning", icon: "☀️", color: "#FEFCE8", accent: "#CA8A04", desc: "Maximize your panels' output — essential in Harare's dusty climate." },
];

const TESTIMONIALS = [
    { name: "Tatenda M.", role: "Homeowner, Borrowdale", text: "iClean transformed our home before a big family event. Impeccable attention to detail and the team was so professional.", rating: 5 },
    { name: "Chiedza N.", role: "Office Manager, Avondale", text: "Our office has never looked better. They come weekly and every single time it's flawless. Highly recommend!", rating: 5 },
    { name: "James R.", role: "Property Developer", text: "Post-construction cleaning is no small task. iClean handled a 3-floor building and left it spotless. Outstanding work.", rating: 5 },
    { name: "Rudo K.", role: "Restaurant Owner, Harare CBD", text: "Fast, thorough, and reliable. They fit around our business hours perfectly. The floors shine!", rating: 5 },
    { name: "Sipho D.", role: "Solar Installer", text: "I recommend iClean to all my solar clients. Dusty panels lose efficiency — their cleaning adds real ROI.", rating: 5 },
];

const WHY_US = [
    { icon: "👷", title: "Trained Professionals", desc: "Every cleaner is vetted, trained, and insured for your peace of mind." },
    { icon: "🌿", title: "Eco-Friendly Products", desc: "We use safe, biodegradable solutions — great for your family and the planet." },
    { icon: "⚡", title: "Fast Response", desc: "Same-day or next-day bookings available across greater Harare." },
    { icon: "✅", title: "Satisfaction Guaranteed", desc: "Not happy? We come back and make it right — no questions asked." },
    { icon: "🔒", title: "Fully Insured", desc: "Complete coverage for all residential and commercial services." },
    { icon: "📞", title: "24/7 Support", desc: "Our team is always reachable for scheduling or any concerns." },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function StarRating({ count = 5 }) {
    return (
        <div style={{ display: "flex", gap: 2 }}>
            {Array.from({ length: count }).map((_, i) => (
                <span key={i} style={{ color: "#F59E0B", fontSize: 14 }}>★</span>
            ))}
        </div>
    );
}

function ServiceCard({ service, index }) {
    const openModal = useStore((s) => s.openModal);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            style={{
                background: "#fff",
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "0 2px 20px rgba(0,0,0,0.07)",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                border: "1px solid #F1F5F9",
                transition: "box-shadow 0.2s",
            }}
            onHoverStart={(e) => e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.13)"}
            onHoverEnd={(e) => e.currentTarget.style.boxShadow = "0 2px 20px rgba(0,0,0,0.07)"}
        >
            {/* Card top color band */}
            <div style={{ background: service.color, padding: "28px 24px 20px", textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 10 }}>{service.icon}</div>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#1E293B", fontFamily: "'Playfair Display', serif" }}>
                    {service.name}
                </h3>
            </div>
            {/* Card body */}
            <div style={{ padding: "16px 20px 20px", flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                <p style={{ margin: 0, fontSize: 13.5, color: "#64748B", lineHeight: 1.6, flex: 1 }}>{service.desc}</p>
                <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => openModal(service)}
                    style={{
                        width: "100%",
                        padding: "11px 0",
                        borderRadius: 12,
                        border: "none",
                        background: service.accent,
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: 13,
                        cursor: "pointer",
                        letterSpacing: "0.03em",
                    }}
                >
                    Book Now →
                </motion.button>
            </div>
        </motion.div>
    );
}

function BookingModal() {
    const { isModalOpen, selectedService, closeModal, showToast } = useStore();
    const [form, setForm] = useState({ name: "", phone: "", email: "", date: "" });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, service: selectedService?.name }),
            });
        } catch (_) { }
        setLoading(false);
        closeModal();
        showToast(`✅ Booking for ${selectedService?.name} confirmed! We'll contact you shortly.`);
        setForm({ name: "", phone: "", email: "", date: "" });
    };

    return (
        <AnimatePresence>
            {isModalOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeModal}
                    style={{
                        position: "fixed", inset: 0, background: "rgba(15,23,42,0.65)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        zIndex: 1000, padding: 20, backdropFilter: "blur(4px)",
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.88, opacity: 0, y: 30 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.92, opacity: 0, y: 20 }}
                        transition={{ type: "spring", damping: 26, stiffness: 320 }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: "#fff",
                            borderRadius: 24,
                            width: "100%",
                            maxWidth: 480,
                            overflow: "hidden",
                            boxShadow: "0 30px 80px rgba(0,0,0,0.25)",
                        }}
                    >
                        {/* Modal header */}
                        <div style={{
                            background: selectedService?.color || "#F0F9FF",
                            padding: "28px 28px 22px",
                            position: "relative",
                        }}>
                            <div style={{ fontSize: 40, marginBottom: 8 }}>{selectedService?.icon}</div>
                            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#1E293B", fontFamily: "'Playfair Display', serif" }}>
                                Book {selectedService?.name}
                            </h2>
                            <p style={{ margin: "6px 0 0", fontSize: 13, color: "#64748B" }}>
                                Fill in your details and we'll confirm within 2 hours.
                            </p>
                            <button
                                onClick={closeModal}
                                style={{
                                    position: "absolute", top: 18, right: 18,
                                    background: "rgba(0,0,0,0.08)", border: "none",
                                    borderRadius: "50%", width: 34, height: 34,
                                    fontSize: 18, cursor: "pointer", display: "flex",
                                    alignItems: "center", justifyContent: "center",
                                    color: "#1E293B",
                                }}
                            >×</button>
                        </div>

                        {/* Form */}
                        <div style={{ padding: "24px 28px 28px" }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                {[
                                    { label: "Full Name", key: "name", type: "text", placeholder: "e.g. Tatenda Moyo" },
                                    { label: "Phone Number", key: "phone", type: "tel", placeholder: "+263 77 123 4567" },
                                    { label: "Email Address", key: "email", type: "email", placeholder: "tatenda@example.com" },
                                    { label: "Preferred Date", key: "date", type: "date", placeholder: "" },
                                ].map(({ label, key, type, placeholder }) => (
                                    <div key={key}>
                                        <label style={{ fontSize: 12, fontWeight: 700, color: "#475569", letterSpacing: "0.06em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>
                                            {label}
                                        </label>
                                        <input
                                            type={type}
                                            placeholder={placeholder}
                                            value={form[key]}
                                            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                                            required
                                            style={{
                                                width: "100%", padding: "12px 14px", borderRadius: 12,
                                                border: "1.5px solid #E2E8F0", fontSize: 14,
                                                outline: "none", boxSizing: "border-box",
                                                fontFamily: "inherit", color: "#1E293B",
                                                background: "#FAFAFA",
                                                transition: "border-color 0.15s",
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = selectedService?.accent || "#0284C7"}
                                            onBlur={(e) => e.target.style.borderColor = "#E2E8F0"}
                                        />
                                    </div>
                                ))}

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    style={{
                                        width: "100%", padding: "14px 0",
                                        borderRadius: 14, border: "none",
                                        background: selectedService?.accent || "#0284C7",
                                        color: "#fff", fontWeight: 800,
                                        fontSize: 15, cursor: "pointer",
                                        marginTop: 6, letterSpacing: "0.02em",
                                        opacity: loading ? 0.7 : 1,
                                    }}
                                >
                                    {loading ? "Sending..." : "Confirm Booking ✓"}
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

function Toast() {
    const toast = useStore((s) => s.toast);
    return (
        <AnimatePresence>
            {toast && (
                <motion.div
                    initial={{ opacity: 0, y: 60, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 30, scale: 0.95 }}
                    transition={{ type: "spring", damping: 22, stiffness: 280 }}
                    style={{
                        position: "fixed", bottom: 30, right: 24,
                        background: "#0F172A",
                        color: "#fff", borderRadius: 16,
                        padding: "14px 22px",
                        fontSize: 14, fontWeight: 600,
                        boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
                        zIndex: 2000, maxWidth: 360,
                    }}
                >
                    {toast.msg}
                </motion.div>
            )}
        </AnimatePresence>
    );
}

function WhatsAppButton() {
    return (
        <motion.a
            href="https://wa.me/263771234567?text=Hi%20iClean!%20I%27d%20like%20to%20enquire%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.5, type: "spring", damping: 18 }}
            style={{
                position: "fixed", bottom: 28, left: 24,
                width: 58, height: 58,
                background: "#25D366",
                borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 6px 24px rgba(37,211,102,0.5)",
                zIndex: 900, textDecoration: "none",
                fontSize: 28,
            }}
        >
            <motion.div
                animate={{ scale: [1, 1.18, 1] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                style={{
                    position: "absolute", width: "100%", height: "100%",
                    borderRadius: "50%",
                    background: "rgba(37,211,102,0.35)",
                }}
            />
            <span style={{ position: "relative", zIndex: 1 }}>💬</span>
        </motion.a>
    );
}

// ─── Swiper-style Carousel (pure React, no lib needed) ─────────────────────────
function TestimonialsCarousel() {
    const [idx, setIdx] = useState(0);
    const [dir, setDir] = useState(1);
    const total = TESTIMONIALS.length;

    const go = useCallback((next) => {
        setDir(next > idx ? 1 : -1);
        setIdx(next);
    }, [idx]);

    useEffect(() => {
        const t = setInterval(() => {
            setDir(1);
            setIdx((i) => (i + 1) % total);
        }, 4500);
        return () => clearInterval(t);
    }, [total]);

    const t = TESTIMONIALS[idx];

    return (
        <div style={{ position: "relative", overflow: "hidden", maxWidth: 700, margin: "0 auto" }}>
            <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                    key={idx}
                    custom={dir}
                    initial={{ opacity: 0, x: dir * 80 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -80 }}
                    transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                        background: "#fff",
                        borderRadius: 24,
                        padding: "36px 40px",
                        boxShadow: "0 4px 30px rgba(0,0,0,0.08)",
                        border: "1px solid #F1F5F9",
                        textAlign: "center",
                    }}
                >
                    <StarRating count={t.rating} />
                    <p style={{
                        fontSize: 18, lineHeight: 1.7, color: "#1E293B",
                        fontFamily: "'Playfair Display', serif",
                        fontStyle: "italic", margin: "18px 0 22px",
                    }}>
                        "{t.text}"
                    </p>
                    <div style={{
                        width: 48, height: 48, borderRadius: "50%",
                        background: "#E0F2FE", margin: "0 auto 10px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 20, fontWeight: 700, color: "#0284C7",
                    }}>
                        {t.name[0]}
                    </div>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: "#1E293B" }}>{t.name}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 13, color: "#94A3B8" }}>{t.role}</p>
                </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
                {TESTIMONIALS.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => go(i)}
                        style={{
                            width: i === idx ? 28 : 8, height: 8,
                            borderRadius: 99, border: "none", cursor: "pointer",
                            background: i === idx ? "#0284C7" : "#CBD5E1",
                            transition: "all 0.3s ease",
                            padding: 0,
                        }}
                    />
                ))}
            </div>

            {/* Arrows */}
            {[{ label: "‹", side: "left", delta: -1 }, { label: "›", side: "right", delta: 1 }].map(({ label, side, delta }) => (
                <button
                    key={side}
                    onClick={() => go((idx + delta + total) % total)}
                    style={{
                        position: "absolute", top: "45%", [side]: -8,
                        transform: "translateY(-50%)",
                        background: "#fff", border: "1px solid #E2E8F0",
                        borderRadius: "50%", width: 40, height: 40,
                        fontSize: 20, cursor: "pointer",
                        boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#475569",
                    }}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}

// ─── Why Choose Us Carousel (swiper-style) ────────────────────────────────────
function WhyUsSlider() {
    const [page, setPage] = useState(0);
    const perPage = 3;
    const pages = Math.ceil(WHY_US.length / perPage);

    return (
        <div>
            <AnimatePresence mode="wait">
                <motion.div
                    key={page}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.38 }}
                    style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}
                >
                    {WHY_US.slice(page * perPage, page * perPage + perPage).map((item) => (
                        <div
                            key={item.title}
                            style={{
                                background: "#fff",
                                borderRadius: 18,
                                padding: "24px 20px",
                                boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
                                border: "1px solid #F1F5F9",
                                textAlign: "center",
                            }}
                        >
                            <div style={{ fontSize: 36, marginBottom: 12 }}>{item.icon}</div>
                            <h4 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 700, color: "#1E293B" }}>{item.title}</h4>
                            <p style={{ margin: 0, fontSize: 13, color: "#64748B", lineHeight: 1.6 }}>{item.desc}</p>
                        </div>
                    ))}
                </motion.div>
            </AnimatePresence>
            {pages > 1 && (
                <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20 }}>
                    {Array.from({ length: pages }).map((_, i) => (
                        <button key={i} onClick={() => setPage(i)} style={{
                            width: i === page ? 28 : 8, height: 8, borderRadius: 99, border: "none",
                            background: i === page ? "#0284C7" : "#CBD5E1", cursor: "pointer",
                            transition: "all 0.3s", padding: 0,
                        }} />
                    ))}
                </div>
            )}
        </div>
    );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
function ContactForm() {
    const showToast = useStore((s) => s.showToast);
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
        } catch (_) { }
        setLoading(false);
        showToast("✅ Message sent! We'll be in touch within 24 hours.");
        setForm({ name: "", email: "", message: "" });
    };

    const inputStyle = {
        width: "100%", padding: "13px 16px",
        borderRadius: 12, border: "1.5px solid rgba(255,255,255,0.15)",
        background: "rgba(255,255,255,0.08)",
        color: "#fff", fontSize: 14,
        fontFamily: "inherit", boxSizing: "border-box",
        outline: "none",
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
                { key: "name", type: "text", placeholder: "Your full name" },
                { key: "email", type: "email", placeholder: "Email address" },
            ].map(({ key, type, placeholder }) => (
                <input
                    key={key}
                    type={type}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    style={inputStyle}
                />
            ))}
            <textarea
                placeholder="How can we help you?"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
            />
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={submit}
                disabled={loading}
                style={{
                    padding: "14px 0", borderRadius: 14, border: "none",
                    background: "#0EA5E9", color: "#fff",
                    fontWeight: 800, fontSize: 15, cursor: "pointer",
                    opacity: loading ? 0.7 : 1, letterSpacing: "0.02em",
                }}
            >
                {loading ? "Sending..." : "Send Message →"}
            </motion.button>
        </div>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function ICleanWebsite() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMenuOpen(false);
    };

    return (
        <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#F8FAFC", color: "#1E293B", overflowX: "hidden" }}>

            {/* ── Fonts ── */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Inter:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::placeholder { color: rgba(148,163,184,0.9); }
        input[type="date"]::-webkit-calendar-picker-indicator { opacity: 0.5; cursor: pointer; }
        section { scroll-margin-top: 80px; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
      `}</style>

            {/* ── Navbar ── */}
            <motion.nav
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", damping: 22, stiffness: 200 }}
                style={{
                    position: "fixed", top: 0, left: 0, right: 0, zIndex: 800,
                    background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
                    backdropFilter: scrolled ? "blur(12px)" : "none",
                    boxShadow: scrolled ? "0 1px 24px rgba(0,0,0,0.08)" : "none",
                    transition: "all 0.3s ease",
                    padding: "0 32px",
                }}
            >
                <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 28 }}>✨</span>
                        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 22, color: scrolled ? "#1E293B" : "#fff" }}>
                            iClean <span style={{ color: "#0EA5E9" }}>Services</span>
                        </span>
                    </div>

                    <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
                        {["services", "why-us", "testimonials", "contact"].map((id) => (
                            <button key={id} onClick={() => scrollTo(id)} style={{
                                background: "none", border: "none", cursor: "pointer",
                                color: scrolled ? "#475569" : "rgba(255,255,255,0.85)",
                                fontWeight: 600, fontSize: 14,
                                textTransform: "capitalize", letterSpacing: "0.02em",
                                padding: 0,
                            }}>
                                {id.replace("-", " ")}
                            </button>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => scrollTo("services")}
                            style={{
                                padding: "10px 22px", borderRadius: 50,
                                background: "#0EA5E9", color: "#fff",
                                border: "none", fontWeight: 700, fontSize: 14,
                                cursor: "pointer",
                            }}
                        >
                            Book Now
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            {/* ── Hero ── */}
            <section style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #0C4A6E 0%, #0369A1 45%, #0EA5E9 100%)",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
            }}>
                {/* Decorative blobs */}
                <div style={{ position: "absolute", top: "8%", right: "5%", width: 320, height: 320, borderRadius: "50%", background: "rgba(255,255,255,0.06)", animation: "float 7s ease-in-out infinite" }} />
                <div style={{ position: "absolute", bottom: "10%", left: "3%", width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.05)", animation: "float 9s ease-in-out infinite 1s" }} />
                <div style={{ position: "absolute", top: "40%", left: "10%", width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.07)", animation: "float 6s ease-in-out infinite 0.5s" }} />

                {/* Grid pattern */}
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }} />

                <div style={{ position: "relative", textAlign: "center", padding: "120px 24px 80px", maxWidth: 860, zIndex: 2 }}>
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{
                            display: "inline-block",
                            background: "rgba(255,255,255,0.12)",
                            border: "1px solid rgba(255,255,255,0.25)",
                            borderRadius: 50, padding: "8px 20px",
                            fontSize: 13, fontWeight: 600, color: "#BAE6FD",
                            marginBottom: 28, backdropFilter: "blur(8px)",
                        }}
                    >
                        🇿🇼 Proudly Serving Harare & Greater Zimbabwe
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.7 }}
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "clamp(38px, 6vw, 72px)",
                            fontWeight: 900, color: "#fff",
                            lineHeight: 1.15, margin: "0 0 22px",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Your One-Stop Shop<br />
                        <span style={{ color: "#7DD3FC" }}>for Sparkling Results.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        style={{ fontSize: 19, color: "rgba(255,255,255,0.8)", lineHeight: 1.7, margin: "0 auto 44px", maxWidth: 580 }}
                    >
                        High-quality cleaning solutions for residential and commercial spaces — professional, reliable, and spotlessly guaranteed.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.65 }}
                        style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(0,0,0,0.25)" }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => scrollTo("services")}
                            style={{
                                padding: "16px 36px", borderRadius: 50,
                                background: "#fff", color: "#0369A1",
                                border: "none", fontWeight: 800, fontSize: 16,
                                cursor: "pointer", letterSpacing: "0.01em",
                            }}
                        >
                            Explore Services
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => scrollTo("contact")}
                            style={{
                                padding: "16px 36px", borderRadius: 50,
                                background: "rgba(255,255,255,0.1)",
                                border: "1.5px solid rgba(255,255,255,0.4)",
                                color: "#fff", fontWeight: 700, fontSize: 16,
                                cursor: "pointer", backdropFilter: "blur(4px)",
                            }}
                        >
                            Contact Us →
                        </motion.button>
                    </motion.div>

                    {/* Stats bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.85 }}
                        style={{
                            display: "flex", gap: 0, marginTop: 70,
                            background: "rgba(255,255,255,0.1)",
                            borderRadius: 18, border: "1px solid rgba(255,255,255,0.2)",
                            backdropFilter: "blur(10px)", overflow: "hidden",
                        }}
                    >
                        {[
                            { num: "500+", label: "Happy Clients" },
                            { num: "9", label: "Service Types" },
                            { num: "5★", label: "Average Rating" },
                            { num: "24/7", label: "Support" },
                        ].map((s, i) => (
                            <div key={i} style={{
                                flex: 1, padding: "20px 16px", textAlign: "center",
                                borderRight: i < 3 ? "1px solid rgba(255,255,255,0.15)" : "none",
                            }}>
                                <div style={{ fontSize: 26, fontWeight: 800, color: "#fff", fontFamily: "'Playfair Display', serif" }}>{s.num}</div>
                                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginTop: 3, fontWeight: 500 }}>{s.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                    style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.5)", fontSize: 24 }}
                >
                    ↓
                </motion.div>
            </section>

            {/* ── Services ── */}
            <section id="services" style={{ padding: "100px 24px", background: "#F8FAFC" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 60 }}>
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            style={{ fontSize: 13, fontWeight: 700, color: "#0284C7", letterSpacing: "0.1em", textTransform: "uppercase" }}
                        >
                            What We Offer
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 900, margin: "10px 0 14px", color: "#0F172A" }}
                        >
                            Our Services
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            style={{ fontSize: 17, color: "#64748B", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}
                        >
                            From solar panels to deep carpet cleaning — we cover every corner of your property.
                        </motion.p>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
                        {SERVICES.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
                    </div>
                </div>
            </section>

            {/* ── Solar Highlight Banner ── */}
            <section style={{
                background: "linear-gradient(135deg, #78350F 0%, #B45309 50%, #D97706 100%)",
                padding: "80px 24px",
                position: "relative",
                overflow: "hidden",
            }}>
                <div style={{ position: "absolute", top: "-40px", right: "-40px", width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
                <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", gap: 48, flexWrap: "wrap", position: "relative", zIndex: 2 }}>
                    <div style={{ fontSize: 90 }}>☀️</div>
                    <div style={{ flex: 1, minWidth: 260 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#FDE68A", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>
                            Harare's Dusty Climate Solution
                        </div>
                        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 900, color: "#fff", margin: "0 0 14px", lineHeight: 1.2 }}>
                            Solar Panel Cleaning — Maximize Your ROI
                        </h3>
                        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 16, lineHeight: 1.7, margin: "0 0 24px" }}>
                            Dust-covered panels lose up to 30% efficiency. Our specialist solar cleaning service restores full output — essential for every installation against Harare's bright skies.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => useStore.getState().openModal(SERVICES[8])}
                            style={{
                                padding: "13px 30px", borderRadius: 50,
                                background: "#fff", color: "#B45309",
                                border: "none", fontWeight: 800, fontSize: 15,
                                cursor: "pointer",
                            }}
                        >
                            Book Solar Cleaning →
                        </motion.button>
                    </div>
                </div>
            </section>

            {/* ── Why Us ── */}
            <section id="why-us" style={{ padding: "100px 24px", background: "#fff" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 50 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: "#0284C7", letterSpacing: "0.1em", textTransform: "uppercase" }}>Our Promise</span>
                        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 900, margin: "10px 0 12px", color: "#0F172A" }}>
                            Why Choose iClean?
                        </h2>
                        <p style={{ fontSize: 16, color: "#64748B", maxWidth: 480, margin: "0 auto" }}>
                            We don't just clean — we deliver a premium experience every single visit.
                        </p>
                    </div>
                    <WhyUsSlider />
                </div>
            </section>

            {/* ── Testimonials ── */}
            <section id="testimonials" style={{ padding: "100px 24px", background: "#F0F9FF" }}>
                <div style={{ maxWidth: 900, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 50 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: "#0284C7", letterSpacing: "0.1em", textTransform: "uppercase" }}>What Our Clients Say</span>
                        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 900, margin: "10px 0 12px", color: "#0F172A" }}>
                            Trusted Across Harare
                        </h2>
                    </div>
                    <TestimonialsCarousel />
                </div>
            </section>

            {/* ── Contact & Footer ── */}
            <section id="contact" style={{ background: "#0C1B2E", padding: "100px 24px 60px" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, flexWrap: "wrap" }}>
                        {/* Left info */}
                        <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                                <span style={{ fontSize: 28 }}>✨</span>
                                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 24, color: "#fff" }}>
                                    iClean <span style={{ color: "#38BDF8" }}>Services</span>
                                </span>
                            </div>
                            <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontSize: 15, marginBottom: 32, maxWidth: 380 }}>
                                Harare's premier cleaning company. Professional, eco-conscious, and dedicated to sparkling results for homes, offices, and commercial spaces across Zimbabwe.
                            </p>

                            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                {[
                                    { icon: "📍", text: "Harare, Zimbabwe" },
                                    { icon: "📞", text: "+263 77 123 4567" },
                                    { icon: "📧", text: "hello@icleanservices.co.zw" },
                                    { icon: "🕐", text: "Mon–Sat: 7am – 6pm" },
                                ].map(({ icon, text }) => (
                                    <div key={text} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                        <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>{icon}</span>
                                        <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>{text}</span>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginTop: 36 }}>
                                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>Services</p>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                    {SERVICES.map((s) => (
                                        <span key={s.id} style={{
                                            background: "rgba(255,255,255,0.07)",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                            borderRadius: 50, padding: "5px 14px",
                                            fontSize: 12, color: "rgba(255,255,255,0.6)",
                                            cursor: "pointer",
                                        }}
                                            onClick={() => useStore.getState().openModal(s)}
                                        >
                                            {s.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right form */}
                        <div>
                            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 26, color: "#fff", margin: "0 0 8px" }}>
                                Get in Touch
                            </h3>
                            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, margin: "0 0 28px", lineHeight: 1.6 }}>
                                Have questions or need a custom quote? Send us a message and we'll respond within 24 hours.
                            </p>
                            <ContactForm />
                        </div>
                    </div>

                    <div style={{
                        borderTop: "1px solid rgba(255,255,255,0.08)",
                        marginTop: 70, paddingTop: 28,
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                        flexWrap: "wrap", gap: 12,
                    }}>
                        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, margin: 0 }}>
                            © 2025 iClean Services. All rights reserved.
                        </p>
                        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, margin: 0 }}>
                            Made with ✨ in Harare, Zimbabwe
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Floating Elements ── */}
            <WhatsAppButton />
            <BookingModal />
            <Toast />
        </div>
    );
}
