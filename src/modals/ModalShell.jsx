import { useEffect } from "react";

export default function ModalShell({ closeModal, accentColor = "#6366f1", children }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [closeModal]);

  return (
    <div className="modal-bd" onClick={closeModal}>
      <div className="modal-box" onClick={e => e.stopPropagation()} style={{ background: "#060b14", border: `1px solid ${accentColor}20`, boxShadow: `0 0 0 1px ${accentColor}10, 0 40px 100px rgba(0,0,0,0.7)`, position: "relative" }}>
        <button onClick={closeModal} style={{ position: "absolute", top: 12, right: 12, zIndex: 10, width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        {children}
      </div>
    </div>
  );
}