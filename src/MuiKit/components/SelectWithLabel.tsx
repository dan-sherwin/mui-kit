import {FormControl, InputLabel, Select, SelectProps, SxProps, Theme} from "@mui/material";

/**
 * Represents the properties for a standard select component, extending the base `SelectProps` type.
 *
 * @template T - The type of the value in the select component.
 *
 * @typedef {object} StdSelectProps
 *
 * @property {number | string} [width] - Specifies the width of the select component. Can be set as a numeric value or a string.
 */
type StdSelectProps<T> = SelectProps<T> & {
    width?: number | string;
};

/**
 * A reusable React functional component that wraps a Material-UI Select component with an associated label.
 * It applies custom styling and allows dynamic properties and children to be passed through.
 *
 * @template T The type of the options or value being processed by the Select component.
 * @param {StdSelectProps<T>} props Props to configure the SelectWithLabel component, including options for the Select and additional properties.
 *   - `label`: The label text to be displayed above the input field.
 *   - `width`: Optional custom width for the component; default is "100%".
 *   - `children`: The child elements for the Select, typically menu items or other selectable options.
 * @returns {JSX.Element} A form control wrapped with an input label and a select component.
 */
export const SelectWithLabel = <T,>(props: StdSelectProps<T>) => {
    const sx:SxProps<Theme> = () =>({
        width: (props.width ?? "100%"),
    });
    return (<>
        <FormControl>
            <InputLabel
                id="tickler-notify-label"
                sx={{
                    "&.MuiInputLabel-shrink": {
                        top: 0,
                        transform: "translate(12px, 7px) scale(0.75)",
                    },
                }}
            >{props.label}</InputLabel>
            <Select
                variant="filled"
                {...props}
                sx={sx}
            >
                {props.children}
            </Select>
        </FormControl>

    </>);
}
