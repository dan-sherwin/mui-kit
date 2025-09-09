import { createContext, ReactNode, useContext, useState } from "react";
import { ITextPromptZeroValue, TextPrompt, TextPromptProps } from "./TextPrompt";
import { ConfirmPrompt, ConfirmPromptProps, ConfirmPromptZeroValue } from "./ConfirmPrompt";
import { Alert, AlertProps, AlertZeroValue } from "./Alert";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

/**
 * MuiPrompts is a React functional component that provides a context to manage and display
 * interactive modal prompts such as text inputs, confirmation dialogs, and alerts.
 * It acts as a centralized provider for handling user input and modal interactions
 * within a React application.
 *
 * @function MuiPrompts
 * @param {Object} props - Component properties.
 * @param {ReactNode} props.children - Child components to be wrapped with the prompt context.
 * @returns {JSX.Element} A JSX element containing the context provider and modal components.
 *
 * @description
 * This component provides three primary methods through the MuiPromptsContext:
 *
 * - `textPrompt`: Displays a modal with a text input and resolves the input value or rejects if dismissed.
 * - `confirmPrompt`: Displays a confirmation modal and resolves with a boolean indicating the user's decision.
 * - `alert`: Displays an alert modal. It does not return a value but executes optional close logic.
 *
 * These prompts are designed to be flexible and reusable, allowing for controlled interactions
 * with open and close states managed through React's state system.
 */
export const MuiPrompts = ({ children }: { children: ReactNode }) => {
  const [textPromptProps, setTextPromptProps] = useState<TextPromptProps>(ITextPromptZeroValue);
  const textPrompt = (props: Omit<TextPromptProps, "open" | "onClose">): Promise<string> => {
    return new Promise<string>((resolve, reject) => {
      setTextPromptProps({
        ...props,
        open: true,
        onClose: result => {
          setTextPromptProps(ITextPromptZeroValue);
          result ? resolve(result) : reject();
        }
      });
    });
  };

  const [confirmPromptProps, setConfirmPromptProps] = useState(ConfirmPromptZeroValue);
  const confirmPrompt = (props: Omit<ConfirmPromptProps, "onCancel" | "onSubmit" | "open">) => (new Promise<boolean>((resolve) => {
    setConfirmPromptProps({
      ...props,
      open: true,
      onCancel: () => {
        setConfirmPromptProps(ConfirmPromptZeroValue);
        resolve(false);
      },
      onSubmit: () => {
        setConfirmPromptProps(ConfirmPromptZeroValue);
        resolve(true);
      }
    });
  }));

  const [alertProps, setAlertProps] = useState(AlertZeroValue);
  const alert = (props: Omit<AlertProps, "open" | "onCancel" | "onSubmit">) => {
    setAlertProps({
      ...props,
      open: true,
      onCancel: () => {
        if (props.onClose) props.onClose();
        setAlertProps(AlertZeroValue);
      },
      onSubmit: () => {
        if (props.onClose) props.onClose();
        setAlertProps(AlertZeroValue);
      }
    });
  };

  return (<>
    <MuiPromptsContext.Provider value={{
      textPrompt,
      confirmPrompt,
      alert
    }}>
      {children}
    </MuiPromptsContext.Provider>
    <TextPrompt {...textPromptProps} />
    <ConfirmPrompt {...confirmPromptProps} />
    <Alert {...alertProps} />
  </>);
};

/**
 * Interface representing the context for Material-UI prompt dialogs.
 *
 * This context is used for managing and displaying various types of prompts, including text input prompts,
 * confirmation dialogs, and alert dialogs, and handling their respective user interactions.
 */
export interface IMuiPromptsContext {
  textPrompt: (props: Omit<TextPromptProps, "open" | "onClose">) => Promise<string>;
  confirmPrompt: (props: Omit<ConfirmPromptProps, "onCancel" | "onSubmit" | "open">) => Promise<boolean>;
  alert: (props: Omit<AlertProps, "open" | "onCancel" | "onSubmit">) => void;
}

/**
 * MuiPromptsContext is a React context used to provide and manage the state or actions
 * related to Material-UI prompts within a React application. This context allows for
 * seamless sharing and handling of prompt-related data across the component tree.
 *
 * It is strongly typed with the `IMuiPromptsContext` interface to ensure proper structure
 * and type safety for the context's value.
 *
 * This context is typically used alongside a provider to supply the required values
 * and/or functions to its consumers.
 */
export const MuiPromptsContext = createContext<IMuiPromptsContext>({} as IMuiPromptsContext);
/**
 * A custom hook that provides access to the MuiPrompts context.
 * This hook ensures that it is used within a valid MuiPrompts provider.
 *
 * @function
 * @throws {Error} If the hook is not used within a MuiPrompts context provider.
 * @returns {Object} The value of the MuiPrompts context.
 */
export const useMuiPrompts = () => {
  const context = useContext(MuiPromptsContext);
  if (context === undefined) throw new Error("useMuiPrompts must be within MuiPrompts");
  return context;
};











