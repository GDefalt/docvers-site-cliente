'use client';

import { useEffect, useState } from 'react';
import { listarPlanos, type Plano } from './api';

export function usePlanos() {
  const [planos, setPlanos] = useState<Plano[] | null>(null);
  const [erro, setErro] = useState('');
  useEffect(() => {
    listarPlanos().then(setPlanos, (e: Error) => setErro(e.message));
  }, []);
  return { planos, erro };
}
