import { useState } from "react";
import { useRecoverySession } from "../hooks/useRecoverySession";
import { resetPassword } from "../services/resetPasswordService";

export default function ResetPasswordPage() {
  const { loading, invalid } = useRecoverySession();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (loading) return <p>Verificando link...</p>;

  if (invalid) {
    return <p>Link inválido ou expirado. Solicite um novo.</p>;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Senha deve ter no mínimo 6 caracteres");
      return;
    }

    if (password !== confirm) {
      setError("As senhas não coincidem");
      return;
    }

    const { error } = await resetPassword(password);

    if (error) {
      setError("Erro ao redefinir senha");
      return;
    }

    setSuccess(true);
  }

  if (success) {
    return <p>Senha redefinida com sucesso. Volte ao app.</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Redefinir senha</h1>

      <input
        type="password"
        placeholder="Nova senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirmar senha"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      {error && <p>{error}</p>}

      <button type="submit">Salvar nova senha</button>
    </form>
  );
}
