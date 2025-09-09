import { BasePrompt, BasePromptProps } from "./BasePrompt";
import {useEffect, useState} from "react";
import {TextField} from "@mui/material";

/**
 * Interface representing the properties for a text prompt component.
 * Extends the `BasePromptProps` interface while omitting certain properties.
 * Allows customization of the prompt's label, initial value, and close behavior.
 *
 * Properties:
 * - `fieldLabel` (optional): Label for the text input field in the prompt.
 * - `initialValue` (optional): The default text value to be displayed in the input field.
 * - `onClose`: Callback function triggered when the prompt is closed. The function receives
 *   the input value entered by the user, or `undefined` if the prompt is dismissed without input.
 */
export interface TextPromptProps extends Omit<BasePromptProps, "children" | "submitButtonDisabled" | "onSubmit" | "onCancel"> {
  fieldLabel?: string
  initialValue?: string,
  onClose: (value: string | undefined) => void
}

/**
 * Represents the default configuration for a text prompt component with all properties set to their initial values.
 *
 * @typedef {Object} TextPromptProps
 * @property {string} message - The message displayed within the text prompt.
 * @property {string} title - The title of the text prompt window.
 * @property {function} onClose - The callback function executed when the text prompt is closed.
 * @property {boolean} open - A flag indicating whether the text prompt is currently open or not.
 *
 * @constant {TextPromptProps} ITextPromptZeroValue
 */
export const ITextPromptZeroValue: TextPromptProps = {
  message: "",
  title: "",
  onClose: () => {
  },
  open: false
};
/**
 * Renders a prompt dialog containing a text input field.
 * The component allows users to submit or cancel their input.
 *
 * @function TextPrompt
 * @param {TextPromptProps} props - The properties passed to the component.
 * @property {boolean} props.open - Determines whether the prompt dialog is open or closed.
 * @property {string} [props.initialValue] - The initial text value to populate the input field.
 * @property {Function} props.onClose - Callback function invoked when the dialog is closed, either by submitting or canceling. The submitted value (trimmed) or undefined is passed as an argument.
 * @property {string} props.title - The title displayed at the top of the prompt dialog.
 * @property {string} props.message - The message displayed below the title.
 * @property {string} [props.fieldLabel] - The label for the text input field.
 * @property {string} [props.buttonText] - The text displayed on the submit button.
 * @property {string} [props.cancelButtonText] - The text displayed on the cancel button.
 * @returns {JSX.Element} The rendered prompt dialog component.
 */
export const TextPrompt = (props: TextPromptProps) => {
  const [value, setValue] = useState(props.initialValue ?? "");
  useEffect(() => {
    setValue(props.initialValue ?? "");
  }, [props.open]);
  return (<>
    <BasePrompt
      open={props.open}
      onCancel={() => {
        props.onClose(undefined);
      }}
      onSubmit={() => {
        props.onClose(value.trim());
      }}
      submitButtonDisabled={value.trim() == ""}
      title={props.title}
      message={props.message}
      buttonText={props.buttonText}
      cancelButtonText={props.cancelButtonText}
      hideCancelButton={props.hideCancelButton}
      buttonColor={props.buttonColor}
      cancelButtonColor={props.cancelButtonColor}
      titleTextColor={props.titleTextColor}
    >
      <TextField
        fullWidth
        label={props.fieldLabel}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        autoFocus
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            props.onClose(value.trim());
          }
        }}
      />
    </BasePrompt>
  </>);
};

