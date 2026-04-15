import { UserRole, createActor } from "@/backend";
import type { backendInterface } from "@/backend.d";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { Dumbbell, UserCheck, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SignUpModal({ isOpen, onClose }: SignUpModalProps) {
  const { t } = useLanguage();
  const { actor } = useActor<backendInterface>(createActor);

  const [role, setRole] = useState<UserRole>(UserRole.athlete);
  const [email, setEmail] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const firstInputRef = useRef<HTMLInputElement>(null);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setRole(UserRole.athlete);
      setEmail("");
      setSuccessMsg("");
      setErrorMsg("");
      setTimeout(() => firstInputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Escape key to close
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.registerUser(email, role);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result;
    },
    onSuccess: () => {
      setSuccessMsg(t("modal_success"));
      setErrorMsg("");
      setTimeout(onClose, 2000);
    },
    onError: (err: Error) => {
      setErrorMsg(err.message || t("modal_error_generic"));
    },
  });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-ocid="signup.dialog"
    >
      {/* Backdrop — keyboard-accessible dismiss */}
      <button
        type="button"
        className="absolute inset-0 w-full h-full bg-foreground/40 backdrop-blur-sm cursor-default"
        onClick={onClose}
        aria-label="Close modal"
        tabIndex={-1}
      />

      {/* Modal panel */}
      {/* biome-ignore lint/a11y/useSemanticElements: dialog element causes JSX tag mismatch in this version */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="signup-modal-title"
        className="relative w-full max-w-md rounded-3xl shadow-card-elevated border overflow-hidden"
        style={{
          background: "oklch(0.99 0.005 40)",
          borderColor: "oklch(0.9 0.01 35)",
        }}
      >
        {/* Orange header */}
        <div
          className="px-7 pt-7 pb-6"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.61 0.23 38), oklch(0.67 0.21 44))",
          }}
        >
          <div className="flex items-center justify-between">
            <h2
              id="signup-modal-title"
              className="text-xl font-display font-bold text-white"
            >
              {t("modal_title")}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/20 transition-smooth text-white"
              aria-label="Close"
              data-ocid="signup.close_button"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Role toggle */}
          <div className="flex gap-2 mt-5">
            <button
              type="button"
              onClick={() => setRole(UserRole.athlete)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-smooth"
              style={{
                background:
                  role === UserRole.athlete
                    ? "white"
                    : "rgba(255,255,255,0.15)",
                color:
                  role === UserRole.athlete ? "oklch(0.61 0.23 38)" : "white",
              }}
              data-ocid="signup.athlete_toggle"
            >
              <Dumbbell className="w-4 h-4" />
              {t("modal_role_athlete")}
            </button>
            <button
              type="button"
              onClick={() => setRole(UserRole.coach)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-smooth"
              style={{
                background:
                  role === UserRole.coach ? "white" : "rgba(255,255,255,0.15)",
                color:
                  role === UserRole.coach ? "oklch(0.61 0.23 38)" : "white",
              }}
              data-ocid="signup.coach_toggle"
            >
              <UserCheck className="w-4 h-4" />
              {t("modal_role_coach")}
            </button>
          </div>
        </div>

        {/* Form body */}
        <div className="px-7 py-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              mutation.mutate();
            }}
          >
            <div className="flex flex-col gap-4">
              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="signup-email"
                  className="text-sm font-semibold text-foreground"
                >
                  {t("modal_email")}
                </label>
                <input
                  id="signup-email"
                  ref={firstInputRef}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-smooth bg-background"
                  style={{ borderColor: "oklch(0.88 0.01 35)" }}
                  data-ocid="signup.email_input"
                />
              </div>

              {/* Feedback */}
              {successMsg && (
                <div
                  className="px-4 py-3 rounded-xl text-sm font-medium"
                  style={{
                    background: "oklch(0.55 0.16 145 / 0.12)",
                    color: "oklch(0.42 0.16 145)",
                  }}
                  data-ocid="signup.success_state"
                >
                  {successMsg}
                </div>
              )}
              {errorMsg && (
                <div
                  className="px-4 py-3 rounded-xl text-sm font-medium"
                  style={{
                    background: "oklch(0.55 0.22 25 / 0.1)",
                    color: "oklch(0.48 0.22 25)",
                  }}
                  data-ocid="signup.error_state"
                >
                  {errorMsg}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 mt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold border transition-smooth hover:bg-muted text-foreground"
                  style={{ borderColor: "oklch(0.88 0.01 35)" }}
                  data-ocid="signup.cancel_button"
                >
                  {t("modal_cancel")}
                </button>
                <button
                  type="submit"
                  disabled={mutation.isPending || !!successMsg}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-smooth hover:shadow-card-elevated disabled:opacity-60"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.61 0.23 38), oklch(0.65 0.2 44))",
                  }}
                  data-ocid="signup.submit_button"
                >
                  {mutation.isPending ? "…" : t("modal_submit")}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
