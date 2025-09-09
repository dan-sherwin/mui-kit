import { Stack, StackProps } from "@mui/material";
import React, { ForwardedRef, Ref, RefObject, forwardRef, useCallback } from "react";

/**
 * Common props for VStack and HStack components.
 * Extends MUI StackProps while omitting the `direction` prop (set internally).
 *
 * Extras:
 * - ref: standard React ref to the root div (preferred)
 * - innerRef: deprecated alias for ref kept for backward compatibility
 * - gap: alias for `spacing`
 * - align: alias for `alignItems`
 * - justify: alias for `justifyContent`
 */
export interface StackersProps extends StackProps {
  /**
   * Deprecated: use the standard React ref instead.
   */
  innerRef?: RefObject<HTMLDivElement>;
  /** Alias for spacing (e.g., 0..n). Only used when `spacing` is not provided. */
  gap?: StackProps["spacing"];
  /** Alias for alignItems. Only used when `alignItems` is not provided. */
  align?: StackProps["alignItems"];
  /** Alias for justifyContent. Only used when `justifyContent` is not provided. */
  justify?: StackProps["justifyContent"];
}
/**
 * @deprecated Use StackersProps instead.
 */
export type MyStackProps = StackersProps;

function useMergedRef<T>(...refs: (Ref<T> | undefined)[]): (node: T | null) => void {
  // Supports function refs and object refs; ignores undefineds
  return useCallback((node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") {
        ref(node);
      } else {
        try {
          (ref as React.MutableRefObject<T | null>).current = node;
        } catch {
          // ignore
        }
      }
    }
  }, [refs]);
}

/**
 * VStack renders a vertical flex stack (flex-direction: column) using MUI's Stack.
 *
 * Convenience aliases:
 * - gap -> spacing (used if `spacing` not set)
 * - align -> alignItems (used if `alignItems` not set)
 * - justify -> justifyContent (used if `justifyContent` not set)
 *
 * Notes:
 * - Prefer using `ref` for DOM access. `innerRef` is deprecated and will be removed in a future major release.
 */
export const VStack = forwardRef<HTMLDivElement, StackersProps>(function VStack(
  props,
  ref: ForwardedRef<HTMLDivElement>
) {
  const { innerRef, gap, align, justify, spacing, alignItems, justifyContent, direction: _direction, ...rest } = props as StackersProps;
  const mergedRef = useMergedRef<HTMLDivElement>(ref, innerRef);

  return (
    <Stack
      direction="column"
      spacing={spacing ?? gap}
      alignItems={alignItems ?? align}
      justifyContent={justifyContent ?? justify}
      ref={mergedRef}
      {...rest}
    />
  );
});

/**
 * HStack renders a horizontal flex stack (flex-direction: row) using MUI's Stack.
 *
 * See VStack for convenience aliasing and ref notes.
 */
export const HStack = forwardRef<HTMLDivElement, StackersProps>(function HStack(
  props,
  ref: ForwardedRef<HTMLDivElement>
) {
  const { innerRef, gap, align, justify, spacing, alignItems, justifyContent, direction: _direction, ...rest } = props as StackersProps;
  const mergedRef = useMergedRef<HTMLDivElement>(ref, innerRef);

  return (
    <Stack
      direction="row"
      spacing={spacing ?? gap}
      alignItems={alignItems ?? align}
      justifyContent={justifyContent ?? justify}
      ref={mergedRef}
      {...rest}
    />
  );
});