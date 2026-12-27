'use client';

import { createContext, useContext } from 'react';
import type { Me } from './api';

export const SessaoContext = createContext<Me | null>(null);
export const useSessao = () => useContext(SessaoContext);
