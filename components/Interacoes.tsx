'use client';

import { useEffect } from 'react';
import { iniciarInteracoes } from '@/lib/interacoes';

/** Liga as interações da página uma única vez, depois que ela aparece no navegador. */
let iniciado = false;

export default function Interacoes() {
  useEffect(() => {
    if (iniciado) return;
    iniciado = true;
    (window as Window & { __interacoes?: boolean }).__interacoes = true;
    iniciarInteracoes();
  }, []);
  return null;
}
