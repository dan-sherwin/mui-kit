# Mui Kit
<!-- TOC -->
* [Mui Kit](#mui-kit)
  * [Messages](#messages)
  * [MessagesContext](#messagescontext)
  * [useMessagesContext](#usemessagescontext)
  * [MuiKit](#muikit)
  * [AlertZeroValue](#alertzerovalue)
  * [Alert](#alert)
    * [Props](#props)
  * [BasePromptZeroValue](#basepromptzerovalue)
  * [BasePrompt](#baseprompt)
    * [Props](#props-1)
  * [ConfirmPromptZeroValue](#confirmpromptzerovalue)
  * [ConfirmPrompt](#confirmprompt)
    * [Props](#props-2)
  * [MuiPrompts](#muiprompts)
  * [MuiPromptsContext](#muipromptscontext)
  * [useMuiPrompts](#usemuiprompts)
  * [TextPrompt](#textprompt)
    * [Props](#props-3)
  * [ConstrainedMainContent](#constrainedmaincontent)
    * [Props](#props-4)
  * [useContainerDimensions](#usecontainerdimensions)
    * [Props](#props-5)
  * [PasswordTextField](#passwordtextfield)
    * [Props](#props-6)
  * [SelectWithLabel](#selectwithlabel)
    * [Props](#props-7)
  * [VStack](#vstack)
    * [Props](#props-8)
  * [HStack](#hstack)
    * [Props](#props-9)
  * [SwitchWithLabel](#switchwithlabel)
    * [Props](#props-10)
<!-- TOC -->
## Messages

A React component that provides a message handling context and UI for showing notifications.
It utilizes context to expose functions for displaying error, success, info, and warning messages,
as well as managing a busy state with a backdrop.

The component wraps its children with a context provider and renders Material-UI Snackbars
to display messages of various severities. A backdrop is also included to indicate a busy state.

## MessagesContext

MessagesContext is a React context used for managing and sharing
message-related state and functionality across a React component tree.
It provides access to the implementation of the IMessagesContext interface,
which defines the structure and behavior of the message-related state.

## useMessagesContext

`useMessagesContext()` is a React hook that grants access to the `MessagesContext` value. It should be used within a `Messages` provider, and allows consumers to easily trigger notifications and control loading indicators.

## MuiKit

MuiKit is a React functional component designed to compose and render its children elements
within a specific structure comprising `Messages` and `MuiPrompts` components.
It acts as a wrapper component that provides a contextual layout and functionality for its children.

## AlertZeroValue

AlertZeroValue is a constant object of type AlertProps.
It initializes default properties for an alert component.

Properties:
 - **message**: A string representing the alert message. Defaults to an empty string.
 - **title**: A string representing the alert title. Defaults to an empty string.
 - **open**: A boolean indicating whether the alert is open. Defaults to false.
 - **onCancel**: A callback function executed when the alert cancel action is triggered. Defaults to an empty function.
 - **onSubmit**: A callback function executed when the alert submit action is triggered. Defaults to an empty function.

## Alert

A stateless functional component that renders an alert prompt to the user.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `onClose` | `() => void` | `` |  |
| `open` | `boolean` | `` |  |
| `onCancel` | `() => void` | `` |  |
| `onSubmit` | `() => void` | `` |  |
| `title` | `string` | `` |  |
| `message` | `string | Element` | `` |  |
| `buttonText` | `string` | `` |  |
| `buttonColor` | `"primary" | "secondary" | "error" | "info" | "success" | "warning"` | `` |  |
| `cancelButtonColor` | `"primary" | "secondary" | "error" | "info" | "success" | "warning"` | `` |  |

## BasePromptZeroValue

BasePromptZeroValue is a default configuration object for the BasePromptProps type.
This object defines the initial state and behavior for a prompt component.

Properties:
- `open` (boolean): Indicates whether the prompt is visible or not. Default is false.
- `onCancel` (function): A callback function executed when the prompt is canceled. Default is a no-op function.
- `onSubmit` (function): A callback function executed when the prompt is submitted. Default is a no-op function.
- `submitButtonDisabled` (boolean): Determines if the submit button is disabled. Default is false.
- `title` (string): The title text displayed in the prompt. Default is an empty string.
- `message` (string): The message text displayed in the prompt. Default is an empty string.

## BasePrompt

A functional React component that renders a customizable dialog prompt for user interactions.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `open` | `boolean` | `` |  |
| `onCancel` | `() => void` | `` |  |
| `onSubmit` | `() => void` | `` |  |
| `submitButtonDisabled` | `boolean` | `` |  |
| `title` | `string` | `` |  |
| `message` | `string | Element` | `` |  |
| `buttonText` | `string` | `` |  |
| `buttonColor` | `"primary" | "secondary" | "error" | "info" | "success" | "warning"` | `` |  |
| `cancelButtonText` | `string` | `` |  |
| `cancelButtonColor` | `"primary" | "secondary" | "error" | "info" | "success" | "warning"` | `` |  |
| `hideCancelButton` | `boolean` | `` |  |

## ConfirmPromptZeroValue

Represents the default configuration value for a confirmation prompt component.

ConfirmPromptZeroValue consolidates the base prompt properties into
a specific implementation for use within a confirmation prompt. It is assigned
the default value defined in BasePromptZeroValue.

This variable is typically used as a fallback or initial value when initializing
or resetting confirmation prompt-related components in the application.

## ConfirmPrompt

ConfirmPrompt is a React functional component designed to render a confirmation dialog.
This component utilizes the `BasePrompt` component as its base structure and accepts
additional properties through the `props` parameter.

The `submitButtonDisabled` property of `BasePrompt` is set to `false` by default
to ensure the submit button is enabled.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `open` | `boolean` | `` |  |
| `onCancel` | `() => void` | `` |  |
| `onSubmit` | `() => void` | `` |  |
| `title` | `string` | `` |  |
| `message` | `string | Element` | `` |  |
| `buttonText` | `string` | `` |  |
| `buttonColor` | `"primary" | "secondary" | "error" | "info" | "success" | "warning"` | `` |  |
| `cancelButtonText` | `string` | `` |  |
| `cancelButtonColor` | `"primary" | "secondary" | "error" | "info" | "success" | "warning"` | `` |  |
| `hideCancelButton` | `boolean` | `` |  |

## MuiPrompts

MuiPrompts is a React functional component that provides a context to manage and display
interactive modal prompts such as text inputs, confirmation dialogs, and alerts.
It acts as a centralized provider for handling user input and modal interactions
within a React application.

## MuiPromptsContext

MuiPromptsContext is a React context used to provide and manage the state or actions
related to Material-UI prompts within a React application. This context allows for
seamless sharing and handling of prompt-related data across the component tree.

It is strongly typed with the `IMuiPromptsContext` interface to ensure proper structure
and type safety for the context's value.

This context is typically used alongside a provider to supply the required values
and/or functions to its consumers.

## useMuiPrompts

A custom hook that provides access to the MuiPrompts context.
This hook ensures that it is used within a valid MuiPrompts provider.

## TextPrompt

Renders a prompt dialog containing a text input field.
The component allows users to submit or cancel their input.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `fieldLabel` | `string` | `` |  |
| `initialValue` | `string` | `` |  |
| `onClose` | `(value: string) => void` | `` |  |
| `open` | `boolean` | `` |  |
| `title` | `string` | `` |  |
| `message` | `string | Element` | `` |  |
| `buttonText` | `string` | `` |  |
| `buttonColor` | `"primary" | "secondary" | "error" | "info" | "success" | "warning"` | `` |  |
| `cancelButtonText` | `string` | `` |  |
| `cancelButtonColor` | `"primary" | "secondary" | "error" | "info" | "success" | "warning"` | `` |  |
| `hideCancelButton` | `boolean` | `` |  |

## ConstrainedMainContent

ConstrainedMainContent is a functional React component that creates a vertically
stacked container with defined width constraints and automatic padding. It allows
for dynamic adjustment to its size based on the dimensions of its containing element.

The component displays its width and height dynamically on the top-right corner
of the container.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `className` | `string` | `` |  |
| `padding` | `number` | `0` |  |
| `minWidth` | `number` | `1024` |  |
| `maxWidth` | `number` | `1600` |  |

## useContainerDimensions

Calculates and returns the dimensions (width and height) of a given container element.

This hook tracks the dimensions of the container referenced by `myRef` and updates its state
whenever the window is resized. Initial dimensions are calculated when the hook is first executed.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `current` | `HTMLDivElement` | `` | The current value of the ref. |

## PasswordTextField

PasswordTextField is a password input field component with an option to toggle password visibility.

This component uses a controlled state for password input and handles user interactions such as toggling
visibility and responding to the "Enter" key press event.

Props:

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `children` | `ReactNode` | `` | The content of the component. @ignore |
| `classes` | `Partial<TextFieldClasses>` | `` | Override or extend the styles applied to the component. |
| `className` | `string` | `` |  |
| `style` | `CSSProperties` | `` |  |
| `color` | `OverridableStringUnion<"error" | "primary" | "secondary" | "info" | "success" | "warning", TextFieldPropsColorOverrides>` | `'primary'` | The color of the component. It supports both default and custom theme colors, which can be added as shown in the [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors). |
| `disabled` | `boolean` | `false` | If `true`, the component is disabled. |
| `error` | `boolean` | `false` | If `true`, the label is displayed in an error state. |
| `fullWidth` | `boolean` | `false` | If `true`, the input will take up the full width of its container. |
| `focused` | `boolean` | `` | If `true`, the component is displayed in focused state. |
| `hiddenLabel` | `boolean` | `false` | If `true`, the label is hidden. This is used to increase density for a `FilledInput`. Be sure to add `aria-label` to the `input` element. |
| `margin` | `"dense" | "normal" | "none"` | `'none'` | If `dense` or `normal`, will adjust vertical spacing of this and contained components. |
| `required` | `boolean` | `false` | If `true`, the label is displayed as required and the `input` element is required. |
| `size` | `OverridableStringUnion<"small" | "medium", TextFieldPropsSizeOverrides>` | `'medium'` | The size of the component. |
| `sx` | `SxProps<Theme>` | `` | The system prop that allows defining system overrides as well as additional CSS styles. |
| `variant` | `"standard"` | `'outlined'` | The variant to use. |
| `label` | `string` | `` | The label content. |
| `slot` | `string` | `` |  |
| `select` | `boolean` | `false` | Render a [`Select`](https://mui.com/material-ui/api/select/) element while passing the Input element to `Select` as `input` parameter. If this option is set you must pass the options of the select as children. |
| `title` | `string` | `` |  |
| `key` | `Key` | `` |  |
| `defaultChecked` | `boolean` | `` |  |
| `defaultValue` | `unknown` | `` | The default value. Use when the component is not controlled. |
| `suppressContentEditableWarning` | `boolean` | `` |  |
| `suppressHydrationWarning` | `boolean` | `` |  |
| `accessKey` | `string` | `` |  |
| `autoCapitalize` | `"none" | (string & {}) | "off" | "on" | "sentences" | "words" | "characters"` | `` |  |
| `autoFocus` | `boolean` | `false` | If `true`, the `input` element is focused during the first mount. |
| `contentEditable` | `Booleanish | "inherit" | "plaintext-only"` | `` |  |
| `contextMenu` | `string` | `` |  |
| `dir` | `string` | `` |  |
| `draggable` | `Booleanish` | `` |  |
| `enterKeyHint` | `"search" | "enter" | "done" | "go" | "next" | "previous" | "send"` | `` |  |
| `hidden` | `boolean` | `` |  |
| `id` | `string` | `` | The id of the `input` element. Use this prop to make `label` and `helperText` accessible for screen readers. |
| `lang` | `string` | `` |  |
| `nonce` | `string` | `` |  |
| `spellCheck` | `Booleanish` | `` |  |
| `tabIndex` | `number` | `` |  |
| `translate` | `"yes" | "no"` | `` |  |
| `radioGroup` | `string` | `` |  |
| `role` | `AriaRole` | `` |  |
| `about` | `string` | `` |  |
| `content` | `string` | `` |  |
| `datatype` | `string` | `` |  |
| `inlist` | `any` | `` |  |
| `prefix` | `string` | `` |  |
| `property` | `string` | `` |  |
| `rel` | `string` | `` |  |
| `resource` | `string` | `` |  |
| `rev` | `string` | `` |  |
| `typeof` | `string` | `` |  |
| `vocab` | `string` | `` |  |
| `autoCorrect` | `string` | `` |  |
| `autoSave` | `string` | `` |  |
| `itemProp` | `string` | `` |  |
| `itemScope` | `boolean` | `` |  |
| `itemType` | `string` | `` |  |
| `itemID` | `string` | `` |  |
| `itemRef` | `string` | `` |  |
| `results` | `number` | `` |  |
| `security` | `string` | `` |  |
| `unselectable` | `"off" | "on"` | `` |  |
| `inputMode` | `"search" | "text" | "none" | "tel" | "url" | "email" | "numeric" | "decimal"` | `` | Hints at the type of data that might be entered by the user while editing the element or its contents @see {@link https://html.spec.whatwg.org/multipage/interaction.html#input-modalities:-the-inputmode-attribute} |
| `is` | `string` | `` | Specify that a standard HTML element should behave like a defined custom built-in element @see {@link https://html.spec.whatwg.org/multipage/custom-elements.html#attr-is} |
| `exportparts` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/exportparts} |
| `part` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/part} |
| `aria-activedescendant` | `string` | `` | Identifies the currently active element when DOM focus is on a composite widget, textbox, group, or application. |
| `aria-atomic` | `Booleanish` | `` | Indicates whether assistive technologies will present all, or only parts of, the changed region based on the change notifications defined by the aria-relevant attribute. |
| `aria-autocomplete` | `"none" | "list" | "inline" | "both"` | `` | Indicates whether inputting text could trigger display of one or more predictions of the user's intended value for an input and specifies how predictions would be presented if they are made. |
| `aria-braillelabel` | `string` | `` | Defines a string value that labels the current element, which is intended to be converted into Braille. @see aria-label. |
| `aria-brailleroledescription` | `string` | `` | Defines a human-readable, author-localized abbreviated description for the role of an element, which is intended to be converted into Braille. @see aria-roledescription. |
| `aria-busy` | `Booleanish` | `` |  |
| `aria-checked` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "checked" state of checkboxes, radio buttons, and other widgets. @see aria-pressed @see aria-selected. |
| `aria-colcount` | `number` | `` | Defines the total number of columns in a table, grid, or treegrid. @see aria-colindex. |
| `aria-colindex` | `number` | `` | Defines an element's column index or position with respect to the total number of columns within a table, grid, or treegrid. @see aria-colcount @see aria-colspan. |
| `aria-colindextext` | `string` | `` | Defines a human readable text alternative of aria-colindex. @see aria-rowindextext. |
| `aria-colspan` | `number` | `` | Defines the number of columns spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-colindex @see aria-rowspan. |
| `aria-controls` | `string` | `` | Identifies the element (or elements) whose contents or presence are controlled by the current element. @see aria-owns. |
| `aria-current` | `boolean | "time" | "page" | "true" | "false" | "step" | "location" | "date"` | `` | Indicates the element that represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | `` | Identifies the element (or elements) that describes the object. @see aria-labelledby |
| `aria-description` | `string` | `` | Defines a string value that describes or annotates the current element. @see related aria-describedby. |
| `aria-details` | `string` | `` | Identifies the element that provides a detailed, extended description for the object. @see aria-describedby. |
| `aria-disabled` | `Booleanish` | `` | Indicates that the element is perceivable but disabled, so it is not editable or otherwise operable. @see aria-hidden @see aria-readonly. |
| `aria-dropeffect` | `"link" | "none" | "copy" | "execute" | "move" | "popup"` | `` | Indicates what functions can be performed when a dragged object is released on the drop target. @deprecated in ARIA 1.1 |
| `aria-errormessage` | `string` | `` | Identifies the element that provides an error message for the object. @see aria-invalid @see aria-describedby. |
| `aria-expanded` | `Booleanish` | `` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-flowto` | `string` | `` | Identifies the next element (or elements) in an alternate reading order of content which, at the user's discretion, allows assistive technology to override the general default of reading in document source order. |
| `aria-grabbed` | `Booleanish` | `` | Indicates an element's "grabbed" state in a drag-and-drop operation. @deprecated in ARIA 1.1 |
| `aria-haspopup` | `boolean | "dialog" | "menu" | "grid" | "true" | "false" | "listbox" | "tree"` | `` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-hidden` | `Booleanish` | `` | Indicates whether the element is exposed to an accessibility API. @see aria-disabled. |
| `aria-invalid` | `boolean | "true" | "false" | "grammar" | "spelling"` | `` | Indicates the entered value does not conform to the format expected by the application. @see aria-errormessage. |
| `aria-keyshortcuts` | `string` | `` | Indicates keyboard shortcuts that an author has implemented to activate or give focus to an element. |
| `aria-label` | `string` | `` | Defines a string value that labels the current element. @see aria-labelledby. |
| `aria-labelledby` | `string` | `` | Identifies the element (or elements) that labels the current element. @see aria-describedby. |
| `aria-level` | `number` | `` | Defines the hierarchical level of an element within a structure. |
| `aria-live` | `"off" | "assertive" | "polite"` | `` | Indicates that an element will be updated, and describes the types of updates the user agents, assistive technologies, and user can expect from the live region. |
| `aria-modal` | `Booleanish` | `` | Indicates whether an element is modal when displayed. |
| `aria-multiline` | `Booleanish` | `` | Indicates whether a text box accepts multiple lines of input or only a single line. |
| `aria-multiselectable` | `Booleanish` | `` | Indicates that the user may select more than one item from the current selectable descendants. |
| `aria-orientation` | `"horizontal" | "vertical"` | `` | Indicates whether the element's orientation is horizontal, vertical, or unknown/ambiguous. |
| `aria-owns` | `string` | `` | Identifies an element (or elements) in order to define a visual, functional, or contextual parent/child relationship between DOM elements where the DOM hierarchy cannot be used to represent the relationship. @see aria-controls. |
| `aria-placeholder` | `string` | `` | Defines a short hint (a word or short phrase) intended to aid the user with data entry when the control has no value. A hint could be a sample value or a brief description of the expected format. |
| `aria-posinset` | `number` | `` | Defines an element's number or position in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-setsize. |
| `aria-pressed` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "pressed" state of toggle buttons. @see aria-checked @see aria-selected. |
| `aria-readonly` | `Booleanish` | `` | Indicates that the element is not editable, but is otherwise operable. @see aria-disabled. |
| `aria-relevant` | `"text" | "all" | "additions" | "additions removals" | "additions text" | "removals" | "removals additions" | "removals text" | "text additions" | "text removals"` | `` | Indicates what notifications the user agent will trigger when the accessibility tree within a live region is modified. @see aria-atomic. |
| `aria-required` | `Booleanish` | `` | Indicates that user input is required on the element before a form may be submitted. |
| `aria-roledescription` | `string` | `` | Defines a human-readable, author-localized description for the role of an element. |
| `aria-rowcount` | `number` | `` | Defines the total number of rows in a table, grid, or treegrid. @see aria-rowindex. |
| `aria-rowindex` | `number` | `` | Defines an element's row index or position with respect to the total number of rows within a table, grid, or treegrid. @see aria-rowcount @see aria-rowspan. |
| `aria-rowindextext` | `string` | `` | Defines a human readable text alternative of aria-rowindex. @see aria-colindextext. |
| `aria-rowspan` | `number` | `` | Defines the number of rows spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-rowindex @see aria-colspan. |
| `aria-selected` | `Booleanish` | `` | Indicates the current "selected" state of various widgets. @see aria-checked @see aria-pressed. |
| `aria-setsize` | `number` | `` | Defines the number of items in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-posinset. |
| `aria-sort` | `"none" | "ascending" | "descending" | "other"` | `` | Indicates if items in a table or grid are sorted in ascending or descending order. |
| `aria-valuemax` | `number` | `` | Defines the maximum allowed value for a range widget. |
| `aria-valuemin` | `number` | `` | Defines the minimum allowed value for a range widget. |
| `aria-valuenow` | `number` | `` | Defines the current value for a range widget. @see aria-valuetext. |
| `aria-valuetext` | `string` | `` | Defines the human readable text alternative of aria-valuenow for a range widget. |
| `dangerouslySetInnerHTML` | `{ __html: string | TrustedHTML; }` | `` |  |
| `onCopy` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCopyCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCut` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCutCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onPaste` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onPasteCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionEnd` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionEndCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionStart` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionStartCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionUpdate` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionUpdateCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onFocus` | `FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>` | `` |  |
| `onFocusCapture` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onBlur` | `FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>` | `` |  |
| `onBlurCapture` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onChange` | `ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>` | `` | Callback fired when the value is changed. @param event The event source of the callback. You can pull out the new value by accessing `event.target.value` (string). |
| `onChangeCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onBeforeInput` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onBeforeInputCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInput` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInputCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onReset` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onResetCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onSubmit` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onSubmitCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInvalid` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInvalidCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onLoad` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onError` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onErrorCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onKeyDown` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyDownCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyPress` | `KeyboardEventHandler<HTMLDivElement>` | `` | @deprecated Use `onKeyUp` or `onKeyDown` instead |
| `onKeyPressCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` | @deprecated Use `onKeyUpCapture` or `onKeyDownCapture` instead |
| `onKeyUp` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyUpCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onAbort` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onAbortCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlay` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayThrough` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayThroughCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onDurationChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onDurationChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEmptied` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEmptiedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEncrypted` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEncryptedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEnded` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEndedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedData` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedDataCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedMetadata` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedMetadataCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadStart` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadStartCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPause` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPauseCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlay` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlayCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlaying` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlayingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onProgress` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onProgressCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onRateChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onRateChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onResize` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onResizeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeeked` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeekedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeeking` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeekingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onStalled` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onStalledCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSuspend` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSuspendCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTimeUpdate` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTimeUpdateCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onVolumeChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onVolumeChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onWaiting` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onWaitingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onAuxClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onAuxClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onContextMenu` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onContextMenuCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDoubleClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDoubleClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDrag` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnd` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEndCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnter` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnterCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragExit` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragExitCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragLeave` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragLeaveCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragOver` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragOverCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragStart` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragStartCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDrop` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDropCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onMouseDown` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseDownCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseEnter` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseLeave` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseMove` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseMoveCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOut` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOutCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOver` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOverCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseUp` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseUpCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onSelect` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSelectCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTouchCancel` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchCancelCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchEnd` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchEndCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchMove` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchMoveCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchStart` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchStartCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onPointerDown` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerDownCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerMove` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerMoveCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerUp` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerUpCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerCancel` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerCancelCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerEnter` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerLeave` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOver` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOverCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOut` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOutCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onGotPointerCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onGotPointerCaptureCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onLostPointerCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onLostPointerCaptureCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onScroll` | `UIEventHandler<HTMLDivElement>` | `` |  |
| `onScrollCapture` | `UIEventHandler<HTMLDivElement>` | `` |  |
| `onWheel` | `WheelEventHandler<HTMLDivElement>` | `` |  |
| `onWheelCapture` | `WheelEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationStart` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationStartCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationEnd` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationEndCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationIteration` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationIterationCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onTransitionEnd` | `TransitionEventHandler<HTMLDivElement>` | `` |  |
| `onTransitionEndCapture` | `TransitionEventHandler<HTMLDivElement>` | `` |  |
| `component` | `ElementType<any, keyof IntrinsicElements>` | `` |  |
| `passwordState` | `[string, Dispatch<SetStateAction<string>>]` | `` |  |
| `passwordError` | `string` | `` |  |
| `onEnterCallback` | `() => void` | `` |  |
| `name` | `string` | `` | Name attribute of the `input` element. |
| `InputProps` | `Partial<InputProps>` | `` | Props applied to the Input element. It will be a [`FilledInput`](https://mui.com/material-ui/api/filled-input/), [`OutlinedInput`](https://mui.com/material-ui/api/outlined-input/) or [`Input`](https://mui.com/material-ui/api/input/) component depending on the `variant` prop value. @deprecated Use `slotProps.input` instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `autoComplete` | `string` | `` | This prop helps users to fill forms faster, especially on mobile devices. The name can be confusing, as it's more like an autofill. You can learn more about it [following the specification](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill). |
| `FormHelperTextProps` | `Partial<FormHelperTextProps>` | `` | Props applied to the [`FormHelperText`](https://mui.com/material-ui/api/form-helper-text/) element. @deprecated Use `slotProps.formHelperText` instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `helperText` | `ReactNode` | `` | The helper text content. |
| `InputLabelProps` | `Partial<InputLabelProps>` | `` | Props applied to the [`InputLabel`](https://mui.com/material-ui/api/input-label/) element. Pointer events like `onClick` are enabled if and only if `shrink` is `true`. @deprecated Use `slotProps.inputLabel` instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `inputProps` | `InputBaseComponentProps` | `` | [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element. @deprecated Use `slotProps.htmlInput` instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `inputRef` | `Ref<any>` | `` | Pass a ref to the `input` element. |
| `multiline` | `boolean` | `false` | If `true`, a `textarea` element is rendered instead of an input. |
| `placeholder` | `string` | `` | The short hint displayed in the `input` before the user enters a value. |
| `rows` | `string | number` | `` | Number of rows to display when multiline option is set to true. |
| `maxRows` | `string | number` | `` | Maximum number of rows to display when multiline option is set to true. |
| `minRows` | `string | number` | `` | Minimum number of rows to display when multiline option is set to true. |
| `SelectProps` | `Partial<SelectProps>` | `` | Props applied to the [`Select`](https://mui.com/material-ui/api/select/) element. @deprecated Use `slotProps.select` instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `type` | `HTMLInputTypeAttribute` | `` | Type of the `input` element. It should be [a valid HTML5 input type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types). |
| `value` | `unknown` | `` | The value of the `input` element, required for a controlled component. |
| `slots` | `Partial<TextFieldSlots>` | `{}` | The components used for each slot inside. |
| `slotProps` | `{ root?: SlotProps<ElementType<FormControlProps, keyof IntrinsicElements>, {}, BaseTextFieldProps>; ... 4 more ...; select?: SlotProps<...>; }` | `{}` | The props used for each slot inside. |
| `ref` | `LegacyRef<HTMLDivElement>` | `` | Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or call the ref with `null` if you passed a callback ref). @see {@link https://react.dev/learn/referencing-values-with-refs#refs-and-the-dom React Docs} |

## SelectWithLabel

A reusable React functional component that wraps a Material-UI Select component with an associated label.
It applies custom styling and allows dynamic properties and children to be passed through.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `variant` | `"filled" | "outlined" | "standard"` | `'outlined'
'outlined'
'outlined'
'outlined'` | The variant to use. |
| `defaultValue` | `T` | `` | The default value. Use when the component is not controlled. |
| `onBlur` | `FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>` | `` | Callback fired when the `input` is blurred.  Notice that the first argument (event) might be undefined. |
| `onFocus` | `FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>` | `` |  |
| `onInvalid` | `FormEventHandler<HTMLInputElement | HTMLTextAreaElement>` | `` | Callback fired when the `input` doesn't satisfy its constraints. |
| `onKeyDown` | `KeyboardEventHandler<HTMLInputElement | HTMLTextAreaElement>` | `` |  |
| `onKeyUp` | `KeyboardEventHandler<HTMLInputElement | HTMLTextAreaElement>` | `` |  |
| `defaultChecked` | `boolean` | `` |  |
| `suppressContentEditableWarning` | `boolean` | `` |  |
| `suppressHydrationWarning` | `boolean` | `` |  |
| `accessKey` | `string` | `` |  |
| `autoCapitalize` | `"off" | "none" | "on" | "sentences" | "words" | "characters" | (string & {})` | `` |  |
| `autoFocus` | `boolean` | `` | If `true`, the `input` element is focused during the first mount. |
| `className` | `string` | `` |  |
| `contentEditable` | `Booleanish | "inherit" | "plaintext-only"` | `` |  |
| `contextMenu` | `string` | `` |  |
| `dir` | `string` | `` |  |
| `draggable` | `Booleanish` | `` |  |
| `enterKeyHint` | `"enter" | "done" | "go" | "next" | "previous" | "search" | "send"` | `` |  |
| `hidden` | `boolean` | `` |  |
| `lang` | `string` | `` |  |
| `nonce` | `string` | `` |  |
| `slot` | `string` | `` |  |
| `spellCheck` | `Booleanish` | `` |  |
| `style` | `CSSProperties` | `` |  |
| `tabIndex` | `number` | `` |  |
| `title` | `string` | `` |  |
| `translate` | `"yes" | "no"` | `` |  |
| `radioGroup` | `string` | `` |  |
| `role` | `AriaRole` | `` |  |
| `about` | `string` | `` |  |
| `content` | `string` | `` |  |
| `datatype` | `string` | `` |  |
| `inlist` | `any` | `` |  |
| `prefix` | `string` | `` |  |
| `property` | `string` | `` |  |
| `rel` | `string` | `` |  |
| `resource` | `string` | `` |  |
| `rev` | `string` | `` |  |
| `typeof` | `string` | `` |  |
| `vocab` | `string` | `` |  |
| `autoCorrect` | `string` | `` |  |
| `autoSave` | `string` | `` |  |
| `color` | `OverridableStringUnion<"error" | "primary" | "secondary" | "info" | "success" | "warning", InputBasePropsColorOverrides>` | `` | The color of the component. It supports both default and custom theme colors, which can be added as shown in the [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors). The prop defaults to the value (`'primary'`) inherited from the parent FormControl component. |
| `itemProp` | `string` | `` |  |
| `itemScope` | `boolean` | `` |  |
| `itemType` | `string` | `` |  |
| `itemID` | `string` | `` |  |
| `itemRef` | `string` | `` |  |
| `results` | `number` | `` |  |
| `security` | `string` | `` |  |
| `unselectable` | `"off" | "on"` | `` |  |
| `inputMode` | `"none" | "search" | "text" | "tel" | "url" | "email" | "numeric" | "decimal"` | `` | Hints at the type of data that might be entered by the user while editing the element or its contents @see {@link https://html.spec.whatwg.org/multipage/interaction.html#input-modalities:-the-inputmode-attribute} |
| `is` | `string` | `` | Specify that a standard HTML element should behave like a defined custom built-in element @see {@link https://html.spec.whatwg.org/multipage/custom-elements.html#attr-is} |
| `exportparts` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/exportparts} |
| `part` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/part} |
| `aria-activedescendant` | `string` | `` | Identifies the currently active element when DOM focus is on a composite widget, textbox, group, or application. |
| `aria-atomic` | `Booleanish` | `` | Indicates whether assistive technologies will present all, or only parts of, the changed region based on the change notifications defined by the aria-relevant attribute. |
| `aria-autocomplete` | `"none" | "list" | "inline" | "both"` | `` | Indicates whether inputting text could trigger display of one or more predictions of the user's intended value for an input and specifies how predictions would be presented if they are made. |
| `aria-braillelabel` | `string` | `` | Defines a string value that labels the current element, which is intended to be converted into Braille. @see aria-label. |
| `aria-brailleroledescription` | `string` | `` | Defines a human-readable, author-localized abbreviated description for the role of an element, which is intended to be converted into Braille. @see aria-roledescription. |
| `aria-busy` | `Booleanish` | `` |  |
| `aria-checked` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "checked" state of checkboxes, radio buttons, and other widgets. @see aria-pressed @see aria-selected. |
| `aria-colcount` | `number` | `` | Defines the total number of columns in a table, grid, or treegrid. @see aria-colindex. |
| `aria-colindex` | `number` | `` | Defines an element's column index or position with respect to the total number of columns within a table, grid, or treegrid. @see aria-colcount @see aria-colspan. |
| `aria-colindextext` | `string` | `` | Defines a human readable text alternative of aria-colindex. @see aria-rowindextext. |
| `aria-colspan` | `number` | `` | Defines the number of columns spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-colindex @see aria-rowspan. |
| `aria-controls` | `string` | `` | Identifies the element (or elements) whose contents or presence are controlled by the current element. @see aria-owns. |
| `aria-current` | `boolean | "true" | "false" | "page" | "step" | "location" | "date" | "time"` | `` | Indicates the element that represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | `` | Identifies the element (or elements) that describes the object. |
| `aria-description` | `string` | `` | Defines a string value that describes or annotates the current element. @see related aria-describedby. |
| `aria-details` | `string` | `` | Identifies the element that provides a detailed, extended description for the object. @see aria-describedby. |
| `aria-disabled` | `Booleanish` | `` | Indicates that the element is perceivable but disabled, so it is not editable or otherwise operable. @see aria-hidden @see aria-readonly. |
| `aria-dropeffect` | `"none" | "link" | "copy" | "execute" | "move" | "popup"` | `` | Indicates what functions can be performed when a dragged object is released on the drop target. @deprecated in ARIA 1.1 |
| `aria-errormessage` | `string` | `` | Identifies the element that provides an error message for the object. @see aria-invalid @see aria-describedby. |
| `aria-expanded` | `Booleanish` | `` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-flowto` | `string` | `` | Identifies the next element (or elements) in an alternate reading order of content which, at the user's discretion, allows assistive technology to override the general default of reading in document source order. |
| `aria-grabbed` | `Booleanish` | `` | Indicates an element's "grabbed" state in a drag-and-drop operation. @deprecated in ARIA 1.1 |
| `aria-haspopup` | `boolean | "true" | "false" | "dialog" | "grid" | "listbox" | "menu" | "tree"` | `` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-hidden` | `Booleanish` | `` | Indicates whether the element is exposed to an accessibility API. @see aria-disabled. |
| `aria-invalid` | `boolean | "true" | "false" | "grammar" | "spelling"` | `` | Indicates the entered value does not conform to the format expected by the application. @see aria-errormessage. |
| `aria-keyshortcuts` | `string` | `` | Indicates keyboard shortcuts that an author has implemented to activate or give focus to an element. |
| `aria-label` | `string` | `` | Defines a string value that labels the current element. @see aria-labelledby. |
| `aria-labelledby` | `string` | `` | Identifies the element (or elements) that labels the current element. @see aria-describedby. |
| `aria-level` | `number` | `` | Defines the hierarchical level of an element within a structure. |
| `aria-live` | `"off" | "assertive" | "polite"` | `` | Indicates that an element will be updated, and describes the types of updates the user agents, assistive technologies, and user can expect from the live region. |
| `aria-modal` | `Booleanish` | `` | Indicates whether an element is modal when displayed. |
| `aria-multiline` | `Booleanish` | `` | Indicates whether a text box accepts multiple lines of input or only a single line. |
| `aria-multiselectable` | `Booleanish` | `` | Indicates that the user may select more than one item from the current selectable descendants. |
| `aria-orientation` | `"horizontal" | "vertical"` | `` | Indicates whether the element's orientation is horizontal, vertical, or unknown/ambiguous. |
| `aria-owns` | `string` | `` | Identifies an element (or elements) in order to define a visual, functional, or contextual parent/child relationship between DOM elements where the DOM hierarchy cannot be used to represent the relationship. @see aria-controls. |
| `aria-placeholder` | `string` | `` | Defines a short hint (a word or short phrase) intended to aid the user with data entry when the control has no value. A hint could be a sample value or a brief description of the expected format. |
| `aria-posinset` | `number` | `` | Defines an element's number or position in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-setsize. |
| `aria-pressed` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "pressed" state of toggle buttons. @see aria-checked @see aria-selected. |
| `aria-readonly` | `Booleanish` | `` | Indicates that the element is not editable, but is otherwise operable. @see aria-disabled. |
| `aria-relevant` | `"text" | "additions" | "additions removals" | "additions text" | "all" | "removals" | "removals additions" | "removals text" | "text additions" | "text removals"` | `` | Indicates what notifications the user agent will trigger when the accessibility tree within a live region is modified. @see aria-atomic. |
| `aria-required` | `Booleanish` | `` | Indicates that user input is required on the element before a form may be submitted. |
| `aria-roledescription` | `string` | `` | Defines a human-readable, author-localized description for the role of an element. |
| `aria-rowcount` | `number` | `` | Defines the total number of rows in a table, grid, or treegrid. @see aria-rowindex. |
| `aria-rowindex` | `number` | `` | Defines an element's row index or position with respect to the total number of rows within a table, grid, or treegrid. @see aria-rowcount @see aria-rowspan. |
| `aria-rowindextext` | `string` | `` | Defines a human readable text alternative of aria-rowindex. @see aria-colindextext. |
| `aria-rowspan` | `number` | `` | Defines the number of rows spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-rowindex @see aria-colspan. |
| `aria-selected` | `Booleanish` | `` | Indicates the current "selected" state of various widgets. @see aria-checked @see aria-pressed. |
| `aria-setsize` | `number` | `` | Defines the number of items in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-posinset. |
| `aria-sort` | `"none" | "ascending" | "descending" | "other"` | `` | Indicates if items in a table or grid are sorted in ascending or descending order. |
| `aria-valuemax` | `number` | `` | Defines the maximum allowed value for a range widget. |
| `aria-valuemin` | `number` | `` | Defines the minimum allowed value for a range widget. |
| `aria-valuenow` | `number` | `` | Defines the current value for a range widget. @see aria-valuetext. |
| `aria-valuetext` | `string` | `` | Defines the human readable text alternative of aria-valuenow for a range widget. |
| `dangerouslySetInnerHTML` | `{ __html: string | TrustedHTML; }` | `` |  |
| `onCopy` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCopyCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCut` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCutCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onPaste` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onPasteCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionEnd` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionEndCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionStart` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionStartCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionUpdate` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionUpdateCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onFocusCapture` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onBlurCapture` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onChangeCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onBeforeInput` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onBeforeInputCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInput` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInputCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onReset` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onResetCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onSubmit` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onSubmitCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInvalidCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onLoad` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onError` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onErrorCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onKeyDownCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyPress` | `KeyboardEventHandler<HTMLDivElement>` | `` | @deprecated Use `onKeyUp` or `onKeyDown` instead |
| `onKeyPressCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` | @deprecated Use `onKeyUpCapture` or `onKeyDownCapture` instead |
| `onKeyUpCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onAbort` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onAbortCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlay` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayThrough` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayThroughCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onDurationChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onDurationChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEmptied` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEmptiedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEncrypted` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEncryptedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEnded` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEndedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedData` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedDataCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedMetadata` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedMetadataCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadStart` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadStartCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPause` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPauseCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlay` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlayCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlaying` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlayingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onProgress` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onProgressCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onRateChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onRateChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onResize` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onResizeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeeked` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeekedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeeking` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeekingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onStalled` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onStalledCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSuspend` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSuspendCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTimeUpdate` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTimeUpdateCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onVolumeChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onVolumeChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onWaiting` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onWaitingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onAuxClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onAuxClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onContextMenu` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onContextMenuCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDoubleClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDoubleClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDrag` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnd` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEndCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnter` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnterCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragExit` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragExitCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragLeave` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragLeaveCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragOver` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragOverCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragStart` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragStartCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDrop` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDropCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onMouseDown` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseDownCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseEnter` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseLeave` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseMove` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseMoveCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOut` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOutCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOver` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOverCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseUp` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseUpCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onSelect` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSelectCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTouchCancel` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchCancelCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchEnd` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchEndCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchMove` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchMoveCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchStart` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchStartCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onPointerDown` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerDownCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerMove` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerMoveCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerUp` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerUpCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerCancel` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerCancelCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerEnter` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerLeave` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOver` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOverCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOut` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOutCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onGotPointerCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onGotPointerCaptureCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onLostPointerCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onLostPointerCaptureCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onScroll` | `UIEventHandler<HTMLDivElement>` | `` |  |
| `onScrollCapture` | `UIEventHandler<HTMLDivElement>` | `` |  |
| `onWheel` | `WheelEventHandler<HTMLDivElement>` | `` |  |
| `onWheelCapture` | `WheelEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationStart` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationStartCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationEnd` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationEndCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationIteration` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationIterationCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onTransitionEnd` | `TransitionEventHandler<HTMLDivElement>` | `` |  |
| `onTransitionEndCapture` | `TransitionEventHandler<HTMLDivElement>` | `` |  |
| `autoComplete` | `string` | `` | This prop helps users to fill forms faster, especially on mobile devices. The name can be confusing, as it's more like an autofill. You can learn more about it [following the specification](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill). |
| `components` | `{ Root?: ElementType<any, keyof IntrinsicElements>; Input?: ElementType<any, keyof IntrinsicElements>; }` | `{}` | The components used for each slot inside. @deprecated use the `slots` prop instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `componentsProps` | `{ root?: HTMLAttributes<HTMLDivElement> & InputBaseComponentsPropsOverrides; input?: InputHTMLAttributes<HTMLInputElement> & InputBaseComponentsPropsOverrides; }` | `{}` | The extra props for the slot components. You can override the existing props or add new ones. @deprecated use the `slotProps` prop instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `disabled` | `boolean` | `` | If `true`, the component is disabled. The prop defaults to the value (`false`) inherited from the parent FormControl component. |
| `disableInjectingGlobalStyles` | `boolean` | `false` | If `true`, GlobalStyles for the auto-fill keyframes will not be injected/removed on mount/unmount. Make sure to inject them at the top of your application. This option is intended to help with boosting the initial rendering performance if you are loading a big amount of Input components at once. |
| `endAdornment` | `ReactNode` | `` | End `InputAdornment` for this component. |
| `error` | `boolean` | `` | If `true`, the `input` will indicate an error. The prop defaults to the value (`false`) inherited from the parent FormControl component. |
| `fullWidth` | `boolean` | `false` | If `true`, the `input` will take up the full width of its container. |
| `inputComponent` | `ElementType<InputBaseComponentProps, keyof IntrinsicElements>` | `'input'` | The component used for the `input` element. Either a string to use a HTML element or a component. |
| `inputRef` | `Ref<any>` | `` | Pass a ref to the `input` element. |
| `margin` | `"none" | "dense"` | `` | If `dense`, will adjust vertical spacing. This is normally obtained via context from FormControl. The prop defaults to the value (`'none'`) inherited from the parent FormControl component. |
| `multiline` | `boolean` | `false` | If `true`, a [TextareaAutosize](https://mui.com/material-ui/react-textarea-autosize/) element is rendered. |
| `name` | `string` | `` | Name attribute of the `input` element. |
| `readOnly` | `boolean` | `` | It prevents the user from changing the value of the field (not from interacting with the field). |
| `required` | `boolean` | `` | If `true`, the `input` element is required. The prop defaults to the value (`false`) inherited from the parent FormControl component. |
| `renderSuffix` | `(state: { disabled?: boolean; error?: boolean; filled?: boolean; focused?: boolean; margin?: "none" | "dense" | "normal"; required?: boolean; startAdornment?: ReactNode; }) => ReactNode` | `` |  |
| `rows` | `string | number` | `` | Number of rows to display when multiline option is set to true. |
| `maxRows` | `string | number` | `` | Maximum number of rows to display when multiline option is set to true. |
| `minRows` | `string | number` | `` | Minimum number of rows to display when multiline option is set to true. |
| `size` | `OverridableStringUnion<"small" | "medium", InputBasePropsSizeOverrides>` | `` | The size of the component. |
| `slotProps` | `{ root?: HTMLAttributes<HTMLDivElement> & InputBaseComponentsPropsOverrides & { sx?: SxProps<Theme>; }; input?: InputHTMLAttributes<...> & ... 1 more ... & { ...; }; }` | `{}` | The extra props for the slot components. You can override the existing props or add new ones.  This prop is an alias for the `componentsProps` prop, which will be deprecated in the future. |
| `slots` | `{ root?: ElementType<any, keyof IntrinsicElements>; input?: ElementType<any, keyof IntrinsicElements>; }` | `{}` | The components used for each slot inside.  This prop is an alias for the `components` prop, which will be deprecated in the future. |
| `startAdornment` | `ReactNode` | `` | Start `InputAdornment` for this component. |
| `sx` | `SxProps<Theme>` | `` | The system prop that allows defining system overrides as well as additional CSS styles. |
| `type` | `string` | `'text'` | Type of the `input` element. It should be [a valid HTML5 input type](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types). |
| `ref` | `Ref<unknown>` | `` |  |
| `hiddenLabel` | `boolean` | `false` | If `true`, the label is hidden. This is used to increase density for a `FilledInput`. Be sure to add `aria-label` to the `input` element. |
| `disableUnderline` | `boolean` | `false
false` | If `true`, the input will not have an underline. If `true`, the `input` will not have an underline. |
| `autoWidth` | `boolean` | `false` | If `true`, the width of the popover will automatically be set according to the items inside the menu, otherwise it will be at least the width of the select input. |
| `children` | `ReactNode` | `` | The option elements to populate the select with. Can be some `MenuItem` when `native` is false and `option` when `native` is true.  ⚠️The `MenuItem` elements **must** be direct descendants when `native` is false. |
| `classes` | `Partial<SelectClasses>` | `{}` | Override or extend the styles applied to the component. |
| `defaultOpen` | `boolean` | `false` | If `true`, the component is initially open. Use when the component open state is not controlled (i.e. the `open` prop is not defined). You can only use it when the `native` prop is `false` (default). |
| `displayEmpty` | `boolean` | `false` | If `true`, a value is displayed even if no items are selected.  In order to display a meaningful value, a function can be passed to the `renderValue` prop which returns the value to be displayed when no items are selected.  ⚠️ When using this prop, make sure the label doesn't overlap with the empty displayed value. The label should either be hidden or forced to a shrunk state. |
| `IconComponent` | `ElementType<any, keyof IntrinsicElements>` | `ArrowDropDownIcon` | The icon that displays the arrow. |
| `id` | `string` | `` | The `id` of the wrapper element or the `select` element when `native`. |
| `input` | `ReactElement<unknown, any>` | `` | An `Input` element; does not have to be a material-ui specific `Input`. |
| `inputProps` | `InputBaseComponentProps` | `` | [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element. When `native` is `true`, the attributes are applied on the `select` element. |
| `label` | `ReactNode` | `` | See [OutlinedInput#label](https://mui.com/material-ui/api/outlined-input/#props) The label of the `input`. It is only used for layout. The actual labelling is handled by `InputLabel`. |
| `labelId` | `string` | `` | The ID of an element that acts as an additional label. The Select will be labelled by the additional label and the selected value. |
| `MenuProps` | `Partial<MenuProps>` | `` | Props applied to the [`Menu`](https://mui.com/material-ui/api/menu/) element. |
| `multiple` | `boolean` | `false` | If `true`, `value` must be an array and the menu will support multiple selections. |
| `native` | `boolean` | `false` | If `true`, the component uses a native `select` element. |
| `onChange` | `(event: SelectChangeEvent<T>, child: ReactNode) => void` | `` | Callback fired when a menu item is selected. @param event The event source of the callback. You can pull out the new value by accessing `event.target.value` (any). **Warning**: This is a generic event, not a change event, unless the change event is caused by browser autofill. @param child The react element that was selected when `native` is `false` (default). |
| `onClose` | `(event: SyntheticEvent<Element, Event>) => void` | `` | Callback fired when the component requests to be closed. Use it in either controlled (see the `open` prop), or uncontrolled mode (to detect when the Select collapses). @param event The event source of the callback. |
| `onOpen` | `(event: SyntheticEvent<Element, Event>) => void` | `` | Callback fired when the component requests to be opened. Use it in either controlled (see the `open` prop), or uncontrolled mode (to detect when the Select expands). @param event The event source of the callback. |
| `open` | `boolean` | `` | If `true`, the component is shown. You can only use it when the `native` prop is `false` (default). |
| `renderValue` | `(value: T) => ReactNode` | `` | Render the selected value. You can only use it when the `native` prop is `false` (default). @param value The `value` provided to the component. @returns |
| `SelectDisplayProps` | `HTMLAttributes<HTMLDivElement>` | `` | Props applied to the clickable div element. |
| `value` | `"" | T` | `` | The `input` value. Providing an empty string will select no options. Set to an empty string `''` if you don't want any of the available options to be selected.  If the value is an object it must have reference equality with the option in order to be selected. If the value is not an object, the string representation must match with the string representation of the option in order to be selected. |
| `width` | `string | number` | `` |  |
| `notched` | `boolean` | `` | If `true`, the outline is notched to accommodate the label. |

## VStack

A helper component that renders a vertical flex stack (flex-direction: column) using MUI's Stack.

### Quick examples

- Basic usage:
```tsx
<VStack spacing={2}>
  <Box>Item 1</Box>
  <Box>Item 2</Box>
</VStack>
```
- With shorthand props:
```tsx
<VStack gap={2} align="center" justify="space-between">
  <Box>Left</Box>
  <Box>Right</Box>
</VStack>
```
- Ref access (preferred):
```tsx
const ref = useRef<HTMLDivElement>(null);
<VStack ref={ref}>...</VStack>
```

Note: `innerRef` is deprecated. Please use the standard React `ref` instead. The `gap`, `align`, and `justify` shorthands map to `spacing`, `alignItems`, and `justifyContent` respectively when those are not provided.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `innerRef` | `RefObject<HTMLDivElement>` | `` |  |
| `children` | `ReactNode` | `` | The content of the component. |
| `direction` | `ResponsiveStyleValue<"row" | "row-reverse" | "column" | "column-reverse">` | `'column'` | Defines the `flex-direction` style property. It is applied for all screen sizes. |
| `spacing` | `ResponsiveStyleValue<string | number>` | `0` | Defines the space between immediate children. |
| `divider` | `ReactNode` | `` | Add an element between each child. |
| `useFlexGap` | `boolean` | `false` | If `true`, the CSS flexbox `gap` is used instead of applying `margin` to children.  While CSS `gap` removes the [known limitations](https://mui.com/joy-ui/react-stack/#limitations), it is not fully supported in some browsers. We recommend checking https://caniuse.com/?search=flex%20gap before using this flag.  To enable this flag globally, follow the [theme's default props](https://mui.com/material-ui/customization/theme-components/#default-props) configuration. |
| `sx` | `SxProps<Theme>` | `` | The system prop, which allows defining system overrides as well as additional CSS styles. |
| `border` | `ResponsiveStyleValue<number | (string & {}) | "inset" | "hidden" | "-moz-initial" | "inherit" | "initial" | "revert" | "revert-layer" | "unset" | "medium" | "thick" | "thin" | "dashed" | "dotted" | ... 183 more ... | "currentcolor"> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderTop` | `ResponsiveStyleValue<BorderTop<string | number> | readonly NonNullable<BorderTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderRight` | `ResponsiveStyleValue<BorderRight<string | number> | readonly NonNullable<BorderRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderBottom` | `ResponsiveStyleValue<BorderBottom<string | number> | readonly NonNullable<BorderBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderLeft` | `ResponsiveStyleValue<BorderLeft<string | number> | readonly NonNullable<BorderLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderColor` | `ResponsiveStyleValue<BorderColor | readonly string[]> | ((theme: Theme) => ResponsiveStyleValue<BorderColor | readonly string[]>)` | `` |  |
| `borderRadius` | `ResponsiveStyleValue<BorderRadius<string | number> | readonly NonNullable<BorderRadius<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `display` | `ResponsiveStyleValue<readonly string[] | Display> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | Display>)` | `` |  |
| `displayPrint` | `ResponsiveStyleValue<readonly string[] | Display> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | Display>)` | `` |  |
| `overflow` | `ResponsiveStyleValue<readonly string[] | Overflow> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | Overflow>)` | `` |  |
| `textOverflow` | `ResponsiveStyleValue<readonly string[] | TextOverflow> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | TextOverflow>)` | `` |  |
| `visibility` | `ResponsiveStyleValue<Visibility | readonly NonNullable<Visibility>[]> | ((theme: Theme) => ResponsiveStyleValue<Visibility | readonly NonNullable<...>[]>)` | `` |  |
| `whiteSpace` | `ResponsiveStyleValue<readonly string[] | WhiteSpace> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | WhiteSpace>)` | `` |  |
| `flexBasis` | `ResponsiveStyleValue<FlexBasis<string | number> | readonly NonNullable<FlexBasis<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `flexDirection` | `ResponsiveStyleValue<FlexDirection | readonly NonNullable<FlexDirection>[]> | ((theme: Theme) => ResponsiveStyleValue<FlexDirection | readonly NonNullable<...>[]>)` | `` |  |
| `flexWrap` | `ResponsiveStyleValue<FlexWrap | readonly NonNullable<FlexWrap>[]> | ((theme: Theme) => ResponsiveStyleValue<FlexWrap | readonly NonNullable<...>[]>)` | `` |  |
| `justifyContent` | `ResponsiveStyleValue<readonly string[] | JustifyContent> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | JustifyContent>)` | `` |  |
| `alignItems` | `ResponsiveStyleValue<readonly string[] | AlignItems> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | AlignItems>)` | `` |  |
| `alignContent` | `ResponsiveStyleValue<readonly string[] | AlignContent> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | AlignContent>)` | `` |  |
| `order` | `ResponsiveStyleValue<Order | readonly NonNullable<Order>[]> | ((theme: Theme) => ResponsiveStyleValue<Order | readonly NonNullable<Order>[]>)` | `` |  |
| `flex` | `ResponsiveStyleValue<Flex<string | number> | readonly NonNullable<Flex<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<Flex<...> | readonly NonNullable<...>[]>)` | `` |  |
| `flexGrow` | `ResponsiveStyleValue<FlexGrow | readonly NonNullable<FlexGrow>[]> | ((theme: Theme) => ResponsiveStyleValue<FlexGrow | readonly NonNullable<...>[]>)` | `` |  |
| `flexShrink` | `ResponsiveStyleValue<FlexShrink | readonly NonNullable<FlexShrink>[]> | ((theme: Theme) => ResponsiveStyleValue<FlexShrink | readonly NonNullable<...>[]>)` | `` |  |
| `alignSelf` | `ResponsiveStyleValue<readonly string[] | AlignSelf> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | AlignSelf>)` | `` |  |
| `justifyItems` | `ResponsiveStyleValue<readonly string[] | JustifyItems> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | JustifyItems>)` | `` |  |
| `justifySelf` | `ResponsiveStyleValue<readonly string[] | JustifySelf> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | JustifySelf>)` | `` |  |
| `gap` | `ResponsiveStyleValue<Gap<string | number> | readonly NonNullable<Gap<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<Gap<string | number> | readonly NonNullable<...>[]>)` | `` |  |
| `columnGap` | `ResponsiveStyleValue<ColumnGap<string | number> | readonly NonNullable<ColumnGap<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `rowGap` | `ResponsiveStyleValue<RowGap<string | number> | readonly NonNullable<RowGap<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridColumn` | `ResponsiveStyleValue<GridColumn | readonly NonNullable<GridColumn>[]> | ((theme: Theme) => ResponsiveStyleValue<GridColumn | readonly NonNullable<...>[]>)` | `` |  |
| `gridRow` | `ResponsiveStyleValue<GridRow | readonly NonNullable<GridRow>[]> | ((theme: Theme) => ResponsiveStyleValue<GridRow | readonly NonNullable<GridRow>[]>)` | `` |  |
| `gridAutoFlow` | `ResponsiveStyleValue<readonly string[] | GridAutoFlow> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | GridAutoFlow>)` | `` |  |
| `gridAutoColumns` | `ResponsiveStyleValue<GridAutoColumns<string | number> | readonly NonNullable<GridAutoColumns<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridAutoRows` | `ResponsiveStyleValue<GridAutoRows<string | number> | readonly NonNullable<GridAutoRows<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridTemplateColumns` | `ResponsiveStyleValue<GridTemplateColumns<string | number> | readonly NonNullable<GridTemplateColumns<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridTemplateRows` | `ResponsiveStyleValue<GridTemplateRows<string | number> | readonly NonNullable<GridTemplateRows<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridTemplateAreas` | `ResponsiveStyleValue<readonly string[] | GridTemplateAreas> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | GridTemplateAreas>)` | `` |  |
| `gridArea` | `ResponsiveStyleValue<GridArea | readonly NonNullable<GridArea>[]> | ((theme: Theme) => ResponsiveStyleValue<GridArea | readonly NonNullable<...>[]>)` | `` |  |
| `bgcolor` | `ResponsiveStyleValue<readonly string[] | BackgroundColor> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | BackgroundColor>)` | `` |  |
| `color` | `ResponsiveStyleValue<readonly string[] | Color> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | Color>)` | `` |  |
| `zIndex` | `ResponsiveStyleValue<string | (string & {}) | (number & {})> | ((theme: Theme) => ResponsiveStyleValue<string | (string & {}) | (number & {})>)` | `` |  |
| `position` | `ResponsiveStyleValue<Position | readonly NonNullable<Position>[]> | ((theme: Theme) => ResponsiveStyleValue<Position | readonly NonNullable<...>[]>)` | `` |  |
| `top` | `ResponsiveStyleValue<Top<string | number> | readonly NonNullable<Top<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<Top<string | number> | readonly NonNullable<...>[]>)` | `` |  |
| `right` | `ResponsiveStyleValue<Right<string | number> | readonly NonNullable<Right<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `bottom` | `ResponsiveStyleValue<Bottom<string | number> | readonly NonNullable<Bottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `left` | `ResponsiveStyleValue<Left<string | number> | readonly NonNullable<Left<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<Left<...> | readonly NonNullable<...>[]>)` | `` |  |
| `boxShadow` | `ResponsiveStyleValue<number | BoxShadow> | ((theme: Theme) => ResponsiveStyleValue<number | BoxShadow>)` | `` |  |
| `width` | `ResponsiveStyleValue<Width<string | number> | readonly NonNullable<Width<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `maxWidth` | `ResponsiveStyleValue<MaxWidth<string | number> | readonly NonNullable<MaxWidth<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `minWidth` | `ResponsiveStyleValue<MinWidth<string | number> | readonly NonNullable<MinWidth<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `height` | `ResponsiveStyleValue<Height<string | number> | readonly NonNullable<Height<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `maxHeight` | `ResponsiveStyleValue<MaxHeight<string | number> | readonly NonNullable<MaxHeight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `minHeight` | `ResponsiveStyleValue<MinHeight<string | number> | readonly NonNullable<MinHeight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `boxSizing` | `ResponsiveStyleValue<BoxSizing | readonly NonNullable<BoxSizing>[]> | ((theme: Theme) => ResponsiveStyleValue<BoxSizing | readonly NonNullable<...>[]>)` | `` |  |
| `m` | `ResponsiveStyleValue<Margin<string | number> | readonly NonNullable<Margin<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `mt` | `ResponsiveStyleValue<MarginTop<string | number> | readonly NonNullable<MarginTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `mr` | `ResponsiveStyleValue<MarginRight<string | number> | readonly NonNullable<MarginRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `mb` | `ResponsiveStyleValue<MarginBottom<string | number> | readonly NonNullable<MarginBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `ml` | `ResponsiveStyleValue<MarginLeft<string | number> | readonly NonNullable<MarginLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `mx` | `ResponsiveStyleValue<MarginLeft<string | number> | readonly NonNullable<MarginLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `my` | `ResponsiveStyleValue<MarginTop<string | number> | readonly NonNullable<MarginTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `p` | `ResponsiveStyleValue<Padding<string | number> | readonly NonNullable<Padding<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `pt` | `ResponsiveStyleValue<PaddingTop<string | number> | readonly NonNullable<PaddingTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `pr` | `ResponsiveStyleValue<PaddingRight<string | number> | readonly NonNullable<PaddingRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `pb` | `ResponsiveStyleValue<PaddingBottom<string | number> | readonly NonNullable<PaddingBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `pl` | `ResponsiveStyleValue<PaddingLeft<string | number> | readonly NonNullable<PaddingLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `px` | `ResponsiveStyleValue<PaddingLeft<string | number> | readonly NonNullable<PaddingLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `py` | `ResponsiveStyleValue<PaddingTop<string | number> | readonly NonNullable<PaddingTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `margin` | `ResponsiveStyleValue<Margin<string | number> | readonly NonNullable<Margin<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginTop` | `ResponsiveStyleValue<MarginTop<string | number> | readonly NonNullable<MarginTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginRight` | `ResponsiveStyleValue<MarginRight<string | number> | readonly NonNullable<MarginRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginBottom` | `ResponsiveStyleValue<MarginBottom<string | number> | readonly NonNullable<MarginBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginLeft` | `ResponsiveStyleValue<MarginLeft<string | number> | readonly NonNullable<MarginLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginX` | `ResponsiveStyleValue<MarginLeft<string | number> | readonly NonNullable<MarginLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginY` | `ResponsiveStyleValue<MarginTop<string | number> | readonly NonNullable<MarginTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginInline` | `ResponsiveStyleValue<MarginInline<string | number> | readonly NonNullable<MarginInline<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginInlineStart` | `ResponsiveStyleValue<MarginInlineStart<string | number> | readonly NonNullable<MarginInlineStart<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginInlineEnd` | `ResponsiveStyleValue<MarginInlineEnd<string | number> | readonly NonNullable<MarginInlineEnd<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginBlock` | `ResponsiveStyleValue<MarginBlock<string | number> | readonly NonNullable<MarginBlock<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginBlockStart` | `ResponsiveStyleValue<MarginBlockStart<string | number> | readonly NonNullable<MarginBlockStart<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginBlockEnd` | `ResponsiveStyleValue<MarginBlockEnd<string | number> | readonly NonNullable<MarginBlockEnd<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `padding` | `ResponsiveStyleValue<Padding<string | number> | readonly NonNullable<Padding<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingTop` | `ResponsiveStyleValue<PaddingTop<string | number> | readonly NonNullable<PaddingTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingRight` | `ResponsiveStyleValue<PaddingRight<string | number> | readonly NonNullable<PaddingRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingBottom` | `ResponsiveStyleValue<PaddingBottom<string | number> | readonly NonNullable<PaddingBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingLeft` | `ResponsiveStyleValue<PaddingLeft<string | number> | readonly NonNullable<PaddingLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingX` | `ResponsiveStyleValue<PaddingLeft<string | number> | readonly NonNullable<PaddingLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingY` | `ResponsiveStyleValue<PaddingTop<string | number> | readonly NonNullable<PaddingTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingInline` | `ResponsiveStyleValue<PaddingInline<string | number> | readonly NonNullable<PaddingInline<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingInlineStart` | `ResponsiveStyleValue<PaddingInlineStart<string | number> | readonly NonNullable<PaddingInlineStart<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingInlineEnd` | `ResponsiveStyleValue<PaddingInlineEnd<string | number> | readonly NonNullable<PaddingInlineEnd<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingBlock` | `ResponsiveStyleValue<PaddingBlock<string | number> | readonly NonNullable<PaddingBlock<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingBlockStart` | `ResponsiveStyleValue<PaddingBlockStart<string | number> | readonly NonNullable<PaddingBlockStart<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingBlockEnd` | `ResponsiveStyleValue<PaddingBlockEnd<string | number> | readonly NonNullable<PaddingBlockEnd<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `typography` | `ResponsiveStyleValue<string> | ((theme: Theme) => ResponsiveStyleValue<string>)` | `` |  |
| `fontFamily` | `ResponsiveStyleValue<readonly string[] | FontFamily> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | FontFamily>)` | `` |  |
| `fontSize` | `ResponsiveStyleValue<FontSize<string | number> | readonly NonNullable<FontSize<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `fontStyle` | `ResponsiveStyleValue<readonly string[] | FontStyle> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | FontStyle>)` | `` |  |
| `fontWeight` | `ResponsiveStyleValue<string | (string & {}) | (number & {})> | ((theme: Theme) => ResponsiveStyleValue<string | (string & {}) | (number & {})>)` | `` |  |
| `letterSpacing` | `ResponsiveStyleValue<LetterSpacing<string | number> | readonly NonNullable<LetterSpacing<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `lineHeight` | `ResponsiveStyleValue<LineHeight<string | number> | readonly NonNullable<LineHeight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `textAlign` | `ResponsiveStyleValue<TextAlign | readonly NonNullable<TextAlign>[]> | ((theme: Theme) => ResponsiveStyleValue<TextAlign | readonly NonNullable<...>[]>)` | `` |  |
| `textTransform` | `ResponsiveStyleValue<TextTransform | readonly NonNullable<TextTransform>[]> | ((theme: Theme) => ResponsiveStyleValue<TextTransform | readonly NonNullable<...>[]>)` | `` |  |
| `className` | `string` | `` |  |
| `style` | `CSSProperties` | `` |  |
| `classes` | `Partial<ClassNameMap<never>>` | `` | Override or extend the styles applied to the component. |
| `content` | `string` | `` |  |
| `translate` | `"yes" | "no"` | `` |  |
| `ref` | `Ref<HTMLDivElement>` | `` |  |
| `slot` | `string` | `` |  |
| `title` | `string` | `` |  |
| `key` | `Key` | `` |  |
| `defaultChecked` | `boolean` | `` |  |
| `defaultValue` | `string | number | readonly string[]` | `` |  |
| `suppressContentEditableWarning` | `boolean` | `` |  |
| `suppressHydrationWarning` | `boolean` | `` |  |
| `accessKey` | `string` | `` |  |
| `autoCapitalize` | `(string & {}) | "none" | "off" | "on" | "sentences" | "words" | "characters"` | `` |  |
| `autoFocus` | `boolean` | `` |  |
| `contentEditable` | `"inherit" | Booleanish | "plaintext-only"` | `` |  |
| `contextMenu` | `string` | `` |  |
| `dir` | `string` | `` |  |
| `draggable` | `Booleanish` | `` |  |
| `enterKeyHint` | `"search" | "enter" | "done" | "go" | "next" | "previous" | "send"` | `` |  |
| `hidden` | `boolean` | `` |  |
| `id` | `string` | `` |  |
| `lang` | `string` | `` |  |
| `nonce` | `string` | `` |  |
| `spellCheck` | `Booleanish` | `` |  |
| `tabIndex` | `number` | `` |  |
| `radioGroup` | `string` | `` |  |
| `role` | `AriaRole` | `` |  |
| `about` | `string` | `` |  |
| `datatype` | `string` | `` |  |
| `inlist` | `any` | `` |  |
| `prefix` | `string` | `` |  |
| `property` | `string` | `` |  |
| `rel` | `string` | `` |  |
| `resource` | `string` | `` |  |
| `rev` | `string` | `` |  |
| `typeof` | `string` | `` |  |
| `vocab` | `string` | `` |  |
| `autoCorrect` | `string` | `` |  |
| `autoSave` | `string` | `` |  |
| `itemProp` | `string` | `` |  |
| `itemScope` | `boolean` | `` |  |
| `itemType` | `string` | `` |  |
| `itemID` | `string` | `` |  |
| `itemRef` | `string` | `` |  |
| `results` | `number` | `` |  |
| `security` | `string` | `` |  |
| `unselectable` | `"off" | "on"` | `` |  |
| `inputMode` | `"search" | "text" | "none" | "tel" | "url" | "email" | "numeric" | "decimal"` | `` | Hints at the type of data that might be entered by the user while editing the element or its contents @see {@link https://html.spec.whatwg.org/multipage/interaction.html#input-modalities:-the-inputmode-attribute} |
| `is` | `string` | `` | Specify that a standard HTML element should behave like a defined custom built-in element @see {@link https://html.spec.whatwg.org/multipage/custom-elements.html#attr-is} |
| `exportparts` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/exportparts} |
| `part` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/part} |
| `aria-activedescendant` | `string` | `` | Identifies the currently active element when DOM focus is on a composite widget, textbox, group, or application. |
| `aria-atomic` | `Booleanish` | `` | Indicates whether assistive technologies will present all, or only parts of, the changed region based on the change notifications defined by the aria-relevant attribute. |
| `aria-autocomplete` | `"none" | "inline" | "list" | "both"` | `` | Indicates whether inputting text could trigger display of one or more predictions of the user's intended value for an input and specifies how predictions would be presented if they are made. |
| `aria-braillelabel` | `string` | `` | Defines a string value that labels the current element, which is intended to be converted into Braille. @see aria-label. |
| `aria-brailleroledescription` | `string` | `` | Defines a human-readable, author-localized abbreviated description for the role of an element, which is intended to be converted into Braille. @see aria-roledescription. |
| `aria-busy` | `Booleanish` | `` |  |
| `aria-checked` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "checked" state of checkboxes, radio buttons, and other widgets. @see aria-pressed @see aria-selected. |
| `aria-colcount` | `number` | `` | Defines the total number of columns in a table, grid, or treegrid. @see aria-colindex. |
| `aria-colindex` | `number` | `` | Defines an element's column index or position with respect to the total number of columns within a table, grid, or treegrid. @see aria-colcount @see aria-colspan. |
| `aria-colindextext` | `string` | `` | Defines a human readable text alternative of aria-colindex. @see aria-rowindextext. |
| `aria-colspan` | `number` | `` | Defines the number of columns spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-colindex @see aria-rowspan. |
| `aria-controls` | `string` | `` | Identifies the element (or elements) whose contents or presence are controlled by the current element. @see aria-owns. |
| `aria-current` | `boolean | "page" | "time" | "true" | "false" | "step" | "location" | "date"` | `` | Indicates the element that represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | `` | Identifies the element (or elements) that describes the object. @see aria-labelledby |
| `aria-description` | `string` | `` | Defines a string value that describes or annotates the current element. @see related aria-describedby. |
| `aria-details` | `string` | `` | Identifies the element that provides a detailed, extended description for the object. @see aria-describedby. |
| `aria-disabled` | `Booleanish` | `` | Indicates that the element is perceivable but disabled, so it is not editable or otherwise operable. @see aria-hidden @see aria-readonly. |
| `aria-dropeffect` | `"link" | "none" | "copy" | "execute" | "move" | "popup"` | `` | Indicates what functions can be performed when a dragged object is released on the drop target. @deprecated in ARIA 1.1 |
| `aria-errormessage` | `string` | `` | Identifies the element that provides an error message for the object. @see aria-invalid @see aria-describedby. |
| `aria-expanded` | `Booleanish` | `` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-flowto` | `string` | `` | Identifies the next element (or elements) in an alternate reading order of content which, at the user's discretion, allows assistive technology to override the general default of reading in document source order. |
| `aria-grabbed` | `Booleanish` | `` | Indicates an element's "grabbed" state in a drag-and-drop operation. @deprecated in ARIA 1.1 |
| `aria-haspopup` | `boolean | "grid" | "dialog" | "menu" | "true" | "false" | "listbox" | "tree"` | `` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-hidden` | `Booleanish` | `` | Indicates whether the element is exposed to an accessibility API. @see aria-disabled. |
| `aria-invalid` | `boolean | "true" | "false" | "grammar" | "spelling"` | `` | Indicates the entered value does not conform to the format expected by the application. @see aria-errormessage. |
| `aria-keyshortcuts` | `string` | `` | Indicates keyboard shortcuts that an author has implemented to activate or give focus to an element. |
| `aria-label` | `string` | `` | Defines a string value that labels the current element. @see aria-labelledby. |
| `aria-labelledby` | `string` | `` | Identifies the element (or elements) that labels the current element. @see aria-describedby. |
| `aria-level` | `number` | `` | Defines the hierarchical level of an element within a structure. |
| `aria-live` | `"off" | "assertive" | "polite"` | `` | Indicates that an element will be updated, and describes the types of updates the user agents, assistive technologies, and user can expect from the live region. |
| `aria-modal` | `Booleanish` | `` | Indicates whether an element is modal when displayed. |
| `aria-multiline` | `Booleanish` | `` | Indicates whether a text box accepts multiple lines of input or only a single line. |
| `aria-multiselectable` | `Booleanish` | `` | Indicates that the user may select more than one item from the current selectable descendants. |
| `aria-orientation` | `"horizontal" | "vertical"` | `` | Indicates whether the element's orientation is horizontal, vertical, or unknown/ambiguous. |
| `aria-owns` | `string` | `` | Identifies an element (or elements) in order to define a visual, functional, or contextual parent/child relationship between DOM elements where the DOM hierarchy cannot be used to represent the relationship. @see aria-controls. |
| `aria-placeholder` | `string` | `` | Defines a short hint (a word or short phrase) intended to aid the user with data entry when the control has no value. A hint could be a sample value or a brief description of the expected format. |
| `aria-posinset` | `number` | `` | Defines an element's number or position in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-setsize. |
| `aria-pressed` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "pressed" state of toggle buttons. @see aria-checked @see aria-selected. |
| `aria-readonly` | `Booleanish` | `` | Indicates that the element is not editable, but is otherwise operable. @see aria-disabled. |
| `aria-relevant` | `"all" | "text" | "additions" | "additions removals" | "additions text" | "removals" | "removals additions" | "removals text" | "text additions" | "text removals"` | `` | Indicates what notifications the user agent will trigger when the accessibility tree within a live region is modified. @see aria-atomic. |
| `aria-required` | `Booleanish` | `` | Indicates that user input is required on the element before a form may be submitted. |
| `aria-roledescription` | `string` | `` | Defines a human-readable, author-localized description for the role of an element. |
| `aria-rowcount` | `number` | `` | Defines the total number of rows in a table, grid, or treegrid. @see aria-rowindex. |
| `aria-rowindex` | `number` | `` | Defines an element's row index or position with respect to the total number of rows within a table, grid, or treegrid. @see aria-rowcount @see aria-rowspan. |
| `aria-rowindextext` | `string` | `` | Defines a human readable text alternative of aria-rowindex. @see aria-colindextext. |
| `aria-rowspan` | `number` | `` | Defines the number of rows spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-rowindex @see aria-colspan. |
| `aria-selected` | `Booleanish` | `` | Indicates the current "selected" state of various widgets. @see aria-checked @see aria-pressed. |
| `aria-setsize` | `number` | `` | Defines the number of items in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-posinset. |
| `aria-sort` | `"none" | "ascending" | "descending" | "other"` | `` | Indicates if items in a table or grid are sorted in ascending or descending order. |
| `aria-valuemax` | `number` | `` | Defines the maximum allowed value for a range widget. |
| `aria-valuemin` | `number` | `` | Defines the minimum allowed value for a range widget. |
| `aria-valuenow` | `number` | `` | Defines the current value for a range widget. @see aria-valuetext. |
| `aria-valuetext` | `string` | `` | Defines the human readable text alternative of aria-valuenow for a range widget. |
| `dangerouslySetInnerHTML` | `{ __html: string | TrustedHTML; }` | `` |  |
| `onCopy` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCopyCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCut` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCutCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onPaste` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onPasteCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionEnd` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionEndCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionStart` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionStartCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionUpdate` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionUpdateCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onFocus` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onFocusCapture` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onBlur` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onBlurCapture` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onChange` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onChangeCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onBeforeInput` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onBeforeInputCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInput` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInputCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onReset` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onResetCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onSubmit` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onSubmitCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInvalid` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInvalidCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onLoad` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onError` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onErrorCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onKeyDown` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyDownCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyPress` | `KeyboardEventHandler<HTMLDivElement>` | `` | @deprecated Use `onKeyUp` or `onKeyDown` instead |
| `onKeyPressCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` | @deprecated Use `onKeyUpCapture` or `onKeyDownCapture` instead |
| `onKeyUp` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyUpCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onAbort` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onAbortCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlay` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayThrough` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayThroughCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onDurationChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onDurationChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEmptied` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEmptiedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEncrypted` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEncryptedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEnded` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEndedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedData` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedDataCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedMetadata` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedMetadataCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadStart` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadStartCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPause` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPauseCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlay` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlayCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlaying` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlayingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onProgress` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onProgressCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onRateChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onRateChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onResize` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onResizeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeeked` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeekedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeeking` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeekingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onStalled` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onStalledCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSuspend` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSuspendCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTimeUpdate` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTimeUpdateCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onVolumeChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onVolumeChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onWaiting` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onWaitingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onAuxClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onAuxClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onContextMenu` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onContextMenuCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDoubleClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDoubleClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDrag` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnd` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEndCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnter` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnterCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragExit` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragExitCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragLeave` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragLeaveCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragOver` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragOverCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragStart` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragStartCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDrop` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDropCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onMouseDown` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseDownCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseEnter` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseLeave` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseMove` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseMoveCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOut` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOutCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOver` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOverCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseUp` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseUpCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onSelect` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSelectCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTouchCancel` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchCancelCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchEnd` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchEndCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchMove` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchMoveCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchStart` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchStartCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onPointerDown` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerDownCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerMove` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerMoveCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerUp` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerUpCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerCancel` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerCancelCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerEnter` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerLeave` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOver` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOverCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOut` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOutCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onGotPointerCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onGotPointerCaptureCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onLostPointerCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onLostPointerCaptureCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onScroll` | `UIEventHandler<HTMLDivElement>` | `` |  |
| `onScrollCapture` | `UIEventHandler<HTMLDivElement>` | `` |  |
| `onWheel` | `WheelEventHandler<HTMLDivElement>` | `` |  |
| `onWheelCapture` | `WheelEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationStart` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationStartCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationEnd` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationEndCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationIteration` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationIterationCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onTransitionEnd` | `TransitionEventHandler<HTMLDivElement>` | `` |  |
| `onTransitionEndCapture` | `TransitionEventHandler<HTMLDivElement>` | `` |  |
| `component` | `ElementType<any, keyof IntrinsicElements>` | `` |  |

## HStack

A helper component that renders a horizontal flex stack (flex-direction: row) using MUI's Stack.

### Quick examples

- Basic usage:
```tsx
<HStack spacing={2}>
  <Box>Item 1</Box>
  <Box>Item 2</Box>
</HStack>
```
- With shorthand props:
```tsx
<HStack gap={2} align="center" justify="space-between">
  <Box>Left</Box>
  <Box>Right</Box>
</HStack>
```
- Ref access (preferred):
```tsx
const ref = useRef<HTMLDivElement>(null);
<HStack ref={ref}>...</HStack>
```

Note: `innerRef` is deprecated. Please use the standard React `ref` instead. The `gap`, `align`, and `justify` shorthands map to `spacing`, `alignItems`, and `justifyContent` respectively when those are not provided.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `innerRef` | `RefObject<HTMLDivElement>` | `` |  |
| `children` | `ReactNode` | `` | The content of the component. |
| `direction` | `ResponsiveStyleValue<"row" | "row-reverse" | "column" | "column-reverse">` | `'column'` | Defines the `flex-direction` style property. It is applied for all screen sizes. |
| `spacing` | `ResponsiveStyleValue<string | number>` | `0` | Defines the space between immediate children. |
| `divider` | `ReactNode` | `` | Add an element between each child. |
| `useFlexGap` | `boolean` | `false` | If `true`, the CSS flexbox `gap` is used instead of applying `margin` to children.  While CSS `gap` removes the [known limitations](https://mui.com/joy-ui/react-stack/#limitations), it is not fully supported in some browsers. We recommend checking https://caniuse.com/?search=flex%20gap before using this flag.  To enable this flag globally, follow the [theme's default props](https://mui.com/material-ui/customization/theme-components/#default-props) configuration. |
| `sx` | `SxProps<Theme>` | `` | The system prop, which allows defining system overrides as well as additional CSS styles. |
| `border` | `ResponsiveStyleValue<number | (string & {}) | "inset" | "hidden" | "-moz-initial" | "inherit" | "initial" | "revert" | "revert-layer" | "unset" | "medium" | "thick" | "thin" | "dashed" | "dotted" | ... 183 more ... | "currentcolor"> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderTop` | `ResponsiveStyleValue<BorderTop<string | number> | readonly NonNullable<BorderTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderRight` | `ResponsiveStyleValue<BorderRight<string | number> | readonly NonNullable<BorderRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderBottom` | `ResponsiveStyleValue<BorderBottom<string | number> | readonly NonNullable<BorderBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderLeft` | `ResponsiveStyleValue<BorderLeft<string | number> | readonly NonNullable<BorderLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `borderColor` | `ResponsiveStyleValue<BorderColor | readonly string[]> | ((theme: Theme) => ResponsiveStyleValue<BorderColor | readonly string[]>)` | `` |  |
| `borderRadius` | `ResponsiveStyleValue<BorderRadius<string | number> | readonly NonNullable<BorderRadius<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `display` | `ResponsiveStyleValue<readonly string[] | Display> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | Display>)` | `` |  |
| `displayPrint` | `ResponsiveStyleValue<readonly string[] | Display> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | Display>)` | `` |  |
| `overflow` | `ResponsiveStyleValue<readonly string[] | Overflow> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | Overflow>)` | `` |  |
| `textOverflow` | `ResponsiveStyleValue<readonly string[] | TextOverflow> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | TextOverflow>)` | `` |  |
| `visibility` | `ResponsiveStyleValue<Visibility | readonly NonNullable<Visibility>[]> | ((theme: Theme) => ResponsiveStyleValue<Visibility | readonly NonNullable<...>[]>)` | `` |  |
| `whiteSpace` | `ResponsiveStyleValue<readonly string[] | WhiteSpace> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | WhiteSpace>)` | `` |  |
| `flexBasis` | `ResponsiveStyleValue<FlexBasis<string | number> | readonly NonNullable<FlexBasis<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `flexDirection` | `ResponsiveStyleValue<FlexDirection | readonly NonNullable<FlexDirection>[]> | ((theme: Theme) => ResponsiveStyleValue<FlexDirection | readonly NonNullable<...>[]>)` | `` |  |
| `flexWrap` | `ResponsiveStyleValue<FlexWrap | readonly NonNullable<FlexWrap>[]> | ((theme: Theme) => ResponsiveStyleValue<FlexWrap | readonly NonNullable<...>[]>)` | `` |  |
| `justifyContent` | `ResponsiveStyleValue<readonly string[] | JustifyContent> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | JustifyContent>)` | `` |  |
| `alignItems` | `ResponsiveStyleValue<readonly string[] | AlignItems> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | AlignItems>)` | `` |  |
| `alignContent` | `ResponsiveStyleValue<readonly string[] | AlignContent> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | AlignContent>)` | `` |  |
| `order` | `ResponsiveStyleValue<Order | readonly NonNullable<Order>[]> | ((theme: Theme) => ResponsiveStyleValue<Order | readonly NonNullable<Order>[]>)` | `` |  |
| `flex` | `ResponsiveStyleValue<Flex<string | number> | readonly NonNullable<Flex<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<Flex<...> | readonly NonNullable<...>[]>)` | `` |  |
| `flexGrow` | `ResponsiveStyleValue<FlexGrow | readonly NonNullable<FlexGrow>[]> | ((theme: Theme) => ResponsiveStyleValue<FlexGrow | readonly NonNullable<...>[]>)` | `` |  |
| `flexShrink` | `ResponsiveStyleValue<FlexShrink | readonly NonNullable<FlexShrink>[]> | ((theme: Theme) => ResponsiveStyleValue<FlexShrink | readonly NonNullable<...>[]>)` | `` |  |
| `alignSelf` | `ResponsiveStyleValue<readonly string[] | AlignSelf> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | AlignSelf>)` | `` |  |
| `justifyItems` | `ResponsiveStyleValue<readonly string[] | JustifyItems> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | JustifyItems>)` | `` |  |
| `justifySelf` | `ResponsiveStyleValue<readonly string[] | JustifySelf> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | JustifySelf>)` | `` |  |
| `gap` | `ResponsiveStyleValue<Gap<string | number> | readonly NonNullable<Gap<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<Gap<string | number> | readonly NonNullable<...>[]>)` | `` |  |
| `columnGap` | `ResponsiveStyleValue<ColumnGap<string | number> | readonly NonNullable<ColumnGap<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `rowGap` | `ResponsiveStyleValue<RowGap<string | number> | readonly NonNullable<RowGap<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridColumn` | `ResponsiveStyleValue<GridColumn | readonly NonNullable<GridColumn>[]> | ((theme: Theme) => ResponsiveStyleValue<GridColumn | readonly NonNullable<...>[]>)` | `` |  |
| `gridRow` | `ResponsiveStyleValue<GridRow | readonly NonNullable<GridRow>[]> | ((theme: Theme) => ResponsiveStyleValue<GridRow | readonly NonNullable<GridRow>[]>)` | `` |  |
| `gridAutoFlow` | `ResponsiveStyleValue<readonly string[] | GridAutoFlow> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | GridAutoFlow>)` | `` |  |
| `gridAutoColumns` | `ResponsiveStyleValue<GridAutoColumns<string | number> | readonly NonNullable<GridAutoColumns<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridAutoRows` | `ResponsiveStyleValue<GridAutoRows<string | number> | readonly NonNullable<GridAutoRows<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridTemplateColumns` | `ResponsiveStyleValue<GridTemplateColumns<string | number> | readonly NonNullable<GridTemplateColumns<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridTemplateRows` | `ResponsiveStyleValue<GridTemplateRows<string | number> | readonly NonNullable<GridTemplateRows<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `gridTemplateAreas` | `ResponsiveStyleValue<readonly string[] | GridTemplateAreas> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | GridTemplateAreas>)` | `` |  |
| `gridArea` | `ResponsiveStyleValue<GridArea | readonly NonNullable<GridArea>[]> | ((theme: Theme) => ResponsiveStyleValue<GridArea | readonly NonNullable<...>[]>)` | `` |  |
| `bgcolor` | `ResponsiveStyleValue<readonly string[] | BackgroundColor> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | BackgroundColor>)` | `` |  |
| `color` | `ResponsiveStyleValue<readonly string[] | Color> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | Color>)` | `` |  |
| `zIndex` | `ResponsiveStyleValue<string | (string & {}) | (number & {})> | ((theme: Theme) => ResponsiveStyleValue<string | (string & {}) | (number & {})>)` | `` |  |
| `position` | `ResponsiveStyleValue<Position | readonly NonNullable<Position>[]> | ((theme: Theme) => ResponsiveStyleValue<Position | readonly NonNullable<...>[]>)` | `` |  |
| `top` | `ResponsiveStyleValue<Top<string | number> | readonly NonNullable<Top<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<Top<string | number> | readonly NonNullable<...>[]>)` | `` |  |
| `right` | `ResponsiveStyleValue<Right<string | number> | readonly NonNullable<Right<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `bottom` | `ResponsiveStyleValue<Bottom<string | number> | readonly NonNullable<Bottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `left` | `ResponsiveStyleValue<Left<string | number> | readonly NonNullable<Left<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<Left<...> | readonly NonNullable<...>[]>)` | `` |  |
| `boxShadow` | `ResponsiveStyleValue<number | BoxShadow> | ((theme: Theme) => ResponsiveStyleValue<number | BoxShadow>)` | `` |  |
| `width` | `ResponsiveStyleValue<Width<string | number> | readonly NonNullable<Width<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `maxWidth` | `ResponsiveStyleValue<MaxWidth<string | number> | readonly NonNullable<MaxWidth<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `minWidth` | `ResponsiveStyleValue<MinWidth<string | number> | readonly NonNullable<MinWidth<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `height` | `ResponsiveStyleValue<Height<string | number> | readonly NonNullable<Height<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `maxHeight` | `ResponsiveStyleValue<MaxHeight<string | number> | readonly NonNullable<MaxHeight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `minHeight` | `ResponsiveStyleValue<MinHeight<string | number> | readonly NonNullable<MinHeight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `boxSizing` | `ResponsiveStyleValue<BoxSizing | readonly NonNullable<BoxSizing>[]> | ((theme: Theme) => ResponsiveStyleValue<BoxSizing | readonly NonNullable<...>[]>)` | `` |  |
| `m` | `ResponsiveStyleValue<Margin<string | number> | readonly NonNullable<Margin<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `mt` | `ResponsiveStyleValue<MarginTop<string | number> | readonly NonNullable<MarginTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `mr` | `ResponsiveStyleValue<MarginRight<string | number> | readonly NonNullable<MarginRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `mb` | `ResponsiveStyleValue<MarginBottom<string | number> | readonly NonNullable<MarginBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `ml` | `ResponsiveStyleValue<MarginLeft<string | number> | readonly NonNullable<MarginLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `mx` | `ResponsiveStyleValue<MarginLeft<string | number> | readonly NonNullable<MarginLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `my` | `ResponsiveStyleValue<MarginTop<string | number> | readonly NonNullable<MarginTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `p` | `ResponsiveStyleValue<Padding<string | number> | readonly NonNullable<Padding<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `pt` | `ResponsiveStyleValue<PaddingTop<string | number> | readonly NonNullable<PaddingTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `pr` | `ResponsiveStyleValue<PaddingRight<string | number> | readonly NonNullable<PaddingRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `pb` | `ResponsiveStyleValue<PaddingBottom<string | number> | readonly NonNullable<PaddingBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `pl` | `ResponsiveStyleValue<PaddingLeft<string | number> | readonly NonNullable<PaddingLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `px` | `ResponsiveStyleValue<PaddingLeft<string | number> | readonly NonNullable<PaddingLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `py` | `ResponsiveStyleValue<PaddingTop<string | number> | readonly NonNullable<PaddingTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `margin` | `ResponsiveStyleValue<Margin<string | number> | readonly NonNullable<Margin<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginTop` | `ResponsiveStyleValue<MarginTop<string | number> | readonly NonNullable<MarginTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginRight` | `ResponsiveStyleValue<MarginRight<string | number> | readonly NonNullable<MarginRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginBottom` | `ResponsiveStyleValue<MarginBottom<string | number> | readonly NonNullable<MarginBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginLeft` | `ResponsiveStyleValue<MarginLeft<string | number> | readonly NonNullable<MarginLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginX` | `ResponsiveStyleValue<MarginLeft<string | number> | readonly NonNullable<MarginLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginY` | `ResponsiveStyleValue<MarginTop<string | number> | readonly NonNullable<MarginTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginInline` | `ResponsiveStyleValue<MarginInline<string | number> | readonly NonNullable<MarginInline<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginInlineStart` | `ResponsiveStyleValue<MarginInlineStart<string | number> | readonly NonNullable<MarginInlineStart<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginInlineEnd` | `ResponsiveStyleValue<MarginInlineEnd<string | number> | readonly NonNullable<MarginInlineEnd<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginBlock` | `ResponsiveStyleValue<MarginBlock<string | number> | readonly NonNullable<MarginBlock<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginBlockStart` | `ResponsiveStyleValue<MarginBlockStart<string | number> | readonly NonNullable<MarginBlockStart<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `marginBlockEnd` | `ResponsiveStyleValue<MarginBlockEnd<string | number> | readonly NonNullable<MarginBlockEnd<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `padding` | `ResponsiveStyleValue<Padding<string | number> | readonly NonNullable<Padding<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingTop` | `ResponsiveStyleValue<PaddingTop<string | number> | readonly NonNullable<PaddingTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingRight` | `ResponsiveStyleValue<PaddingRight<string | number> | readonly NonNullable<PaddingRight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingBottom` | `ResponsiveStyleValue<PaddingBottom<string | number> | readonly NonNullable<PaddingBottom<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingLeft` | `ResponsiveStyleValue<PaddingLeft<string | number> | readonly NonNullable<PaddingLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingX` | `ResponsiveStyleValue<PaddingLeft<string | number> | readonly NonNullable<PaddingLeft<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingY` | `ResponsiveStyleValue<PaddingTop<string | number> | readonly NonNullable<PaddingTop<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingInline` | `ResponsiveStyleValue<PaddingInline<string | number> | readonly NonNullable<PaddingInline<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingInlineStart` | `ResponsiveStyleValue<PaddingInlineStart<string | number> | readonly NonNullable<PaddingInlineStart<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingInlineEnd` | `ResponsiveStyleValue<PaddingInlineEnd<string | number> | readonly NonNullable<PaddingInlineEnd<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingBlock` | `ResponsiveStyleValue<PaddingBlock<string | number> | readonly NonNullable<PaddingBlock<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingBlockStart` | `ResponsiveStyleValue<PaddingBlockStart<string | number> | readonly NonNullable<PaddingBlockStart<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `paddingBlockEnd` | `ResponsiveStyleValue<PaddingBlockEnd<string | number> | readonly NonNullable<PaddingBlockEnd<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `typography` | `ResponsiveStyleValue<string> | ((theme: Theme) => ResponsiveStyleValue<string>)` | `` |  |
| `fontFamily` | `ResponsiveStyleValue<readonly string[] | FontFamily> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | FontFamily>)` | `` |  |
| `fontSize` | `ResponsiveStyleValue<FontSize<string | number> | readonly NonNullable<FontSize<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `fontStyle` | `ResponsiveStyleValue<readonly string[] | FontStyle> | ((theme: Theme) => ResponsiveStyleValue<readonly string[] | FontStyle>)` | `` |  |
| `fontWeight` | `ResponsiveStyleValue<string | (string & {}) | (number & {})> | ((theme: Theme) => ResponsiveStyleValue<string | (string & {}) | (number & {})>)` | `` |  |
| `letterSpacing` | `ResponsiveStyleValue<LetterSpacing<string | number> | readonly NonNullable<LetterSpacing<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `lineHeight` | `ResponsiveStyleValue<LineHeight<string | number> | readonly NonNullable<LineHeight<string | number>>[]> | ((theme: Theme) => ResponsiveStyleValue<...>)` | `` |  |
| `textAlign` | `ResponsiveStyleValue<TextAlign | readonly NonNullable<TextAlign>[]> | ((theme: Theme) => ResponsiveStyleValue<TextAlign | readonly NonNullable<...>[]>)` | `` |  |
| `textTransform` | `ResponsiveStyleValue<TextTransform | readonly NonNullable<TextTransform>[]> | ((theme: Theme) => ResponsiveStyleValue<TextTransform | readonly NonNullable<...>[]>)` | `` |  |
| `className` | `string` | `` |  |
| `style` | `CSSProperties` | `` |  |
| `classes` | `Partial<ClassNameMap<never>>` | `` | Override or extend the styles applied to the component. |
| `content` | `string` | `` |  |
| `translate` | `"yes" | "no"` | `` |  |
| `ref` | `Ref<HTMLDivElement>` | `` |  |
| `slot` | `string` | `` |  |
| `title` | `string` | `` |  |
| `key` | `Key` | `` |  |
| `defaultChecked` | `boolean` | `` |  |
| `defaultValue` | `string | number | readonly string[]` | `` |  |
| `suppressContentEditableWarning` | `boolean` | `` |  |
| `suppressHydrationWarning` | `boolean` | `` |  |
| `accessKey` | `string` | `` |  |
| `autoCapitalize` | `(string & {}) | "none" | "off" | "on" | "sentences" | "words" | "characters"` | `` |  |
| `autoFocus` | `boolean` | `` |  |
| `contentEditable` | `"inherit" | Booleanish | "plaintext-only"` | `` |  |
| `contextMenu` | `string` | `` |  |
| `dir` | `string` | `` |  |
| `draggable` | `Booleanish` | `` |  |
| `enterKeyHint` | `"search" | "enter" | "done" | "go" | "next" | "previous" | "send"` | `` |  |
| `hidden` | `boolean` | `` |  |
| `id` | `string` | `` |  |
| `lang` | `string` | `` |  |
| `nonce` | `string` | `` |  |
| `spellCheck` | `Booleanish` | `` |  |
| `tabIndex` | `number` | `` |  |
| `radioGroup` | `string` | `` |  |
| `role` | `AriaRole` | `` |  |
| `about` | `string` | `` |  |
| `datatype` | `string` | `` |  |
| `inlist` | `any` | `` |  |
| `prefix` | `string` | `` |  |
| `property` | `string` | `` |  |
| `rel` | `string` | `` |  |
| `resource` | `string` | `` |  |
| `rev` | `string` | `` |  |
| `typeof` | `string` | `` |  |
| `vocab` | `string` | `` |  |
| `autoCorrect` | `string` | `` |  |
| `autoSave` | `string` | `` |  |
| `itemProp` | `string` | `` |  |
| `itemScope` | `boolean` | `` |  |
| `itemType` | `string` | `` |  |
| `itemID` | `string` | `` |  |
| `itemRef` | `string` | `` |  |
| `results` | `number` | `` |  |
| `security` | `string` | `` |  |
| `unselectable` | `"off" | "on"` | `` |  |
| `inputMode` | `"search" | "text" | "none" | "tel" | "url" | "email" | "numeric" | "decimal"` | `` | Hints at the type of data that might be entered by the user while editing the element or its contents @see {@link https://html.spec.whatwg.org/multipage/interaction.html#input-modalities:-the-inputmode-attribute} |
| `is` | `string` | `` | Specify that a standard HTML element should behave like a defined custom built-in element @see {@link https://html.spec.whatwg.org/multipage/custom-elements.html#attr-is} |
| `exportparts` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/exportparts} |
| `part` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/part} |
| `aria-activedescendant` | `string` | `` | Identifies the currently active element when DOM focus is on a composite widget, textbox, group, or application. |
| `aria-atomic` | `Booleanish` | `` | Indicates whether assistive technologies will present all, or only parts of, the changed region based on the change notifications defined by the aria-relevant attribute. |
| `aria-autocomplete` | `"none" | "inline" | "list" | "both"` | `` | Indicates whether inputting text could trigger display of one or more predictions of the user's intended value for an input and specifies how predictions would be presented if they are made. |
| `aria-braillelabel` | `string` | `` | Defines a string value that labels the current element, which is intended to be converted into Braille. @see aria-label. |
| `aria-brailleroledescription` | `string` | `` | Defines a human-readable, author-localized abbreviated description for the role of an element, which is intended to be converted into Braille. @see aria-roledescription. |
| `aria-busy` | `Booleanish` | `` |  |
| `aria-checked` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "checked" state of checkboxes, radio buttons, and other widgets. @see aria-pressed @see aria-selected. |
| `aria-colcount` | `number` | `` | Defines the total number of columns in a table, grid, or treegrid. @see aria-colindex. |
| `aria-colindex` | `number` | `` | Defines an element's column index or position with respect to the total number of columns within a table, grid, or treegrid. @see aria-colcount @see aria-colspan. |
| `aria-colindextext` | `string` | `` | Defines a human readable text alternative of aria-colindex. @see aria-rowindextext. |
| `aria-colspan` | `number` | `` | Defines the number of columns spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-colindex @see aria-rowspan. |
| `aria-controls` | `string` | `` | Identifies the element (or elements) whose contents or presence are controlled by the current element. @see aria-owns. |
| `aria-current` | `boolean | "page" | "time" | "true" | "false" | "step" | "location" | "date"` | `` | Indicates the element that represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | `` | Identifies the element (or elements) that describes the object. @see aria-labelledby |
| `aria-description` | `string` | `` | Defines a string value that describes or annotates the current element. @see related aria-describedby. |
| `aria-details` | `string` | `` | Identifies the element that provides a detailed, extended description for the object. @see aria-describedby. |
| `aria-disabled` | `Booleanish` | `` | Indicates that the element is perceivable but disabled, so it is not editable or otherwise operable. @see aria-hidden @see aria-readonly. |
| `aria-dropeffect` | `"link" | "none" | "copy" | "execute" | "move" | "popup"` | `` | Indicates what functions can be performed when a dragged object is released on the drop target. @deprecated in ARIA 1.1 |
| `aria-errormessage` | `string` | `` | Identifies the element that provides an error message for the object. @see aria-invalid @see aria-describedby. |
| `aria-expanded` | `Booleanish` | `` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-flowto` | `string` | `` | Identifies the next element (or elements) in an alternate reading order of content which, at the user's discretion, allows assistive technology to override the general default of reading in document source order. |
| `aria-grabbed` | `Booleanish` | `` | Indicates an element's "grabbed" state in a drag-and-drop operation. @deprecated in ARIA 1.1 |
| `aria-haspopup` | `boolean | "grid" | "dialog" | "menu" | "true" | "false" | "listbox" | "tree"` | `` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-hidden` | `Booleanish` | `` | Indicates whether the element is exposed to an accessibility API. @see aria-disabled. |
| `aria-invalid` | `boolean | "true" | "false" | "grammar" | "spelling"` | `` | Indicates the entered value does not conform to the format expected by the application. @see aria-errormessage. |
| `aria-keyshortcuts` | `string` | `` | Indicates keyboard shortcuts that an author has implemented to activate or give focus to an element. |
| `aria-label` | `string` | `` | Defines a string value that labels the current element. @see aria-labelledby. |
| `aria-labelledby` | `string` | `` | Identifies the element (or elements) that labels the current element. @see aria-describedby. |
| `aria-level` | `number` | `` | Defines the hierarchical level of an element within a structure. |
| `aria-live` | `"off" | "assertive" | "polite"` | `` | Indicates that an element will be updated, and describes the types of updates the user agents, assistive technologies, and user can expect from the live region. |
| `aria-modal` | `Booleanish` | `` | Indicates whether an element is modal when displayed. |
| `aria-multiline` | `Booleanish` | `` | Indicates whether a text box accepts multiple lines of input or only a single line. |
| `aria-multiselectable` | `Booleanish` | `` | Indicates that the user may select more than one item from the current selectable descendants. |
| `aria-orientation` | `"horizontal" | "vertical"` | `` | Indicates whether the element's orientation is horizontal, vertical, or unknown/ambiguous. |
| `aria-owns` | `string` | `` | Identifies an element (or elements) in order to define a visual, functional, or contextual parent/child relationship between DOM elements where the DOM hierarchy cannot be used to represent the relationship. @see aria-controls. |
| `aria-placeholder` | `string` | `` | Defines a short hint (a word or short phrase) intended to aid the user with data entry when the control has no value. A hint could be a sample value or a brief description of the expected format. |
| `aria-posinset` | `number` | `` | Defines an element's number or position in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-setsize. |
| `aria-pressed` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "pressed" state of toggle buttons. @see aria-checked @see aria-selected. |
| `aria-readonly` | `Booleanish` | `` | Indicates that the element is not editable, but is otherwise operable. @see aria-disabled. |
| `aria-relevant` | `"all" | "text" | "additions" | "additions removals" | "additions text" | "removals" | "removals additions" | "removals text" | "text additions" | "text removals"` | `` | Indicates what notifications the user agent will trigger when the accessibility tree within a live region is modified. @see aria-atomic. |
| `aria-required` | `Booleanish` | `` | Indicates that user input is required on the element before a form may be submitted. |
| `aria-roledescription` | `string` | `` | Defines a human-readable, author-localized description for the role of an element. |
| `aria-rowcount` | `number` | `` | Defines the total number of rows in a table, grid, or treegrid. @see aria-rowindex. |
| `aria-rowindex` | `number` | `` | Defines an element's row index or position with respect to the total number of rows within a table, grid, or treegrid. @see aria-rowcount @see aria-rowspan. |
| `aria-rowindextext` | `string` | `` | Defines a human readable text alternative of aria-rowindex. @see aria-colindextext. |
| `aria-rowspan` | `number` | `` | Defines the number of rows spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-rowindex @see aria-colspan. |
| `aria-selected` | `Booleanish` | `` | Indicates the current "selected" state of various widgets. @see aria-checked @see aria-pressed. |
| `aria-setsize` | `number` | `` | Defines the number of items in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-posinset. |
| `aria-sort` | `"none" | "ascending" | "descending" | "other"` | `` | Indicates if items in a table or grid are sorted in ascending or descending order. |
| `aria-valuemax` | `number` | `` | Defines the maximum allowed value for a range widget. |
| `aria-valuemin` | `number` | `` | Defines the minimum allowed value for a range widget. |
| `aria-valuenow` | `number` | `` | Defines the current value for a range widget. @see aria-valuetext. |
| `aria-valuetext` | `string` | `` | Defines the human readable text alternative of aria-valuenow for a range widget. |
| `dangerouslySetInnerHTML` | `{ __html: string | TrustedHTML; }` | `` |  |
| `onCopy` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCopyCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCut` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCutCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onPaste` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onPasteCapture` | `ClipboardEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionEnd` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionEndCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionStart` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionStartCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionUpdate` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onCompositionUpdateCapture` | `CompositionEventHandler<HTMLDivElement>` | `` |  |
| `onFocus` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onFocusCapture` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onBlur` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onBlurCapture` | `FocusEventHandler<HTMLDivElement>` | `` |  |
| `onChange` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onChangeCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onBeforeInput` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onBeforeInputCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInput` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInputCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onReset` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onResetCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onSubmit` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onSubmitCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInvalid` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onInvalidCapture` | `FormEventHandler<HTMLDivElement>` | `` |  |
| `onLoad` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onError` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onErrorCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onKeyDown` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyDownCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyPress` | `KeyboardEventHandler<HTMLDivElement>` | `` | @deprecated Use `onKeyUp` or `onKeyDown` instead |
| `onKeyPressCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` | @deprecated Use `onKeyUpCapture` or `onKeyDownCapture` instead |
| `onKeyUp` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onKeyUpCapture` | `KeyboardEventHandler<HTMLDivElement>` | `` |  |
| `onAbort` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onAbortCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlay` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayThrough` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onCanPlayThroughCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onDurationChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onDurationChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEmptied` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEmptiedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEncrypted` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEncryptedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEnded` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onEndedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedData` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedDataCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedMetadata` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadedMetadataCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadStart` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onLoadStartCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPause` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPauseCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlay` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlayCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlaying` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onPlayingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onProgress` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onProgressCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onRateChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onRateChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onResize` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onResizeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeeked` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeekedCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeeking` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSeekingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onStalled` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onStalledCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSuspend` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSuspendCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTimeUpdate` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTimeUpdateCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onVolumeChange` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onVolumeChangeCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onWaiting` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onWaitingCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onAuxClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onAuxClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onContextMenu` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onContextMenuCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDoubleClick` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDoubleClickCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onDrag` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnd` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEndCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnter` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragEnterCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragExit` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragExitCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragLeave` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragLeaveCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragOver` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragOverCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragStart` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDragStartCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDrop` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onDropCapture` | `DragEventHandler<HTMLDivElement>` | `` |  |
| `onMouseDown` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseDownCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseEnter` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseLeave` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseMove` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseMoveCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOut` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOutCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOver` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseOverCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseUp` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onMouseUpCapture` | `MouseEventHandler<HTMLDivElement>` | `` |  |
| `onSelect` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onSelectCapture` | `ReactEventHandler<HTMLDivElement>` | `` |  |
| `onTouchCancel` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchCancelCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchEnd` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchEndCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchMove` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchMoveCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchStart` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onTouchStartCapture` | `TouchEventHandler<HTMLDivElement>` | `` |  |
| `onPointerDown` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerDownCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerMove` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerMoveCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerUp` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerUpCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerCancel` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerCancelCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerEnter` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerLeave` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOver` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOverCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOut` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onPointerOutCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onGotPointerCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onGotPointerCaptureCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onLostPointerCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onLostPointerCaptureCapture` | `PointerEventHandler<HTMLDivElement>` | `` |  |
| `onScroll` | `UIEventHandler<HTMLDivElement>` | `` |  |
| `onScrollCapture` | `UIEventHandler<HTMLDivElement>` | `` |  |
| `onWheel` | `WheelEventHandler<HTMLDivElement>` | `` |  |
| `onWheelCapture` | `WheelEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationStart` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationStartCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationEnd` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationEndCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationIteration` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onAnimationIterationCapture` | `AnimationEventHandler<HTMLDivElement>` | `` |  |
| `onTransitionEnd` | `TransitionEventHandler<HTMLDivElement>` | `` |  |
| `onTransitionEndCapture` | `TransitionEventHandler<HTMLDivElement>` | `` |  |
| `component` | `ElementType<any, keyof IntrinsicElements>` | `` |  |

## SwitchWithLabel

A functional component that renders a labeled switch. Combines a Material-UI Switch
component with a FormControlLabel to provide a toggle switch alongside a label.

### Props

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `checkedIcon` | `ReactNode` | `` | The icon to display when the component is checked. |
| `classes` | `Partial<SwitchClasses>` | `` | Override or extend the styles applied to the component. |
| `color` | `OverridableStringUnion<"primary" | "secondary" | "error" | "info" | "success" | "warning" | "default", SwitchPropsColorOverrides>` | `'primary'` | The color of the component. It supports both default and custom theme colors, which can be added as shown in the [palette customization guide](https://mui.com/material-ui/customization/palette/#custom-colors). |
| `disabled` | `boolean` | `` | If `true`, the component is disabled. |
| `icon` | `ReactNode` | `` | The icon to display when the component is unchecked. |
| `size` | `OverridableStringUnion<"small" | "medium", SwitchPropsSizeOverrides>` | `'medium'` | The size of the component. `small` is equivalent to the dense switch styling. |
| `sx` | `SxProps<Theme>` | `` | The system prop that allows defining system overrides as well as additional CSS styles. |
| `value` | `unknown` | `` | The value of the component. The DOM API casts this to a string. The browser uses "on" as the default value. |
| `className` | `string` | `` |  |
| `style` | `CSSProperties` | `` |  |
| `action` | `Ref<ButtonBaseActions>` | `` | A ref for imperative actions. It currently only supports `focusVisible()` action. |
| `centerRipple` | `boolean` | `false` | If `true`, the ripples are centered. They won't start at the cursor interaction position. |
| `disableRipple` | `boolean` | `false` | If `true`, the ripple effect is disabled. |
| `disableTouchRipple` | `boolean` | `false` | If `true`, the touch ripple effect is disabled. |
| `focusRipple` | `boolean` | `false` | If `true`, the base button will have a keyboard focus ripple. |
| `focusVisibleClassName` | `string` | `` | This prop can help identify which element has keyboard focus. The class name will be applied when the element gains the focus through keyboard interaction. It's a polyfill for the [CSS :focus-visible selector](https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo). The rationale for using this feature [is explained here](https://github.com/WICG/focus-visible/blob/HEAD/explainer.md). A [polyfill can be used](https://github.com/WICG/focus-visible) to apply a `focus-visible` class to other components if needed. |
| `LinkComponent` | `ElementType<any, keyof IntrinsicElements>` | `'a'` | The component used to render a link when the `href` prop is provided. |
| `onFocusVisible` | `FocusEventHandler<any>` | `` | Callback fired when the component is focused with a keyboard. We trigger a `onFocus` callback too. |
| `tabIndex` | `number` | `` |  |
| `TouchRippleProps` | `Partial<TouchRippleProps>` | `` | Props applied to the `TouchRipple` element. |
| `touchRippleRef` | `Ref<TouchRippleActions>` | `` | A ref that points to the `TouchRipple` element. |
| `ref` | `Ref<HTMLButtonElement>` | `` |  |
| `form` | `string` | `` |  |
| `slot` | `string` | `` |  |
| `title` | `string` | `` |  |
| `key` | `Key` | `` |  |
| `formAction` | `string` | `` |  |
| `formEncType` | `string` | `` |  |
| `formMethod` | `string` | `` |  |
| `formNoValidate` | `boolean` | `` |  |
| `formTarget` | `string` | `` |  |
| `name` | `string` | `` | Name attribute of the `input` element. |
| `type` | `HTMLInputTypeAttribute` | `` |  |
| `defaultChecked` | `boolean` | `` | The default checked state. Use when the component is not controlled. |
| `defaultValue` | `string | number | readonly string[]` | `` |  |
| `suppressContentEditableWarning` | `boolean` | `` |  |
| `suppressHydrationWarning` | `boolean` | `` |  |
| `accessKey` | `string` | `` |  |
| `autoCapitalize` | `(string & {}) | "off" | "none" | "on" | "sentences" | "words" | "characters"` | `` |  |
| `autoFocus` | `boolean` | `` |  |
| `contentEditable` | `Booleanish | "inherit" | "plaintext-only"` | `` |  |
| `contextMenu` | `string` | `` |  |
| `dir` | `string` | `` |  |
| `draggable` | `Booleanish` | `` |  |
| `enterKeyHint` | `"search" | "enter" | "done" | "go" | "next" | "previous" | "send"` | `` |  |
| `hidden` | `boolean` | `` |  |
| `id` | `string` | `` | The id of the `input` element. |
| `lang` | `string` | `` |  |
| `nonce` | `string` | `` |  |
| `spellCheck` | `Booleanish` | `` |  |
| `translate` | `"yes" | "no"` | `` |  |
| `radioGroup` | `string` | `` |  |
| `role` | `AriaRole` | `` |  |
| `about` | `string` | `` |  |
| `content` | `string` | `` |  |
| `datatype` | `string` | `` |  |
| `inlist` | `any` | `` |  |
| `prefix` | `string` | `` |  |
| `property` | `string` | `` |  |
| `rel` | `string` | `` |  |
| `resource` | `string` | `` |  |
| `rev` | `string` | `` |  |
| `typeof` | `string` | `` |  |
| `vocab` | `string` | `` |  |
| `autoCorrect` | `string` | `` |  |
| `autoSave` | `string` | `` |  |
| `itemProp` | `string` | `` |  |
| `itemScope` | `boolean` | `` |  |
| `itemType` | `string` | `` |  |
| `itemID` | `string` | `` |  |
| `itemRef` | `string` | `` |  |
| `results` | `number` | `` |  |
| `security` | `string` | `` |  |
| `unselectable` | `"off" | "on"` | `` |  |
| `inputMode` | `"search" | "text" | "email" | "tel" | "url" | "none" | "numeric" | "decimal"` | `` | Hints at the type of data that might be entered by the user while editing the element or its contents @see {@link https://html.spec.whatwg.org/multipage/interaction.html#input-modalities:-the-inputmode-attribute} |
| `is` | `string` | `` | Specify that a standard HTML element should behave like a defined custom built-in element @see {@link https://html.spec.whatwg.org/multipage/custom-elements.html#attr-is} |
| `exportparts` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/exportparts} |
| `part` | `string` | `` | @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/part} |
| `aria-activedescendant` | `string` | `` | Identifies the currently active element when DOM focus is on a composite widget, textbox, group, or application. |
| `aria-atomic` | `Booleanish` | `` | Indicates whether assistive technologies will present all, or only parts of, the changed region based on the change notifications defined by the aria-relevant attribute. |
| `aria-autocomplete` | `"none" | "list" | "inline" | "both"` | `` | Indicates whether inputting text could trigger display of one or more predictions of the user's intended value for an input and specifies how predictions would be presented if they are made. |
| `aria-braillelabel` | `string` | `` | Defines a string value that labels the current element, which is intended to be converted into Braille. @see aria-label. |
| `aria-brailleroledescription` | `string` | `` | Defines a human-readable, author-localized abbreviated description for the role of an element, which is intended to be converted into Braille. @see aria-roledescription. |
| `aria-busy` | `Booleanish` | `` |  |
| `aria-checked` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "checked" state of checkboxes, radio buttons, and other widgets. @see aria-pressed @see aria-selected. |
| `aria-colcount` | `number` | `` | Defines the total number of columns in a table, grid, or treegrid. @see aria-colindex. |
| `aria-colindex` | `number` | `` | Defines an element's column index or position with respect to the total number of columns within a table, grid, or treegrid. @see aria-colcount @see aria-colspan. |
| `aria-colindextext` | `string` | `` | Defines a human readable text alternative of aria-colindex. @see aria-rowindextext. |
| `aria-colspan` | `number` | `` | Defines the number of columns spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-colindex @see aria-rowspan. |
| `aria-controls` | `string` | `` | Identifies the element (or elements) whose contents or presence are controlled by the current element. @see aria-owns. |
| `aria-current` | `boolean | "time" | "page" | "date" | "true" | "false" | "step" | "location"` | `` | Indicates the element that represents the current item within a container or set of related elements. |
| `aria-describedby` | `string` | `` | Identifies the element (or elements) that describes the object. @see aria-labelledby |
| `aria-description` | `string` | `` | Defines a string value that describes or annotates the current element. @see related aria-describedby. |
| `aria-details` | `string` | `` | Identifies the element that provides a detailed, extended description for the object. @see aria-describedby. |
| `aria-disabled` | `Booleanish` | `` | Indicates that the element is perceivable but disabled, so it is not editable or otherwise operable. @see aria-hidden @see aria-readonly. |
| `aria-dropeffect` | `"link" | "none" | "copy" | "execute" | "move" | "popup"` | `` | Indicates what functions can be performed when a dragged object is released on the drop target. @deprecated in ARIA 1.1 |
| `aria-errormessage` | `string` | `` | Identifies the element that provides an error message for the object. @see aria-invalid @see aria-describedby. |
| `aria-expanded` | `Booleanish` | `` | Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed. |
| `aria-flowto` | `string` | `` | Identifies the next element (or elements) in an alternate reading order of content which, at the user's discretion, allows assistive technology to override the general default of reading in document source order. |
| `aria-grabbed` | `Booleanish` | `` | Indicates an element's "grabbed" state in a drag-and-drop operation. @deprecated in ARIA 1.1 |
| `aria-haspopup` | `boolean | "dialog" | "menu" | "grid" | "true" | "false" | "listbox" | "tree"` | `` | Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element. |
| `aria-hidden` | `Booleanish` | `` | Indicates whether the element is exposed to an accessibility API. @see aria-disabled. |
| `aria-invalid` | `boolean | "true" | "false" | "grammar" | "spelling"` | `` | Indicates the entered value does not conform to the format expected by the application. @see aria-errormessage. |
| `aria-keyshortcuts` | `string` | `` | Indicates keyboard shortcuts that an author has implemented to activate or give focus to an element. |
| `aria-label` | `string` | `` | Defines a string value that labels the current element. @see aria-labelledby. |
| `aria-labelledby` | `string` | `` | Identifies the element (or elements) that labels the current element. @see aria-describedby. |
| `aria-level` | `number` | `` | Defines the hierarchical level of an element within a structure. |
| `aria-live` | `"off" | "assertive" | "polite"` | `` | Indicates that an element will be updated, and describes the types of updates the user agents, assistive technologies, and user can expect from the live region. |
| `aria-modal` | `Booleanish` | `` | Indicates whether an element is modal when displayed. |
| `aria-multiline` | `Booleanish` | `` | Indicates whether a text box accepts multiple lines of input or only a single line. |
| `aria-multiselectable` | `Booleanish` | `` | Indicates that the user may select more than one item from the current selectable descendants. |
| `aria-orientation` | `"horizontal" | "vertical"` | `` | Indicates whether the element's orientation is horizontal, vertical, or unknown/ambiguous. |
| `aria-owns` | `string` | `` | Identifies an element (or elements) in order to define a visual, functional, or contextual parent/child relationship between DOM elements where the DOM hierarchy cannot be used to represent the relationship. @see aria-controls. |
| `aria-placeholder` | `string` | `` | Defines a short hint (a word or short phrase) intended to aid the user with data entry when the control has no value. A hint could be a sample value or a brief description of the expected format. |
| `aria-posinset` | `number` | `` | Defines an element's number or position in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-setsize. |
| `aria-pressed` | `boolean | "true" | "false" | "mixed"` | `` | Indicates the current "pressed" state of toggle buttons. @see aria-checked @see aria-selected. |
| `aria-readonly` | `Booleanish` | `` | Indicates that the element is not editable, but is otherwise operable. @see aria-disabled. |
| `aria-relevant` | `"text" | "all" | "additions" | "additions removals" | "additions text" | "removals" | "removals additions" | "removals text" | "text additions" | "text removals"` | `` | Indicates what notifications the user agent will trigger when the accessibility tree within a live region is modified. @see aria-atomic. |
| `aria-required` | `Booleanish` | `` | Indicates that user input is required on the element before a form may be submitted. |
| `aria-roledescription` | `string` | `` | Defines a human-readable, author-localized description for the role of an element. |
| `aria-rowcount` | `number` | `` | Defines the total number of rows in a table, grid, or treegrid. @see aria-rowindex. |
| `aria-rowindex` | `number` | `` | Defines an element's row index or position with respect to the total number of rows within a table, grid, or treegrid. @see aria-rowcount @see aria-rowspan. |
| `aria-rowindextext` | `string` | `` | Defines a human readable text alternative of aria-rowindex. @see aria-colindextext. |
| `aria-rowspan` | `number` | `` | Defines the number of rows spanned by a cell or gridcell within a table, grid, or treegrid. @see aria-rowindex @see aria-colspan. |
| `aria-selected` | `Booleanish` | `` | Indicates the current "selected" state of various widgets. @see aria-checked @see aria-pressed. |
| `aria-setsize` | `number` | `` | Defines the number of items in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. @see aria-posinset. |
| `aria-sort` | `"none" | "ascending" | "descending" | "other"` | `` | Indicates if items in a table or grid are sorted in ascending or descending order. |
| `aria-valuemax` | `number` | `` | Defines the maximum allowed value for a range widget. |
| `aria-valuemin` | `number` | `` | Defines the minimum allowed value for a range widget. |
| `aria-valuenow` | `number` | `` | Defines the current value for a range widget. @see aria-valuetext. |
| `aria-valuetext` | `string` | `` | Defines the human readable text alternative of aria-valuenow for a range widget. |
| `dangerouslySetInnerHTML` | `{ __html: string | TrustedHTML; }` | `` |  |
| `onCopy` | `ClipboardEventHandler<HTMLButtonElement>` | `` |  |
| `onCopyCapture` | `ClipboardEventHandler<HTMLButtonElement>` | `` |  |
| `onCut` | `ClipboardEventHandler<HTMLButtonElement>` | `` |  |
| `onCutCapture` | `ClipboardEventHandler<HTMLButtonElement>` | `` |  |
| `onPaste` | `ClipboardEventHandler<HTMLButtonElement>` | `` |  |
| `onPasteCapture` | `ClipboardEventHandler<HTMLButtonElement>` | `` |  |
| `onCompositionEnd` | `CompositionEventHandler<HTMLButtonElement>` | `` |  |
| `onCompositionEndCapture` | `CompositionEventHandler<HTMLButtonElement>` | `` |  |
| `onCompositionStart` | `CompositionEventHandler<HTMLButtonElement>` | `` |  |
| `onCompositionStartCapture` | `CompositionEventHandler<HTMLButtonElement>` | `` |  |
| `onCompositionUpdate` | `CompositionEventHandler<HTMLButtonElement>` | `` |  |
| `onCompositionUpdateCapture` | `CompositionEventHandler<HTMLButtonElement>` | `` |  |
| `onFocus` | `FocusEventHandler<HTMLButtonElement>` | `` |  |
| `onFocusCapture` | `FocusEventHandler<HTMLButtonElement>` | `` |  |
| `onBlur` | `FocusEventHandler<HTMLButtonElement>` | `` |  |
| `onBlurCapture` | `FocusEventHandler<HTMLButtonElement>` | `` |  |
| `onChange` | `(event: ChangeEvent<HTMLInputElement>, checked: boolean) => void` | `` | Callback fired when the state is changed. @param event The event source of the callback. You can pull out the new value by accessing `event.target.value` (string). You can pull out the new checked state by accessing `event.target.checked` (boolean). |
| `onChangeCapture` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onBeforeInput` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onBeforeInputCapture` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onInput` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onInputCapture` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onReset` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onResetCapture` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onSubmit` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onSubmitCapture` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onInvalid` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onInvalidCapture` | `FormEventHandler<HTMLButtonElement>` | `` |  |
| `onLoad` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onLoadCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onError` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onErrorCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onKeyDown` | `KeyboardEventHandler<HTMLButtonElement>` | `` |  |
| `onKeyDownCapture` | `KeyboardEventHandler<HTMLButtonElement>` | `` |  |
| `onKeyPress` | `KeyboardEventHandler<HTMLButtonElement>` | `` | @deprecated Use `onKeyUp` or `onKeyDown` instead |
| `onKeyPressCapture` | `KeyboardEventHandler<HTMLButtonElement>` | `` | @deprecated Use `onKeyUpCapture` or `onKeyDownCapture` instead |
| `onKeyUp` | `KeyboardEventHandler<HTMLButtonElement>` | `` |  |
| `onKeyUpCapture` | `KeyboardEventHandler<HTMLButtonElement>` | `` |  |
| `onAbort` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onAbortCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onCanPlay` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onCanPlayCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onCanPlayThrough` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onCanPlayThroughCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onDurationChange` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onDurationChangeCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onEmptied` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onEmptiedCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onEncrypted` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onEncryptedCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onEnded` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onEndedCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onLoadedData` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onLoadedDataCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onLoadedMetadata` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onLoadedMetadataCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onLoadStart` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onLoadStartCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onPause` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onPauseCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onPlay` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onPlayCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onPlaying` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onPlayingCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onProgress` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onProgressCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onRateChange` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onRateChangeCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onResize` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onResizeCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onSeeked` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onSeekedCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onSeeking` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onSeekingCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onStalled` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onStalledCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onSuspend` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onSuspendCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onTimeUpdate` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onTimeUpdateCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onVolumeChange` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onVolumeChangeCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onWaiting` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onWaitingCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onAuxClick` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onAuxClickCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onClick` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onClickCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onContextMenu` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onContextMenuCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onDoubleClick` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onDoubleClickCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onDrag` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragCapture` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragEnd` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragEndCapture` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragEnter` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragEnterCapture` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragExit` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragExitCapture` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragLeave` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragLeaveCapture` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragOver` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragOverCapture` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragStart` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDragStartCapture` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDrop` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onDropCapture` | `DragEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseDown` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseDownCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseEnter` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseLeave` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseMove` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseMoveCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseOut` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseOutCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseOver` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseOverCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseUp` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onMouseUpCapture` | `MouseEventHandler<HTMLButtonElement>` | `` |  |
| `onSelect` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onSelectCapture` | `ReactEventHandler<HTMLButtonElement>` | `` |  |
| `onTouchCancel` | `TouchEventHandler<HTMLButtonElement>` | `` |  |
| `onTouchCancelCapture` | `TouchEventHandler<HTMLButtonElement>` | `` |  |
| `onTouchEnd` | `TouchEventHandler<HTMLButtonElement>` | `` |  |
| `onTouchEndCapture` | `TouchEventHandler<HTMLButtonElement>` | `` |  |
| `onTouchMove` | `TouchEventHandler<HTMLButtonElement>` | `` |  |
| `onTouchMoveCapture` | `TouchEventHandler<HTMLButtonElement>` | `` |  |
| `onTouchStart` | `TouchEventHandler<HTMLButtonElement>` | `` |  |
| `onTouchStartCapture` | `TouchEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerDown` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerDownCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerMove` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerMoveCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerUp` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerUpCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerCancel` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerCancelCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerEnter` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerLeave` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerOver` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerOverCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerOut` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onPointerOutCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onGotPointerCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onGotPointerCaptureCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onLostPointerCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onLostPointerCaptureCapture` | `PointerEventHandler<HTMLButtonElement>` | `` |  |
| `onScroll` | `UIEventHandler<HTMLButtonElement>` | `` |  |
| `onScrollCapture` | `UIEventHandler<HTMLButtonElement>` | `` |  |
| `onWheel` | `WheelEventHandler<HTMLButtonElement>` | `` |  |
| `onWheelCapture` | `WheelEventHandler<HTMLButtonElement>` | `` |  |
| `onAnimationStart` | `AnimationEventHandler<HTMLButtonElement>` | `` |  |
| `onAnimationStartCapture` | `AnimationEventHandler<HTMLButtonElement>` | `` |  |
| `onAnimationEnd` | `AnimationEventHandler<HTMLButtonElement>` | `` |  |
| `onAnimationEndCapture` | `AnimationEventHandler<HTMLButtonElement>` | `` |  |
| `onAnimationIteration` | `AnimationEventHandler<HTMLButtonElement>` | `` |  |
| `onAnimationIterationCapture` | `AnimationEventHandler<HTMLButtonElement>` | `` |  |
| `onTransitionEnd` | `TransitionEventHandler<HTMLButtonElement>` | `` |  |
| `onTransitionEndCapture` | `TransitionEventHandler<HTMLButtonElement>` | `` |  |
| `component` | `ElementType<any, keyof IntrinsicElements>` | `` |  |
| `checked` | `boolean` | `` | If `true`, the component is checked. |
| `disableFocusRipple` | `boolean` | `false` | If `true`, the  keyboard focus ripple is disabled. |
| `edge` | `false | "start" | "end"` | `false` | If given, uses a negative margin to counteract the padding on one side (this is often helpful for aligning the left or right side of the icon with content above or below, without ruining the border size and shape). |
| `inputProps` | `InputHTMLAttributes<HTMLInputElement>` | `` | [Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Attributes) applied to the `input` element. @deprecated Use `slotProps.input` instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `inputRef` | `Ref<any>` | `` | Pass a ref to the `input` element. @deprecated Use `slotProps.input.ref` instead. This prop will be removed in a future major release. See [Migrating from deprecated APIs](/material-ui/migration/migrating-from-deprecated-apis/) for more details. |
| `readOnly` | `boolean` | `` |  |
| `required` | `boolean` | `false` | If `true`, the `input` element is required. |
| `slots` | `Partial<SwitchSlots>` | `{}` | The components used for each slot inside. |
| `slotProps` | `{ root?: SlotProps<"span", SwitchRootSlotPropsOverrides, SwitchOwnerState>; track?: SlotProps<"span", SwitchTrackSlotPropsOverrides, SwitchOwnerState>; thumb?: SlotProps<...>; switchBase?: SlotProps<...>; input?: SlotProps<...>; }` | `{}` | The props used for each slot inside. |
| `label` | `string` | `` |  |

