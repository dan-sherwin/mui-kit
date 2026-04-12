import {IconButton, InputAdornment, TextField, TextFieldProps} from "@mui/material";
import {Visibility, VisibilityOff} from "@mui/icons-material";
import {Dispatch, ForwardedRef, forwardRef, SetStateAction, useState} from "react";

/**
 * Properties for the PasswordTextField component.
 *
 * This interface extends `StandardTextFieldProps` and provides additional properties specific to password input fields.
 *
 * @property passwordState A state tuple where the first element is the current password string,
 * and the second element is a dispatch function to update the password state.
 *
 * @property passwordError Optional property to specify an error message related to the password input.
 * If undefined, no error is displayed.
 *
 * @property onEnterCallback Optional callback function to be executed when the Enter key is pressed while the text field is focused.
 *
 * @property label Optional label for the password text field. If not specified, no label is displayed.
 *
 * @property name Optional name attribute for the password text field. Useful for form identification purposes.
 */
export type PasswordTextFieldProps = Omit<TextFieldProps, "value" | "onChange" | "error" | "helperText" | "type"> & {
    passwordState: [string, Dispatch<SetStateAction<string>>];
    passwordError?: string | undefined;
    onEnterCallback?: ()=>void;
    label?: string;
    name?: string;
};

/**
 * PasswordTextField is a password input field component with an option to toggle password visibility.
 *
 * This component uses a controlled state for password input and handles user interactions such as toggling
 * visibility and responding to the "Enter" key press event.
 *
 * Props:
 * @param {PasswordTextFieldProps} props - Properties to customize the behavior and appearance of the component.
 * @param {React.ForwardedRef<HTMLDivElement>} ref - A reference to the HTML container element.
 *
 * Features:
 * - Controlled input using `passwordState` for managing the password value.
 * - Displays a visibility toggle with an associated icon (eye/eye-off).
 * - Handles on-change and on-keydown events, including executing a callback when the "Enter" key is pressed.
 * - Supports dynamically provided properties like `label`, `name`, and others.
 * - Optionally provides error state and helper text (via `passwordError`) for validation feedback.
 *
 * Designed as a wrapper around Material-UI's TextField component with additional password-specific features.
 */
export const PasswordTextField = forwardRef((props:PasswordTextFieldProps, ref:ForwardedRef<HTMLInputElement>)=>{
    const [showPassword, setShowPassword] = useState(false);
    const {passwordState, passwordError, onEnterCallback, label, name, slotProps, ...rest} = props;
    return (<>
        <TextField
            inputRef={ref}
            fullWidth
            id={name??"password"}
            name={name??"password"}
            label={label??"Password"}
            type={showPassword ? "text" : "password"}
            onChange={(e) => {
                passwordState[1](e.target.value);
            }}
            onKeyDown={(e) => {
                if (e.key === "Enter") {
                    if(onEnterCallback) {
                        onEnterCallback();
                    }
                }
            }}
            error={(passwordError?.length ?? 0) !== 0}
            helperText={passwordError}
            slotProps={{
                ...slotProps,
                input: {
                    ...(typeof slotProps?.input === "object" ? slotProps.input : {}),
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                aria-label="toggle password visibility"
                                onClick={() => {
                                    setShowPassword(!showPassword);
                                }}
                                onMouseDown={(event) => {
                                    event.preventDefault();
                                }}
                                edge="end"
                            >
                                {showPassword ? <VisibilityOff/> : <Visibility/>}
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
            {...rest}/>
    </>)
})
