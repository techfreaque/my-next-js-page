export type StyleType =
  | { style?: React.CSSProperties; className?: never }
  | {
      className?: string;
      style?: never;
    };
