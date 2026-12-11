"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { Minus, Plus, X, type LucideIcon } from "lucide-react";

export function Icon({
  as: Component,
  size = 26,
}: {
  as: LucideIcon;
  size?: number;
}) {
  return (
    <Component
      size={size}
      strokeWidth={1.8}
      aria-hidden="true"
      focusable="false"
    />
  );
}
export function Stepper({
  label,
  value,
  onMinus,
  onPlus,
  minDisabled,
  maxDisabled,
}: {
  label: string;
  value: ReactNode;
  onMinus: () => void;
  onPlus: () => void;
  minDisabled?: boolean;
  maxDisabled?: boolean;
}) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button
        className="step-button"
        aria-label={`Diminuer ${label}`}
        disabled={minDisabled}
        onClick={onMinus}
      >
        <Icon as={Minus} />
      </button>
      <span className="step-value">{value}</span>
      <button
        className="step-button"
        aria-label={`Augmenter ${label}`}
        disabled={maxDisabled}
        onClick={onPlus}
      >
        <Icon as={Plus} />
      </button>
    </div>
  );
}
export function PowerButtons({
  on,
  onChange,
  label,
  disabled,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <div className="power-buttons" role="group" aria-label={label}>
      <button
        aria-pressed={on}
        disabled={disabled}
        onClick={() => onChange(true)}
      >
        Allumer
      </button>
      <button
        aria-pressed={!on}
        disabled={disabled}
        onClick={() => onChange(false)}
      >
        Éteindre
      </button>
    </div>
  );
}
export function Modal({
  title,
  children,
  footer,
  onClose,
}: {
  title: string;
  children: ReactNode;
  footer: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    if (!dialog?.open) dialog?.showModal();
    return () => {
      dialog?.close();
      trigger?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="modal-heading">
        <div>
          <span className="eyebrow">À VOTRE RYTHME</span>
          <h2 id="modal-title">{title}</h2>
        </div>
        <button className="close-button" onClick={onClose}>
          <Icon as={X} /> Fermer
        </button>
      </div>
      <div className="modal-body">{children}</div>
      <div className="modal-footer">{footer}</div>
    </dialog>
  );
}
