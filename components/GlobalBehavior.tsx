'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Comportamento compartilhado do protótipo (equivale ao antigo assets/js/app.js):
 * - [data-soon]  -> aviso "tela fora do protótipo";
 * - [data-href]  -> navega (linhas de tabela, botões);
 * - form[data-next] -> avança para a próxima tela depois da validação nativa;
 * - links com href="#" não pulam para o topo;
 * - imagens com data-fallback trocam para a versão local quando a remota falha;
 * - abas controladas por hash (ex.: /legal#privacidade).
 */
function toast(msg: string) {
  let el = document.getElementById('dv-toast') as (HTMLDivElement & { _t?: number }) | null;
  if (!el) {
    el = document.createElement('div') as HTMLDivElement & { _t?: number };
    el.id = 'dv-toast';
    el.setAttribute('role', 'status');
    el.style.cssText =
      'position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(12px);background:#283044;color:#eef0ff;' +
      'padding:10px 16px;border-radius:10px;font:500 14px/20px Inter,system-ui,sans-serif;box-shadow:0 8px 24px rgba(19,27,46,.25);' +
      'opacity:0;transition:opacity .2s,transform .2s;z-index:99999;max-width:90vw;text-align:center;pointer-events:none';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  requestAnimationFrame(() => {
    el!.style.opacity = '1';
    el!.style.transform = 'translateX(-50%) translateY(0)';
  });
  clearTimeout(el._t);
  el._t = window.setTimeout(() => {
    el!.style.opacity = '0';
    el!.style.transform = 'translateX(-50%) translateY(12px)';
  }, 2200);
}

function applyFallback(img: HTMLImageElement) {
  const fb = img.dataset.fallback;
  if (fb && !img.src.endsWith(fb)) img.src = fb;
}

export default function GlobalBehavior() {
  const router = useRouter();

  useEffect(() => {
    (window as any).dvToast = toast;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const t = e.target as HTMLElement;

      if (t.closest('[data-soon]')) {
        e.preventDefault();
        toast('Esta tela ainda não faz parte do protótipo.');
        return;
      }

      const nav = t.closest('[data-href]') as HTMLElement | null;
      if (nav) {
        // um botão ou link interno sem destino próprio (ex.: menu "⋮" de uma linha) não dispara a navegação da linha
        const inner = t.closest('a,button,input,select,textarea,label');
        const innerOwns = inner && inner !== nav && !inner.hasAttribute('data-href');
        if (!innerOwns) {
          e.preventDefault();
          router.push(nav.getAttribute('data-href')!);
          return;
        }
      }

      if (t.closest('a[href="#"]')) e.preventDefault();
    };

    const onSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement;
      const next = form.getAttribute && form.getAttribute('data-next');
      if (!next || e.defaultPrevented) return;
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      router.push(next);
    };

    const onImgError = (e: Event) => {
      const el = e.target as HTMLElement;
      if (el instanceof HTMLImageElement) applyFallback(el);
    };

    const applyHash = () => {
      const hash = window.location.hash.replace('#', '');
      const w = window as any;
      if (hash && typeof w.switchTab === 'function' && ['termos', 'privacidade', 'cookies'].includes(hash)) w.switchTab(hash);
    };

    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    document.addEventListener('error', onImgError, true);
    window.addEventListener('hashchange', applyHash);

    // imagens que já falharam antes da hidratação
    document.querySelectorAll<HTMLImageElement>('img[data-fallback]').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) applyFallback(img);
    });
    const id = window.setTimeout(applyHash, 0);

    return () => {
      clearTimeout(id);
      document.removeEventListener('click', onClick);
      document.removeEventListener('submit', onSubmit);
      document.removeEventListener('error', onImgError, true);
      window.removeEventListener('hashchange', applyHash);
    };
  }, [router]);

  return null;
}
