import type { CSSProperties, ReactNode } from "react";

export interface GradientTextProps {
  children?: ReactNode;
  colors?: string[];
  animationSpeed?: number;
  variant?: "linear" | "flow" | "conic";
  angle?: number;
  direction?: "horizontal" | "vertical" | "diagonal";
  scale?: number;
  yoyo?: boolean;
  glow?: number;
  showBorder?: boolean;
  borderWidth?: number;
  pauseOnHover?: boolean;
  followPointer?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function GradientText(props: GradientTextProps): JSX.Element;
