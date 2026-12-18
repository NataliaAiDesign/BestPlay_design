/** BestPlay design system: the website's preview helpers (bundle.js: Copy, Demo) and the Popup (popup.js). The cash out is Figma's
 *  First cash out/Sheet and the app's FirstCashSheet (app/src/screens/first-cash-ui.js, app/first-cash.css).
 *  bundle.js and popup.js are plain scripts (not modules): load React 18 first, then they add
 *  every component to `window.Cashout`. */
import type { ReactNode } from "react";

/* ---------- popup.js ---------- */
export interface PopupProps {
  size?: "compact" | "standard" | "hero";
  /** "dark" sets a dark card with white text (default background: the overlay token). */
  card?: "light" | "dark";
  /** Card background, e.g. a gradient. */
  bg?: string;
  /** Header background. */
  headBg?: string;
  head?: ReactNode;
  curve?: boolean;
  eyebrow?: string;
  /** Art that pokes out above the card. */
  over?: ReactNode;
  title?: string;
  text?: string;
  amount?: string;
  action?: string;
  tone?: "claim" | "offer";
  /** Adds the Watch ad tag to the button. */
  ad?: boolean;
  dismiss?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  className?: string;
  children?: ReactNode;
}

type C<P> = (props: P) => JSX.Element;
export interface CashoutComponents {
  /** art: the pictures the Components page's demos put in a pop-up (pile, the Hero demo's coin pile). */
  Popup: C<PopupProps> & { art: { pile: string } };
  AdTag: C<{}>;
  /** Docs helpers. */
  Copy: C<{ label?: string; code: string; inline?: boolean }>;
  Demo: C<{ caption?: string; children?: ReactNode }>;
}

declare global {
  interface Window { Cashout: CashoutComponents; }
}
