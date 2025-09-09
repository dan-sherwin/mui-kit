import { BasePrompt, BasePromptProps, BasePromptZeroValue } from "./BasePrompt";

/**
 * Represents the properties used for a confirmation prompt component.
 * This type is derived from the `BasePromptProps` type, with certain properties omitted.
 *
 * The following properties are excluded from `BasePromptProps`:
 * - `submitButtonDisabled` - This property is removed to prevent disabling the submit button in this type.
 * - `children` - This property is excluded as the confirmation prompt does not utilize custom children.
 *
 * This type is intended to provide a simplified and specific structure for confirmation prompts.
 */
export type ConfirmPromptProps = Omit<BasePromptProps, "submitButtonDisabled" | "children">

/**
 * Represents the default configuration value for a confirmation prompt component.
 *
 * ConfirmPromptZeroValue consolidates the base prompt properties into
 * a specific implementation for use within a confirmation prompt. It is assigned
 * the default value defined in BasePromptZeroValue.
 *
 * This variable is typically used as a fallback or initial value when initializing
 * or resetting confirmation prompt-related components in the application.
 *
 * @type {ConfirmPromptProps}
 */
export const ConfirmPromptZeroValue: ConfirmPromptProps = BasePromptZeroValue;
/**
 * ConfirmPrompt is a React functional component designed to render a confirmation dialog.
 * This component utilizes the `BasePrompt` component as its base structure and accepts
 * additional properties through the `props` parameter.
 *
 * The `submitButtonDisabled` property of `BasePrompt` is set to `false` by default
 * to ensure the submit button is enabled.
 *
 * @param {ConfirmPromptProps} props - The properties passed to the ConfirmPrompt component.
 * These properties are spread onto the underlying BasePrompt component.
 *
 * @returns {JSX.Element} A rendered confirmation prompt.
 */
export const ConfirmPrompt = (props: ConfirmPromptProps) => {
  return (<>
    <BasePrompt
      submitButtonDisabled={false}
      {...props}
    >
    </BasePrompt>
  </>);
};
