import { ReactNode } from 'react';

export interface StepData {
  id: number;
  title: string;
  description: string;
  placeholderLabel?: string;
  image?: string;
  placeholderIcon?: ReactNode;
  buttonLabel?: string;
  buttonAction?: () => void;
  isExternalLink?: boolean;
}

export enum AppState {
  INTRO = 'INTRO',
  WIZARD = 'WIZARD',
  SUCCESS = 'SUCCESS'
}
