import { useState } from "react";
import { useRecoverySession } from "../hooks/useRecoverySession";
import { resetPassword } from "../services/resetPasswordService";

export default function ResetPasswordPage() {
  const { loading, invalid } = useRecoverySession();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (loading) {
    return <p className="status">Verificando link...</p>;
  }

  if (invalid) {
    return <p className="status error">Link inválido ou expirado.</p>;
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
    return (
      <main className="page">
        <div className="card">
          <p className="status success">
            Senha redefinida com sucesso.  
            Volte para o aplicativo.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <form className="card" onSubmit={handleSubmit}>
        <h1>Redefinir senha</h1>

        <div className="field">
          <label htmlFor="password">Nova senha</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="confirm">Confirmar senha</label>
          <input
            id="confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>

        {error && <p className="error-text">{error}</p>}

        <button type="submit">Salvar nova senha</button>
      </form>
    </main>
  );
}
