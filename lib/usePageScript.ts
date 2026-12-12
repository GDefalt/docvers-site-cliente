'use client';

import { useEffect } from 'react';

/**
 * Executa o script de comportamento original de uma tela (modais, abas, filtros...) depois que o React montou o DOM.
 * - funções declaradas no topo do script ficam em `window` (os handlers JSX chamam `w().nomeDaFuncao()`);
 * - listeners e intervalos criados pelo script são removidos ao sair da página.
 * Estas telas ainda são protótipo: ao conectar a API, a lógica de cada uma deve virar estado/hooks do React.
 */
export function usePageScript(code: string) {
  useEffect(() => {
    const w = window as any;
    const lines = code.split('\n').filter((l) => l.trim());
    const base = Math.min(...lines.map((l) => l.length - l.trimStart().length));
    const names = Array.from(code.matchAll(new RegExp(`^ {${base}}(?:async\\s+)?function\\s+(\\w+)`, 'gm'))).map((m) => m[1]);

    const listeners: Array<[EventTarget, string, any, any]> = [];
    const intervals: number[] = [];
    const targets: EventTarget[] = [document, window];
    const originals = new Map<EventTarget, any>();
    for (const t of targets) {
      originals.set(t, t.addEventListener);
      (t as any).addEventListener = function (type: string, fn: any, opts?: any) {
        if (type === 'DOMContentLoaded') {
          setTimeout(() => fn.call(t, new Event(type)), 0);
          return;
        }
        listeners.push([t, type, fn, opts]);
        return originals.get(t).call(t, type, fn, opts);
      };
    }
    const origInterval = w.setInterval;
    w.setInterval = (...args: any[]) => {
      const id = origInterval.apply(window, args);
      intervals.push(id);
      return id;
    };

    try {
      new Function(`${code}\n;Object.assign(window,{${names.join(',')}});`)();
    } finally {
      for (const t of targets) delete (t as any).addEventListener; // volta ao método original do protótipo
      // intervalos futuros (criados por handlers) continuam rastreados enquanto a tela estiver montada
    }

    return () => {
      for (const [t, type, fn, opts] of listeners) t.removeEventListener(type, fn, opts);
      intervals.forEach((id) => clearInterval(id));
      w.setInterval = origInterval;
      names.forEach((n) => delete w[n]);
    };
  }, [code]);
}
