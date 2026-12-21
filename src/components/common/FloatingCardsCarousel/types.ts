import type React from 'react';

export interface CardData {
  id: string;
  title: string;
  description: string;
  shortBenefit: string;
  icon?: React.ReactNode;
  linkTo: string;
  gradient?: string;
  callToActionText?: string;
  priceRange?: string;
  image?: string;
  features: string[];
}

export interface FloatingCardsCarouselProps {
  cards: CardData[];
  className?: string;
}
