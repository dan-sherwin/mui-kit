import { Stack, StackProps, Theme } from "@mui/material";
import { SystemProps, unstable_extendSxProp } from "@mui/system";
import React, { ForwardedRef, Ref, RefObject, forwardRef, useCallback } from "react";

type StackCompatSystemProps = Omit<SystemProps<Theme>, "color">;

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
export interface StackersProps extends StackProps, StackCompatSystemProps {
  /**
   * Deprecated: use the standard React ref instead.
   */
  innerRef?: RefObject<HTMLDivElement | null>;
  /** Alias for spacing (e.g., 0..n). Only used when `spacing` is not provided. */
  gap?: StackProps["spacing"];
  /** Alias for alignItems. Only used when `alignItems` is not provided. */
  align?: StackCompatSystemProps["alignItems"];
  /** Alias for justifyContent. Only used when `justifyContent` is not provided. */
  justify?: StackCompatSystemProps["justifyContent"];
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
  const stackProps = unstable_extendSxProp({
    ...rest,
    alignItems: alignItems ?? align,
    justifyContent: justifyContent ?? justify,
  });

  return (
    <Stack
      direction="column"
      spacing={spacing ?? gap}
      ref={mergedRef}
      {...stackProps}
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
  const stackProps = unstable_extendSxProp({
    ...rest,
    alignItems: alignItems ?? align,
    justifyContent: justifyContent ?? justify,
  });

  return (
    <Stack
      direction="row"
      spacing={spacing ?? gap}
      ref={mergedRef}
      {...stackProps}
    />
  );
});
