"use client";

import type { ThemeProviderProps } from "next-themes";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export interface ProvidersProps {
  children: React.ReactNode;
  themeProps?: ThemeProviderProps;
}

/**
 * O next-themes renderiza um <script> inline que aplica o tema antes da
 * pintura. Ele só serve no HTML do servidor: quando o React cria o mesmo
 * <script> no navegador (ao trocar de idioma o layout remonta), ele nunca
 * executa, e o React 19 avisa no console. Com `text/plain` no cliente o
 * elemento vira bloco de dados e o aviso some; no servidor continua
 * `text/javascript` e roda normalmente. A diferença de atributo na hidratação
 * não gera aviso porque o next-themes já marca o script com
 * `suppressHydrationWarning`.
 */
const themeScriptProps = {
  type: typeof window === "undefined" ? "text/javascript" : "text/plain",
};

export function Providers({ children, themeProps }: ProvidersProps) {
  return (
    <NextThemesProvider scriptProps={themeScriptProps} {...themeProps}>
      {children}
    </NextThemesProvider>
  );
}
