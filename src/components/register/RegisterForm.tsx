'use client'

import React, { useCallback, useMemo, useState } from "react";

type SubmitFn = (email: string) => Promise<void> | void;

export interface RegisterFormProps {
	onSubmitEmail?: SubmitFn;
	className?: string;
	buttonLabel?: string;
	placeholder?: string;
}

// Validación simple y práctica para emails comunes
const basicEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export default function RegisterForm({
	onSubmitEmail,
	className,
	buttonLabel,
	placeholder,
}: RegisterFormProps) {
	const [email, setEmail] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);

	const isValidEmail = useMemo(() => basicEmailRegex.test(email.trim()), [email]);

	const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setEmail(e.target.value);
		if (error) setError(null);
		if (success) setSuccess(false);
	}, [error, success]);

	const handleSubmit = useCallback<React.FormEventHandler<HTMLFormElement>>(async (e) => {
		e.preventDefault();
		const value = email.trim();

		if (!value) {
			setError("Ingresa tu correo electrónico.");
			return;
		}
		if (!basicEmailRegex.test(value)) {
			setError("El formato del correo no es válido.");
			return;
		}

		setLoading(true);
		setError(null);
		setSuccess(false);
		try {
			if (onSubmitEmail) {
				await onSubmitEmail(value);
			} else {
				// Comportamiento por defecto si no se provee callback.
				// Aquí podríamos intentar una llamada directa si se configuró la variable de entorno
				// pero preferimos forzar el uso explícito para mantener separación de responsabilidades.
				// eslint-disable-next-line no-console
				console.log("[RegisterForm] Falta prop onSubmitEmail. Email capturado:", value);
			}
			setSuccess(true);
		} catch (err) {
			// eslint-disable-next-line no-console
			console.error(err);
			const friendly = err instanceof Error ? err.message : "Ocurrió un error al enviar. Intenta nuevamente.";
			setError(friendly || "Ocurrió un error al enviar. Intenta nuevamente.");
		} finally {
			setLoading(false);
		}
	}, [email, onSubmitEmail]);

	return (
		<form onSubmit={handleSubmit} noValidate className={className} style={styles.form}>
			<div style={styles.fieldGroup}>
				<label htmlFor="email" style={styles.label}>Correo electrónico</label>
				<input
					id="email"
					name="email"
					type="email"
					inputMode="email"
					autoComplete="email"
					placeholder={placeholder ?? "tu@correo.com"}
					value={email}
					onChange={handleChange}
					required
					aria-invalid={!!error}
					aria-describedby={error ? "email-error" : undefined}
					style={{
						...styles.input,
						borderColor: error ? "#dc2626" : "#d1d5db",
						outlineColor: error ? "#dc2626" : "#2563eb",
					}}
				/>
				{error && (
					<div id="email-error" role="alert" style={styles.error}>
						{error}
					</div>
				)}
			</div>

					<button
						type="submit"
						disabled={loading || !isValidEmail}
						style={{
							...styles.button,
							opacity: (loading || !isValidEmail) ? 0.6 : 1,
							cursor: (loading || !isValidEmail) ? "not-allowed" : "pointer",
						}}
					>
				{loading ? "Enviando…" : (buttonLabel ?? "Enviar")}
			</button>

			{success && (
				<p role="status" style={styles.success}>
					¡Listo! Revisa tu correo para continuar.
				</p>
			)}
		</form>
	);
}

const styles: Record<string, React.CSSProperties> = {
	form: {
		display: "grid",
		gap: 12,
		maxWidth: 420,
	},
	fieldGroup: {
		display: "grid",
		gap: 6,
	},
	label: {
		fontSize: 14,
		color: "#111827",
	},
	input: {
		padding: "10px 12px",
		borderRadius: 8,
		border: "1px solid #d1d5db",
		fontSize: 16,
	},
	button: {
		padding: "10px 14px",
		borderRadius: 8,
		border: "none",
		backgroundColor: "#2563eb",
		color: "white",
		fontWeight: 600,
			cursor: "pointer",
			transition: "opacity .15s ease-in-out",
			opacity: 1,
	},
	error: {
		color: "#dc2626",
		fontSize: 13,
	},
	success: {
		color: "#065f46",
		fontSize: 14,
	},
};

