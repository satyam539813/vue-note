// src/types.ts

export interface ColorOption {
  name: string;
  bg: string;
  text: string;
  border: string;
}

export interface Card {
  id: string;
  text: string;
  date: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: ColorOption;
  zIndex: number;
}
