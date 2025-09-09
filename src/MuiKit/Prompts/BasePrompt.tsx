import {JSX, PropsWithChildren } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";

import { VStack } from "../components/Stackers";

/**
 * Represents the properties for the BasePrompt component.
 * This interface is used to define the shape of props required for a prompt component.
 * The component is typically used for modals or user prompts, providing customizable options for display and behavior.
 *
 * Extends:
 * - PropsWithChildren: Enables the use of child components with this interface.
 *
 * Properties:
 * - open: Indicates whether the prompt is visible or not.
 * - onCancel: Function triggered when the cancel action is invoked.
 * - onSubmit: Function triggered when the submit action is invoked.
 * - submitButtonDisabled: Indicates whether the submit button should be disabled.
 * - title: The title text displayed in the prompt.
 * - message: The message text or JSX element displayed in the prompt.
 * - buttonText (optional): Custom text for the primary submit button. Defaults to a standard value if not provided.
 * - buttonColor (optional): Color theme for the submit button. Can be one of "primary", "secondary", "error", "info", "success", or "warning".
 * - cancelButtonText (optional): Custom text for the cancel button. Defaults to a standard value if not provided.
 * - cancelButtonColor (optional): Color theme for the cancel button. Can be one of "primary", "secondary", "error", "info", "success", or "warning".
 * - hideCancelButton (optional): Determines whether the cancel button should be hidden. Defaults to false.
 */
export interface BasePromptProps extends PropsWithChildren {
  open: boolean,
  onCancel: () => void,
  onSubmit: () => void,
  submitButtonDisabled: boolean,
  title: string,
  message: string | JSX.Element,
  buttonText?: string,
  cancelButtonText?: string,
  hideCancelButton?: boolean,
  buttonColor?: "primary" | "secondary" | "error" | "info" | "success" | "warning",
  cancelButtonColor?: "primary" | "secondary" | "error" | "info" | "success" | "warning",
  titleTextColor?: "primary" | "secondary" | "error" | "info" | "success" | "warning",
}

/**
 * BasePromptZeroValue is a default configuration object for the BasePromptProps type.
 * This object defines the initial state and behavior for a prompt component.
 *
 * Properties:
 * - `open` (boolean): Indicates whether the prompt is visible or not. Default is false.
 * - `onCancel` (function): A callback function executed when the prompt is canceled. Default is a no-op function.
 * - `onSubmit` (function): A callback function executed when the prompt is submitted. Default is a no-op function.
 * - `submitButtonDisabled` (boolean): Determines if the submit button is disabled. Default is false.
 * - `title` (string): The title text displayed in the prompt. Default is an empty string.
 * - `message` (string): The message text displayed in the prompt. Default is an empty string.
 */
export const BasePromptZeroValue: BasePromptProps = {
  open: false,
  onCancel: () => null,
  onSubmit: () => null,
  submitButtonDisabled: false,
  title: "",
  message: ""
};

/**
 * A functional React component that renders a customizable dialog prompt for user interactions.
 *
 * @param {BasePromptProps} props - The properties object.
 * @param {boolean} props.open - Determines whether the dialog is open or closed.
 * @param {() => void} props.onCancel - The callback function triggered when the cancel button is clicked or the dialog is closed.
 * @param {() => void} props.onSubmit - The callback function triggered when the submit button is clicked.
 * @param {string | React.ReactNode} props.title - The title displayed at the top of the dialog.
 * @param {string | React.ReactNode} props.message - The message or content displayed inside the dialog. Can be a string or a React node.
 * @param {boolean} [props.submitButtonDisabled] - Optional flag to disable the submit button.
 * @param {string} [props.buttonText] - Optional text for the submit button. Defaults to "Submit".
 * @param {string} [props.buttonColor] - Optional color for the submit button. Defaults to "primary".
 * @param {boolean} [props.hideCancelButton] - Optional flag to hide the cancel button.
 * @param {string} [props.cancelButtonText] - Optional text for the cancel button. Defaults to "Cancel".
 * @param {string} [props.cancelButtonColor] - Optional color for the cancel button. Defaults to "primary".
 * @param {React.ReactNode} [props.children] - Optional React elements or components to be displayed within the dialog content.
 * @returns {JSX.Element} JSX rendering of the dialog component.
 */
export const BasePrompt = (props: BasePromptProps) => {
  return (<>
    <Dialog open={props.open} onClose={() => {
      props.onCancel();
    }}>
      <DialogTitle color={props.titleTextColor??"primary"}>{props.title}</DialogTitle>
      <DialogContent>
        <VStack gap={3} alignItems="left">
          {typeof props.message == "string" ?
            <DialogContentText>{props.message}</DialogContentText>
            :
            props.message
          }
          {props.children}
        </VStack>
      </DialogContent>
      <DialogActions sx={{ flexDirection: "row", justifyContent: "flex-end", padding: "0px 25px", paddingTop: 1, paddingBottom: 2 }}>
        {!props.hideCancelButton &&
            <Button color={props.cancelButtonColor ?? "primary"} onClick={() => {
              props.onCancel();
            }}>{props.cancelButtonText ?? "Cancel"}</Button>
        }
        <Button color={props.buttonColor ?? "primary"} disabled={props.submitButtonDisabled} onClick={() => {
          props.onSubmit();
        }}>{props.buttonText ?? "Submit"}</Button>
      </DialogActions>
    </Dialog>
  </>);
};
