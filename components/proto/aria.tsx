"use client";

import type { ReactNode } from "react";
import { Button, ToggleButton } from "react-aria-components";

/**
 * Thin wrappers over React Aria's Button and ToggleButton (decision 0159). The behaviour — press on click,
 * Enter and Space, focus rings, disabled handling — comes from the toolkit; the classes and look are the
 * prototype's own. `onClick` is kept as the prop name so the call sites read as before.
 */
export function Btn({
  onClick,
  type = "button",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  isDisabled?: boolean;
  "aria-label"?: string;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
}) {
  return <Button type={type} {...rest} onPress={onClick} />;
}

export function Chip({
  onPress,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  isSelected?: boolean;
  onPress?: () => void;
  "aria-label"?: string;
}) {
  return <ToggleButton {...rest} onPress={onPress} />;
}
