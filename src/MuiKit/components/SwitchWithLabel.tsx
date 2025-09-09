import {FormControlLabel, Switch, SwitchProps} from "@mui/material";

/**
 * Represents the properties for a standard switch component.
 * Extends the properties of a `SwitchProps` type.
 *
 * @typedef {Object} StdSwitchProps
 * @property {string} label - The label associated with the switch component.
 */
type StdSwitchProps = SwitchProps & {
    label: string;
}
/**
 * A functional component that renders a labeled switch. Combines a Material-UI Switch
 * component with a FormControlLabel to provide a toggle switch alongside a label.
 *
 * @param {StdSwitchProps} props - The standard properties for the switch, including `label`
 *                                 used as the text for the FormControlLabel component
 *                                 and any additional props passed to the Switch.
 * @returns {JSX.Element} A JSX element containing a labeled toggle switch.
 */
export const SwitchWithLabel = (props: StdSwitchProps) => {
    return (<>
        <FormControlLabel
            control={<Switch {...props}/>}
            label={props.label}
        />
    </>);
}
