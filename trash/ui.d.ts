
/**
 * Represents a generic UI object with common properties and methods.
 */
interface UIObject {
	/**
	 * Destroys the control and removes it from the layout.
	 */
	destroy(): void;
	/**
	 * Returns the type of the control.
	 */
	getType(): string;
	/**
	 * Hides the control.
	 */
	hide(): void;
	/**
	 * Shows the control.
	 */
	show(): void;
}

/**
 * Represents an Accordion control in the UI.
 */
interface Accordion extends UIObject {
	/** Sets or returns the list of titles for the accordion panels */
	titles: any[];
	/** Sets or returns the background color of the accordion */
	backColor: string;
	/** Sets or returns the text color of the accordion titles */
	textColor: string;
	/** Sets or returns the text size of the accordion titles */
	textSize: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the corner radius of the accordion panels */
	cornerRadius: number;
	/** Sets or returns the elevation of the accordion panels */
	elevation: number;
	/**
	 * Sets a callback function to be called when a panel is touched.
	 * @param callback The function to be called. It will pass the title and index of the touched panel.
	 */
	setOnTouch(callback: (title: string, index: number) => void): this;
	/**
	 * Sets the titles for the accordion panels.
	 * @param titles An array of strings representing the titles.
	 */
	setTitles(titles: any[]): this;
	/**
	 * Sets the text color for a specific panel title.
	 * @param index The index of the panel.
	 * @param color The color to set.
	 */
	setTextColor(index: number, color: string): this;
	/**
	 * Sets the text size for a specific panel title.
	 * @param index The index of the panel.
	 * @param size The size to set.
	 */
	setTextSize(index: number, size: number): this;
	/**
	 * Returns the layout for a specific panel.
	 * @param index The index of the panel.
	 */
	getLayout(index: number): Layout;
}

/**
 * Represents an Alert control in the UI.
 */
interface Alert extends UIObject {
	/** Sets or returns the text of the alert */
	text: string;
	/** Sets or returns the background color of the alert */
	backColor: string;
	/** Sets or returns the text color of the alert */
	textColor: string;
	/** Sets or returns the text size of the alert */
	textSize: number;
	/**
	 * Sets a callback function to be called when the alert is dismissed.
	 * @param callback The function to be called.
	 */
	setOnClose(callback: () => void): this;
}

/**
 * Represents an AppBar control in the UI.
 */
interface AppBar extends UIObject {
	/** Sets or returns the title of the AppBar */
	title: string;
	/** Sets or returns the text color of the title */
	textColor: string;
	/** Sets or returns the text size of the title */
	textSize: number;
	/**
	 * Sets a callback function to be called when the navigation icon is touched.
	 * @param callback The function to be called.
	 */
	setOnMenu(callback: () => void): this;
	/**
	 * Sets a callback function to be called for a control in the AppBar.
	 * @param callback The function to be called. It will pass the name of the control.
	 */
	setOnAction(callback: (name: string) => void): this;
	/**
	 * Sets the actions for the AppBar.
	 * @param actions An array of action names.
	 * @param color The color for the action icons.
	 */
	setActions(actions: any[], color: string): this;
	/**
	 * Sets the text for a specific action.
	 * @param name The name of the action.
	 * @param text The text to set.
	 */
	setActionText(name: string, text: string): this;
	/**
	 * Sets the color for a specific action.
	 * @param name The name of the action.
	 * @param color The color to set.
	 */
	setActionColor(name: string, color: string): this;
	/**
	 * Sets the icon for a specific action.
	 * @param name The name of the action.
	 * @param icon The material icon font.
	 */
	setActionIcon(name: string, icon: string): this;
	/**
	 * Sets the enabled state for a specific action.
	 * @param name The name of the action.
	 * @param enabled The enabled state.
	 */
	setActionEnabled(name: string, enabled: boolean): this;
	/**
	 * Gets the enabled state for a specific action.
	 * @param name The name of the action.
	 */
	getActionEnabled(name: string): boolean;
}

/**
 * Represents a BottomNavbar control in the UI.
 */
interface BottomNavbar extends UIObject {
	/** Sets or returns the list of navigation items */
	list: any[];
	/**
	 * Sets a callback function to be called when a navigation item is touched.
	 * @param callback The function to be called. It will pass the title, icon, and index of the touched item.
	 */
	setOnTouch(callback: (title: string, icon: string, index: number) => void): this;
	/**
	 * Sets the list of navigation items.
	 * @param list An array of items, where each item can be a string or an array `[icon, title]`.
	 */
	setList(list: any[]): this;
	/**
	 * Sets the enabled state for a specific navigation item.
	 * @param index The index of the item.
	 * @param enabled The enabled state.
	 */
	setEnabled(index: number, enabled: boolean): this;
	/**
	 * Gets the enabled state for a specific navigation item.
	 * @param index The index of the item.
	 */
	getEnabled(index: number): boolean;
}

/**
 * Represents a Breadcrumbs control in the UI.
 */
interface Breadcrumbs extends UIObject {
	/** Sets or returns the list of breadcrumb items */
	list: any[];
	/**
	 * Sets a callback function to be called when a breadcrumb item is touched.
	 * @param callback The function to be called. It will pass the item name.
	 */
	setOnTouch(callback: (name: string) => void): this;
	/**
	 * Sets the list of breadcrumb items.
	 * @param list An array of strings.
	 */
	setList(list: any[]): this;
}

/**
 * Represents a Button control in the UI.
 */
interface Button extends UIObject {
	/** Sets or returns the text of the button */
	text: string;
	/** Sets or returns the text color of the button */
	textColor: string;
	/** Sets or returns the text size of the button */
	textSize: number;
	/** Sets or returns the background color of the button */
	backColor: string;
	/** Sets or returns the corner radius of the button */
	cornerRadius: number;
	/** Sets or returns the elevation of the button */
	elevation: number;
	/** Sets or returns whether the button is enabled or disabled */
	enabled: boolean;
	/**
	 * Sets a callback function to be called when the button is touched.
	 * @param callback The function to be called.
	 */
	setOnTouch(callback: () => void): this;
}

/**
 * Represents a ButtonGroup control in the UI.
 */
interface ButtonGroup extends UIObject {
	/** Sets or returns the list of buttons in the group */
	list: any[];
	/**
	 * Sets a callback function to be called when a button is touched.
	 * @param callback The function to be called. It will pass the button text.
	 */
	setOnTouch(callback: (text: string) => void): this;
	/**
	 * Sets the list of buttons in the group.
	 * @param list An array of strings representing the button texts.
	 */
	setList(list: any[]): this;
}

/**
 * Represents a CameraView control in the UI.
 */
interface CameraView extends UIObject {
	/**
	 * Starts the camera preview.
	 */
	startPreview(): void;
	/**
	 * Stops the camera preview.
	 */
	stopPreview(): void;
	/**
	 * Takes a picture and saves it to the given file path.
	 * @param file The file path to save the picture.
	 */
	takePicture(file: string): void;
	/**
	 * Sets a callback function to be called when the camera is ready.
	 * @param callback The function to be called.
	 */
	setOnReady(callback: () => void): this;
	/**
	 * Sets a callback function to be called when an error occurs.
	 * @param callback The function to be called. It will pass the error message.
	 */
	setOnError(callback: (error: string) => void): this;
}

/**
 * Represents a Card control in the UI.
 */
interface Card extends UIObject {
	/** Sets or returns the content of the card */
	content: object;
	/** Sets or returns the corner radius of the card */
	cornerRadius: number;
	/** Sets or returns the elevation of the card */
	elevation: number;
}

/**
 * Represents a Checkbox control in the UI.
 */
interface Checkbox extends UIObject {
	/** Sets or returns the text of the checkbox */
	text: string;
	/** Sets or returns the checked state of the checkbox */
	checked: boolean;
	/**
	 * Sets a callback function to be called when the checkbox is touched.
	 * @param callback The function to be called. It will pass the checked state.
	 */
	setOnTouch(callback: (checked: boolean) => void): this;
}

/**
 * Represents a CheckboxGroup control in the UI.
 */
interface CheckboxGroup extends UIObject {
	/** Sets or returns the list of checkboxes in the group */
	list: any[];
	/**
	 * Sets a callback function to be called when a checkbox is touched.
	 * @param callback The function to be called. It will pass the checkbox text and its checked state.
	 */
	setOnTouch(callback: (text: string, checked: boolean) => void): this;
	/**
	 * Sets the list of checkboxes in the group.
	 * @param list An array of strings representing the checkbox texts.
	 */
	setList(list: any[]): this;
}

/**
 * Represents a Chip control in the UI.
 */
interface Chip extends UIObject {
	/** Sets or returns the text of the chip */
	text: string;
	/** Sets or returns the color of the chip */
	color: string;
	/**
	 * Sets a callback function to be called when the chip is closed.
	 * @param callback The function to be called.
	 */
	setOnClose(callback: () => void): this;
}

/**
 * Represents a Divider control in the UI.
 */
interface Divider extends UIObject {
	/** Sets or returns the color of the divider */
	color: string;
	/** Sets or returns the height of the divider */
	height: number;
}

/**
 * Represents a Drawer control in the UI.
 */
interface Drawer extends UIObject {
	/**
	 * Opens the drawer.
	 */
	show(): void;
	/**
	 * Closes the drawer.
	 */
	hide(): void;
	/**
	 * Returns the layout of the drawer.
	 */
	getLayout(): Layout;
}

/**
 * Represents a Dropdown control in the UI.
 */
interface Dropdown extends UIObject {
	/** Sets or returns the list of items in the dropdown */
	list: any[];
	/**
	 * Sets a callback function to be called when an item is selected.
	 * @param callback The function to be called. It will pass the selected item.
	 */
	setOnChange(callback: (item: string) => void): this;
	/**
	 * Sets the list of items in the dropdown.
	 * @param list An array of strings.
	 */
	setList(list: any[]): this;
}

/**
 * Represents a FloatingActionButton (FAB) control in the UI.
 */
interface FloatingActionButton extends UIObject {
	/** Sets or returns the icon for the FAB */
	icon: string;
	/**
	 * Sets a callback function to be called when the FAB is touched.
	 * @param callback The function to be called.
	 */
	setOnTouch(callback: () => void): this;
}

/**
 * Represents an HTMLElement in the UI.
 */
interface HTMLElement extends UIObject {
	/** Sets or returns the HTML content of the element */
	html: string;
}

/**
 * Represents an Image control in the UI.
 */
interface Image extends UIObject {
	/** Sets or returns the file path of the image */
	file: string;
	/**
	 * Sets a callback function to be called when the image is touched.
	 * @param callback The function to be called.
	 */
	setOnTouch(callback: () => void): this;
	/**
	 * Measures the width and height of a given text in pixels.
	 * @param text The text to measure.
	 */
	measureText(text: string): { width: number; height: number; };
	/**
	 * Gets the color of a pixel at the given coordinates.
	 * @param x The x-coordinate of the pixel.
	 * @param y The y-coordinate of the pixel.
	 */
	getPixelColor(x: number, y: number): string;
	/**
	 * Gets the image data of a region of the image.
	 * @param x The x-coordinate of the top-left corner of the region.
	 * @param y The y-coordinate of the top-left corner of the region.
	 * @param width The width of the region.
	 * @param height The height of the region.
	 */
	getPixelData(x: number, y: number, width: number, height: number): ImageData;
}

/**
 * Represents a Layout control in the UI.
 */
interface Layout extends UIObject {
	/** Sets or returns the background color of the layout */
	backColor: string;
	/** Sets or returns the background image of the layout */
	backImage: string;
	/**
	 * Adds a child control to the layout.
	 * @param child The child control to add.
	 */
	addChild(child: UIObject): void;
	/**
	 * Removes a child control from the layout.
	 * @param child The child control to remove.
	 */
	removeChild(child: UIObject): void;
	/**
	 * Checks if the layout contains a specific child control.
	 * @param child The child control to check for.
	 */
	hasChild(child: UIObject): boolean;
}

/**
 * Represents a List control in the UI.
 */
interface List extends UIObject {
	/** Sets or returns the list of items */
	list: any[];
	/**
	 * Sets a callback function to be called when an item is touched.
	 * @param callback The function to be called. It will pass the item title, body, image, and index.
	 */
	setOnTouch(callback: (title: string, body: string, image: string, index: number) => void): this;
	/**
	 * Sets a callback function to be called when an item is long-touched.
	 * @param callback The function to be called. It will pass the item title, body, image, and index.
	 */
	setOnLongTouch(callback: (title: string, body: string, image: string, index: number) => void): this;
	/**
	 * Sets the list of items.
	 * @param list An array of items, where each item is an object with `title`, `body`, and `image` properties.
	 */
	setList(list: any[]): this;
	/**
	 * Gets an item from the list by its index.
	 * @param index The index of the item.
	 */
	getItem(index: number): object;
	/**
	 * Gets an item from the list by its title.
	 * @param title The title of the item.
	 */
	getItem(title: string): object;
}

/**
 * Represents a Progress control in the UI.
 */
interface Progress extends UIObject {
	/** Sets or returns the progress value */
	value: number;
}

/**
 * Represents a RadioGroup control in the UI.
 */
interface RadioGroup extends UIObject {
	/** Sets or returns the list of radio buttons in the group */
	list: any[];
	/**
	 * Sets a callback function to be called when a radio button is touched.
	 * @param callback The function to be called. It will pass the selected value.
	 */
	setOnTouch(callback: (value: string) => void): this;
	/**
	 * Sets the list of radio buttons in the group.
	 * @param list An array of strings representing the radio button labels.
	 */
	setList(list: any[]): this;
}

/**
 * Represents a Rating control in the UI.
 */
interface Rating extends UIObject {
	/** Sets or returns the rating value */
	value: number;
	/**
	 * Sets a callback function to be called when the rating value changes.
	 * @param callback The function to be called. It will pass the new rating value.
	 */
	setOnChange(callback: (value: number) => void): this;
}

/**
 * Represents a Select control in the UI.
 */
interface Select extends UIObject {
	/** Sets or returns the list of items in the select control */
	list: any[];
	/**
	 * Sets a callback function to be called when an item is selected.
	 * @param callback The function to be called. It will pass the selected item.
	 */
	setOnChange(callback: (item: string) => void): this;
	/**
	 * Sets the list of items in the select control.
	 * @param list An array of strings.
	 */
	setList(list: any[]): this;
}

/**
 * Represents a Slider control in the UI.
 */
interface Slider extends UIObject {
	/** Sets or returns the slider value */
	value: number;
	/**
	 * Sets a callback function to be called when the slider value changes.
	 * @param callback The function to be called. It will pass the new value.
	 */
	setOnChange(callback: (value: number) => void): this;
}

/**
 * Represents a SpeedDial control in the UI.
 */
interface SpeedDial extends UIObject {
	/** Sets or returns the list of actions for the speed dial */
	list: any[];
	/**
	 * Sets a callback function to be called when an action is touched.
	 * @param callback The function to be called. It will pass the action name.
	 */
	setOnTouch(callback: (name: string) => void): this;
	/**
	 * Sets the list of actions for the speed dial.
	 * @param list An array of strings representing the action names.
	 */
	setList(list: any[]): this;
}

/**
 * Represents a Stepper control in the UI.
 */
interface Stepper extends UIObject {
	/** Sets or returns the list of steps */
	steps: any[];
	/**
	 * Sets a callback function to be called when a step is touched.
	 * @param callback The function to be called. It will pass the step index.
	 */
	setOnTouch(callback: (index: number) => void): this;
	/**
	 * Sets the list of steps.
	 * @param steps An array of strings representing the step labels.
	 */
	setSteps(steps: any[]): this;
	/**
	 * Returns the layout for a specific step.
	 * @param index The index of the step.
	 */
	getLayout(index: number): Layout;
}

/**
 * Represents a Switch control in the UI.
 */
interface Switch extends UIObject {
	/** Sets or returns the text of the switch */
	text: string;
	/** Sets or returns the checked state of the switch */
	checked: boolean;
	/**
	 * Sets a callback function to be called when the switch is touched.
	 * @param callback The function to be called. It will pass the checked state.
	 */
	setOnTouch(callback: (checked: boolean) => void): this;
}

/**
 * Represents a SwitchGroup control in the UI.
 */
interface SwitchGroup extends UIObject {
	/** Sets or returns the list of switches in the group */
	list: any[];
	/**
	 * Sets a callback function to be called when a switch is touched.
	 * @param callback The function to be called. It will pass the switch text and its checked state.
	 */
	setOnTouch(callback: (text: string, checked: boolean) => void): this;
	/**
	 * Sets the list of switches in the group.
	 * @param list An array of strings representing the switch labels.
	 */
	setList(list: any[]): this;
	/**
	 * Gets the checked state of a switch by its index.
	 * @param index The index of the switch.
	 */
	getValueByIndex(index: number): boolean;
}

/**
 * Represents a Table control in the UI.
 */
interface Table extends UIObject {
	/** Sets or returns the list of data for the table */
	list: any[];
	/**
	 * Sets a callback function to be called when a row is touched.
	 * @param callback The function to be called. It will pass the row data and index.
	 */
	setOnTouch(callback: (data: any[], index: number) => void): this;
	/**
	 * Sets the list of data for the table.
	 * @param list A 2D array of data.
	 */
	setList(list: any[]): this;
	/**
	 * Gets the sortable state of a column.
	 * @param column The name of the column.
	 */
	getSortable(column: string): boolean;
}

/**
 * Represents a Tabs control in the UI.
 */
interface Tabs extends UIObject {
	/** Sets or returns the list of tabs */
	list: any[];
	/**
	 * Sets a callback function to be called when a tab is changed.
	 * @param callback The function to be called. It will pass the tab title and index.
	 */
	setOnChange(callback: (title: string, index: number) => void): this;
	/**
	 * Sets the list of tabs.
	 * @param list An array of strings representing the tab titles.
	 */
	setTabs(list: any[]): this;
	/**
	 * Returns the layout for a specific tab.
	 * @param index The index of the tab.
	 */
	getLayout(index: number): Layout;
	/**
	 * Gets the enabled state of a tab by its index.
	 * @param index The index of the tab.
	 */
	getEnabledByIndex(index: number): boolean;
}

/**
 * Represents a Text control in the UI.
 */
interface Text extends UIObject {
	/** Sets or returns the text content */
	text: string;
	/** Sets or returns the HTML content */
	html: string;
	/** Sets or returns the text color */
	textColor: string;
	/** Sets or returns the text size */
	textSize: number;
}

/**
 * Represents a TextField control in the UI.
 */
interface TextField extends UIObject {
	/** Sets or returns the text value of the text field */
	text: string;
	/** Sets or returns the label text */
	label: string;
	/**
	 * Sets a callback function to be called when the text value changes.
	 * @param callback The function to be called. It will pass the new text value.
	 */
	setOnChange(callback: (text: string) => void): this;
}

/**
 * Represents a Timeline control in the UI.
 */
interface Timeline extends UIObject {
	/** Sets or returns the list of items in the timeline */
	list: any[];
	/**
	 * Sets the list of items in the timeline.
	 * @param list An array of objects, where each object has `time` and `text` properties.
	 */
	setList(list: any[]): this;
}

/**
 * Represents a TreeView control in the UI.
 */
interface TreeView extends UIObject {
	/** Sets or returns the list of items for the tree view */
	list: object;
	/**
	 * Sets a callback function to be called when an item is touched.
	 * @param callback The function to be called. It will pass the item path.
	 */
	setOnTouch(callback: (path: string) => void): this;
	/**
	 * Sets the list of items for the tree view.
	 * @param list An object representing the tree structure.
	 */
	setList(list: object): this;
}

/**
 * Represents a VideoView control in the UI.
 */
interface VideoView extends UIObject {
	/** Sets or returns the URL of the video */
	url: string;
	/**
	 * Plays the video.
	 */
	play(): void;
	/**
	 * Pauses the video.
	 */
	pause(): void;
	/**
	 * Seeks to a specific time in the video.
	 * @param time The time to seek to, in seconds.
	 */
	seekTo(time: number): void;
	/**
	 * Captures a frame from the video.
	 */
	capture(): string;
}

/**
 * Represents a WebView control in the UI.
 */
interface WebView extends UIObject {
	/** Sets or returns the URL to load in the web view */
	url: string;
	/**
	 * Executes JavaScript code in the context of the web view.
	 * @param code The JavaScript code to execute.
	 */
	executeScript(code: string): void;
}

/**
 * Represents a ActionSheet control in the UI.
 */
interface ActionSheet extends UIObject {
	/**
	 * Sets a callback function to be called when an action is selected.
	 * @param callback The function to be called. It will pass the selected action text.
	 */
	setOnSelect(callback: (action: string) => void): this;
}

/**
 * Represents a BottomSheet control in the UI.
 */
interface BottomSheet extends UIObject {
	/**
	 * Returns the layout of the bottom sheet.
	 */
	getLayout(): Layout;
}

/**
 * Represents a Dialog control in the UI.
 */
interface Dialog extends UIObject {
	/**
	 * Sets a callback function to be called when an action button is pressed.
	 * @param callback The function to be called. It will pass the button text.
	 */
	setOnAction(callback: (button: string) => void): this;
	/**
	 * Returns the layout of the dialog.
	 */
	getLayout(): Layout;
}

/**
 * Represents a Menu control in the UI.
 */
interface Menu extends UIObject {
	/**
	 * Sets a callback function to be called when an item is touched.
	 * @param callback The function to be called. It will pass the item text.
	 */
	setOnTouch(callback: (item: string) => void): this;
	/**
	 * Gets the enabled state of a menu item by its name.
	 * @param name The name of the menu item.
	 */
	getEnabledByName(name: string): boolean;
	/**
	 * Gets the URL of a menu item by its index.
	 * @param index The index of the menu item.
	 */
	geturlByIndex(index: number): string;
}

/**
 * Represents a Popover control in the UI.
 */
interface Popover extends UIObject { }

/**
 * Represents a Popup control in the UI.
 */
interface Popup extends UIObject { }

/**
 * Represents a ProgressDialog control in the UI.
 */
interface ProgressDialog extends UIObject { }

/**
 * Represents a ColorPicker control in the UI.
 */
interface ColorPicker extends UIObject {
	/**
	 * Sets a callback function to be called when a color is selected.
	 * @param callback The function to be called. It will pass the selected color.
	 */
	setOnSelect(callback: (color: string) => void): this;
}

/**
 * Represents a DatePicker control in the UI.
 */
interface DatePicker extends UIObject {
	/**
	 * Sets a callback function to be called when a date is selected.
	 * @param callback The function to be called. It will pass the selected date.
	 */
	setOnSelect(callback: (date: string) => void): this;
}

/**
 * Represents a DateTimePicker control in the UI.
 */
interface DateTimePicker extends UIObject {
	/**
	 * Sets a callback function to be called when a date and time is selected.
	 * @param callback The function to be called. It will pass the selected date and time.
	 */
	setOnSelect(callback: (datetime: string) => void): this;
}

/**
 * Represents a TimePicker control in the UI.
 */
interface TimePicker extends UIObject {
	/**
	 * Sets a callback function to be called when a time is selected.
	 * @param callback The function to be called. It will pass the selected time.
	 */
	setOnSelect(callback: (time: string) => void): this;
}

/**
 * Represents a Spinner control in the UI.
 */
interface Spinner extends UIObject {
	/**
	 * Gets the currently selected text.
	 */
	getText(): string;
	/**
	 * Sets the list of items for the spinner.
	 * @param list A comma-separated string or an array of strings.
	 */
	setList(list: String | String[]): this;
	/**
	 * Sets a callback function to be called when an item is selected.
	 * @param callback The function to be called. It will pass the selected item.
	 */
	setOnChange(callback: (...args: any[]) => void): this;
	/**
	 * Selects an item in the spinner.
	 * @param item The item to select.
	 */
	selectItem(item: string): this;
}

/**
 * Represents a SeekBar control in the UI.
 */
interface SeekBar extends UIObject {
	/**
	 * Gets the current value of the seek bar.
	 */
	getValue(): number;
	/**
	 * Sets the value of the seek bar.
	 * @param value The value to set.
	 */
	setValue(value: number): this;
	/**
	 * Sets the range of the seek bar.
	 * @param min The minimum value.
	 * @param max The maximum value.
	 */
	setRange(min: number, max: number): this;
	/**
	 * Sets a callback function to be called when the value changes.
	 * @param callback The function to be called. It will pass the new value.
	 */
	setOnChange(callback: (...args: any[]) => void): this;
}

/**
 * The global UI object for creating and managing UI controls.
 */
declare var ui: {
	/** The parent layout where to add the text */
	addAccordion(parent: Layout, titles: any[], options: string, width: number, height: number): Accordion;
	/** The parent layout where to add the Alert control */
	addAlert(parent: Layout, text: string, options: string, width: number, height: number): Alert;
	/** The parent layout where to add the AppBar */
	addAppBar(parent: Layout, title: string, options: string, width: number, height: number): AppBar;
	/** The parent layout where to add the BottomNavbar */
	addBottomNavbar(parent: Layout, navs: any[], options: string, width: number, height: number): BottomNavbar;
	/** The layout where to add the breadcrumbs */
	addBreadcrumbs(parent: Layout, list: any[], options: string, width: number, height: number): Breadcrumbs;
	/** The layout where to add the button */
	addButton(parent: Layout, text: string, options: string, width: number, height: number): Button;
	/** The parent layout where to add the ButtonGroup */
	addButtonGroup(parent: Layout, list: any[], options: string, width: number, height: number): ButtonGroup;
	/** The parent layout where to add the camera view */
	addCameraView(parent: Layout, options: string, width: number, height: number): CameraView;
	/** The layout where to add the card */
	addCard(parent: Layout, content: object, options: string, width: number, height: number): Card;
	/** The layout where to add the checkbox */
	addCheckbox(parent: Layout, text: string, options: string, width: number, height: number): Checkbox;
	/** The parent layout where to add the CheckboxGroup */
	addCheckboxGroup(parent: Layout, list: any[], options: string, width: number, height: number): CheckboxGroup;
	/** The parent layout where to add the Chip */
	addChip(parent: Layout, text: string, options: string, width: number, height: number): Chip;
	/** The layout where to add the divider */
	addDivider(parent: Layout, width: number, options: string): Divider;
	/** The drawer layout where to add controls */
	addDrawer(layout: Layout, options: string, width: number): Drawer;
	/** The layout where to add the dropdown */
	addDropdown(parent: Layout, list: any[], options: string, width: number, height: number): Dropdown;
	/** The parent layout where to add the fab */
	addFAB(parent: Layout, icon: string, options: string, text: string): FloatingActionButton;
	/** The layout where to add the element */
	addHTMLElement(parent: Layout, tag: string, options: string, width: number, height: number): HTMLElement;
	/** The parent layout where to add the image */
	addImage(parent: Layout, file: string, options?: string, width?: number, height?: number): Image;
	/** The parent layout where to add this component. Pass a string `main` for the main layout of your app */
	addLayout(parent: Layout | "main", type: string, options?: string, width?: number, height?: number): Layout;
	/** The parent layout */
	addList(parent: Layout, list: any[], options?: string, width?: number, height?: number): List;
	/** The parent layout where to add the prgress component */
	addProgress(parent: Layout, value: number, options: string, width: number, height: number): Progress;
	/** The parent where to add the RadioGroup component */
	addRadioGroup(parent: Layout, list: any[], options: string, width: number, height: number): RadioGroup;
	/** The parent layout */
	addRating(parent: Layout, value: number, options: string, width: number, height: number): Rating;
	/** The parent layout where to add the control */
	addSelect(parent: Layout, list: any[], options: string, width: number, height: number): Select;
	/** The layout where to add the Slider Component */
	addSlider(parent: Layout, value: number, options: string, width: number, height: number): Slider;
	/** The parent layout where to add the SpeedDial */
	addSpeedDial(parent: Layout, list: any[], options: string, width: number, height: number): SpeedDial;
	/** The parent layout of the Stepper */
	addStepper(parent: Layout, steps: any[], options: string, width: number, height: number): Stepper;
	/** The parent layout where to add the Switch Component */
	addSwitch(parent: Layout, text: string, options: string, width: number, height: number): Switch;
	/** The parent layout where to add the SwitchGroup Component */
	addSwitchGroup(parent: Layout, list: any[], options: string, width: number, height: number): SwitchGroup;
	/** The parent layout where to add the table */
	addTable(parent: Layout, list: any[], options: string, width: number, height: number): Table;
	/** The parent layout where to add the Tabs Component */
	addTabs(parent: Layout, list: any[], options: string, width: number, height: number): Tabs;
	/** The layout control where to add the text control */
	addText(parent: Layout, text: string, options: string, width: number, height: number): Text;
	/** The layout where to add the TextField Component */
	addTextField(parent: Layout, text: string, options: string, width: number, height: number): TextField;
	/** The parent layout where to add the timeline */
	addTimeline(parent: Layout, list: any[], options: string, width: number, height: number): Timeline;
	/** The parent layout where to add the TreeView component */
	addTreeView(parent: Layout, list: object, options: string, width: number, height: number): TreeView;
	/** The layout where to add the video view */
	addVideoView(parent: Layout, url: string, options: string, width: number, height: number): VideoView;
	/** The parent layout where to add the WebView component */
	addWebView(parent: Layout, url: string, options: string, width: number, height: number): WebView;
	/** The custom actionsheet title */
	addActionSheet(title: string, list: any[], options: string, onSelect: (...args: any[]) => void): ActionSheet;
	/** An optional bottomsheet title */
	addBottomSheet(title: string, options: string): BottomSheet;
	/** The dialog title text */
	addDialog(title: string, body: string, actions: any[], options: string, width: number): Dialog;
	/** The component where to anchor the Menu */
	addMenu(parent: UIObject, list: any[], options: string, width: number, height: number): Menu;
	/** UI component. Can be a `Layout` `Button` `Image` `Text` or any UI component except dialogs */
	addPopover(parent: UIObject, text: string, position: string, width: number, height: number): Popover;
	/** The message to display on the pop-up */
	addPopup(msg: string, options: string, duration: number, action: string): Popup;
	/** The text message of the progress dialog */
	addProgressDialog(text: string, options: string): ProgressDialog;
	/** A hexadecimal default value for the color picker */
	addColorPicker(value: string, onSelect: (...args: any[]) => void): ColorPicker;
	/** A default date value. Format is `YYYY-MM-DD` */
	addDatePicker(date: string, options: object, onSelect: (...args: any[]) => void): DatePicker;
	/** Default value for date of the form "YYYY-MM-DD" */
	addDateTimePicker(date: string, time: string, format: string, onSelect: (...args: any[]) => void): DateTimePicker;
	/** A default time value to which the timepicker begins. Value is of the form `HH:mm` */
	addTimePicker(time: string, options: string, onSelect: (...args: any[]) => void): TimePicker;
	addSpinner(): Spinner;
	addSeekBar(): SeekBar;
};
