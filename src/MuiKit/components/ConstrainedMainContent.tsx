import {PropsWithChildren, RefObject, useEffect, useRef, useState} from "react";
import Typography from "@mui/material/Typography";
import {VStack} from "./Stackers";

/**
 * Interface representing the properties for a constrained main content component.
 * Extends PropsWithChildren to include React children.
 *
 * Properties:
 * - `className` (optional): A custom CSS class applied to the root container for styling.
 * - `padding` (optional): Numeric value defining the amount of padding in pixels for the content.
 * - `minWidth` (optional): Numeric value specifying the minimum width in pixels for the content.
 * - `maxWidth` (optional): Numeric value specifying the maximum width in pixels for the content.
 */
export interface ConstrainedMainContentProps extends PropsWithChildren {
    className?: string;
    padding?: number;
    minWidth?: number;
    maxWidth?: number;
}


/**
 * ConstrainedMainContent is a functional React component that creates a vertically
 * stacked container with defined width constraints and automatic padding. It allows
 * for dynamic adjustment to its size based on the dimensions of its containing element.
 *
 * The component displays its width and height dynamically on the top-right corner
 * of the container.
 *
 * @param {Object} props - The properties passed to the component.
 * @param {React.ReactNode} props.children - The content to be rendered inside the container.
 * @param {string} [props.className] - An optional class name for styling the component.
 * @param {number} [props.padding=0] - The padding to apply to the container in pixels.
 * @param {number} [props.minWidth=1024] - The minimum width of the container in pixels.
 * @param {number} [props.maxWidth=1600] - The maximum width of the container in pixels.
 *
 * @returns {React.ReactElement} - A vertically stacked container with constrained widths and padding.
 */
export const ConstrainedMainContent = ({
                                           children,
                                           className,
                                           padding = 0,
                                           minWidth = 1024,
                                           maxWidth = 1600,
                                       }: ConstrainedMainContentProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const {width, height} = useContainerDimensions(ref);
    return (<>
        <VStack
            position="relative"
            minWidth={minWidth}
            maxWidth={maxWidth}
            width="100%"
            overflow="auto"
            className={className}
            innerRef={ref}
            sx={{
                padding: padding,
            }}
        >
            {children}
            <Typography
                sx={{
                    position: "absolute",
                    right: 0,
                    top: -4,
                }}
            >{width + "x" + height}</Typography>
        </VStack>
    </>);
};

/**
 * Calculates and returns the dimensions (width and height) of a given container element.
 *
 * This hook tracks the dimensions of the container referenced by `myRef` and updates its state
 * whenever the window is resized. Initial dimensions are calculated when the hook is first executed.
 *
 * @param {RefObject<HTMLDivElement | null>} myRef A React ref object pointing to the container element.
 * @returns {{ width: number, height: number }} An object containing the width and height of the container.
 */
export const useContainerDimensions = (myRef: RefObject<HTMLDivElement | null>) => {
    const [dimensions, setDimensions] = useState({width: 0, height: 0})

    useEffect(() => {
        const getDimensions = () => ({
            width: myRef.current?.offsetWidth ?? 0,
            height: myRef.current?.offsetHeight ?? 0
        })

        const handleResize = () => {
            setDimensions(getDimensions())
        }

        if (myRef.current) {
            setDimensions(getDimensions())
        }

        window.addEventListener("resize", handleResize)

        return () => {
            window.removeEventListener("resize", handleResize)
        }
    }, [myRef])

    return dimensions;
};
