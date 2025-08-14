"use client";

import { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";
import styles from "./modal.module.css";

export default function SuccessModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className={styles.closeButton}>
          <X />
        </button>

        <div className={styles.content}>
          <div className={styles.iconWrapper}>
            <CheckCircle />
          </div>

          <h2 className={styles.title}>Registro Realizado!</h2>

          <p className={styles.description}>
            Sua conta foi criada com sucesso. Você já pode começar a usar nossa
            plataforma.
          </p>

          <button onClick={onClose} className={styles.continueButton}>
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
