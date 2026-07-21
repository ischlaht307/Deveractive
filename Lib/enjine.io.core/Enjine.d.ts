// Type definitions for enjine.io UI Framework
// Project: https://enjine.io/
// Definitions by: Gemini

/// <reference types="react" />

type TColor = "primary" | "secondary" | "default" | string;
type TVariant = "contained" | "outlined" | "text";
type TSize = "small" | "medium" | "large";
type TPosition = "left" | "top" | "right" | "bottom" | "";
type TMarginValue = number | string;
type TPaddingValue = number | string;
type TCornerRadiusValue = number | string;

interface IPosition {
    left: number;
    top: number;
    right: number;
    bottom: number;
}

interface IEvent {
    x: number;
    y: number;
    left: number;
    top: number;
    type: string;
}

declare class AppObject {
    constructor();
}

declare class App extends AppObject {
    constructor(start?: false | 'sync' | 'async');
    _onLoad: () => void;
    _start(type: false | 'sync' | 'async'): void;
    _onStart(): void;
    setOnLoad(cb: () => void): void;
    onStart(): void;
    onLoad(): void;
    onExit(): void;
}

declare namespace ui {
    class Control {
        constructor(parent: HTMLElement | string | any, width?: number | string, height?: number | string, options?: string, objType?: string);

        _id: number;
        _div: HTMLDivElement;
        _parent: any;
        _objType: string;
        _props: any;
        data: any;
        _style: React.CSSProperties;
        _options: string;
        _margins: { left: TMarginValue; top: TMarginValue; right: TMarginValue; bottom: TMarginValue; };
        _padding: { left: TPaddingValue; top: TPaddingValue; right: TPaddingValue; bottom: TPaddingValue; };
        _border: { width?: number; color?: string; style?: string; };
        _cornerRadius: TCornerRadiusValue | { tl: TCornerRadiusValue; tr: TCornerRadiusValue; bl: TCornerRadiusValue; br: TCornerRadiusValue; mode: string };
        _visibility: "show" | "hide" | "gone";
        _anim: { in: string; dur: number; out: string; };

        // Methods
        setOnTouch(callback: (event: IEvent) => void): void;
        setOnTouchDown(callback: (event: IEvent) => void): void;
        setOnTouchUp(callback: (event: IEvent) => void): void;
        setOnDoubleTouch(callback: (event: IEvent) => void): void;
        setOnContextMenu(callback: (...args: any[]) => void): void;
        setOnMouseOver(callback: (event: MouseEvent) => void): void;
        setOnMouseOut(callback: (event: MouseEvent) => void): void;

        animate(animationName: string, duration?: number, isOutAnimation?: boolean): void;
        setSize(width: number | string, height: number | string, units?: string): void;
        setWidth(width: number | string, units?: string): void;
        setHeight(height: number | string, units?: string): void;
        setOpacity(alpha: number): void;
        setFontFile(file: string): void;
        setTextSize(size: number | string): void;
        setTextColor(color: TColor): void;
        setRotation(angle: number): void;
        show(): void;
        hide(): void;
        gone(): void;
        setVisibility(visibility: "show" | "hide" | "gone"): void;
        destroy(): void;
        setScale(x: number, y: number): void;
        getType(): string;
        getWidth(): number | string;
        getHeight(): number | string;
        getAbsWidth(): number;
        getAbsHeight(): number;
        setBackColor(color: TColor): void;
        setBackImage(url: string): void;
        isVisible(): boolean;
        getTop(): number;
        getLeft(): number;
        getAbsTop(): number;
        getAbsLeft(): number;
        getParent(): any;
        getPosition(options?: string): IPosition;
        setMargins(left?: TMarginValue, top?: TMarginValue, right?: TMarginValue, bottom?: TMarginValue, mode?: string): void;
        setPadding(left?: TPaddingValue, top?: TPaddingValue, right?: TPaddingValue, bottom?: TPaddingValue, mode?: string): void;
        setPosition(left: number | string, top: number | string, options?: string): void;
        setOptions(options: string): void;
        setBorder(left?: number, top?: number, right?: number, bottom?: number, color?: TColor, style?: string): void;
        setBorderColor(color: TColor): void;
        setBorderStyle(style?: string): void;
        setCornerRadius(tl?: TCornerRadiusValue, tr?: TCornerRadiusValue, br?: TCornerRadiusValue, bl?: TCornerRadiusValue, mode?: string): void;
        setEnabled(enable: boolean): void;
        bringForward(zIndex: number): void;
        sendBackward(zIndex: number): void;
        addClass(className: string): void;
        setBadge(text: string | number, color?: TColor, position?: string, offsetX?: number, offsetY?: number): void;

        // Properties
        width: number | string;
        height: number | string;
        opacity: number;
        fontFile: string;
        textSize: number | string;
        textColor: TColor;
        rotation: number;
        visibility: "show" | "hide" | "gone";
        type: string;
        absWidth: number;
        absHeight: number;
        backColor: TColor;
        backImage: string;
        readonly isVisible: boolean;
        readonly top: number;
        readonly left: number;
        readonly absTop: number;
        readonly absLeft: number;
        readonly parent: any;
        readonly position: IPosition;
        margins: TMarginValue | [TMarginValue, TMarginValue, TMarginValue, TMarginValue];
        padding: TPaddingValue | [TPaddingValue, TPaddingValue, TPaddingValue, TPaddingValue];
        options: string;
        border: number;
        borderColor: TColor;
        borderStyle: string;
        cornerRadius: TCornerRadiusValue | [TCornerRadiusValue, TCornerRadiusValue, TCornerRadiusValue, TCornerRadiusValue];
        disabled: boolean;
        readonly el: HTMLDivElement;
        style: React.CSSProperties;
        badge: string | number;
        badgeColor: TColor;
        elevation: number;
        animateIn: string;
        animateOut: string;
        animateDuration: number;
    }

    // --- FACTORY FUNCTIONS ---
    function addLayout(parent: any, type: "Linear" | "Frame" | "Absolute", options?: string, width?: number | string, height?: number | string): Layout;
    function addText(parent: any, text: string, options?: string, width?: number | string, height?: number | string): Text;
    function addButton(parent: any, text: string, options?: string, width?: number | string, height?: number | string): Button;
    function addTextEdit(parent: any, text: string, options?: string, width?: number | string, height?: number | string): TextEdit;
    function addAccordion(parent: any, titles: string[] | string, options?: string, width?: number | string, height?: number | string): Accordion;
    function addAppBar(parent: any, title: string, options?: string, width?: number | string, height?: number | string): AppBar;
    function addBottomNavBar(parent: any, list: Array<string | { text: string, icon: string }>, options?: string, width?: number | string, height?: number | string): BottomNavBar;
    function addCard(parent: any, options?: string, width?: number | string, height?: number | string): Card;
    function addCheckbox(parent: any, text: string, options?: string, width?: number | string, height?: number | string): Checkbox;
    function addChip(parent: any, text: string, options?: string, width?: number | string, height?: number | string): Chip;
    function addDialog(title: string, body: string, actions?: string, options?: string): Dialog;
    function addDivider(parent: any, width?: number | string, height?: number | string, options?: string): Divider;
    function addFAB(parent: any, icon: string, options?: string): FAB;
    function addImage(parent: any, file: string, options?: string, width?: number | string, height?: number | string): Image;
    function addList(parent: any, list: Array<string | { title: string, body?: string, icon?: string, image?: string } | any[]>, options?: string, width?: number | string, height?: number | string): List;
    function addMenu(parent: any, list?: string[] | string, options?: string, width?: number | string, height?: number | string): Menu;
    function addRadio(parent: any, list: string[] | string, options?: string, width?: number | string, height?: number | string): Radio;
    function addSelect(parent: any, list: string[] | string, options?: string, width?: number | string, height?: number | string): Select;
    function addSlider(parent: any, value: number, options?: string, width?: number | string, height?: number | string): Slider;
    function addSwitch(parent: any, text: string, options?: string, width?: number | string, height?: number | string): Switch;
    function addTabs(parent: any, titles: string[] | string, options?: string, width?: number | string, height?: number | string): Tabs;
    function addTable(parent: any, columns: Array<{ label: string, name: string }>, data: any[], options?: string, width?: number | string, height?: number | string): Table;
    function addProgressBar(parent: any, value: number, options?: string, width?: number | string, height?: number | string): ProgressBar;
    function addWebView(parent: any, url: string, options?: string, width?: number | string, height?: number | string): WebView;
    function addHTMLElement(parent: any, tag: string, options?: string, width?: number | string, height?: number | string): HTMLElement;

    // --- CLASSES ---
    class Layout extends Control {
        constructor(parent: any, type: "Linear" | "Frame" | "Absolute", options?: string, width?: number | string, height?: number | string);
        addChild(child: Control): void;
        childToFront(child: Control): void;
        removeChild(child: Control): void;
        destroyChild(child: Control): void;
        getChildOrder(child: Control): number;
        getChild(name: string): Control | null;
        getChildAt(index: number): Control | null;
    }

    class Text extends Control {
        constructor(parent: any, text: string, options?: string, width?: number | string, height?: number | string);
        setText(text: string): void;
        getText(): string;
        setHtml(html: string): void;
        getHtml(): string;
        setLog(maxLines: number): void;
        log(message: string): void;
        setFontFile(file: string): void;
        setTextShadow(radius: number, dx: number, dy: number, color: TColor): void;
        text: string;
        html: string;
        log: string;
        fontFile: string;
        ellipsize: "start" | "middle" | "end";
        alignment: "left" | "right" | "center";
    }

    class Button extends Control {
        constructor(parent: any, text: string, options?: string, width?: number | string, height?: number | string);
        setText(text: string): void;
        getText(): string;
        setIcon(icon: string): void;
        text: string;
        fontFile: string;
        icon: string;
    }

    class TextEdit extends Control {
        constructor(parent: any, text: string, options?: string, width?: number | string, height?: number | string);
        setText(text: string): void;
        getText(): string;
        getLineCount(): number;
        getLineStart(line: number): number;
        getLineTop(line: number): number;
        getMaxLines(): number;
        getSelection(callback: (start: number) => void): void;
        getSelectionStart(): number;
        getSelectionEnd(): number;
        clearHistory(): void;
        clearFocus(): void;
        focus(): void;
        redo(): void;
        undo(): void;
        insertText(text: string, index: number): void;
        replaceText(text: string, start: number, end: number): void;
        setSelection(start: number, stop?: number): void;
        setHint(text: string): void;
        setHtml(html: string): void;
        setOnChange(callback: (text: string) => void): void;
        setOnEnter(callback: () => void): void;
        setOnFocus(callback: () => void): void;
        setOnBlur(callback: () => void): void;
        text: string;
        readonly lineCount: number;
        readonly maxLines: number;
        selectionStart: number;
        selectionEnd: number;
        hint: string;
        html: string;
    }

    class Accordion extends Control {
        constructor(parent: any, titles: string[] | string, options?: string, width?: number | string, height?: number | string);
        getLayout(index: number | string): Layout;
        setTitles(titles: string[] | string): void;
        setTitleText(title: string | number, newTitle: string): void;
        setTitleByIndex(index: number, title: string): void;
        setSecondaryText(title: string | number, text: string): void;
        setSecondaryTextByIndex(index: number, text: string): void;
        setSecondaryTexts(texts: string[] | string): void;
        addItem(title: string, secondaryText?: string, index?: number): void;
        removeItem(title: string): void;
        removeItemByIndex(index: number): void;
        setExpanded(title: string | number, expanded: boolean): void;
        setToggle(title: string | number): void;
        setOnTouch(callback: (title: string, index: number, expanded: boolean) => void): void;

        titles: string[];
        secondaryTexts: string[];
        expanded: number;
        titleTextColor: TColor;
        titleTextSize: number | string;
        titleTextWeight: "thin" | "light" | "regular" | "medium" | "bold" | "black";
        titleWidth: number;
        secondaryTextColor: TColor;
        secondaryTextSize: number | string;
        secondaryTextWeight: "thin" | "light" | "regular" | "medium" | "bold" | "black";
        expandIcon: string;
        expandIconColor: TColor;
        expandIconSize: number | string;
    }

    class AppBar extends Control {
        constructor(parent: any, title: string, options?: string, width?: number | string, height?: number | string);
        setTitle(title: string): void;
        setMenuIcon(icon: string): void;
        addLayout(type: "Linear" | "Absolute" | "Frame", options?: string): Layout;
        getLayout(): Layout;
        setOnMenu(callback: () => void): void;
        title: string;
        menuIcon: string;
    }

    class BottomNavBar extends Control {
        constructor(parent: any, list: Array<string | { text: string, icon: string }>, options?: string, width?: number | string, height?: number | string);
        setList(list: Array<string | { text: string, icon: string }>): void;
        setOnTouch(callback: (text: string, index: number) => void): void;
        setValue(index: number): void;
        getValue(): number;
        getItem(name: string): any;
        getItemByIndex(index: number): any;
        showBadge(name: string, value: string | number, color?: TColor): void;
        hideBadge(name: string): void;
        list: Array<string | { text: string, icon: string }>;
        value: number;
    }

    class Card extends Control {
        constructor(parent: any, options?: string, width?: number | string, height?: number | string);
        addLayout(type: "Linear" | "Absolute" | "Frame", options?: string): Layout;
        getLayout(): Layout;
    }

    class Checkbox extends Control {
        constructor(parent: any, text: string, options?: string, width?: number | string, height?: number | string);
        setText(text: string): void;
        getText(): string;
        setChecked(checked: boolean): void;
        getChecked(): boolean;
        setOnTouch(callback: (checked: boolean) => void): void;
        text: string;
        checked: boolean;
    }

    class Chip extends Control {
        constructor(parent: any, text: string, options?: string, width?: number | string, height?: number | string);
        setText(text: string): void;
        getText(): string;
        setIcon(icon: string): void;
        setOnDelete(callback: () => void): void;
        text: string;
        icon: string;
    }

    class Dialog extends Control {
        constructor(title: string, body: string, actions?: string, options?: string);
        setTitle(title: string): void;
        setBody(body: string): void;
        setActions(actions: string): void;
        addLayout(type: "Linear" | "Absolute" | "Frame", options?: string): Layout;
        getLayout(): Layout;
        setOnTouch(callback: (action: string) => void): void;
        show(): void;
        hide(): void;
    }

    class Divider extends Control {
        constructor(parent: any, width?: number | string, height?: number | string, options?: string);
    }

    class FAB extends Control {
        constructor(parent: any, icon: string, options?: string);
        setIcon(icon: string): void;
        icon: string;
    }

    class Image extends Control {
        constructor(parent: any, file: string, options?: string, width?: number | string, height?: number | string);
        setImage(file: string): void;
        getImage(): string;
        setPixelData(data: any, width: number, height: number, options?: string): void;
        getPixelData(x: number, y: number, width: number, height: number): any;
        measureText(text: string, size?: number): { width: number, height: number };
        drawImage(file: string, x: number, y: number, w?: number, h?: number): void;
        drawText(text: string, x: number, y: number, size?: number, color?: TColor, angle?: number): void;
        update(): void;
        clear(): void;
        file: string;
    }

    class List extends Control {
        constructor(parent: any, list: Array<string | { title: string, body?: string, icon?: string, image?: string } | any[]>, options?: string, width?: number | string, height?: number | string);
        setList(list: Array<string | { title: string, body?: string, icon?: string, image?: string } | any[]>, delimiter?: string): void;
        getList(): Array<{ title: string, body?: string, icon?: string, image?: string }>;
        setOnTouch(callback: (title: string, body: string, index: number, action: string) => void): void;
        setOnLongTouch(callback: (title: string, body: string, index: number) => void): void;
        addItem(title: string, body?: string, image?: string, index?: number): void;
        removeItem(title: string): void;
        removeItemByIndex(index: number): void;
        getItem(title: string): { title: string, body: string, image: string };
        getItemByIndex(index: number): { title: string, body: string, image: string };
        setItem(title: string, newTitle: string, newBody?: string, newImage?: string): void;
        setItemByIndex(index: number, newTitle: string, newBody?: string, newImage?: string): void;
        addDivider(index?: number): void;
        setDivider(index: number, text?: string, inset?: boolean): void;
        getScrollX(): number;
        getScrollY(): number;
        scrollTo(x: number, y: number): void;
        listData: Array<string | { title: string, body?: string, icon?: string, image?: string } | any[]>;
    }
    
    class Menu extends Control {
        constructor(parent: any, list?: string[] | string, options?: string, width?: number | string, height?: number | string);
        setList(list: string[] | string): void;
        setOnTouch(callback: (item: string, index: number) => void): void;
        show(): void;
        hide(): void;
    }
    
    class Radio extends Control {
        constructor(parent: any, list: string[] | string, options?: string, width?: number | string, height?: number | string);
        setList(list: string[] | string): void;
        setOnTouch(callback: (value: string, index: number) => void): void;
        setValue(value: string): void;
        getValue(): string;
        getValueByIndex(index: number): string;
        list: string[];
        value: string;
    }

    class Select extends Control {
        constructor(parent: any, list: string[] | string, options?: string, width?: number | string, height?: number | string);
        setList(list: string[] | string): void;
        setOnChange(callback: (value: string, index: number) => void): void;
        setValue(value: string): void;
        getValue(): string;
        list: string[];
        value: string;
    }

    class Slider extends Control {
        constructor(parent: any, value: number, options?: string, width?: number | string, height?: number | string);
        setOnChange(callback: (value: number) => void): void;
        setValue(value: number): void;
        getValue(): number;
        setRange(min: number, max: number): void;
        value: number;
        range: [number, number];
    }

    class Switch extends Control {
        constructor(parent: any, text: string, options?: string, width?: number | string, height?: number | string);
        setText(text: string): void;
        getChecked(): boolean;
        setChecked(checked: boolean): void;
        setOnTouch(callback: (checked: boolean) => void): void;
        text: string;
        checked: boolean;
    }

    class Tabs extends Control {
        constructor(parent: any, titles: string[] | string, options?: string, width?: number | string, height?: number | string);
        addLayout(index: number, type: "Linear" | "Absolute" | "Frame", options?: string): Layout;
        getLayout(index: number): Layout;
        setOnChange(callback: (title: string, index: number) => void): void;
        setTab(index: number): void;
        getTab(): number;
        showTab(title: string): void;
        titles: string[];
        currentTab: number;
    }

    class Table extends Control {
        constructor(parent: any, columns: Array<{ label: string, name: string }>, data: any[], options?: string, width?: number | string, height?: number | string);
        setColumns(columns: Array<{ label: string, name: string }>): void;
        setData(data: any[]): void;
        setOnTouch(callback: (row: any, index: number) => void): void;
        setRowsPerPage(rows: number): void;
        setSort(column: string, direction: "asc" | "desc"): void;
    }

    class ProgressBar extends Control {
        constructor(parent: any, value: number, options?: string, width?: number | string, height?: number | string);
        setValue(value: number): void;
        getValue(): number;
        value: number;
    }

    class WebView extends Control {
        constructor(parent: any, url: string, options?: string, width?: number | string, height?: number | string);
        loadUrl(url: string): void;
        run(code: string, callback?: (result: any) => void): void;
        setOnLoad(callback: (url: string) => void): void;
        setOnError(callback: (error: string) => void): void;
        canGoBack(): boolean;
        canGoForward(): boolean;
        goBack(): void;
        goForward(): void;
        reload(): void;
        url: string;
    }

    class HTMLElement extends Control {
        constructor(parent: any, tag: string, options?: string, width?: number | string, height?: number | string);
        getElement(): any;
        setHtml(html: string): void;
        getHtml(): string;
        html: string;
    }
}

declare class UI {
    constructor();
    version: number;
    pages: any[];
    theme: { dark: boolean; primary: TColor; secondary: TColor; };
    libs: string;

    getVersion(): number;
    setTheme(theme: "dark" | "light"): void;
    setThemeColor(primary: TColor, secondary?: TColor): void;
    setOnContextMenu(callback: () => void): void;
    script(file: string, callback?: () => void): Promise<void>;
    css(file: string): void;
    include(url: string, id?: string): void;
    setFontFile(file: string): void;
    addRoute(route: { path: string; view: any; config?: any; destroyable?: boolean; }): void;
    goBack(): void;
    goForward(): void;
    show(route?: string): void;
    setOptions(options: string): void;
    removeOptions(options: string): void;
    setIconFontFile(file: string): void;
}

declare var ui: UI & typeof ui;
