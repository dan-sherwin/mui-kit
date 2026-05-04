import {ReactNode} from "react";
import {GlobalStyles} from "@mui/material";
import {Messages} from "./Messages";
import {MuiPrompts} from "./Prompts";

const muiKitGlobalStyles = {
    "@supports (-webkit-appearance: none)": {
        ".MuiOutlinedInput-notchedOutline legend": {
            visibility: "visible !important",
        },
    },
};

/**
 * MuiKit is a React functional component designed to compose and render its children elements
 * within a specific structure comprising `Messages` and `MuiPrompts` components.
 * It acts as a wrapper component that provides a contextual layout and functionality for its children.
 *
 * @param {Object} props - The component props.
 * @param {ReactNode} props.children - The child elements or components to be rendered within the `MuiKit` structure.
 * @returns {JSX.Element} A JSX element that wraps the children inside the `Messages` and `MuiPrompts` components.
 */
export const MuiKit = ({children}: { children: ReactNode }) => {
    return <>
        <GlobalStyles styles={muiKitGlobalStyles}/>
        <Messages>
            <MuiPrompts>
                {children}
            </MuiPrompts>
        </Messages>
    </>;
}
