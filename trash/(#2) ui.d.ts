/**
 * Auto-generated TypeScript declarations for Enjine UI v0.33.
 * Source: https://enjine-io.github.io/ui/docs/ui-v0.33/
 */

/** Base interface for all UI control objects. */
interface UIObject {
	/** Destroys the control and removes it from the UI. */
	destroy(): void;
	/** Gets the absolute height of the control in pixels. */
	getAbsHeight(): number;
	/** Gets the absolute width of the control in pixels. */
	getAbsWidth(): number;
	/** Gets the height of the control. */
	getHeight(options?: "px" | "sp" | "dip" | "rem" | "vw" | "vh"): number;
	/** Gets the parent control object. */
	getParent(): UIObject;
	/** Gets the position of the control. */
	getPosition(options?: "px"): { left: number; top: number; right: number; bottom: number };
	/** Gets the type of the control. */
	getType(): string;
	/** Gets the visibility of the control. */
	getVisibility(): "Show" | "Hide" | "Gone";
	/** Gets the width of the control. */
	getWidth(options?: "px" | "sp" | "dip" | "rem" | "vw" | "vh"): number;
	/** Makes the control invisible and releases its space in the layout. */
	gone(): void;
	/** Hides the control, making it invisible but still occupying space. */
	hide(): void;
	/** Checks if the control is enabled. */
	isEnabled(): boolean;
	/** Checks if the control is visible. */
	isVisible(): boolean;
	/** Sets the background color of the control. */
	setBackColor(color: string): this;
	/** Sets the background image of the control. */
	setBackground(file: string, options?: "stretch" | "aspect" | "repeat" | "async"): this;
	/** Sets whether the control is enabled or disabled. */
	setEnabled(enable: boolean): this;
	/** Sets the margins of the control. */
	setMargins(left: number, top: number, right: number, bottom: number, mode?: "px" | "sp" | "dip" | "rem" | "vw" | "vh"): this;
	/** Sets the size of the control. */
	setSize(width: number, height: number, options?: "px" | "sp" | "dip" | "rem" | "vw" | "vh"): this;
	/** Sets the visibility of the control. */
	setVisibility(mode: "Show" | "Hide" | "Gone"): this;
	/** Sets the padding of the control. */
	setPadding(left: number, top: number, right: number, bottom: number, mode?: "px" | "sp" | "dip" | "rem" | "vw" | "vh"): this;
	/** Shows the control. */
	show(): void;
}

/** Represents an item in a List control. */
interface ListItem {
	title: string;
	body?: string;
	image?: string;
}

/** Represents touch event data. */
interface TouchEvent {
	action: "Down" | "Move" | "Up";
	source: UIObject;
	count: number;
	X: number;
	Y: number;
	X2: number;
	Y2: number;
}

/** Layout types. */
type LayoutType = "Linear" | "Absolute" | "Frame" | "Card";

/** Layout options / gravity flags. */
type LayoutOptions =
	| "Horizontal"
	| "Vertical"
	| "Top"
	| "Bottom"
	| "Left"
	| "Right"
	| "Center"
	| "VCenter"
	| "HCenter"
	| "TouchThrough"
	| "TouchSpy"
	| "Resize"
	| "FillX"
	| "FillY"
	| "FillXY"
	| "Wrap"
	| "NoSound"
	| "CanFocus"
	| "NoPad"
	| "ScrollX"
	| "ScrollY"
	| "ScrollXY"
	| "ScaleX"
	| "ScaleY"
	| "ScaleXY"
	| "HScroll"
	| "VScroll"
	| "NoScrollBars"
	| "FadeScrollBars"
	| "ShowScrollBars"
	| "Ignore"
	| "Group"
	| "Card";

/**
 * Represents a Accordion control in the UI.
 */
interface Accordion extends UIObject {
	/** Sets or returns the list of titles for the accordion panels */
	titles: any[];
	/** Sets or returns the color of the accordion item titles. Can be theme colors e.g. "inherit,primary,secondary,textprimary,textsecondary" or css formatted colors */
	titleTextColor: string;
	/** Sets or returns the size of the accordion panel title text. You can also pass a string like "1.5rem" */
	titleTextSize: number;
	/** Sets or returns the strength of the accordion panel title text. Values can be thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	titleTextWeight: string;
	/** Sets and returns the width of the title as fraction. Useful when you have a long title */
	titleWidth: number;
	/** Sets or returns the secondary texts as an array */
	secondaryTexts: any[];
	/** Sets or returns the color of the accordion panel secondary text. Can be theme colors e.g. "inherit,primary,secondary,textprimary,textsecondary" or css formatted colors */
	secondaryTextColor: string;
	/** Sets or returns the size of the accordion panel secondary text. You can also pass a string like "1.5rem" */
	secondaryTextSize: number;
	/** Sets or returns the strength of the accordion panel secondary text. Values can be thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	secondaryTextWeight: string;
	/** Sets or returns the strength of the accordion panel title text and secondary text */
	textWeight: string;
	/** Sets or returns the material icon font for the expand icon */
	expandIcon: string;
	/** Sets or returns the color of the accordion panel expand icon. You can pass theme colors e.g. "inherit,primar,secondary,action" or css formatted colors */
	expandIconColor: string;
	/** Sets or returns the size of the accordion panel expand icon. You can also pass theme size e.g. inherit,default,small,large or css sizes like "1.5rem" */
	expandIconSize: number;
	/** Sets or returns the disabled state of the accordion panels */
	disabled: boolean;
	/** Sets or returns the expanded accordion panel */
	expanded: number;
	/** Expands or collapse a corresponding accordion by its index */
	toggle: number;
	/** Sets or returns whether the accordion is rounded or not */
	rounded: boolean;
	/** Sets or returns the corner radius of the accordion panel. See also "setCornerRadius" method */
	cornerRadius: number;
	/** Sets or returns the padding of each accordion item. See also "setItemPadding" method */
	itemPadding: any[];
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode?: string): this;
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode?: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The accordion panel index or title */
	getLayout(index: number): Layout;
	/** The accordion item title or index */
	setTitleText(title: string, newTitle: string): this;
	/** The accordion item index */
	setTitleByIndex(index: number, title: string): this;
	/** The accordion panel title or index */
	setTitleTextColor(title: string, color: string): this;
	/** The accordion panel index */
	setTitleTextColorByIndex(index: number, color: string): this;
	/** The accordion panel title */
	setTitleTextSize(title: string, size: number): this;
	/** The accordion panel index */
	setTitleTextSizeByIndex(index: number, size: number): this;
	/** The accordion panel title text or index */
	setTitleTextWeight(title: string, weight: string): this;
	/** The accordion panel index */
	setTitleTextWeightByIndex(index: number, weight: string): this;
	/** The accordion panel title or index */
	setSecondaryText(title: string, secondaryText: string): this;
	/** The accordion panel index */
	setSecondaryTextByIndex(index: number, secondaryText: string): this;
	/** A list of secondary texts */
	setSecondaryTexts(list: any[]): this;
	/** The accordion panel title or index */
	setSecondaryTextColor(title: string, color: string): this;
	/** The accordion panel index */
	setSecondaryTextColorByIndex(index: number, color: string): this;
	/** The accordion panel title */
	setSecondaryTextSize(title: string, size: number): this;
	/** The accordion panel index */
	setSecondaryTextSizeByIndex(index: number, size: number): this;
	/** The accordion panel title or index */
	setSecondaryTextWeight(title: string, weight: string): this;
	/** The accordion panel index */
	setSecondaryTextWeightByIndex(index: number, weight: string): this;
	/** inherit|primary|secondary|textprimary|textsecondary|css formatted colors */
	setTextColor(titleTextColor: string, secondaryTextColor: string): this;
	/** Font size for the title */
	setTextSize(titleTextSize: number, secondaryTextSize: number): this;
	/** Title text strength */
	setTextWeight(titleTextWeight: string, secondaryTextWeight: string): this;
	/** The accordion panel title or index */
	setExpandIcon(title: string, icon: string): this;
	/** The accordion panel index */
	setExpandIconByIndex(index: number, icon: string): this;
	/** The accordion panel title or index */
	setExpandIconColor(title: string, color: string): this;
	/** The accordion panel index */
	setExpandIconColorByIndex(index: number, color: string): this;
	/** The accordion panel title or inde */
	setExpandIconSize(title: string, size: number): this;
	/** The accordion panel index */
	setExpandIconSizeByIndex(index: number, size: number): this;
	/** The accordion list with elements of the form [title, secondaryText] */
	setList(list: any[]): this;
	/** Accordion title */
	addItem(title: string, secondaryText: string, index: number): this;
	/** The accordion panel index */
	removeItemByIndex(index: number): this;
	/** The accordion panel title or index */
	removeItem(title: string): this;
	/** The accordion panel title or index. Passing a Boolean will apply the config to the control */
	setEnabled(title: string, enabled: boolean): this;
	/** The accordion panel index */
	setEnabledByIndex(index: number, enabled: boolean): this;
	/** The accordion panel title or index */
	getEnabled(title: string): void;
	/** The accordion panel index */
	getEnabledByIndex(index: number): void;
	/** The accordion panel title or index */
	setExpanded(title: string, expanded: boolean): this;
	/** The accordion panel index */
	setExpandedByIndex(index: number, expanded: boolean): this;
	/** The layout to check */
	getLayoutIndex(layout: object): void;
	/** The callback function to be called. This will pass  `index Number` The index of the corresponding accordion item. `expand Boolean` The expanded state of the accordion */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** Left padding of the accordion item */
	setItemPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** The accordion item title or index */
	setItemColor(title: string, color: string): this;
	/** The accordion item index */
	setItemColorByIndex(index: number, color: string): this;
}

/**
 * Represents a Alert control in the UI.
 */
interface Alert extends UIObject {
	/** Sets or returns the severity of alert control. Can be "Success,Info,Warning,Error" */
	severity: string;
	/** Sets or returns the alert variant. Can be "Standard,Outlined" */
	variant: string;
	/** Sets or returns the alert message */
	text: string;
	/** Sets or returns the alert icon */
	icon: string;
	/** Sets or returns the theme color of the alert */
	color: string;
	/** Sets or returns the color of the action text or action icon */
	actionTextColor: string;
	/** Sets or returns the title of the alert */
	title: string;
	/** Sets or returns the strength of the alert text */
	textWeight: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The action text. Can be a material icon, when type is icon */
	setAction(text: string, type: string, callback: (...args: any[]) => void): this;
	/** Callback function */
	setOnAction(callback: (...args: any[]) => void): this;
}

/**
 * Represents a AppBar control in the UI.
 */
interface AppBar extends UIObject {
	/** Returns the right layout of the appbar where you can add controls */
	layout: object;
	/** Sets or return the AppBar title “text” */
	text: string;
	/** Sets or returns the color of the AppBar. Values can be "Default,Primary,Secondary,Transparent,Inherit" or css formatted colors */
	color: string;
	/** Sets or returns the variant of the title text. Values can be `h1` `h2` `h3` `h4` `h5` or `h6` */
	textVariant: string;
	/** Sets or returns the strength of the appbar title */
	textWeight: string;
	/** Sets or returns the icon or image for the menu button */
	icon: string;
	/** Sets or returns the color of the menu icon button. Values can be "Inherit,Primary,Secondary,Action" or css formatted colors */
	iconColor: string;
	/** Sets or returns the size of the menu icon button. You can also pass theme colors e.g. "Default,Small,Medium,Large" or css fontsize like "1.5rem" */
	iconSize: number;
	/** Sets or returns whether the appbar has menu button */
	menu: boolean;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	setCornerRadius(tl: number, tr: number, bl: number, br: number, mode='px': string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The function to be called. This will pass  `pos Object` The position of the touch event */
	setOnMenu(callback: (...args: any[]) => void): this;
}

/**
 * Represents a BottomNavbar control in the UI.
 */
interface BottomNavbar extends UIObject {
	/** Sets or returns the navigation actions array */
	list: any[];
	/** Sets or returns the enabled state of the navigation actions */
	disabled: boolean;
	/** Sets or returns a boolean whether the labels are shown or hidden on active state */
	labels: boolean;
	/** Sets or returns navigation action icon color. Values can be theme color e.g. "Inherit,Primary,Seconadry" or css formatted colors */
	iconColor: string;
	/** Sets or returns the icon font-size. You can also pass theme size or css sizes like "1.2rem" */
	iconSize: number;
	/** Sets or returns the current value of the BottomNavbar. This is the index of the corresponding selected action */
	value: number;
	/** Sets or returns the color of the selected navigation action. You can pass theme colors or css formatted colors */
	activeColor: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `name String` The name of the item. `value Number` The value or index of the item. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The navigation actions array */
	setList(navs: any[]): this;
	/** The navigation action name or index */
	selectItem(name: string): this;
	/** The navigation action index */
	selectItemByIndex(index: number): this;
	/** The index to update */
	setItemByIndex(index: number, newName: string, newIcon: string): this;
	/** The name of the navigation action */
	addItem(name: string, icon: string, index: number): this;
	/** The navigation action name or index */
	removeItem(name: string): this;
	/** The navigation action index to be removed */
	removeItemByIndex(index: number): this;
	/** A callback function. This will pass  `text String` Bottom navigation action text. `index Number` Bottom navigation action index */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The navigation action name or index or truthy value to enabled or disable the control */
	setEnabled(name: string, enabled: boolean): this;
	/** The navigation action name or index */
	getEnabled(name: string): void;
	/** The navigation action index */
	setEnabledByIndex(index: number, value: boolean): this;
	/** The navigation action index */
	getEnabledByIndex(index: number): void;
	/** The navigation action name or index */
	setTextColor(name: string, color: string): this;
	/** The navigation action index */
	setTextColorByIndex(index: number, color: string): this;
	/** The name of the navigation action name or index */
	setTextSize(name: string, size: number): this;
	/** The navigation action index */
	setTextSizeByIndex(index: number, size: number): this;
	/** The navigation action name or index */
	setTextWeight(name: string, weight: string): this;
	/** The navigation action index */
	setTextWeightByIndex(index: number, weight: string): this;
	/** The navigation action name or index */
	setIcon(name: number, icon: string): this;
	/** The navigation action index */
	setIconByIndex(index: number, icon: string): this;
	/** The navigation action name or index */
	setIconColor(name: string, color: string): this;
	/** The navigation action index */
	setIconColorByIndex(index: number, color: string): this;
	/** The navigation action name or index */
	setIconSize(name: string, size: number): this;
	/** The navigation action index */
	setIconSizeByIndex(index: number, size: number): this;
	/** The navigation action name or index */
	setItemColor(name: string, color: string): this;
	/** The navigation action index */
	setItemColorByIndex(index: number, color: string): this;
}

/**
 * Represents a Breadcrumbs control in the UI.
 */
interface Breadcrumbs extends UIObject {
	/** Sets or returns the list of items in the breadcrumbs */
	list: any[];
	/** Sets or returns the index of the active item. You can also pass the list item name */
	value: number;
	/** Sets or returns the color of the active item */
	color: string;
	/** Sets or returns the separator for each item */
	separator: string;
	/** Sets or returns the size of the icon. You can also pass string e.g. 1.5rem */
	iconSize: number;
	/** Sets or returns the icon color */
	iconColor: string;
	/** Sets or returns the number of rendered items. It will display a collapse icon in the middle if there are more items */
	maxItems: number;
	/** Sets or returns the number of items to show before the ellipsis if maxItems is exceeded */
	itemsAfterCollapse: number;
	/** Sets or returns the number of items to show after the ellipsis if maxItems is exceeded */
	itemsBeforeCollapse: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The name of the breadcrumb item */
	setText(name: string, newText: string): this;
	/** The index of the breadcrumb item */
	setTextByIndex(index: number, newText: string): this;
	/** Breadcrumb item name */
	setIcon(name: string, icon: string): this;
	/** The index of the breadcrumb item */
	setIconByIndex(index: number, icon: string): this;
	/** The name of the breadcrumb item */
	addItem(name: string, icon: string, index: number): this;
	/** The callback function to be called. This will pass  `name String` The breadcrumb item name. `icon Number` The breadcrumb item icon. `pos Object` The breadcrumb item index */
	setOnTouch(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Button control in the UI.
 */
interface Button extends UIObject {
	/** Sets or returns the button text */
	text: string;
	/** Sets or returns the tooltip text */
	toolTip: string;
	/** Sets or returns the placement of the tooltip */
	toolTipPosition: string;
	/** Sets or returns the variant of the button. Values can be `Contained` `Outlined` or `Text` */
	variant: string;
	/** Sets or returns the theme color of the button. Values can be `Default` `Primary` `Secondary` `Inherit` */
	color: string;
	/** Sets or returns the strength of the button text */
	textWeight: string;
	/** Sets or returns the button icon */
	icon: string;
	/** Sets or returns the color of the icon */
	iconColor: string;
	/** Sets or returns the accepted files for an upload button */
	acceptedFiles: string;
	/** Sets or returns the size of the icon */
	iconSize: number;
	/** Sets or returns the active state if button is `toggleable` */
	active: boolean;
	/** Sets or returns the size variant of the button. Values can be `small` `medium` or `large` */
	size: string;
	/** Sets or returns the position of the icon. Can be "Left" or "Right" */
	iconPosition: string;
	/** Sets or returns the link url, if the button is of type link */
	url: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	setPadding(left: number, top: number, right: number, bottom: number, mode='px': string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	setCornerRadius(tl: number, tr: number, bl: number, br: number, mode='px': string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event. If the button is `toggleable` the first argument pass into the callback function is a `Boolean` value which is the active state of the button toggle */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnLongTouch(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `files Array` An array of file objects selected */
	setOnFileSelect(callback: (...args: any[]) => void): this;
	/** The tooltip title text */
	setToolTip(title: string, options: string): this;
	/** The radius in pixels */
	setTextShadow(radius: number, dx: number, dy: number, color: string): this;
}

/**
 * Represents a ButtonGroup control in the UI.
 */
interface ButtonGroup extends UIObject {
	/** Sets or returns the variant. Values can be `Contained` `Outlined` or `Text` */
	variant: string;
	/** Sets or returns the position of the tooltip. Values can be `left` `top` `right` or `bottom` */
	toolTipPosition: string;
	/** Sets or returns the size variant. Values can be `small` `medium` or `large` */
	size: string;
	/** Sets or returns the orientation of the button group. Can be `horizontal` or `vertical` */
	orientation: string;
	/** Sets or returns the disabled state of the control */
	disabled: boolean;
	/** Sets or returns the strength of the button item text */
	textWeight: string;
	/** Sets or returns the theme color of the button. Values can be `Default` `Primary` or `Secondary` */
	color: string;
	/** Sets or returns the indexes of the active button items */
	activeItems: any[];
	/** Sets or returns the color of the button item icon */
	iconColor: string;
	/** Sets or returns the size of the button item icon */
	iconSize: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `text String` The button text. `index Number` The index of the corresponding button item. `active Boolean` The active state of the button item if button is `toggleable`. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** Button items */
	setList(items: any[]): this;
	/** The button item name */
	addItem(name: string, icon: string, index: number): this;
	/** The button item index */
	removeItemByIndex(index: number): this;
	/** The button item name or index */
	setItem(name: string, newName: string, newIcon: string): this;
	/** The button item index */
	setItemByIndex(index: number, name: string, icon: string): this;
	/** The name of the item to be remove */
	removeItemByName(name: string): this;
	/** The titles for each item in the ButtonGroup */
	setToolTips(titles: any[], pos='top': string): this;
	/** The button item name or index */
	setToolTip(name: string, title: string, pos: string): this;
	/** The button item index */
	setToolTipByIndex(index: number, title: string, pos: string): this;
	/** Can be `true` or `false` */
	enableElevation(enable: boolean): void;
	/** The index of the button item */
	setEnabled(index: number, value: boolean): this;
	/** The button item name or index */
	getEnabled(name: string): void;
	/** The button item index */
	setEnabledByIndex(index: number, enabled: boolean): this;
	/** The button item index */
	getEnabledByIndex(index: number): void;
	/** The button item name or index */
	setTextColor(name: string, color: string): this;
	/** The button item index */
	setTextColorByIndex(index: number, color: string): this;
	/** The button item name or index */
	setTextSize(name: string, size: number): this;
	/** The button item index */
	setTextSizeByIndex(index: number, size: number): this;
	/** The button item name or index */
	setTextWeight(name: string, weight: string): this;
	/** The button item index */
	setTextWeightByIndex(index: number, weight: string): this;
	/** The button item name or index */
	setColor(name: string, color: string): this;
	/** The button item index */
	setColorByIndex(index: number, color: string): this;
	/** The button item name or index */
	setUrl(name: string, url: string, newTab: boolean): this;
	/** The button item name or index */
	getUrl(name: string): void;
	/** The index of the link button */
	setUrlByIndex(index: number, url: string, newTab: boolean): this;
	/** The index of the button */
	getUrlByIndex(index: number): void;
	/** The button item name or index */
	setIcon(name: string, icon: string): this;
	/** The button item index */
	setIconByIndex(index: number, icon: string): this;
	/** The button item name or index */
	setIconColor(name: string, color: string): this;
	/** The button item index */
	setIconColorByIndex(index: number, color: string): this;
	/** The button item name or index */
	setIconSize(name: string, size: number): this;
	/** The button item index */
	setIconSizeByIndex(index: number, size: number): this;
}

/**
 * Represents a CameraView control in the UI.
 */
interface CameraView extends UIObject {
	/** Sets or returns the image height in pixels */
	imageHeight: number;
	/** Sets or returns the image width in pixels */
	width: number;
	/** Returns the capabilities of the camera. You can inspect this object to set camera constraints */
	capabilities: object;
	/** Sets or returns the video frame rate. See `capabilites` for min and max values */
	frameRate: number;
	/** Sets or returns the camera focus mode. Available values are `"manual"`, `"single-shot"`, `"continuous"` */
	focusMode: string;
	/** Sets or returns the focus distance. See `capabilities` for min and max values */
	focusDistance: number;
	/** Sets the preview image taken on capture. Must be a UI image component */
	img: object;
	/** Sets or returns a boolean value whether the sound is enabled or disabled */
	sound: boolean;
	/** The camera source to be use. Values can be `"front"` or `"back"` */
	source: string;
	/** Sets or returns the camera iso. See `capabilities` for max and min values */
	iso: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** Values are "rgba" array, or "pngbase64" or "jpgbase64" */
	getPixelData(format: string, left: number, top: number, width: number, height: number): void;
	/** The image type. Values are "jpg" or "jpeg"", "png", "webp", "gif". Default is "jpg" */
	capture(type: string, format: string): void;
	/** Video output encoding format. Values can be "mp4", "ogg" and "webm".Default is "mp4" */
	record(type: string, format: string, cb: (...args: any[]) => void): void;
	/** The image width in pixels. See `capabilities` for minimum and maximum values */
	setPictureSize(width: number, height: number): this;
	/** The callback function to be called */
	setOnReady(cb: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `error string` The error message */
	setOnError(cb: (...args: any[]) => void): this;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Card control in the UI.
 */
interface Card extends UIObject {
	/** Sets or returns the card header title */
	headerTitle: string;
	/** Sets or returns the card header subheader or subtitle */
	headerSubtitle: string;
	/** Sets or returns the card header avatar. Can be a character or a path to an image */
	headerAvatar: string;
	/** Sets or returns the card header action */
	headerAction: string;
	/** Sets or returns the card header avatar color in css supported color format */
	headerAvatarColor: string;
	/** Sets or returns the card media */
	media: string;
	/** Sets or returns the title of the card content */
	bodyTitle: string;
	/** Sets or returns the text of the card content */
	bodyText: string;
	/** Sets or returns the list of card actions. If `actionType` is an `"icon"`, provide a list of material icon fonts */
	actions: any[];
	/** Returns the div element of the card content. It is useful when you want to add ui components into the content of the card */
	layout: object;
	/** Sets or returns the type of actions in the card. Values can be `"button"` or `"icon"`. If `"icon"` please provide a material icon actions */
	actionType: object;
	/** Sets or returns the corner radius */
	cornerRadius: number;
	/** Sets or returns the elevation of the card */
	elevation: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Returns the html container element for the control */
	el: object;
	/** The title of the card */
	addHeaderItems(title: string, subtitle: string, avatar: string, action: string): this;
	/** The title of the content of the card */
	addBodyItems(title: string, text: string): this;
	/** The callback function. This will pass  `icon String` Material icon. `index Number` The index of the action */
	setOnAction(cb: (...args: any[]) => void): this;
	/** The callback function */
	setOnHeaderAction(cb: (...args: any[]) => void): this;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Checkbox control in the UI.
 */
interface Checkbox extends UIObject {
	/** Sets or returns the material icon font for check stated */
	checkIcon: string;
	/** Sets or returns the material icon font for uncheck state */
	uncheckIcon: string;
	/** Sets or returns the checked state of the checkbox */
	value: boolean;
	/** Sets or returns the theme color of the checkbox when checked. Values can be `Default` `Primary` or `Secondary` */
	color: string;
	/** Sets or returns the checkbox text */
	text: string;
	/** Sets or returns the checkbox text strength */
	textWeight: string;
	/** Sets or returns the text position. Values can be `left` `top` `right` `bottom` */
	textPosition: string;
	/** Sets or returns the offset of the text from the checkbox icon */
	textOffset: number;
	/** Enabled or disable the checkbox component */
	disable: boolean;
	/** Sets or returns the color of the checkbox icon */
	iconColor: string;
	/** Sets or returns the size of the icon */
	iconSize: number;
	/** Sets or returns the icon position. Values can be `left` `top` `right` `bottom` */
	iconPosition: string;
	/** Sets or returns the tooltip text */
	toolTip: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The callback function to be called. This will pass  `check Boolean` The checked state of the checkbox. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** Material icon for checked state */
	setIcon(checked: string, unchecked: string): this;
	/** The tooltip title text */
	setToolTip(title: string, options: string): this;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
}

/**
 * Represents a CheckboxGroup control in the UI.
 */
interface CheckboxGroup extends UIObject {
	/** Sets or returns the list items */
	list: any[];
	/** Sets or returns the label text */
	label: string;
	/** Sets or returns the material icon font for check stated */
	checkIcon: string;
	/** Sets or returns the material icon font for uncheck state */
	uncheckIcon: string;
	/** Sets or returns the size variant of the Checkbox. Values can be `small` or `medium` */
	size: string;
	/** Sets or returns the text strength */
	textWeight: string;
	/** Sets or returns the depth of the container */
	elevation: string;
	/** Sets or returns the size of the checkbox icon. This will also affect the checkbox icon */
	textSize: number;
	/** Sets or returns the position of the text. Can be "left" or "right" */
	textPosition: string;
	/** Sets or returns the distance of the text from the left. You can also pass css formatted distance like "2rem" */
	textOffset: number;
	/** Sets or returns the color of the checkbox icon */
	iconColor: string;
	/** Sets or returns the size of the checkbox icon */
	iconSize: number;
	/** Sets or returns the position of the checkbox icon. Can be "left" or "right" */
	iconPosition: string;
	/** Sets or returns the theme color use for the checkbox. Values can be `Default` `Primary` or `Secondary` */
	color: string;
	/** Sets or returns whether the container is outlined or elevated */
	outlined: boolean;
	/** Sets or returns the padding of each list item. See also `setItemPadding` method */
	itemPadding: any[];
	/** Sets or returns the orientation of the list. Can be "Vertical" or "Horizontal" */
	orientation: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The function to be called. This will pass  `value Boolean` The checked state of the checkbox item. `text String` The checkbox label text. `index Number` The index of the corresponding checkbox. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `values Array` An array of indexes corresponding to the checked checkbox items */
	setOnChange(callback: (...args: any[]) => void): this;
	/** Material icon font */
	setIcon(checked: string, unchecked: string): this;
	/** The item or index of the item */
	setCheckedByName(name: string, checked: boolean): this;
	/** The item or index of the item */
	setCheckedByIndex(item: number, checked: boolean): this;
	/** The checkbox item name or index */
	getChecked(name: string): void;
	/** The index of the corresponding item */
	getCheckedByIndex(index: number): void;
	/** The new list items for the checkbox group */
	setList(list: any[]): this;
	/** The checkbox item name or index */
	setEnabled(name: string, enabled: boolean): this;
	/** The checkbox item index */
	setEnabledByIndex(index: number, enabled: boolean): this;
	/** The checkbox item name or index */
	getEnabled(name: string): void;
	/** The checkbox item index */
	getEnabledByIndex(index: number): void;
	/** The text label for the checkbox */
	addItem(text: string, index: number, checked: boolean): this;
	/** The index of the corresponding item to remove */
	removeItemByIndex(index: number): this;
	/** The checkbox item name or index */
	removeItemByName(name: string): this;
	/** The checkbox item name or index */
	setText(name: string, newName: string): this;
	/** The checkbox item index */
	setTextByIndex(index: number, name: string): this;
	/** The checkbox item name or index */
	getText(name: string): string;
	/** The checkbox item index */
	getTextByIndex(index: number): void;
	/** The chekcbox item name or index */
	setTextColor(name: string, color: string): this;
	/** The checkbox item index */
	setTextColorByIndex(index: number, color: string): this;
	/** The checkbox item name or index */
	setTextSize(name: string, size: number): this;
	/** The checkbox item index */
	setTextSizeByIndex(index: number, size: number): this;
	/** The checkbox item name or index */
	setTextWeight(name: string, weight: string): this;
	/** The checkbox item index */
	setTextWeightByIndex(index: number, weight: string): this;
	/** Left padding of the checkbox item */
	setItemPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** The checkbox item name or index */
	setItemColor(name: string, color: string): this;
	/** The checkbox item index */
	setItemColorByIndex(index: number, color: string): this;
	/** The checkbox item name or index */
	setIconSize(name: string, size: number): this;
	/** The checkbox item index */
	setIconSizeByIndex(index: number, size: number): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `label String` The checkbox item label text. `index Number` The index of the corresponding item. `pos Object` The position of the touch event */
	setOnContextMenu(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Chip control in the UI.
 */
interface Chip extends UIObject {
	/** Sets or returns the text of the chip */
	text: string;
	/** Sets or returns the avatar. Can be image or a single character */
	avatar: string;
	/** Sets or returns the size variant. Values can be `small` or `medium` */
	size: string;
	/** Returns the disabled state of the chip */
	disabled: boolean;
	/** Sets or returns the variant of the chip. Vaues can be `Default` or `Outlined` */
	variant: string;
	/** Sets or returns the theme color of the chip. Values can be `Default` `Primary` `Secondary` */
	color: string;
	/** Sets or returns the leading icon */
	icon: string;
	/** Sets or returns the icon color in hexadecimal format */
	iconColor: string;
	/** Sets or returns the font-size of the icon in css font-size format. You can pass string values to be more specific such as `12px` `1.5rem` */
	iconSize: number;
	/** Sets or returns the delete icon. Shown only when setOnDelete callback is provided */
	deleteIcon: string;
	/** Sets or returns the color of the delete icon */
	deleteIconColor: string;
	/** Sets or returns the size of the delete icon */
	deleteIconSize: string;
	/** Sets or returns the url if the chip is a link */
	url: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	setCornerRadius(tl: number, tr: number, bl: number, br: number, mode='px': string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `toggle Boolean` Toggle state of the chip is Toggle option is passed. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** Can be `true` or `false` */
	setTouchable(touchable: boolean): this;
	/** On delete callback function */
	setOnDelete(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Divider control in the UI.
 */
interface Divider extends UIObject {
	/** Sets or returns the color in hexadecimal format */
	color: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
}

/**
 * Represents a Drawer control in the UI.
 */
interface Drawer extends UIObject {
	/** Sets or returns the `disabled` state of the drawer */
	disabled: boolean;
	/** Sets or returns the width of the drawer as a fraction of the screen viewport relative to its anchor position `[0-1]` */
	width: number;
	/** Sets or returns the anchor position of the drawer. Values can be `left`, `top`, `right`, `bottom` */
	anchor: string;
	/** Sets or returns the width of the swipeable area of the Drawer */
	swipeAreaWidth: number;
	/** Layout component */
	addLayout(lay: object): this;
	/** Values can be `true` or `false` */
	disableSwipeToOpen(value: boolean): void;
	/** Values can be `true` or `false` */
	disableBackdropTransition(value: boolean): void;
	/** Values can be `true` or `false` */
	disableDiscovery(value: boolean): void;
	/** The callback function */
	setOnOpen(callback: (...args: any[]) => void): this;
	/** The callback function */
	setOnClose(callback: (...args: any[]) => void): this;
	/** Optional. The anchor position. Can be `left`, `top`, `right`, `bottom`. Default is `left` */
	show(anchor='left': string): this;
}

/**
 * Represents a Dropdown control in the UI.
 */
interface Dropdown extends UIObject {
	/** Sets or returns the dropdown list. You can also passed a comma separated string */
	list: any[];
	/** Sets or returns the selected value of the Dropdown. You can also pass the menu item index */
	value: string;
	/** Sets or returns the variant of the dropdown button. Values can be `Contained` or `Outlined` or `Text` */
	variant: string;
	/** Sets or returns the size variant of the dropdown button. Values can be `Small` or `Medium` or `Large` */
	size: string;
	/** Sets or returns the theme color. Values can be `Default` `Primary` or `Secondary` */
	color: string;
	/** Sets or returns the orientation of the dropdown buttongroup. Values can be `horizontal` or `vertical` */
	orientation: string;
	/** Sets or returns the default label of the dropdown */
	label: string;
	/** Sets or returns the dropdown button text color */
	textColor: string;
	/** Sets or returns the dropdown button text size */
	textSize: number;
	/** Sets or returns the dropdown button text strength */
	textWeight: string;
	/** Sets or returns the dropdown material icon font */
	icon: string;
	/** Sets or returns the dropdown icon size. You can also pass a string e.g. 1rem */
	iconSize: number;
	/** Sets or returns the dropdown icon color */
	iconColor: string;
	/** Sets or returns the dropdown menu item background color */
	itemColor: string;
	/** Sets or returns the dropdown menu item text color */
	menuTextColor: string;
	/** Sets or returns the dropdown menu item text strength */
	menuTextWeight: string;
	/** Sets or returns the dropdown menu item text size. You can also pass a string e.g. 1rem */
	menuTextSize: number;
	/** Sets or returns the dropdown menu item icon color */
	menuIconColor: string;
	/** Sets or returns the dropdown menu item icon size. You can also pass a string e.g. 1rem */
	menuIconSize: number;
	/** Sets or returns the dropdown icon padding. You can also pass string e.g. 1rem */
	iconPadding: number;
	/** Sets or returns the tooltip text */
	toolTip: string;
	/** Returns an array of urls for each menu item */
	urls: any[];
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	setCornerRadius(tl: number, tr: number, bl: number, br: number, mode='px': string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `text String` The text of the touched item. `index Number` The index of the touched item. `icon String` The menu item icon. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `text String` The selected item text. `index Number` The index of the corresponding item. `icon String` The menu item icon */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The callback function */
	setOnOpen(callback: (...args: any[]) => void): this;
	/** The callback function */
	setOnClose(callback: (...args: any[]) => void): this;
	/** The list of new items */
	setList(list: any[]): this;
	/** The name of the menu */
	addItem(name: string, index: number): this;
	/** The menu ite name or index */
	removeItem(name: string): this;
	/** The menu item index */
	removeItemByIndex(index: number): this;
	/** The menu item name or index */
	setItem(name: string, newName: string, newIcon: string): this;
	/** The menu item index */
	setItemByIndex(index: number, item: string, icon: string): this;
	/** The index of corresponding item */
	getItemByIndex(index: number): void;
	/** The menu item name or index */
	setEnabled(name: string, enabled: boolean): this;
	/** The menu item index */
	setEnabledByIndex(index: number, enabled: boolean): this;
	/** The menu item name or index */
	getEnabled(name: string): void;
	/** The menu item index */
	getEnabledByIndex(index: number): void;
	/** Left padding */
	setIconPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** The menu item name or index */
	setMenuTextColor(name: string, color: string): this;
	/** The menu item index */
	setMenuTextColorByIndex(index: number, color: string): this;
	/** The menu item name or index */
	setMenuTextWeight(name: string, weight: string): this;
	/** The menu item index */
	setMenuTextWeightByIndex(index: number, weight: string): this;
	/** The menu item name or index */
	setMenuTextSize(name: string, size: number): this;
	/** The menu item index */
	setMenuTextSizeByIndex(index: number, size: number): this;
	/** The menu item name or index */
	setItemColor(name: string, color: string): this;
	/** The menu item index */
	setItemColorByIndex(index: number, color: string): this;
	/** The menu item name or index */
	setMenuIcon(name: string, icon: string): this;
	/** The menu item index */
	setMenuIconByIndex(index: number, icon: string): this;
	/** The menu item name or index */
	setMenuIconColor(name: string, color: string): this;
	/** The menu item index */
	setMenuIconColorByIndex(index: number, color: string): this;
	/** The menu item name or index */
	setMenuIconSize(name: string, size: number): this;
	/** The menu item index */
	setMenuIconSizeByIndex(index: number, size: number): this;
	/** The url for each menu item */
	setUrls(urls: any[]): this;
	/** The menu item name or index */
	setUrl(name: string, url: string, newTab: boolean): this;
	/** The index of the menu item */
	setUrlByIndex(index: number, url: string, newTab: boolean): this;
	/** The index of the menu item */
	geturlByIndex(index: number): void;
}

/**
 * Represents a FloatingActionButton control in the UI.
 */
interface FloatingActionButton extends UIObject {
	/** Sets or returns the material icon font */
	icon: string;
	/** Sets or returns the fab icon color */
	iconColor: string;
	/** Sets or returns fab icon size */
	iconSize: number;
	/** Sets or returns the text for extended FAB */
	text: string;
	/** Sets or returns the fab text color */
	textColor: string;
	/** Sets or returns the fab text size */
	textSize: string;
	/** Sets or returns the fab text strength */
	textWeight: string;
	/** Sets or returns the theme color for the FAB. Values can be `Default` `Primary` or `Secondary` */
	color: string;
	/** Sets or returns the variant use for the FAB. Can be `Extended` or `Rounded` */
	variant: string;
	/** Sets or returns the size variant of the FAB. Values can be `Small` `Medium` or `Large`. You can also pass a number to set the size in rem */
	size: string;
	/** Sets or returns the disabled state of the ripple effect */
	disabledRipple: boolean;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	setCornerRadius(tl: number, tr: number, bl: number, br: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
}

/**
 * Represents a HTMLElement control in the UI.
 */
interface HTMLElement extends UIObject {
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Image control in the UI.
 */
interface Image extends UIObject {
	/** Returns the pixel data of the image */
	pixelData: any[];
	/** Sets or returns the fill color used on close paths such as square, circle, rectangle or arcs */
	fillColor: string;
	/** Sets or returns the path or url of the image file */
	image: string;
	/** Sets or returns the current line thickness */
	lineWidth: number;
	/** Sets or returns the style of the end caps for a line. Values can be `square` `round` `butt` */
	lineCap: string;
	/** Sets or returns the type of corner created when two lines meet. Values `bevel` `round` `miter` */
	lineJoin: string;
	/** Sets or returns the maximum miter length */
	miterLimit: number;
	/** Sets or returns the current color of the line or stroke */
	strokeColor: string;
	/** Sets or returns the background color of the canvas */
	fill: string;
	/** Sets or returns the text-style for drawing in the canvas. Values are `normal` and `italic` */
	textStyle: string;
	/** Sets or returns the text-size for drawing in the canvas */
	textSize: number;
	/** Sets or returns the material icon for error placeholder image */
	errorIcon: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** Value. Can be `true` `false` */
	enableContextMenu(value: boolean): void;
	/** The x-coordinate of the pixel from the left */
	getPixelColor(x: number, y: number, format: string): void;
	/** The x-coordinate of the pixel */
	setPixelColor(x: number, y: number, color: string): this;
	/** The x-coordinate where to start getting image data */
	getPixelData(x: number, y: number, width: number, height: number): void;
	/** Base64 encoded string of the image or the `ImageData` object of the canvas */
	setPixelData(base64: string, x: number, y: number, width: number, height: number): this;
	/** The font-family for the text */
	setFont(family: string, size: number, style: string, weight: string): this;
	/** The x-coordinate of the starting point in pixels */
	drawLine(x1: number, y1: number, x2: number, y2: number, strokeColor: string, strokeWidth: number): void;
	/** The x-coordinate of the center of the circle in pixels */
	drawCircle(x: number, y: number, radius: number, fillColor: string, strokeColor: string, strokeWidth: number): void;
	/** The position from the left of the top-left corner of the square in pixels */
	drawSquare(x: number, y: number, width: number, fillColor: string, strokeColor: string, strokeWidth: number): void;
	/** The distance from the left of the top-left corner of the rectangle in pixels */
	drawRectangle(x1: number, y1: number, width: number, height: number, fillColor: string, strokeColor: string, strokeWidth: number): void;
	/** The x-coordinate of the center of the arc in pixels */
	drawArc(x: number, y: number, radius: number, start: number, end: number, fillColor: string, strokeColor: string, strokeWidth: number, type: string): void;
	/** An array of coordinates. Each element on this array is an array of the form `[x, y]` where `x` is the x-coordinate of a point and `y` is the y-coordinate of a point, or an object of the form `{x, y */
	drawPolyline(points: any[], strokeColor: string, strokeWidth: number): void;
	/** An array of coordinates. Each element on this array if an array of the form `[x, y]` where `x` is the x-coordinate of a point and `y` is the y-coordinate of a point, or an object of the form `{x, y */
	drawPolygon(points: any[], fillColor: string, strokeColor: string, strokeWidth: number): void;
	/** The x-coordinate in pixels */
	drawPoint(x: number, y: number, size: number, color: string): void;
	/** The text to be drawn */
	drawText(text: string, x: number, y: number, fillColor: string, strokeColor: string, strokeWidth: number): void;
	/** Path to image file */
	drawImage(img: string, x: number, y: number, width: number, height: number): void;
	/** The new x-coordinate of the origin */
	translateOrigin(x: number, y: number, angle: number): void;
	/** The angle of rotation in degrees */
	rotate(angle: number, x: number, y: number): void;
	/** The text to measure */
	measureText(text: string): void;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnTouchDown(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnTouchUp(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function */
	setOnLoad(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `pos Object` The position of the touch event */
	setOnTouchMove(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnLongTouch(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Layout control in the UI.
 */
interface Layout extends UIObject {
	/** Sets or returns the orientation of the controls in a Linear Layout. Values can be `'Horizontal'` or `"Vertical"` */
	orientation: string;
	/** Sets or returns the horizontal alignment of the control in a Linear Layout. Values can be `"Left"` `"Center"` and `"Right"` */
	alignment: string;
	/** Sets or returns the vertical alignment of the controls in a Linear Layout. Values can be `"Top"` `"VCenter"` or `"Bottom"` */
	verticalAlignment: string;
	/** Sets or returns the spacing of the child control in a Linear Layout. Values can be `"Around"` `"Between"` `"Even"` */
	childSpacing: string;
	/** Sets or returns the index of the current slide */
	currentSlide: number;
	/** Sets or returns the margins of child components. The array is of the form `[left, top, right, bottom]` */
	childMargins: any[];
	/** Returns all the children added to this layout */
	children: any[];
	/** Sets or returns the elevation of a card layout */
	elevation: number;
	/** Sets or returns the card variant. Can be `"elevation"` or `"outlined"` */
	variant: string;
	/** Sets or returns the layout type. Note: You cannot change the layout type of "Card" and "Slide" to another type */
	layoutType: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** Left margin. You can also pass string e.g. `12rem` */
	setChildMargins(left: number, top: number, right: number, bottom: number, mode='px': string): this;
	/** Index of a given layout */
	goto(index: number): void;
	/** The function to be called on slide event. This will pass  `component Object` The control component. `index Number` The index of the slide */
	setOnSlide(callback: (...args: any[]) => void): this;
	/** The child component of the layout */
	getChildOrder(child: object): number;
	/** The child object of the layout */
	childToFront(child: object): void;
	/** The child component to check */
	hasChild(child: object): void;
	/** The child control to be remove */
	removeChild(child: object): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnLongTouch(callback: (...args: any[]) => void): this;
	/** Callback function. --> @arg {Number */
	setOnScroll(cb: (...args: any[]) => void): this;
}

/**
 * Represents a List control in the UI.
 */
interface List extends UIObject {
	/** Sets or returns the size of the avatar. Values can be `Small` `Medium` `Large` */
	avatarSize: string;
	/** Sets or returns the variant of the avatar. Values can be `Square` `Round` or `Circle` */
	avatarVariant: string;
	/** Sets or returns the background color in a hexadecimal format */
	backColor: string;
	/** Sets or returns whether the container is outlined or elevated */
	outlined: boolean;
	/** Sets or returns the padding of each list item. See also `setItemPadding` method */
	itemPadding: any[];
	/** Sets or returns the theme color for the checkbox. You can also pass css formatted color formats */
	checkboxColor: string;
	/** Sets or returns the checkbox icon size. You can also pass theme sizes or css supported size units like "1.5rem" */
	checkboxSize: number;
	/** Sets or retyrns the icon color. You can also pass theme colors like "inherit,primary,secondary,action" or css formatted colors */
	iconColor: string;
	/** Sets or returns the size of the icon. You can also pass theme sizes "Inherit,Small,Medium,Large" or css formatted sizes like "1.5rem" */
	iconSize: number;
	/** Sets the color of the title text. Pass theme color e.g. "inherit,primary,secondary,textprimary,textsecondary" or css formatted colors */
	titleTextColor: string;
	/** Sets the strength of the title text. Values are "thin|extralight|light|regular|medium|semibold|bold|extrabold|black" */
	titleTextWeight: string;
	/** Sets or returns the size of the title text */
	titleTextSize: number;
	/** Sets or returns the list item title offset left */
	titleOffset: number;
	/** Sets or returns the color of the list item secondary text */
	bodyTextColor: string;
	/** Sets or returns the size of the list item secondary text. You can also pass a string like "1.5rem" */
	bodyTextSize: number;
	/** Sets or returns the strength of the list item secondary text. Values are thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	bodyTextWeight: string;
	/** Sets or returns the list item secondary text offset left */
	bodyOffset: number;
	/** Sets or returns the color of the list item secondary action text. Values can be theme colors e.g. inherit,primary,secondary,textPrimary,textSecondary or css formatted colors */
	actionTextColor: string;
	/** Sets or returns the size of the list item secondary action text. You can also pass a string like "1.5rem" */
	actionTextSize: number;
	/** Sets or returns the strength of the list item secondary action text */
	actionTextWeight: string;
	/** Sets or returns the color of the list item secondary action icon. Pass theme colors e.g. inherit,primary,secondary,textprimary,textsecondary or css formatted colors */
	actionIconColor: string;
	/** Sets or returns the size of the list item secondary action icon */
	actionIconSize: number;
	/** Sets the list item content offset */
	textOffset: number;
	/** Sets or returns the label text */
	label: string;
	/** Sets or returns the selectable state of the list items */
	selectable: boolean;
	/** Sets or returns the depth of the list container. Values range from 0 to 24 */
	elevation: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	setCornerRadius(tl: number, tr: number, bl: number, br: number, mode='px': string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `title String` The list item title text. `body String` The list item body text. `icon String` The list item icon. `action String` The action text. `index Number` The list item index. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `title String` The list item title. `body String` The list item description text. `icon String` The list item icon. `action String`  The action text. `index Number` The list item index. `pos Object` The position of the touch event */
	setOnLongTouch(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `title String` The list item title text. `index Number` The index of the selected list item. `checked Boolean` The checked state of the list item */
	setOnSelect(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `icon String` The icon text. `index Number` The index of the corresponding secondary action */
	setOnAction(callback: (...args: any[]) => void): this;
	/** The list item title or index */
	setCheckboxColor(title: string, color: string): this;
	/** The list item index */
	setCheckboxColorByIndex(index: number, color: string): this;
	/** The list item title or index */
	setCheckboxSize(title: string, size: number): this;
	/** The list item index */
	setCheckboxSizeByIndex(index: number, size: number): this;
	/** The list item title */
	setIcon(title: string, icon: string): this;
	/** The list item index */
	setIconByIndex(index: number, icon: string): this;
	/** The list item title or index */
	setIconColor(title: string, color: string): this;
	/** The list item index */
	setIconColorByIndex(index: number, color: string): this;
	/** The list item title */
	setIconSize(title: string, size: number): this;
	/** The list item index */
	setIconSizeByIndex(index: number, size: number): this;
	/** The list item title */
	setTitleText(title: string, newTitle: string): this;
	/** The list item index */
	setTitleTextByIndex(index: number, title: string): this;
	/** The list item title */
	setTitleTextColor(title: string, color: string): this;
	/** The list item index */
	setTitleTextColorByIndex(index: number, color: string): this;
	/** The list item title */
	setTitleTextWeight(title: string, weight: string): this;
	/** The list item index */
	setTitleTextWeightByIndex(index: number, weight: string): this;
	/** The list item title or index */
	setTitleTextSize(title: string, size: number): this;
	/** The list item index */
	setTitleTextSizeByIndex(index: number, size: number): this;
	/** The list item title or index */
	setBodyText(title: string, newBody: string): this;
	/** The list item index */
	setBodyTextByIndex(index: number, newBody: string): this;
	/** The list item title or index */
	setBodyTextColor(title: string, color: string): this;
	/** The list item index */
	setBodyTextColorByIndex(index: number, color: string): this;
	/** The list item title or index */
	setBodyTextSize(title: string, size: number): this;
	/** The list item index */
	setBodyTextSizeByIndex(index: number, size: number): this;
	/** The list item title */
	setBodyTextWeight(title: string, weight: string): this;
	/** The list item index */
	setBodyTextWeightByIndex(index: number, weight: string): this;
	/** The list item title */
	setActionText(title: string, newText: string): this;
	/** The list item index */
	setActionTextByIndex(index: number, newText: string): this;
	/** The list item title */
	setActionTextColor(title: string, color: string): this;
	/** The list item index */
	setActionTextColorByIndex(index: number, color: string): this;
	/** The list item title */
	setActionTextSize(title: string, size: number): this;
	/** The list item index */
	setActionTextSizeByIndex(index: number, size: number): this;
	/** The list item title */
	setActionTextWeight(title: string, weight: string): this;
	/** The list item index */
	setActionTextWeightByIndex(index: number, weight: string): this;
	/** The list item title */
	setActionIcon(title: string, icon: string): this;
	/** The list item index */
	setActionIconByIndex(index: number, icon: string): this;
	/** The list item title */
	setActionIconColor(title: string, color: string): this;
	/** The list item index */
	setActionIconColorByIndex(index: number, color: string): this;
	/** The list item title */
	setActionIconSize(title: string, size: number): this;
	/** The list item index */
	setActionIconSizeByIndex(index: number, size: string): this;
	/** Font size for the list item title */
	setTextSize(titleTextSize: number, bodyTextSize: number): this;
	/** Text color for the list item title. Refer to titleTextColor prop for supported values */
	setTextColor(titleTextColor: string, bodyTextColor: string): this;
	/** Font weight for the list item title text. Refer to titleTextWeight prop for supported values */
	setTextWeight(titleTextWeight: string, bodyTextWeight: string): this;
	/** A comma separated list of items or an array. See the list format above */
	setList(list: any[]): this;
	/** The title of the item */
	addItem(title: string, body: string, image: string, action: string, index: number): this;
	/** The index of the item to remove */
	removeItemByIndex(index: number): this;
	/** The title of the list item to remove */
	removeItem(title: string): this;
	/** The title of the list item to update */
	setItem(title: string, newTitle: string, newBody: string, newIcon: string, newAction: string): this;
	/** The index of the item to update */
	setItemByIndex(index: number, newTitle: string, newBody: string, newIcon: string, newAction: string): this;
	/** Title of the list item */
	getItem(title: string, json: boolean): void;
	/** Returns the corresponding list item */
	getItemByIndex(index: number, json: boolean): void;
	/** List item title */
	selectItem(title: string): this;
	/** The index to be selected */
	selectItemByIndex(index: number): this;
	/** Left padding of the list item */
	setItemPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** The title of the corresponding list item */
	highlightItem(title: string): void;
	/** The index of the corresponding list item */
	highlightItemByIndex(index: number): void;
	/** The title of the corresponding list item */
	removeHighlight(title: string): this;
	/** The index of the corresponding list item */
	removeHighlightByIndex(index: number): this;
	/** The title of the corresponding list item */
	setItemStyle(title: string, style: string): this;
	/** The index of the corresponding list item */
	setItemStyleByIndex(index: number, style: string): this;
	/** The title of the corresponding list item */
	removeItemStyle(title: string): this;
	/** The index of the corresponding list item */
	removeItemStyleByIndex(index: number): this;
	/** The list item title or index */
	setItemColor(title: string, color: string): this;
	/** The list item index */
	setItemColorByIndex(index: number, color: string): this;
}

/**
 * Represents a Progress control in the UI.
 */
interface Progress extends UIObject {
	/** Sets or returns the value of the progress control */
	value: number;
	/** Sets or returns the type of the Progress Component. Values can be "Linear,Circular" */
	type: string;
	/** Sets or returns the variant of the progress component. Values can be "Determinate,Indeterminate" */
	variant: string;
	/** Sets or returns the theme color. Values can be "Default,Primary,Secondary" */
	color: string;
	/** Sets or returns the size of the circular progress control. You can also pass a string like "3rem" */
	circleSize: number;
	/** Sets or returns the thickness of the circular stroke */
	thickness: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
}

/**
 * Represents a RadioGroup control in the UI.
 */
interface RadioGroup extends UIObject {
	/** Sets or returns the value of the RadioGroup Component as an index of the selected item */
	value: number;
	/** Sets or returns the list label text */
	label: string;
	/** Sets or returns the list array. You can also pass a comma separated string of items */
	list: any[];
	/** Sets or returns the depth of the RadioGroup container. Value ranges from 0 to 24 */
	elevation: number;
	/** Sets or returns the radio item text size. You can also pass a string like "2rem" */
	textSize: number;
	/** Sets or returns the strength of the radio item text. Values can be thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	textWeight: string;
	/** Sets or returns the position of the label text. Values can be "left" or "right" */
	textPosition: string;
	/** Sets or returns the text offset from the radio */
	textOffset: number;
	/** Sets or returns the theme color for the radio button. Values can be "Default,Primary,Secondary" */
	color: string;
	/** Sets or returns the size of the radio button. Values can be "Small" or "Medium" */
	radioSize: string;
	/** Sets or returns the radio icon */
	icon: string;
	/** Sets or returns the active radio icon */
	checkedIcon: string;
	/** Sets or returns the position of the icon. Values can be "left" or "right" */
	radioPosition: string;
	/** Sets or returns whether the container is outlined or elevated */
	outlined: boolean;
	/** Sets or returns the padding of each radio item. See also "setItemPadding" method */
	itemPadding: number;
	/** Sets or returns the orientation of the list. Can be "vertical" or "horizontal" */
	orientation: string;
	/** Sets or returns the back color of the radio item. Values can be theme colors e.g. "Primary|Secondary" or css formatted colors */
	itemColor: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	setCornerRadius(tl: number, tr: number, bl: number, br: number, mode='px': string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `text String` The radio item label text. `index Number` The index of the selected item */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `checked Boolean` The checked state of the radio item. `label String` The radio item label text. `index Number`  The index of the radio item. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The radio item name or index */
	setItem(name: string, newName: string): this;
	/** The radio item index */
	setItemByIndex(index: number, name: string): this;
	/** The radio item name */
	addItem(name: string, index: number): this;
	/** The radio item name */
	removeItem(name: string): this;
	/** The index of the item to remove */
	removeItemByIndex(index: number): this;
	/** The radio item name or index */
	setEnabled(name: string, enabled: boolean): this;
	/** The radio item name or index */
	getEnabled(name: string): void;
	/** The radio item index */
	setEnabledByIndex(index: number, enabled: boolean): this;
	/** The radio item index */
	getEnabledByIndex(index: number): void;
	/** The radio item name or index */
	setTextSize(name: string, size: number): this;
	/** The radio item index */
	setTextSizeIndex(index: number, size: number): this;
	/** The radio item name or index */
	setTextColor(name: string, color: string): this;
	/** The radio item index */
	setTextColorByIndex(index: number, color: string): this;
	/** The radio item name or index */
	setTextWeight(name: string, weight: string): this;
	/** The radio item index */
	setTextWeightByIndex(index: number, weight: string): this;
	/** The radio item name */
	setColor(name: string, color: string): this;
	/** The radio item index */
	setColorByIndex(index: number, color: string): this;
	/** The radio item name or index */
	setRadioSize(name: string, size: string): this;
	/** The radio item index */
	setRadioSizeByIndex(index: number, size: string): this;
	/** The radio item name or index */
	setIcon(name: string, icon: string): this;
	/** The radio item index */
	setIconByIndex(index: number, icon: string): this;
	/** The radio item name or index */
	setCheckedIcon(name: string, icon: string): this;
	/** The radio item index */
	setCheckedIconByIndex(index: number, icon: string): this;
	/** Left padding of the radio item */
	setItemPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** The radio item name or index */
	setItemColor(name: string, color: string): this;
	/** The radio item index */
	setItemColorByIndex(index: number, color: string): this;
}

/**
 * Represents a Rating control in the UI.
 */
interface Rating extends UIObject {
	/** Sets or returns the rating icon */
	icon: string;
	/** Sets or returns the rating empty icon */
	emptyIcon: string;
	/** Sets or returns the rating active and hover color. Can be theme color e.g. primary,secondary,default or css formatted colors */
	color: string;
	/** Sets or returns the rating precision. Icons must be uniform */
	precision: number;
	/** Sets or returns the rating value */
	value: number;
	/** Sets or returns the rating maximum value */
	maxValue: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The rating item value [1-max] */
	setIcon(value: number, icon: string): this;
	/** The rating item index */
	setIconByIndex(index: number, icon: string): this;
	/** Callback function */
	setOnChange(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Select control in the UI.
 */
interface Select extends UIObject {
	/** Sets or returns the label text */
	label: string;
	/** Sets or returns the list items. You can also pass a comma separated string of items */
	list: any[];
	/** Sets or returns a boolean value whether the component is enabled or disabled */
	enabled: boolean;
	/** Sets or returns the value of the Select Component. For Select with `Multiple` options, the `value` is an array of string items. You can also pass the `index` of the selected item. Pass an array of `indexes` for multiple selection */
	value: string;
	/** Sets or returns the variant of the Select Component. Values can be `Standard` `Filled` and `Outlined` */
	variant: string;
	/** Sets or returns the size variant of the Select Component. Values can be `Small` or `Medium` */
	size: string;
	/** Sets or returns the text weight */
	textWeight: string;
	/** Sets or returns the color of the icon in hexadecimal format `#rrggbb` */
	iconColor: string;
	/** Sets or returns the color of the label text in hexadecimal format `#rrggbb` */
	labelColor: string;
	/** Sets or returns the size of the label */
	labelSize: number;
	/** Sets or returns the label text weight */
	labelTextWeight: string;
	/** Sets or returns the color of the popup in hexadecimal format */
	popupColor: string;
	/** Sets or returns the maximum height of the popup container */
	maxHeight: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `text String` The text of the touched item. `index Number` The index of the touched item. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The function to be called. This will pass  `value String` The value of the select input. `index Number` Index or indexes of the selected items */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The function to be called */
	setOnOpen(callback: (...args: any[]) => void): this;
	/** The function to be called on select */
	setOnClose(callback: (...args: any[]) => void): this;
	/** A new item to be added */
	addItem(item: string, index: number): this;
	/** The index of the corresponding item to remove */
	removeItemByIndex(index: number): this;
	/** The name of the item to remove */
	removeItemByName(name: string): this;
	/** The index of the item */
	getItem(index: number): void;
	/** A comma separated string or array of options */
	setList(items: any[]): this;
	/** Index of the corresponding item. You can also pass a `Boolean` to enable or disable the Select component */
	setEnabled(index: number, value: boolean): this;
	/** The index of the corresponding item in the select menu */
	getEnabled(index: number): void;
	/** The name of the menu item */
	setEnabledByName(name: string, value: boolean): this;
	/** The name of the menu item */
	getEnabledByName(name: string): void;
	/** A single item in the Select options. You can also pass the index of the given item */
	setValue(val: string): this;
}

/**
 * Represents a Slider control in the UI.
 */
interface Slider extends UIObject {
	/** Sets or returns the minimum value */
	minValue: number;
	/** Sets or returns the maximum value */
	maxValue: number;
	/** Sets or returns the track properties of the Slider Component. Values can be `Normal` `False` or `Inverted` */
	track: string;
	/** Sets or returns the Sider Component steps */
	step: number;
	/** Sets or returns the orientation of the Slider Component. Values can be `Vertical` or `Horizontal` */
	orientation: string;
	/** Sets or returns the value of the Slider Component */
	value: number;
	/** Sets or returns the marks on the Slider Component. The marks will be base on the `step` property. To add a custom labels in each mark, pass an array with an object element with properties `label` and `value`. See marks array example below */
	marks: boolean;
	/** Sets or returns the value label display type. Values can be `on` `auto` `off`. If `on`, value label will always be shown. If `auto`, value label will be shown when sliding is active. If `false`, value label display will not be shown */
	valueLabelDisplay: string;
	/** Sets or returns the theme color of the Slider. Values can be `Primary` or `Secondary` */
	color: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback to be called. This will pass  `value Number` The value of the Slider component */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `value Number` The value of the Slider component */
	setOnSelect(callback: (...args: any[]) => void): this;
	/** Minimum value of the slider */
	setRange(min: number, max: number): this;
	/** The marks on the Slider Component */
	setMarks(val: boolean): this;
}

/**
 * Represents a SpeedDial control in the UI.
 */
interface SpeedDial extends UIObject {
	/** Sets or returns the icon for the SpeedDial FAB */
	icon: string;
	/** Sets or returns the icon when the SpeedDial is open */
	openIcon: string;
	/** Sets or returns the color of the main Fab button. Can be theme color or hexadecimal color */
	color: string;
	/** Sets or returns the corner radius of the SpeedDial fab icon. You can also pass a string like "2rem" */
	cornerRadius: number;
	/** Sets or returns the tooltip placement. Can be "left", "top", "right", "bottom" */
	toolTipPosition: string;
	/** Sets or returns the enabled state of the tooltip arrow */
	tooltipArrow: boolean;
	/** Sets the color of the action Fab. Can be theme color or hexadecimal color */
	actionColor: string;
	/** Sets the size of the fab action button. You can also pass a string like theme variant (e.g. small) or "1.5rem" */
	actionSize: number;
	/** Sets the action corner radius. You can also pass a string like "1.5rem" */
	actionCornerRadius: number;
	/** Sets the color of the icon text. Can be theme color or hexadecimal color */
	iconColor: string;
	/** Sets the size of the action icon. You can also pass a string like "1.5rem" */
	iconSize: number;
	/** Sets or returns the list of actions */
	list: any[];
	/** Sets or returns the direction of the expanded action buttons */
	direction: string;
	/** Sets or returns the enabled state of the backdrop */
	backdrop: boolean;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Returns the html container element for the control */
	el: object;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The name of the action */
	setActionColor(name: string, color: string): this;
	/** The index of the corresponding action */
	setActionColorByIndex(index: number, color: string): this;
	/** The name of the action */
	setActionSize(name: string, size: number): this;
	/** The index of the action */
	setActionSizeByIndex(index: number, size: number): this;
	/** The name of the action */
	setActionCornerRadius(name: string, radius: number): this;
	/** The index of the action */
	setActionCornerRadiusByIndex(index: number, radius: number): this;
	/** The name of the action */
	setName(name: string, newName: string): this;
	/** The index of the action */
	setNameByIndex(index: number, newName: string): this;
	/** The name of the action */
	setIcon(name: string, icon: string): this;
	/** The index of the action */
	setIconByIndex(index: number, icon: string): this;
	/** The name of the action */
	setIconColor(name: string, color: string): this;
	/** The index of the action */
	setIconColorByIndex(index: number, color: string): this;
	/** The name of the action */
	setIconSize(name: string, size: number): this;
	/** The index of the action */
	setIconSizeByIndex(index: number, size: number): this;
	/** The name of the action */
	addItem(name: string, icon: string, index: number): this;
	/** The name of the action */
	removeItem(name: string): this;
	/** The index of the action */
	removeItemByIndex(index: number): this;
	/** Callback function */
	setOnOpen(cb: (...args: any[]) => void): this;
	/** Callback function */
	setOnClose(cb: (...args: any[]) => void): this;
	/** Callback function. --> @arg {String */
	setOnAction(cb: (...args: any[]) => void): this;
	/** The name of the action */
	setEnabled(name: string, enabled: boolean): this;
	/** The index of the action */
	setEnabledByIndex(index: number, enabled: boolean): this;
	/** The name of the action */
	getEnabled(name: string): void;
	/** The index of the action */
	getEnabledByIndex(index: number): void;
}

/**
 * Represents a Stepper control in the UI.
 */
interface Stepper extends UIObject {
	/** Sets or returns the active step */
	activeStep: number;
	/** Sets or returns the orientation of the Stepper. Values can be `Horizontal` or `Vertical` */
	orientation: string;
	/** Sets or returns the elevation of the mobile stepper. Value ranges from `0` to `24` */
	elevation: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The function to be called */
	setOnComplete(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `index Number` The index of the active step */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The index of the corresponing stepper layout */
	getLayout(index: number): Layout;
	/** The layout to check */
	getLayoutIndex(layout: object): void;
	/** The index of the step to remove */
	removeStep(index: number): this;
	/** The index of the Stepper */
	setTitleText(index: number, title: string): this;
}

/**
 * Represents a Switch control in the UI.
 */
interface Switch extends UIObject {
	/** Sets or returns the value of the switch toggle */
	value: boolean;
	/** Sets or returns the label text */
	text: string;
	/** Sets or returns the icon position. Values can be `left` `top` `right` or `bottom` */
	iconPosition: string;
	/** Sets or returns a boolean value whether this component is required or not */
	required: boolean;
	/** Sets or returns the theme color. Values can be `Default` `Primary` or `Secondary` */
	color: string;
	/** Sets or returns the text color in hexadecimal format */
	textColor: string;
	/** Sets or returns the size variant of the toggle switch. Values can be `Small` or `Medium` */
	size: string;
	/** Sets or returns the edge position of the toggle. Values can be `Start` `End` or `False` */
	edge: string;
	/** Sets or returns a Boolean whether the component is enabled or disabled */
	enable: boolean;
	/** Sets or returns the space between the switch icon and the label text */
	spaceBetween: number;
	/** Sets or returns the disabled state of the ripple effect */
	disableRipple: boolean;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `check Boolean` The checked state of the switch control. `pos Object` The position of the event */
	setOnTouch(callback: (...args: any[]) => void): this;
}

/**
 * Represents a SwitchGroup control in the UI.
 */
interface SwitchGroup extends UIObject {
	/** Sets or returns the label text */
	label: string;
	/** Sets or returns the list items. You can also pass a comma separated string of items */
	list: any[];
	/** Sets or returns the edge position of the toggle. Values can be `Start` `End` or `False` */
	edge: string;
	/** Sets or returns the theme color. Values can be `Default` `Primary` or `Secondary` */
	color: string;
	/** Sets or returns the theme color `Primary` `Secondary` or `Default`. You can also pass a hexadecimal color of the form `#rrggbb` */
	iconColor: string;
	/** Sets or returns the theme color `primary` or `secondary`. You can also pass a hexadecimal color of the form `#rrggbb` */
	textColor: string;
	/** Sets or returns the depth of the control container. Value ranges from 0 to 24 */
	elevation: number;
	/** Sets or returns the size of the icon */
	iconSize: number;
	/** Sets or returns the color of the label text in hexadecimal format */
	labelColor: string;
	/** Sets or returns the size of the label text */
	labelSize: number;
	/** Sets or returns whether the container is outlined or elevated */
	outlined: boolean;
	/** Sets or returns the padding of each switch item. See also `setItemPadding` method */
	itemPadding: any[];
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The function to be called. This will pass  `text String` The switch item label text. `value Boolean` The checked state of the switch item. `index Number` The index of the corresponding switch item. `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `indexes Array` An array of indexes corresponding to the checked switch items. `items Array` An array of switchgroup items corresponding to the checked switch items */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The switch item name or index */
	setValue(name: string, value: boolean): this;
	/** The switch item index */
	setValueByIndex(index: number, value: boolean): this;
	/** The switch item name or index */
	getValue(name: string): number;
	/** The switch item index */
	getValueByIndex(index: number): void;
	/** The list array or a comma separated list */
	setList(lst: any[]): this;
	/** The switch item text */
	addItem(name: string, icon: string, value: boolean, index: number): this;
	/** The switch item name or index */
	removeItem(name: string): this;
	/** The index of the corresponding item to remove */
	removeItemByIndex(index: number): this;
	/** The switch item name or index. You can also pass `Boolean` to enable or disable the control */
	setEnabled(name: string, enabled: boolean): this;
	/** The switch item index */
	setEnabledByIndex(index: number, enabled: boolean): this;
	/** The switch item name or index */
	getEnabled(name: string): void;
	/** The switch item index */
	getEnabledByIndex(index: number): void;
	/** The switch item name or index */
	setTextColor(name: string, color: string): this;
	/** The switch item index */
	setTextColorByIndex(index: number, color: string): this;
	/** The switch item name or index */
	setTextSize(name: string, size: number): this;
	/** The switch item index */
	setTextSizeByIndex(index: number, size: number): this;
	/** The switch item name or index */
	setTextWeight(name: string, weight: string): this;
	/** The switch item index */
	setTextWeightByIndex(index: number, weight: string): this;
	/** The switch item name or index */
	setIconSize(name: string, size: number): this;
	/** The switch item index */
	setIconSizeByIndex(index: number, size: number): this;
	/** The switch item name or index */
	setIconColor(name: string, color: string): this;
	/** The switch item index */
	setIconColorByIndex(index: number, color: string): this;
	/** Left padding of the radio item */
	setItemPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** The switch item name or index */
	setItemColor(name: string, color: string): this;
	/** The switch item index */
	setItemColorByIndex(index: number, color: string): this;
}

/**
 * Represents a Table control in the UI.
 */
interface Table extends UIObject {
	/** Sets or returns the title of the table */
	title: string;
	/** Sets or returns the table description */
	description: string;
	/** Returns the right header layout where to add actions controls */
	header: Layout;
	/** Sets or returns the elevation for an elevated table container */
	elevation: number;
	/** Sets or returns the available options for the number of rows to be displayed */
	rowsPerPageOptions: any[];
	/** Sets or returns the selectable state of the table */
	selectable: boolean;
	/** Sets or returns the delay timer for long press event in milliseconds */
	longTouchDelay: number;
	/** Sets a new list data to the table */
	list: any[];
	/** View the page or returns the current page number if pagination is enabled */
	page: number;
	/** Returns the number of total pages */
	totalPages: number;
	/** Sets the alignment of all header names */
	headerAlignment: string;
	/** Sets the alignment for all columns. Can be Left|Center|Right|Justify */
	columnAlignment: string;
	/** Sets the alignment for all cells. Values and result is the same as columnAlignment prop */
	cellAlignment: string;
	/** Sets the header cell color. Values can be css supported color formats */
	headerColor: string;
	/** Sets the header text color. Values can be css supported color formats */
	headerTextColor: string;
	/** Sets the header text size. You can also pass a string like 1.5rem */
	headerTextSize: number;
	/** Sets the header text weight */
	headerTextWeight: string;
	/** Sets the cell color. Values can be css supported color formats */
	cellColor: string;
	/** Sets the cell text color. Values can be css supported color formats */
	cellTextColor: string;
	/** Sets the cell text size. You can also pass a string like 1.5rem */
	cellTextSize: number;
	/** Sets the cell text weight */
	cellTextWeight: string;
	/** Sets or returns the table columns names or keys */
	columns: any[];
	/** Sets or returns the current order of the list. Can be "ascending" or "descending" */
	order: string;
	/** Sets or returns the column name to which the ordering is based on */
	orderBy: string;
	/** Sets or returns the text displayed in the pagination */
	rowsPerPageText: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** Call function. This will pass  `row Array` The row list items. `index Number` The row item index. `event Object` The event object details */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** Callback function. This will pass  `row Array` The row list items. `index Number` The row item index */
	setOnLongTouch(callback: (...args: any[]) => void): this;
	/** Callback function. This will pass  `row Array` The row list items. `index Number` The row item index */
	setOnSelect(callback: (...args: any[]) => void): this;
	/** Callback function. This will pass  `row Array` The row list items. `index Number` The row item index */
	setOnDeselect(callback: (...args: any[]) => void): this;
	/** Callback function. This will pass  `rows Array` The selected rows. `page Number` The current page */
	setOnSelectAll(callback: (...args: any[]) => void): this;
	/** Callback function. This will pass  `rows Array` The deselected rows. `page Number` The current page */
	setOnDeselectAll(callback: (...args: any[]) => void): this;
	/** Callback function */
	setOnReady(callback: (...args: any[]) => void): this;
	/** Callback function. This will pass  `column String` Order by column name. `direction Number` Order direction */
	setOnSort(callback: (...args: any[]) => void): this;
	/** Index of the row to be selected */
	selectRowByIndex(index: number): this;
	/** Column name */
	selectRowByValue(column: string, value: string): this;
	/** Row index */
	setRowByIndex(index: number, row: any[]): this;
	/** List item array */
	addRow(row: any[], index: number): this;
	/** The row item index */
	removeRowByIndex(index: number): this;
	removeRowByIndex(column: string, enable: boolean): this;
	/** The column name */
	getSortable(column: string): void;
	/** Starting index */
	setSortableRange(start: number, end: number): this;
	/** The column name */
	setHeaderAlignment(column: string, align: string): this;
	/** The column index or column name */
	setHeaderColor(column: number, color: string): this;
	/** The column index or column name */
	setHeaderTextColor(column: number, color: string): this;
	/** The column index or column name */
	setHeaderTextSize(column: number, size: number): this;
	/** The column index or column name */
	setHeaderTextWeight(column: string, weight: string): this;
	/** The column name */
	setColumnAlignment(column: string, alignment: string): this;
	/** The row index. You can also pass the first value in the row as row name */
	setCellAlignment(row: number, column: number, alignment: string): this;
	/** The row index or row name */
	setCellRowSpan(row: number, column: number, rows: number): this;
	/** The row index or row name */
	setCellColumnSpan(row: number, column: number, columns: number): this;
	/** The row index or row name */
	setCellColor(row: number, column: number, color: string): this;
	/** The row index or row name */
	setCellTextColor(row: number, column: number, color: string): this;
	/** The row index or row name */
	setCellTextSize(row: number, column: number, size: number): this;
	/** The row index or row name */
	setCellTextWeight(row: number, column: number, weight: string): this;
}

/**
 * Represents a Tabs control in the UI.
 */
interface Tabs extends UIObject {
	/** Sets or returns the theme color of the tab bar. Values can be theme colors or css formatted colors */
	color: string;
	/** Sets or returns the tab item text color. Values can be theme colors or css formatted colors */
	textColor: string;
	/** Sets or returns the tab item text size. You can also pass a string like "1.5rem" */
	textSize: number;
	/** Sets or returns the tab item text strength */
	textWeight: string;
	/** Sets or returns the color of the tab icon color */
	iconColor: string;
	/** Sets or returns the tab icon size */
	iconSize: number;
	/** Sets or returns the variant of the Tabs Component. Values can be `Standard` `Scrollable` or `FullWidth` */
	variant: string;
	/** Sets or returns the tab orientation. Values can be "Horizontal" or "Vertical" */
	orientation: string;
	/** Sets or returns a boolean value whether the tabs are centered or not */
	centered: boolean;
	/** Sets or returns the elevation of the tab bar. Make sure to pass a `Paper` option for this to work */
	elevation: number;
	/** Sets or returns the scroll button mode when tab items overflow the width of its container. Values are `auto` `desktop` `on` and `off` */
	scrollButtonMode: string;
	/** Sets or returns the width of the indicator bar as a fraction of the tab item width. Works only on `FullWidth` tab */
	indicatorWidth: number;
	/** Sets or returns the thickness of the indicator bar in pixels */
	indicatorThickness: number;
	/** Sets or returns the corner radius of the indicator bar in pixels */
	indicatorRadius: number;
	/** Sets or returns the color of the indicator bar. You can pass theme color `primary` or `secondary` or in hexadecimal format `#rrggbb` */
	indicatorColor: string;
	/** Sets or returns the padding of the tab items. The return objects has the following props: `left`, `top`, `right` and `bottom`. You can pass an object to set paddings on all side or see `setTabPadding` method */
	tabPadding: number;
	/** Sets or returns the height of the tab in pixels */
	tabHeight: number;
	/** Sets or returns the tab items alignment. Can be "Left" or "Right" */
	alignTitle: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	setCornerRadius(tl: number, tr: number, bl: number, br: number, mode='px': string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `name String` Tab name. `index Number` The index of the corresponding tab */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `name String` The tab name text. `index Number` The tab item index. `pos Object` The event position object */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The tab titles array. See examples for format */
	setTabs(tabs: any[]): this;
	/** The name of the tab */
	addTab(name: string, icon: string, index: number): this;
	/** The tab item name or index */
	removeTab(name: string): this;
	/** The index of the corresponding tab to remove */
	removeTabByIndex(index: number): this;
	/** The tab item name */
	setItem(name: string, newName: string, newIcon: string): this;
	/** The tab item index */
	setItemByIndex(index: number, name: string, icon: string): this;
	/** The tab item name or index */
	setText(name: string, newName: string): this;
	/** The tab item name or index */
	setTextColor(name: string, color: string): this;
	/** The tab item index */
	setTextColorByIndex(index: number, color: string): this;
	/** The tab item name or index */
	setTextSize(name: string, size: number): this;
	/** The tab item index */
	setTextSizeByIndex(index: number, size: number): this;
	/** The tab item name or index */
	setTextWeight(name: string, weight: string): this;
	/** The tab item index */
	setTextWeightByIndex(index: number, weight: string): this;
	/** The tab item name or index */
	setIcon(name: string, icon: string): this;
	/** The tab item name or index */
	setIconColor(name: string, color: string): this;
	/** The tab item index */
	setIconColorByIndex(index: number, color: string): this;
	/** The tab item name or index */
	setIconSize(name: string, size: number): this;
	/** The tab item index */
	setIconSizeByIndex(index: number, size: number): this;
	/** The tab item name or index */
	getLayout(name: string): Layout;
	/** The tab item name or index */
	showTab(name: string): this;
	/** The index of the tab to be shown */
	showTabByIndex(index: number): this;
	/** The tab item name or index or boolean */
	setEnabled(name: string, enabled: boolean): this;
	/** The tab item index */
	setEnabledByIndex(index: number, enabled: boolean): this;
	/** The tab item name or index */
	getEnabled(name: string): void;
	/** The tab item index */
	getEnabledByIndex(index: number): void;
	/** Values can be \n `auto` : will only present them when not all the items are visible \n `desktop` : will only present them on medium and larger viewports \n `on` : will always present them \n `off` : will never present them */
	showScrollButton(mode: string): this;
	/** The layout to check */
	getLayoutIndex(layout: object): void;
	/** Fraction of the tab item width (horizontal tabs) or height (vertical tabs) */
	setIndicatorStyle(width: number, thickness: number, color: string, radius: number): this;
	/** The tab-item left padding */
	setTabPadding(left: number, top: number, right: number, bottom: number, mode='px': string): this;
}

/**
 * Represents a Text control in the UI.
 */
interface Text extends UIObject {
	/** Sets or returns the text */
	text: string;
	/** Sets or returns the text variants. See "options" param above for available values */
	variant: string;
	/** Sets or returns the text theme color. You can also pass css formatted colors */
	textColor: string;
	/** Sets or returns the html formatted text */
	html: string;
	/** Sets or returns the ellipsis use when the text is truncated. Values can be "Ellipsis", "End" or "Start" */
	ellipsize: string;
	/** Sets the text strength. Values can be thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	textWeight: string;
	/** Sets or returns the text size. You can also pass a string like "1.2em" */
	textSize: number;
	/** Sets or returns the style of the text. Values can be "italic" or "normal" */
	textStyle: string;
	/** Sets or returns the horizontal alignment of the text. Values can be "Left", "Center", "Right" or "Justify" */
	alignment: string;
	/** Sets or returns the vertical alignment of the text. Values can be "Top", "Center" or "Bottom" */
	verticalAlignment: string;
	/** Sets or returns whether the text is italized or not */
	italic: boolean;
	/** Sets or returns whether the text is underlined or not */
	underline: boolean;
	/** Sets or returns the url if the text is a link */
	url: string;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos Object` The position of the touch event */
	setOnLongTouch(callback: (...args: any[]) => void): this;
	/** The radius in pixels */
	setTextShadow(radius: number, dx: number, dy: number, color: string): this;
}

/**
 * Represents a TextField control in the UI.
 */
interface TextField extends UIObject {
	/** Sets or returns the textfield text value */
	text: string;
	/** Sets or returns the textfield text strength; */
	textWeight: string;
	/** Sets or returns the label text */
	label: string;
	/** Sets returns the label text color. Values can be theme colors or css formatted colors */
	labelColor: string;
	/** Sets or returns the label text size */
	labelSize: number;
	/** Sets or returns the label text strength; */
	labelWeight: string;
	/** Sets or returns the placeholder text */
	placeholder: string;
	/** Sets or returns a boolean value whether the text field in required or not */
	required: boolean;
	/** Sets or returns a boolean value whethe the input is focus when rendered into the DOM */
	autoFocus: boolean;
	/** Sets or returns the hint text. It's the same as the `placeholder` property */
	hint: string;
	/** Sets or returns the minimum rows for a `multiline` textfield */
	minRows: number;
	/** Sets or returns the maximum rows for a `multiline` textfield */
	maxRows: number;
	/** Sets or returns the variant of the TextField. Values can be `Standard` `Filled` or `Outlined` */
	variant: string;
	/** Sets or returns the size variant of the textfield. Values can be `Small` or `Medium` */
	size: string;
	/** Sets or returns the theme color of the textfield component */
	color: string;
	/** Sets or returns the input type. See `type` params for available values */
	inputType: string;
	/** Sets or returns the outline color. Values can be theme colors or css formatted colors */
	outlineColor: string;
	/** Sets or returns the underline color. Values can be theme colors or css formatted colors */
	underlineColor: string;
	/** Sets or returns the underline thickness for both standard and filled inputs */
	underlineThickness: number;
	/** Sets or returns the filled background color in hexadecimal format "#rrggbb" */
	filledColor: string;
	/** Sets or returns the top corner radius for a filled input */
	filledCornerRadius: number;
	/** Returns the end adornment text or icon */
	endAdornment: string;
	/** Returns the start adornment text or icon */
	startAdornment: string;
	/** Sets or returns the helper text or the hint below the input */
	helperText: string;
	/** Sets or returns the error state of the TextField component */
	error: boolean;
	/** Sets or returns the step increment if the input is of type number; */
	stepIncrement: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `text String` The text value of the input */
	setOnEnter(callback: (...args: any[]) => void): this;
	/** The callback function. This will pass  `text String` The text value of the input */
	setOnChange(callback: (...args: any[]) => void): this;
	/** The function to be called. This will pass  `focus Boolean` The focus state of the input component */
	setOnFocus(callback: (...args: any[]) => void): this;
	/** The minimum number of rows */
	setRows(min: number, max: number): this;
	/** Text or material icon font */
	setStartAdornment(text: string, type: string): this;
	/** The callback function */
	setStartAdornmentOnTouch(callback: (...args: any[]) => void): this;
	/** Text or material icon font */
	setEndAdornment(text: string, type: string): this;
	/** The callback function */
	setEndAdornmentOnTouch(callback: (...args: any[]) => void): this;
	/** Starting char index */
	setSelection(start: number, stop: number, focus: boolean): this;
}

/**
 * Represents a Timeline control in the UI.
 */
interface Timeline extends UIObject {
	/** Set the timeline dot color. Can be theme color or hexadecimal color */
	dotColor: string;
	/** Sets the icon for each timeline dot */
	icon: string;
	/** Sets the timeline dot icon color. Can be theme color or hexadecimal color */
	iconColor: string;
	/** Sets the icon size for all timelime dot */
	iconSize: number;
	/** Sets the timeline name text color. Can be theme color or hexadecimal color */
	textColor: string;
	/** Sets the timeline name text size */
	textSize: string;
	/** Sets the text variant of the timeline item name */
	textVariant: string;
	/** Sets or returns the strength of the timeline item name. Values can be thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	textWeight: string;
	/** Sets the timeline secondary text color. Can be theme color or hexadecimal color */
	secondaryTextColor: string;
	/** Sets the secondary text size of a timeline item. You can also pass a string like 1.5rem */
	secondaryTextSize: number;
	/** Sets the variant of the timeline item secondary text */
	secondaryTextVariant: string;
	/** Sets or returns the strength of the timeline item secondary text. Values can be thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	secondaryTextWeight: string;
	/** Sets the color of the timeline item connector */
	connectorColor: string;
	/** Sets the thickness of the timeline item connector. You can also pass a string like "0.5rem" */
	connectorWidth: number;
	/** Sets the list of timeline items */
	list: any[];
	/** Sets or returns the timeline dot alignment. Can be "Left,Right,Alternate" */
	alignment: string;
	/** Sets or returns the variant. Can be "Outlined,Default" */
	variant: string;
	/** Sets or returns the corner radius for the timeline dot */
	dotCornerRadius: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The name of the timeline item */
	setDotColor(name: string, color: string): this;
	/** The index of the timeline item */
	setDotColorByIndex(index: number, color: string): this;
	/** The timeline item name or index */
	setDotCornerRadius(name: string, radius: number): this;
	/** The name of the timelime item */
	setIcon(name: string, icon: string): this;
	/** The index of the timeline item */
	setIconByIndex(index: number, icon: string): this;
	/** The name of the timeline item */
	setIconColor(name: string, color: string): this;
	/** The index of the timeline item */
	setIconColorByIndex(index: number, color: string): this;
	/** The name of the timeline item */
	setIconSize(name: string, size: number): this;
	/** The index of the timeline item */
	setIconSizeByIndex(index: number, size: number): this;
	/** The name of the timeline item */
	setTextColor(name: string, color: string): this;
	/** The index of the timeline item */
	setTextColorByIndex(index: number, color: string): this;
	/** The name of the timeline item */
	setTextSize(name: string, size: number): this;
	/** The index of the timeline item */
	setTextSizeByIndex(index: number, size: number): this;
	/** The name of the timeline item */
	setTextVariant(name: string, variant: string): this;
	/** The index of the timeline item */
	setTextVariantByIndex(index: number, variant: string): this;
	/** The timeline item name */
	setTextWeight(name: string, weight: string): this;
	/** The timeline item index */
	setTextWeightByIndex(index: number, weight: string): this;
	/** The name of the timeline item */
	setSecondaryTextColor(name: string, color: string): this;
	/** The index of the timeline item */
	setSecondaryTextColorByIndex(index: number, color: string): this;
	/** The name of the timeline item */
	setSecondaryTextSize(name: string, size: number): this;
	/** The index of the timeline item */
	setSecondaryTextSizeByIndex(index: number, size: number): this;
	/** The name of the timeline item */
	setSecondaryTextVariant(name: string, variant: string): this;
	/** The index of the timeline item */
	setSecondaryTextVariantByIndex(index: number, variant: string): this;
	/** The timeline item name */
	setSecondaryTextWeight(name: string, weight: string): this;
	/** The timeline item index */
	setSecondaryTextWeightByIndex(index: number, weight: string): this;
	/** The name of the timeline item */
	setConnectorColor(name: string, color: string): this;
	/** The index of the timeline item */
	setConnectorColorByIndex(index: number, color: string): this;
	/** The name of the timeline item */
	setConnectorWidth(name: string, width: number): this;
	/** The index of the timeline item */
	setConnectorWidthByIndex(index: number, width: number): this;
	/** The name of the timeline item. You can also pass the index of the timeline item */
	getLayout(name: string): Layout;
	/** The timeline item text */
	addItem(text: string, secondaryText: string, icon: string, index: number): this;
	/** The name of the timeline item */
	removeItem(name: string): this;
	/** The index of the timeline item */
	removeItemByIndex(index: number): this;
	/** The timeline item name or index */
	setItem(name: string, newName: string, newSecondaryText: string, newIcon: string): this;
	/** The timline item index */
	setItemByIndex(index: number, newName: string, newSecondaryText: string, newIcon: string): this;
}

/**
 * Represents a TreeView control in the UI.
 */
interface TreeView extends UIObject {
	/** Sets or returns the treeview list object */
	list: object;
	/** Sets or returns the currently navigated path */
	selected: string;
	/** Sets the default collapse icon. Material icon font */
	collapseIcon: string;
	/** Sets the default expand icon. Material icon font */
	expandIcon: string;
	/** Sets the highlight color for the selected item. Value can be any css formatted color */
	selectedColor: string;
	/** Sets the text color of the selected path. Value can be any css formatted color */
	selectedTextColor: string;
	/** Sets the size of the selected text. You can also pass a string like 1.5rem */
	selectedTextSize: number;
	/** Sets the strength of the selected text. Values can be thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	selectedTextWeight: string;
	/** the selected tree item height. You can also pass a string like "2rem" */
	Sets: number;
	/** Sets the selected tree item padding for all side. You can also pass a string like "1rem" */
	selectedItemPadding: number;
	/** Sets the color for all tree items */
	color: string;
	/** Sets the size of the tree item label. You can also pass a string like "1.5rem" */
	textSize: number;
	/** Sets the strength of the tree item text. Values can be thin|extralight|light|regular|medium|semibold|bold|extrabold|black */
	textWeight: string;
	/** Sets the tree item height in pixels. You can also pass a string like "2rem" */
	itemHeight: number;
	/** Sets the tree item padding for all sides. You can also pass a string like "1rem" */
	itemPadding: number;
	/** Sets the tree item radius for all corners. You can also pass a string like "1.5rem" */
	itemCornerRadius: number;
	/** Sets the tree item icon color. Values can be any css formatted color */
	iconColor: string;
	/** Sets the tree item icon size. You can also pass a string like "1.5rem" */
	iconSize: number;
	/** Sets the tree item icon margins for all sides. You can also pass a string like "18px" */
	iconMargins: number;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `name String` The selected tree item. `path String` The complete path of the tree item */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `paths Array` An array of currently expanded paths */
	setOnToggle(callback: (...args: any[]) => void): this;
	/** The list object of the treeview items. See example above */
	setList(obj: object): this;
	/** The label text for the new item */
	addItem(name: string, obj: object): this;
	/** The parent name of the tree items */
	getItem(name: string): void;
	/** Tree item path */
	setColor(path: string, color: string): this;
	/** Tree item path */
	setTextColor(path: string, color: string): this;
	/** Tree item path */
	setTextSize(path: string, size: number): this;
	/** Tree item path */
	setTextWeight(path: string, weight: string): this;
	/** Tree item path */
	setItemHeight(path: string, height: number, mode: string): this;
	/** Tree item path */
	setItemPadding(path: string, left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Tree item path */
	setItemCornerRadius(path: string, topLeft: number, topRight: number, bottomRight: number, bottomLeft: number, mode: string): this;
	/** Tree item path */
	setIconColor(path: string, color: string): this;
	/** Tree item path */
	setIconMargins(path: string, left: number, top: number, right: number, bottom: number, mode: string): this;
}

/**
 * Represents a VideoView control in the UI.
 */
interface VideoView extends UIObject {
	/** Sets or returns the video source url */
	url: string;
	/** Sets or returns the video volume. Values can be [0-1] */
	volume: number;
	/** Returns the time duration of the video in seconds */
	duration: number;
	/** Returns a boolean whether the video is currently playing */
	played: boolean;
	/** Returns a boolean whether the video is paused */
	paused: boolean;
	/** Returns a boolean whether the video playback is completed */
	completed: boolean;
	/** Returns a boolean whether the video audio is muted */
	muted: boolean;
	/** Returns a boolean whether the user is currently seeking in the video playback seekbar */
	seeking: boolean;
	/** Sets or returns the playback speed */
	speed: number;
	/** Sets or returns a boolean whether the video should start over again when completed */
	loop: boolean;
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The callback function to be called. This will pass  `info object` Basic information of the video such as duration and dimensions */
	setOnReady(cb: (...args: any[]) => void): this;
	/** The callback function to be called */
	setOnPlay(cb: (...args: any[]) => void): this;
	/** The callback function to be called */
	setOnPause(cb: (...args: any[]) => void): this;
	/** The callback function to be called */
	setOnComplete(cb: (...args: any[]) => void): this;
	/** The callback function to be called */
	setOnError(cb: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos number` The playback position in seconds */
	setOnSeek(cb: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `pos number` The playback position in seconds */
	setOnSeeking(cb: (...args: any[]) => void): this;
	/** The callback function. This will pass  `volume number` The audio volume of the video */
	setOnVolume(cb: (...args: any[]) => void): this;
	/** The callback function. This will pass  `time number` The elapsed playback time in seconds */
	setOnProgress(cb: (...args: any[]) => void): this;
	/** The playback position in seconds */
	seekTo(time: number): this;
	/** The image type. Values are "jpg", "png", "webp", "gif". Default is "jpg" */
	capture(type: string, format: string): void;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
}

/**
 * Represents a WebView control in the UI.
 */
interface WebView extends UIObject {
	/** Sets or returns the url of the webview */
	url: string;
	/** Setst or returns the html loaded in the iframe */
	html: string;
	/** Sets or returns the redirect url when an error occur */
	errorPage: string;
	/** Sets or returns the text zoom of the page loaded in the web view */
	textZoom: number;
	/** A reference to the webview's window object */
	window: object;
	/** A reference to the webview's window document object */
	document: object;
	/** Sets or returns the list of blocked urls */
	blockUrls: any[];
	/** Sets or returns the width of the control as a fraction of the parent control */
	width: number;
	/** Sets or returns the height of the control as a fraction of the parent control */
	height: number;
	/** Sets or returns the opacity of the control */
	opacity: number;
	/** Sets or returns the size of the text within the control */
	textSize: number;
	/** Sets or returns the color of the text */
	textColor: string;
	/** Sets or returns the angle of rotation in degrees */
	rotation: number;
	/** Sets or returns the `relative` path to the font-family use */
	fontFile: string;
	/** Sets or returns the visibility of the control */
	visibility: string;
	/** Returns the type of the control */
	type: string;
	/** Returns the absolute width of the control in pixels */
	absWidth: number;
	/** Returns the absolute height of the control in pixels */
	absHeight: number;
	/** A hexadecimal color of the form `#rrggbb` */
	backColor: string;
	/** The path to your image file */
	backImage: string;
	/** Returns whether the control is visible or not */
	isVisible: boolean;
	/** Returns the distance of the control from the top */
	top: number;
	/** Returns the distance of the control from the left */
	left: number;
	/** Returns the absolute distance of the control from the top in pixels */
	absTop: number;
	/** Returns the absolute distance of the control from the left in pixels */
	absLeft: number;
	/** Returns the parent layout control */
	parent: object;
	/** Returns the position of the control. The returned object has `left` `top` `right` and `bottom` props */
	position: object;
	/** Sets or returns the margin of the control. Works on controls with `Linear` parent only. You can also pass a number to set equal margins for all sides */
	margins: any[];
	/** Sets or returns the padding of the control. You can also pass a number to set equal padding for all sides */
	padding: any[];
	/** Sets or returns the `options` of the control */
	options: string;
	/** Sets or returns the `disabled` state of the control */
	disabled: boolean;
	/** Sets or returns the border thickness in pixels */
	border: number;
	/** Sets or returns the border color. Color is in hexadecimal form `#rrggbb` */
	borderColor: string;
	/** Sets or returns the border style. Values can be `dotted`, `dashed`, `solid`, `double`, `groove`, `ridge`, `inset` and `outset`. Default is `solid` */
	borderStyle: string;
	/** Sets or returns the corner radius in pixels */
	cornerRadius: number;
	/** Returns the html container element for the control */
	el: object;
	/** The type of animation. Here are the available values\n`bounce`, `flash`, `pulse`, `rubberBand`, `shakeX`, `shakeY`, `headShake`, `swing`, `tada`, `wobble`, `jello`, `heartBeat`,\nBack Entrances: `backInDown`, `backInLeft`, `backInRight`, `backInUp`\nBack Exits: `backOutDown`, `backOutLeft`, `backOutRight`, `backOutUp`\nBouncing Entrances: `bounceIn`, `bounceInDown`, `bounceInLeft`, `bounceInRight`, `bounceInUp`\nBouncing exits: `bounceOut`, `bounceOutDown`, `bounceOutLeft`, `bounceOutRight`, `bounceOutUp`\nFading entrances: `fadeIn`, `fadeInDown`, `fadeInDownBig`, `fadeInLeft`, `fadeInLeftBig`, `fadeInRight`, `fadeInRightBig`, `fadeInUp`, `fadeInUpBig`, `fadeInTopLeft`, `fadeInTopRight`, `fadeInBottomLeft`, `fadeInBottomRight`\nFading exits: `fadeOut`, `fadeOutDown`, `fadeOutDownBig`, `fadeOutLeft`, `fadeOutLeftBig`, `fadeOutRight`, `fadeOutRightBig`, `fadeOutUp`, `fadeOutUpBig`, `fadeOutTopLeft`, `fadeOutTopRight`, `fadeOutBottomRight`, `fadeOutBottomLeft`\nFlippers: `flip`, `flipInX`, `flipInY`, `flipOutX`, `flipOutY`\nLightspeed: `lightSpeedInRight`, `lightSpeedInLeft`, `lightSpeedOutRight`, `lightSpeedOutLeft`\nRotating Entrances: `rotateIn`, `rotateInDownLeft`, `rotateInDownRight`, `rotateInUpLeft`, `rotateInUpRight`\nRotating Exits: `rotateOut`, `rotateOutDownLeft`, `rotateOutDownRight`, `rotateOutUpLeft`, `rotateOutUpRight`\nSpecials: `hinge`, `jackInTheBox`, `rollIn`, `rollOut`\nZooming Entrances: `zoomIn`, `zoomInDown`, `zoomInLeft`, `zoomInRight`, `zoomInUp`\nZooming Exits: `zoomOut`, `zoomOutDown`, `zoomOutLeft`, `zoomOutRight`, `zoomOutUp`\nSliding Entrances: `slideInDown`, `slideInLeft`, `slideInRight`, `slideInUp`\nSliding Exits: `slideOutDown`, `slideOutLeft`, `slideOutRight`, `slideOutUp` */
	animate(anim: string, duration: number): void;
	/** Fraction of the parent width. [0-1] */
	setSize(width: number, height: number, mode: string): this;
	/** The x-scale of the component.Values less than `0` is smaller than the normal. While values greater than `1` is greater than the normal */
	setScale(x: number, y: number): this;
	/** The mode of the measurements. Values can be `px` or `%` */
	getPosition(options: string): number;
	/** Left margin. You can also pass string e.g. `12rem` */
	setMargins(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the component width */
	setPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** Fraction of the parent width. [0-1] */
	setPosition(left: number, top: number, mode: string): this;
	/** Border-left thickness in pixels */
	setBorder(left: number, top: number, right: number, bottom: number, clr: string, style: string): this;
	/** Top-Left border radius */
	setCornerRadius(tl: number, tr: number, br: number, bl: number, mode: string): this;
	/** The z-index. A negative value behaves like "sendBackward" method */
	bringForward(zIndex: number): this;
	/** The z-index. A positve value behaves like "bringForward" method */
	sendBackward(zIndex: number): this;
	/** Class name or names. For multiple classes just separate them with a space e.g. "my-button my-button-large" */
	addClass(cls: string): this;
	/** The callback function to be called on context menu event or right click event. This will pass  `event Object` The pointer event object */
	setOnContextMenu(callback: (...args: any[]) => void): this;
	/** The callback function */
	setOnLoad(callback: (...args: any[]) => void): this;
	/** The callback function to be called. This will pass  `url String` The new url to navigate */
	setOnUrl(callback: (...args: any[]) => void): this;
}

/**
 * Represents a ActionSheet control in the UI.
 */
interface ActionSheet extends UIObject {
	/** Sets or returns the description text for the action sheet */
	description: string;
	/** Sets or returns the title text of the action sheet */
	title: string;
	/** Sets or returns the list items */
	list: any[];
	/** Sets or returns the color of the icon and text */
	color: string;
	/** Sets or returns the color of the list item text */
	textColor: string;
	/** Sets or returns the size of the list item text. You can also pass a string like "1.5rem" */
	textSize: number;
	/** Sets or returns the strength of the list item text */
	textWeight: string;
	/** Sets or returns the color of the list item icon */
	iconColor: string;
	/** Sets or returns the size of the list item icon. You can also pass a string like "1.5rem" */
	iconSize: number;
	/** The list items */
	setList(items: any[]): this;
	/** The list item text or index */
	setColor(name: string, color: string): this;
	/** The index of list item */
	setColorByIndex(index: number, color: string): this;
	/** The list item text or index */
	setTextColor(name: string, color: string): this;
	/** The list item index */
	setTextColorByIndex(index: number, color: string): this;
	/** The list item text or index */
	setTextSize(name: string, size: number): this;
	/** The list item index */
	setTextSizeByIndex(index: number, size: number): this;
	/** The list item text or index */
	setTextWeight(name: string, weight: string): this;
	/** The list item index */
	setTextWeightByIndex(index: number, weight: string): this;
	/** The list item text or index */
	setIconColor(name: string, color: string): this;
	/** The list item index */
	setIconColorByIndex(index: number, color: string): this;
	/** The list item text or index */
	setIconSize(name: string, size: number): this;
	/** The list item index */
	setIconSizeByIndex(index: number, size: number): this;
	/** List item text */
	addItem(name: string, icon: string, index: number): this;
	/** The list item text */
	removeItem(name: string): this;
	/** The list item index */
	removeItemByIndex(name: number): this;
	/** The function to be called */
	setOnOpen(callback: (...args: any[]) => void): this;
	/** The function to be called */
	setOnClose(callback: (...args: any[]) => void): this;
}

/**
 * Represents a BottomSheet control in the UI.
 */
interface BottomSheet extends UIObject {
	/** Returns the layout of the bottomsheet. This is where you add your ui components */
	layout: object;
	/** Sets or returns the left action icon */
	leftActionIcon: string;
	/** Sets or returns the right action icon */
	rightActionIcon: string;
	/** Sets or returns the bottomsheet title */
	title: string;
	/** Sets or returns the bottomsheet title color. You can pass theme colors or css formatted colors */
	titleColor: string;
	/** Sets or returns the size of the title. You can also pass a string like "1.5rem" */
	titleSize: number;
	/** Sets or returns the bottomsheet description */
	description: string;
	/** Sets or returns the size of the description text */
	descriptionSize: number;
	/** Sets or returns the color of the description text. You can pass theme colors or css formatted colors */
	descriptionColor: string;
	/** Sets or returns the strength of the description text */
	descriptionWeight: string;
	/** A callback handler when the right or left action is click. The action `name` and `action icon` will be passed to the callback respectively. This will pass  `name String` The action name. Can be `"leftAction"` or `"rightAction"`. `icon String` Material icon font for the action */
	setOnAction(cb: (...args: any[]) => void): this;
	/** The callback function to be called */
	setOnOpen(cb: (...args: any[]) => void): this;
	/** The callback function to be called */
	setOnClose(cb: (...args: any[]) => void): this;
}

/**
 * Represents a Dialog control in the UI.
 */
interface Dialog extends UIObject {
	/** Sets or returns the dialog text */
	text: string;
	/** Sets or returns the dialog text color */
	textColor: string;
	/** Sets or returns the dialog text size */
	textSize: string;
	/** Sets or returns the dialog text strength */
	textWeight: string;
	/** Sets or returns the dialog title text */
	title: string;
	/** Sets or returns the title text color */
	titleColor: string;
	/** Sets or returns the title text size */
	titleSize: string;
	/** Sets or returns the title text strength */
	titleWeight: string;
	/** Sets or returns the action text color */
	actionColor: string;
	/** Sets or returns the action text size */
	actionSize: string;
	/** Sets or returns the action text strength */
	actionWeight: string;
	/** Sets or returns the alignment of the actions. Values can be "flex-start,flex-end,center,space-between,space-evenly,space-around" */
	justifyActions: string;
	/** Returns the layout of the dialog where you can add custom controls */
	layout: object;
	/** Sets the width of the dialog */
	width: number;
	/** The callback function. This will pass  `text String` The dialog action text. `index Number` The index of the corresponding dialog action */
	setOnAction(callback: (...args: any[]) => void): this;
	/** The callback function */
	setOnClose(callback: (...args: any[]) => void): this;
	/** The callback function */
	setOnOpen(callback: (...args: any[]) => void): this;
	/** The dialog action name or index */
	setActionColor(name: string, color: string): this;
	/** The dialog action index */
	setActionColorByIndex(index: number, color: string): this;
	/** The dialog action name or index */
	setActionSize(name: string, size: number): this;
	/** The dialog action index */
	setActionSizeByIndex(index: number, size: number): this;
	/** The dialog action name or index */
	setActionWeight(name: string, weight: string): this;
	/** The dialog action index */
	setActionWeightByIndex(index: number, weight: string): this;
	/** The dialog action or index */
	setEnabledAction(name: string, enabled: boolean): this;
	/** The dialog action index */
	setEnabledActionByIndex(index: number, enabled: boolean): this;
}

/**
 * Represents a Menu control in the UI.
 */
interface Menu extends UIObject {
	/** Sets or returns the items in the menu. You can also pass a comma separated string */
	list: any[];
	/** Sets or returns the padding of each menu item. See also `setItemPadding` method */
	itemPadding: any[];
	/** Returns an array of urls for each menu item */
	urls: any[];
	/** The callback function to be called. This will pass  `item String` The menu item text. `icon String` The menu item icon. `index Number` The menu item index */
	setOnTouch(callback: (...args: any[]) => void): this;
	/** The component where to anchor the menu. It can be a `Button` or an `Image` */
	show(parent: Uio): this;
	/** The list items to show */
	setList(list: any[]): this;
	/** The new item to be added */
	addItem(name: string, index: number): this;
	/** The index of the item to remove */
	removeItemByIndex(index: number): this;
	/** The name of the item to remove */
	removeItem(name: string): this;
	/** The position of the menu from the left of the parent or anchor component. The unit is in pixels */
	setPosition(left: number, top: number): this;
	/** Value can be `true` or `false` */
	setAutoFocus(bool: boolean): this;
	/** The index of the item */
	setEnabled(index: number, value: boolean): this;
	/** The index of the item */
	getEnabled(index: number): void;
	/** The name of the corresping item the menu */
	setEnabledByName(name: string, value: boolean): this;
	/** The name of the item */
	getEnabledByName(name: string): void;
	/** Left padding of the menu item */
	setItemPadding(left: number, top: number, right: number, bottom: number, mode: string): this;
	/** The url for each menu item */
	setUrls(urls: any[]): this;
	/** The index of the menu item */
	setUrlByIndex(index: number, url: string, newTab: boolean): this;
	/** The index of the menu item */
	geturlByIndex(index: number): void;
}

/**
 * Represents a Popover control in the UI.
 */
interface Popover extends UIObject {
	/** Sets or returns the text to be displayed in the Popover */
	text: string;
	/** Sets or returns the text color */
	textColor: string;
	/** Sets or returns the text size */
	textSize: string;
	/** Sets or returns the text strength */
	textWeight: string;
	/** Sets or returns the font file use for the Popover */
	fontFile: string;
	/** Sets or returns the path to the background image */
	backImage: string;
	/** Sets or returns the control to where the popover is anchored */
	anchor: object;
	/** The onclose callback */
	setOnClose(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Popup control in the UI.
 */
interface Popup extends UIObject {
	/** Sets or returns the text of the popup */
	text: string;
	/** Sets or returns the popup text color */
	textColor: string;
	/** Sets or returns the popup text size */
	textSize: number;
	/** Sets or returns the popup text strength */
	textWeight: string;
	/** Sets or returns the popup action text color */
	actionColor: string;
	/** Sets or returns the popup action text color */
	actionSize: number;
	/** Sets or returns the popup action text strength */
	actionWeight: string;
	/** Sets or returns the duration of the popup in milliseconds */
	duration: number;
	/** The onclose callback */
	setOnClose(callback: (...args: any[]) => void): this;
	/** The on action callback */
	setOnAction(callback: (...args: any[]) => void): this;
	/** Vertical alignment. Values can be `Top` `Bottom` */
	setPosition(vertical: string, horizontal: string): this;
	/** The popup action text or icon name */
	setAction(text: string, type: string): this;
}

/**
 * Represents a ProgressDialog control in the UI.
 */
interface ProgressDialog extends UIObject {
	/** Sets or returns the color of the circular progress. Can the theme colors e.g. "primary,secondary,inherit" or css formatted colors */
	color: string;
	/** Sets or returns the size of the circular progress. You can also pass a string like "3rem" */
	circleSize: number;
	/** Sets or returns the stroke thickness of the circular progress */
	thickness: number;
	/** Sets or returns the value of the determinate circular progress */
	value: number;
	/** Sets or returns the ProgressDialog text */
	text: string;
	/** Sets or returns the text color. Can be theme colors e.g. "Primary,Secondary,TextPrimary,TextSecondary,Inherit" or css formatted colors */
	textColor: string;
	/** Sets or returns the text size. You can also pass a string like "3rem" */
	textSize: number;
	/** Sets or returns the strength of the text */
	textWeight: string;
	/** The callback function */
	setOnClose(callback: (...args: any[]) => void): this;
}

/**
 * Represents a ColorPicker control in the UI.
 */
interface ColorPicker extends UIObject {
	/** A hexadecimal default value for the color picker */
	value: string;
	/** The callback function to be called when onselect event is fired. This will pass `value` Color in hexadecimal format #rrggbb or #aarrggbb if Alpha option passed */
	setOnSelect(callback: (...args: any[]) => void): this;
}

/**
 * Represents a DatePicker control in the UI.
 */
interface DatePicker extends UIObject {
	/** A default date value. Format is `YYYY-MM-DD` */
	date: string;
	/** Date picker options object. See `options` properties below for customization. Note: `options` param is an object to support for more customization than the usual comma separated string */
	options: object;
	/** The callback function to be called when date is selected. The selected date will be passed into the callback */
	setOnSelect(callback: (...args: any[]) => void): this;
}

/**
 * Represents a DateTimePicker control in the UI.
 */
interface DateTimePicker extends UIObject {
	/** Default value for date of the form "YYYY-MM-DD" */
	date: string;
	/** Default value for time of the form "HH:MM:SS" */
	time: string;
	/** The format of the value that will be pass to the `onSelect` callback. Default is "YYYY-MM-DD HH:MM:SS". You can refer to https://momentjs.com/ for more date time formats. */
	format: string;
	/** The callback function to be called on submit */
	setOnSelect(callback: (...args: any[]) => void): this;
}

/**
 * Represents a TimePicker control in the UI.
 */
interface TimePicker extends UIObject {
	/** A default time value to which the timepicker begins. Value is of the form `HH:mm` */
	time: string;
	/** A comma separated options. Orientation: Portrait, Landscape. Format: 24H, 12H */
	options: string;
	/** The callback function to be called when time is selected */
	setOnSelect(callback: (...args: any[]) => void): this;
}

/**
 * Represents a Spinner control in the UI.
 */
interface Spinner extends UIObject {

	text: string;

	getText(): string;

	setList(list: String | String[]): this;

	setOnChange(callback: (...args: any[]) => void): this;

	selectItem(item: string): this;
}

/**
 * Represents a SeekBar control in the UI.
 */
interface SeekBar extends UIObject {

	value: number;

	getValue(): number;

	setValue(value: number): this;

	setRange(min: number, max: number): this;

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
	addDivider(parent: Layout, width=1: number, options: string): Divider;
	/** The drawer layout where to add controls */
	addDrawer(layout: Layout, options: string, width: number): Drawer;
	/** The layout where to add the dropdown */
	addDropdown(parent: Layout, list: any[], options: string, width: number, height: number): Dropdown;
	/** The parent layout where to add the fab */
	addFAB(parent: Layout, icon: string, options: string, text: string): FloatingActionButton;
	/** The layout where to add the element */
	addHTMLElement(parent: Layout, tag: string, options: string, width: number, height: number): HTMLElement;
	/** The parent layout where to add the image */
	addImage(parent: Layout, file: string, options='Image': string, width: number, height: number): Image;
	/** The parent layout where to add this component. Pass a string `main` for the main layout of your app */
	addLayout(parent: Layout, type: string, options: string, width: number, height: number): Layout;
	/** The parent layout */
	addList(parent: Layout, list: any[], options: string, width: number, height: number): List;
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
	addMenu(parent: Uio, list: any[], options: string, width: number, height: number): Menu;
	/** UI component. Can be a `Layout` `Button` `Image` `Text` or any UI component except dialogs */
	addPopover(parent: Uio, text: string, position: string, width: number, height: number): Popover;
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
