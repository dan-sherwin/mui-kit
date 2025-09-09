import { BasePrompt, BasePromptProps } from "./BasePrompt";

/**
 * Represents the properties for the Alert component.
 * Extends `BasePromptProps` but omits specific properties such as `children`,
 * `hideCancelButton`, `submitButtonDisabled`, and `cancelButtonText`.
 *
 * @interface AlertProps
 * @extends Omit<BasePromptProps, 'children' | 'hideCancelButton' | 'submitButtonDisabled' | 'cancelButtonText'>
 *
 * @property {() => void} [onClose] - Optional callback function that gets executed when the alert is closed.
 */
export interface AlertProps extends Omit<BasePromptProps, "children" | "hideCancelButton" | "submitButtonDisabled" | "cancelButtonText"> {
  onClose?: () => void;
}

/**
 * AlertZeroValue is a constant object of type AlertProps.
 * It initializes default properties for an alert component.
 *
 * Properties:
 * - message: A string representing the alert message. Defaults to an empty string.
 * - title: A string representing the alert title. Defaults to an empty string.
 * - open: A boolean indicating whether the alert is open. Defaults to false.
 * - onCancel: A callback function executed when the alert cancel action is triggered. Defaults to an empty function.
 * - onSubmit: A callback function executed when the alert submit action is triggered. Defaults to an empty function.
 */
export const AlertZeroValue: AlertProps = {
  message: "", title: "", open: false, onCancel: () => null, onSubmit: () => null
};

/**
 * A stateless functional component that renders an alert prompt to the user.
 *
 * @param {AlertProps} props - The properties passed to the Alert component.
 * These may include configuration for the prompt such as button states,
 * visibility, and other details inherited from the BasePrompt component.
 *
 * @returns {React.Element} Returns a JSX element that wraps the BasePrompt
 * component with additional configurations specific to the alert behavior.
 */
export const Alert = (props: AlertProps) => {
  return (<>
    <BasePrompt
      submitButtonDisabled={false}
      hideCancelButton={true}
      cancelButtonText=""
      {...props}
    >
    </BasePrompt>
  </>);
};
