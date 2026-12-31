"use client";

import { useEffect, useState } from "react";

interface CopyEmailProps {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
}

export function CopyEmail({
  email,
  copyLabel,
  copiedLabel,
  failedLabel,
}: CopyEmailProps) {
  const [result, setResult] = useState("");

  useEffect(() => {
    if (!result) return;

    const timer = setTimeout(() => setResult(""), 2200);

    return () => clearTimeout(timer);
  }, [result]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setResult(copiedLabel);
    } catch {
      // Contextos sem permissão de clipboard: o endereço segue visível e
      // selecionável, e o botão de escrever continua funcionando.
      setResult(failedLabel);
    }
  };

  return (
    <>
      <button className="button secondary" type="button" onClick={copy}>
        {result || copyLabel}
      </button>
      {/*
        A troca de rótulo do botão é visual. Sem uma região viva, quem usa
        leitor de tela aperta "Copiar" e não recebe retorno nenhum.
      */}
      <span aria-live="polite" className="sr-only" role="status">
        {result}
      </span>
    </>
  );
}

export default CopyEmail;
