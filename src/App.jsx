"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff, User, Mail, Phone, Lock } from "lucide-react";
import SuccessModal from "./components/modal/modal.jsx";
import styles from "./App.css";

// Schema de validação com Zod
const registerSchema = z
  .object({
    nome: z
      .string()
      .min(2, "Nome deve ter pelo menos 2 caracteres")
      .max(50, "Nome deve ter no máximo 50 caracteres")
      .regex(/^[a-zA-ZÀ-ÿ\s]+$/, "Nome deve conter apenas letras"),
    email: z.string().email("E-mail inválido").min(1, "E-mail é obrigatório"),
    telefone: z
      .string()
      .min(1, "Telefone é obrigatório")
      .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "Formato de telefone inválido"),
    senha: z
      .string()
      .min(8, "Senha deve ter pelo menos 8 caracteres")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Senha deve conter ao menos uma letra minúscula, uma maiúscula e um número"
      ),
    confirmarSenha: z.string().min(1, "Confirmação de senha é obrigatória"),
  })
  .refine((data) => data.senha === data.confirmarSenha, {
    message: "Senhas não coincidem",
    path: ["confirmarSenha"],
  });

const applyPhoneMask = (value) => {
  const numbers = value.replace(/\D/g, "");

  if (numbers.length <= 2) {
    return `(${numbers}`;
  } else if (numbers.length <= 6) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
  } else if (numbers.length <= 10) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(
      6
    )}`;
  } else {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(
      7,
      11
    )}`;
  }
};

export default function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const handlePhoneChange = (e) => {
    const maskedValue = applyPhoneMask(e.target.value);
    setValue("telefone", maskedValue, { shouldValidate: true });
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Dados do registro:", data);
    setIsSubmitting(false);
    setShowSuccessModal(true);
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    reset();
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1>Registrar-se</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="nome" className={styles.label}>
              Nome Completo
            </label>
            <div className={styles.inputWrapper}>
              <User className={styles.icon} />
              <input
                id="nome"
                type="text"
                placeholder="Digite seu nome completo"
                className={`${styles.input} ${
                  errors.nome ? styles.hasError : ""
                }`}
                {...register("nome")}
              />
            </div>
            {errors.nome && (
              <div className={styles.error}>{errors.nome.message}</div>
            )}
          </div>

          {/* Campo E-mail */}
          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>
              E-mail
            </label>
            <div className={styles.inputWrapper}>
              <Mail className={styles.icon} />
              <input
                id="email"
                type="email"
                placeholder="Digite seu e-mail"
                className={`${styles.input} ${
                  errors.email ? styles.hasError : ""
                }`}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <div className={styles.error}>{errors.email.message}</div>
            )}
          </div>

          {/* Campo Telefone */}
          <div className={styles.field}>
            <label htmlFor="telefone" className={styles.label}>
              Telefone
            </label>
            <div className={styles.inputWrapper}>
              <Phone className={styles.icon} />
              <input
                id="telefone"
                type="tel"
                placeholder="(11) 99999-9999"
                className={`${styles.input} ${
                  errors.telefone ? styles.hasError : ""
                }`}
                {...register("telefone")}
                onChange={handlePhoneChange}
                maxLength={15}
              />
            </div>
            {errors.telefone && (
              <div className={styles.error}>{errors.telefone.message}</div>
            )}
          </div>

          {/* Campo Senha */}
          <div className={styles.field}>
            <label htmlFor="senha" className={styles.label}>
              Senha
            </label>
            <div className={styles.inputWrapper}>
              <Lock className={styles.icon} />
              <input
                id="senha"
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                className={`${styles.input} ${styles.passwordInput} ${
                  errors.senha ? styles.hasError : ""
                }`}
                {...register("senha")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={styles.eyeButton}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.senha && (
              <div className={styles.error}>{errors.senha.message}</div>
            )}
          </div>

          {/* Campo Confirmar Senha */}
          <div className={styles.field}>
            <label htmlFor="confirmarSenha" className={styles.label}>
              Confirmar Senha
            </label>
            <div className={styles.inputWrapper}>
              <Lock className={styles.icon} />
              <input
                id="confirmarSenha"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirme sua senha"
                className={`${styles.input} ${styles.passwordInput} ${
                  errors.confirmarSenha ? styles.hasError : ""
                }`}
                {...register("confirmarSenha")}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className={styles.eyeButton}
              >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.confirmarSenha && (
              <div className={styles.error}>
                {errors.confirmarSenha.message}
              </div>
            )}
          </div>

          {/* Botão de Registro */}
          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <div className={styles.spinner} />
                Registrando...
              </>
            ) : (
              "Registrar"
            )}
          </button>
        </form>

        <div className={styles.footer}>
          <p>
            Já tem uma conta? <a href="#">Fazer login</a>
          </p>
        </div>
      </div>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleSuccessModalClose}
      />
    </div>
  );
}
