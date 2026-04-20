import React from "react";

function Modal({ isOpen, title, url, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      id="policyModal"
      style={{
        display: "flex",
        position: "fixed",
        zIndex: 9999,
        left: 0,
        top: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.45)",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          maxWidth: "800px",
          width: "95vw",
          maxHeight: "90vh",
          overflow: "hidden",
          boxShadow: "0 8px 40px rgba(0,0,0,0.2)",
          position: "relative",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 28px 10px 24px",
            borderBottom: "1px solid #eee",
          }}
        >
          <span style={{ fontSize: "1.2rem", fontWeight: 600, color: "#222" }}>
            {title}
          </span>

          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              cursor: "pointer",
              color: "#888",
            }}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <iframe
          src={url}
          title="Policy Document"
          style={{
            width: "100%",
            height: "70vh",
            border: "none",
            display: "block",
          }}
        />
      </div>
    </div>
  );
}

export default Modal;
