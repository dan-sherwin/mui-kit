import {Alert, Backdrop, CircularProgress, Snackbar} from "@mui/material";
import * as React from "react";
import {createContext, ReactNode, useContext, useState} from "react";

/**
 * A React component that provides a message handling context and UI for showing notifications.
 * It utilizes context to expose functions for displaying error, success, info, and warning messages,
 * as well as managing a busy state with a backdrop.
 *
 * The component wraps its children with a context provider and renders Material-UI Snackbars
 * to display messages of various severities. A backdrop is also included to indicate a busy state.
 *
 * @param {Object} props - The props for the Messages component.
 * @param {ReactNode} props.children - The child components that will have access to the message handling context.
 * @returns {JSX.Element} The rendered Messages component with the messaging UI and context.
 */
export const Messages = ({children}: { children: ReactNode }) => {
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
    const [infoMessage, setInfoMessage] = useState<string>("");
    const [warningMessage, setWarningMessage] = useState<string>("");
  const [busy, setBusy] = useState<boolean>(false);
  const duration = 5000;
  return (
    <>
      <MessagesContext.Provider
        value={{
          displayErrorMessage: setErrorMessage,
          displaySuccessMessage: setSuccessMessage,
          displayInfoMessage: setInfoMessage,
            displayWarningMessage: setWarningMessage,
          setBusy: setBusy,
        }}
      >
        <Snackbar
          open={errorMessage.length !== 0}
          autoHideDuration={duration}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          onClose={() => setErrorMessage("")}
        >
          <Alert severity="error" variant="filled">
            {errorMessage}
          </Alert>
        </Snackbar>
        <Snackbar
          open={successMessage.length !== 0}
          autoHideDuration={duration}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          onClose={() => setSuccessMessage("")}
        >
          <Alert severity="success" variant="filled">
            {successMessage}
          </Alert>
        </Snackbar>
          <Snackbar
              open={infoMessage.length !== 0}
              autoHideDuration={duration}
              anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
              }}
              onClose={() => setInfoMessage("")}
          >
              <Alert severity="info" variant="standard">
                  {infoMessage}
              </Alert>
          </Snackbar>
          <Snackbar
              open={warningMessage.length !== 0}
              autoHideDuration={duration}
              anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
              }}
              onClose={() => setWarningMessage("")}
          >
              <Alert severity="warning" variant="standard">
                  {warningMessage}
              </Alert>
          </Snackbar>
        {children}
        <Backdrop
          sx={{
            color: "#fff",
            zIndex: (theme) => theme.zIndex.drawer + 1,
          }}
          open={busy}
        >
          <CircularProgress color="inherit"  />
        </Backdrop>{" "}
      </MessagesContext.Provider>
    </>
  );
};

/**
 * The IMessagesContext interface defines a context structure for managing and displaying
 * various types of messages (error, success, info, warning) within a React application.
 * It also includes a mechanism to manage the busy state of the application or component.
 *
 * Interface Properties:
 * - displayErrorMessage: A dispatcher function to set and update the error message state.
 * - displaySuccessMessage: A dispatcher function to set and update the success message state.
 * - displayInfoMessage: A dispatcher function to set and update the informational message state.
 * - displayWarningMessage: A dispatcher function to set and update the warning message state.
 * - setBusy: A dispatcher function to set and update the busy/loading state.
 */
interface IMessagesContext {
    displayErrorMessage: React.Dispatch<React.SetStateAction<string>>;
    displaySuccessMessage: React.Dispatch<React.SetStateAction<string>>;
    displayInfoMessage: React.Dispatch<React.SetStateAction<string>>;
    displayWarningMessage: React.Dispatch<React.SetStateAction<string>>;
    setBusy: React.Dispatch<React.SetStateAction<boolean>>;
}

/**
 * MessagesContext is a React context used for managing and sharing
 * message-related state and functionality across a React component tree.
 * It provides access to the implementation of the IMessagesContext interface,
 * which defines the structure and behavior of the message-related state.
 */
export const MessagesContext = createContext<IMessagesContext>({} as IMessagesContext);
/**
 * A custom hook to access the MessagesContext. This hook provides access
 * to the context value for managing or utilizing messages within the application.
 * It ensures that the hook is used within a MessagesProvider context.
 *
 * @throws {Error} Throws an error if used outside of a MessagesProvider.
 * @returns {IMessagesContext} The context value for managing messages.
 */
export const useMessagesContext = (): IMessagesContext => {
    const context = useContext(MessagesContext);
    if (context === undefined) throw new Error("useMessagesContext must be within MessagesProvider");
    return context;
};

