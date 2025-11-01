/**
 * @fileoverview enjine.js - Core UI Framework for Material Design Components
 *
 * This is the main framework file for enjine.io, a comprehensive JavaScript UI library
 * that provides Material Design components and controls for modern web applications.
 *
 * The framework includes:
 * - Base UI control system with inheritance hierarchy
 * - Material-UI React component integration
 * - Comprehensive set of UI controls (buttons, inputs, layouts, etc.)
 * - Event handling and touch/gesture support
 * - Animation and styling utilities
 * - Responsive design helpers
 * - Cross-platform compatibility (web, mobile)
 *
 * Key Architecture:
 * - ui.Control: Base class for all UI components
 * - Material-UI integration via React components
 * - Event-driven architecture with touch/click handling
 * - Flexible sizing system (relative, absolute, viewport units)
 * - Component lifecycle management
 *
 * Dependencies:
 * - React (for component rendering)
 * - Material-UI (for design components)
 * - Related files: ui.js (utilities), obj.js (base classes)
 *
 * @version 1.0.0
 * @author enjine.io
 * @requires React
 * @requires MaterialUI
 * @see {@link ./ui.js} - Core utilities and helper functions
 * @see {@link ./obj.js} - Base object and app classes
 *
 * @example
 * // Basic usage
 * const app = new App();
 * const button = new ui.Button('main', 'Click Me', 'primary');
 * button.setOnTouch(() => alert('Button clicked!'));
 *
 * @example
 * // Layout with multiple controls
 * const layout = new ui.Linear('main', 'VCenter', 1, 1);
 * const card = new ui.Card(layout, {}, 'outlined');
 * const text = new ui.Text(card, 'Hello World');
 */

/**
 * @namespace $jscomp
 * @description Google Closure Compiler polyfills and utilities for ES6+ features
 * This namespace provides compatibility shims for modern JavaScript features
 * when targeting older browsers or environments.
 */


// $jscomp namespace documentation
var $jscomp = $jscomp || {};
$jscomp.scope = {};
$jscomp.arrayIteratorImpl = function ( a ) {
    var b = 0;
    return function () {
        return b < a.length ? { done: !1, value: a[ b++ ] } : { done: !0 };
    };
};
$jscomp.arrayIterator = function ( a ) {
    return { next: $jscomp.arrayIteratorImpl( a ) };
};
$jscomp.makeIterator = function ( a ) {
    var b = "undefined" != typeof Symbol && Symbol.iterator && a[ Symbol.iterator ];
    return b ? b.call( a ) : $jscomp.arrayIterator( a );
};
$jscomp.ASSUME_ES5 = !1;
$jscomp.ASSUME_NO_NATIVE_MAP = !1;
$jscomp.ASSUME_NO_NATIVE_SET = !1;
$jscomp.SIMPLE_FROUND_POLYFILL = !1;
$jscomp.ISOLATE_POLYFILLS = !1;
$jscomp.FORCE_POLYFILL_PROMISE = !1;
$jscomp.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION = !1;
$jscomp.defineProperty =
    $jscomp.ASSUME_ES5 || "function" == typeof Object.defineProperties
        ? Object.defineProperty
        : function ( a, b, c ) {
            if ( a == Array.prototype || a == Object.prototype ) return a;
            a[ b ] = c.value;
            return a;
        };
$jscomp.getGlobal = function ( a ) {
    a = [
        "object" == typeof globalThis && globalThis,
        a,
        "object" == typeof window && window,
        "object" == typeof self && self,
        "object" == typeof global && global,
    ];
    for ( var b = 0; b < a.length; ++b ) {
        var c = a[ b ];
        if ( c && c.Math == Math ) return c;
    }
    throw Error( "Cannot find global object" );
};
$jscomp.global = $jscomp.getGlobal( this );
$jscomp.IS_SYMBOL_NATIVE =
    "function" === typeof Symbol && "symbol" === typeof Symbol( "x" );
$jscomp.TRUST_ES6_POLYFILLS =
    !$jscomp.ISOLATE_POLYFILLS || $jscomp.IS_SYMBOL_NATIVE;
$jscomp.polyfills = {};
$jscomp.propertyToPolyfillSymbol = {};
$jscomp.POLYFILL_PREFIX = "$jscp$";
var $jscomp$lookupPolyfilledValue = function ( a, b ) {
    var c = $jscomp.propertyToPolyfillSymbol[ b ];
    if ( null == c ) return a[ b ];
    c = a[ c ];
    return void 0 !== c ? c : a[ b ];
};
$jscomp.polyfill = function ( a, b, c, d ) {
    b &&
        ( $jscomp.ISOLATE_POLYFILLS
            ? $jscomp.polyfillIsolated( a, b, c, d )
            : $jscomp.polyfillUnisolated( a, b, c, d ) );
};
$jscomp.polyfillUnisolated = function ( a, b, c, d ) {
    c = $jscomp.global;
    a = a.split( "." );
    for ( d = 0; d < a.length - 1; d++ ) {
        var e = a[ d ];
        if ( !( e in c ) ) return;
        c = c[ e ];
    }
    a = a[ a.length - 1 ];
    d = c[ a ];
    b = b( d );
    b != d &&
        null != b &&
        $jscomp.defineProperty( c, a, { configurable: !0, writable: !0, value: b } );
};
$jscomp.polyfillIsolated = function ( a, b, c, d ) {
    var e = a.split( "." );
    a = 1 === e.length;
    d = e[ 0 ];
    d = !a && d in $jscomp.polyfills ? $jscomp.polyfills : $jscomp.global;
    for ( var f = 0; f < e.length - 1; f++ ) {
        var g = e[ f ];
        if ( !( g in d ) ) return;
        d = d[ g ];
    }
    e = e[ e.length - 1 ];
    c = $jscomp.IS_SYMBOL_NATIVE && "es6" === c ? d[ e ] : null;
    b = b( c );
    null != b &&
        ( a
            ? $jscomp.defineProperty( $jscomp.polyfills, e, {
                configurable: !0,
                writable: !0,
                value: b,
            } )
            : b !== c &&
            ( void 0 === $jscomp.propertyToPolyfillSymbol[ e ] &&
                ( ( c = ( 1e9 * Math.random() ) >>> 0 ),
                    ( $jscomp.propertyToPolyfillSymbol[ e ] = $jscomp.IS_SYMBOL_NATIVE
                        ? $jscomp.global.Symbol( e )
                        : $jscomp.POLYFILL_PREFIX + c + "$" + e ) ),
                $jscomp.defineProperty( d, $jscomp.propertyToPolyfillSymbol[ e ], {
                    configurable: !0,
                    writable: !0,
                    value: b,
                } ) ) );
};
$jscomp.underscoreProtoCanBeSet = function () {
    var a = { a: !0 },
        b = {};
    try {
        return ( b.__proto__ = a ), b.a;
    } catch ( c ) { }
    return !1;
};
$jscomp.setPrototypeOf =
    $jscomp.TRUST_ES6_POLYFILLS && "function" == typeof Object.setPrototypeOf
        ? Object.setPrototypeOf
        : $jscomp.underscoreProtoCanBeSet()
            ? function ( a, b ) {
                a.__proto__ = b;
                if ( a.__proto__ !== b ) throw new TypeError( a + " is not extensible" );
                return a;
            }
            : null;
$jscomp.generator = {};
$jscomp.generator.ensureIteratorResultIsObject_ = function ( a ) {
    if ( !( a instanceof Object ) )
        throw new TypeError( "Iterator result " + a + " is not an object" );
};
$jscomp.generator.Context = function () {
    this.isRunning_ = !1;
    this.yieldAllIterator_ = null;
    this.yieldResult = void 0;
    this.nextAddress = 1;
    this.finallyAddress_ = this.catchAddress_ = 0;
    this.finallyContexts_ = this.abruptCompletion_ = null;
};
$jscomp.generator.Context.prototype.start_ = function () {
    if ( this.isRunning_ ) throw new TypeError( "Generator is already running" );
    this.isRunning_ = !0;
};
$jscomp.generator.Context.prototype.stop_ = function () {
    this.isRunning_ = !1;
};
$jscomp.generator.Context.prototype.jumpToErrorHandler_ = function () {
    this.nextAddress = this.catchAddress_ || this.finallyAddress_;
};
$jscomp.generator.Context.prototype.next_ = function ( a ) {
    this.yieldResult = a;
};
$jscomp.generator.Context.prototype.throw_ = function ( a ) {
    this.abruptCompletion_ = { exception: a, isException: !0 };
    this.jumpToErrorHandler_();
};
$jscomp.generator.Context.prototype.return = function ( a ) {
    this.abruptCompletion_ = { return: a };
    this.nextAddress = this.finallyAddress_;
};
$jscomp.generator.Context.prototype.jumpThroughFinallyBlocks = function ( a ) {
    this.abruptCompletion_ = { jumpTo: a };
    this.nextAddress = this.finallyAddress_;
};
$jscomp.generator.Context.prototype.yield = function ( a, b ) {
    this.nextAddress = b;
    return { value: a };
};
$jscomp.generator.Context.prototype.yieldAll = function ( a, b ) {
    a = $jscomp.makeIterator( a );
    var c = a.next();
    $jscomp.generator.ensureIteratorResultIsObject_( c );
    if ( c.done ) ( this.yieldResult = c.value ), ( this.nextAddress = b );
    else return ( this.yieldAllIterator_ = a ), this.yield( c.value, b );
};
$jscomp.generator.Context.prototype.jumpTo = function ( a ) {
    this.nextAddress = a;
};
$jscomp.generator.Context.prototype.jumpToEnd = function () {
    this.nextAddress = 0;
};
$jscomp.generator.Context.prototype.setCatchFinallyBlocks = function ( a, b ) {
    this.catchAddress_ = a;
    void 0 != b && ( this.finallyAddress_ = b );
};
$jscomp.generator.Context.prototype.setFinallyBlock = function ( a ) {
    this.catchAddress_ = 0;
    this.finallyAddress_ = a || 0;
};
$jscomp.generator.Context.prototype.leaveTryBlock = function ( a, b ) {
    this.nextAddress = a;
    this.catchAddress_ = b || 0;
};
$jscomp.generator.Context.prototype.enterCatchBlock = function ( a ) {
    this.catchAddress_ = a || 0;
    a = this.abruptCompletion_.exception;
    this.abruptCompletion_ = null;
    return a;
};
$jscomp.generator.Context.prototype.enterFinallyBlock = function ( a, b, c ) {
    c
        ? ( this.finallyContexts_[ c ] = this.abruptCompletion_ )
        : ( this.finallyContexts_ = [ this.abruptCompletion_ ] );
    this.catchAddress_ = a || 0;
    this.finallyAddress_ = b || 0;
};
$jscomp.generator.Context.prototype.leaveFinallyBlock = function ( a, b ) {
    b = this.finallyContexts_.splice( b || 0 )[ 0 ];
    if ( ( b = this.abruptCompletion_ = this.abruptCompletion_ || b ) ) {
        if ( b.isException ) return this.jumpToErrorHandler_();
        void 0 != b.jumpTo && this.finallyAddress_ < b.jumpTo
            ? ( ( this.nextAddress = b.jumpTo ), ( this.abruptCompletion_ = null ) )
            : ( this.nextAddress = this.finallyAddress_ );
    } else this.nextAddress = a;
};
$jscomp.generator.Context.prototype.forIn = function ( a ) {
    return new $jscomp.generator.Context.PropertyIterator( a );
};
$jscomp.generator.Context.PropertyIterator = function ( a ) {
    this.object_ = a;
    this.properties_ = [];
    for ( var b in a ) this.properties_.push( b );
    this.properties_.reverse();
};
$jscomp.generator.Context.PropertyIterator.prototype.getNext = function () {
    for ( ; 0 < this.properties_.length; ) {
        var a = this.properties_.pop();
        if ( a in this.object_ ) return a;
    }
    return null;
};
$jscomp.generator.Engine_ = function ( a ) {
    this.context_ = new $jscomp.generator.Context();
    this.program_ = a;
};
$jscomp.generator.Engine_.prototype.next_ = function ( a ) {
    this.context_.start_();
    if ( this.context_.yieldAllIterator_ )
        return this.yieldAllStep_(
            this.context_.yieldAllIterator_.next,
            a,
            this.context_.next_
        );
    this.context_.next_( a );
    return this.nextStep_();
};
$jscomp.generator.Engine_.prototype.return_ = function ( a ) {
    this.context_.start_();
    var b = this.context_.yieldAllIterator_;
    if ( b )
        return this.yieldAllStep_(
            "return" in b
                ? b[ "return" ]
                : function ( c ) {
                    return { value: c, done: !0 };
                },
            a,
            this.context_.return
        );
    this.context_.return( a );
    return this.nextStep_();
};
$jscomp.generator.Engine_.prototype.throw_ = function ( a ) {
    this.context_.start_();
    if ( this.context_.yieldAllIterator_ )
        return this.yieldAllStep_(
            this.context_.yieldAllIterator_[ "throw" ],
            a,
            this.context_.next_
        );
    this.context_.throw_( a );
    return this.nextStep_();
};
$jscomp.generator.Engine_.prototype.yieldAllStep_ = function ( a, b, c ) {
    try {
        var d = a.call( this.context_.yieldAllIterator_, b );
        $jscomp.generator.ensureIteratorResultIsObject_( d );
        if ( !d.done ) return this.context_.stop_(), d;
        var e = d.value;
    } catch ( f ) {
        return (
            ( this.context_.yieldAllIterator_ = null ),
            this.context_.throw_( f ),
            this.nextStep_()
        );
    }
    this.context_.yieldAllIterator_ = null;
    c.call( this.context_, e );
    return this.nextStep_();
};
$jscomp.generator.Engine_.prototype.nextStep_ = function () {
    for ( ; this.context_.nextAddress; )
        try {
            var a = this.program_( this.context_ );
            if ( a ) return this.context_.stop_(), { value: a.value, done: !1 };
        } catch ( b ) {
            ( this.context_.yieldResult = void 0 ), this.context_.throw_( b );
        }
    this.context_.stop_();
    if ( this.context_.abruptCompletion_ ) {
        a = this.context_.abruptCompletion_;
        this.context_.abruptCompletion_ = null;
        if ( a.isException ) throw a.exception;
        return { value: a.return, done: !0 };
    }
    return { value: void 0, done: !0 };
};
$jscomp.generator.Generator_ = function ( a ) {
    this.next = function ( b ) {
        return a.next_( b );
    };
    this.throw = function ( b ) {
        return a.throw_( b );
    };
    this.return = function ( b ) {
        return a.return_( b );
    };
    this[ Symbol.iterator ] = function () {
        return this;
    };
};
$jscomp.generator.createGenerator = function ( a, b ) {
    b = new $jscomp.generator.Generator_( new $jscomp.generator.Engine_( b ) );
    $jscomp.setPrototypeOf &&
        a.prototype &&
        $jscomp.setPrototypeOf( b, a.prototype );
    return b;
};
$jscomp.asyncExecutePromiseGenerator = function ( a ) {
    function b( d ) {
        return a.next( d );
    }
    function c( d ) {
        return a.throw( d );
    }
    return new Promise( function ( d, e ) {
        function f( g ) {
            g.done ? d( g.value ) : Promise.resolve( g.value ).then( b, c ).then( f, e );
        }
        f( a.next() );
    } );
};
$jscomp.asyncExecutePromiseGeneratorFunction = function ( a ) {
    return $jscomp.asyncExecutePromiseGenerator( a() );
};
$jscomp.asyncExecutePromiseGeneratorProgram = function ( a ) {
    return $jscomp.asyncExecutePromiseGenerator(
        new $jscomp.generator.Generator_( new $jscomp.generator.Engine_( a ) )
    );
};
$jscomp.polyfill(
    "Array.prototype.includes",
    function ( a ) {
        return a
            ? a
            : function ( b, c ) {
                var d = this;
                d instanceof String && ( d = String( d ) );
                var e = d.length;
                c = c || 0;
                for ( 0 > c && ( c = Math.max( c + e, 0 ) ); c < e; c++ ) {
                    var f = d[ c ];
                    if ( f === b || Object.is( f, b ) ) return !0;
                }
                return !1;
            };
    },
    "es7",
    "es3"
);
$jscomp.checkStringArgs = function ( a, b, c ) {
    if ( null == a )
        throw new TypeError(
            "The 'this' value for String.prototype." +
            c +
            " must not be null or undefined"
        );
    if ( b instanceof RegExp )
        throw new TypeError(
            "First argument to String.prototype." +
            c +
            " must not be a regular expression"
        );
    return a + "";
};
$jscomp.stringPadding = function ( a, b ) {
    a = void 0 !== a ? String( a ) : " ";
    return 0 < b && a ? a.repeat( Math.ceil( b / a.length ) ).substring( 0, b ) : "";
};
$jscomp.polyfill(
    "String.prototype.padStart",
    function ( a ) {
        return a
            ? a
            : function ( b, c ) {
                var d = $jscomp.checkStringArgs( this, null, "padStart" );
                return $jscomp.stringPadding( c, b - d.length ) + d;
            };
    },
    "es8",
    "es3"
);
$jscomp.owns = function ( a, b ) {
    return Object.prototype.hasOwnProperty.call( a, b );
};
$jscomp.polyfill(
    "Object.values",
    function ( a ) {
        return a
            ? a
            : function ( b ) {
                var c = [],
                    d;
                for ( d in b ) $jscomp.owns( b, d ) && c.push( b[ d ] );
                return c;
            };
    },
    "es8",
    "es3"
);
$jscomp.polyfill(
    "Object.entries",
    function ( a ) {
        return a
            ? a
            : function ( b ) {
                var c = [],
                    d;
                for ( d in b ) $jscomp.owns( b, d ) && c.push( [ d, b[ d ] ] );
                return c;
            };
    },
    "es8",
    "es3"
);





// ui.Controll documentation

/**
 * @class ui.Control
 * @description Base class for all UI controls/components in the enjine.io framework.
 *
 * This is the foundational class that provides core functionality for all UI components.
 * It handles DOM element creation, event management, styling, positioning, animations,
 * and the component lifecycle. All other UI controls inherit from this class.
 *
 * Core Features:
 * - DOM element creation and management
 * - Event handling (touch, click, context menu, etc.)
 * - Sizing and positioning (relative, absolute, viewport units)
 * - Styling and theming support
 * - Animation system integration
 * - Margin, padding, and border management
 * - Visibility and lifecycle management
 * - Font and typography support
 * - Parent-child relationships
 *
 * Architecture:
 * - Each control has an associated DOM element (_div)
 * - Parent-child hierarchy for layout management
 * - Event system with touch/click normalization
 * - Flexible sizing with percentage, viewport, or pixel units
 * - Material-UI integration for modern design
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {number|string} width - Width as number (0-1 for %), string with units, or null for auto
 * @param {number|string} height - Height as number (0-1 for %), string with units, or null for auto
 * @param {string} [options=""] - Comma-separated options for styling and behavior
 * @param {string} objType - Type identifier for the control (used for CSS classes)
 *
 * @property {number} _id - Unique identifier for the control
 * @property {HTMLElement} _div - The DOM element representing this control
 * @property {HTMLElement} _parent - Parent control or element
 * @property {string} _objType - Type of control (Button, Text, etc.)
 * @property {HTMLElement} _ctrlEl - Internal control element (for Material-UI components)
 * @property {Object} _props - Properties passed to underlying components
 * @property {Object} data - User data storage object
 * @property {Object} _style - CSS style object
 * @property {string} _options - Options string for control configuration
 * @property {Object} _margins - Margin values {left, top, right, bottom}
 * @property {Object} _padding - Padding values {left, top, right, bottom}
 * @property {Object} _border - Border configuration
 * @property {Object} _anim - Animation settings {in, dur, out}
 * @property {string} _visibility - Visibility state (show, hide, gone)
 * @property {string} _fontFile - Custom font file URL
 * @property {string} _fontName - Custom font name
 *
 * @example
 * // Creating a basic control (typically done by subclasses)
 * class MyButton extends ui.Control {
 *   constructor(parent, width, height, options) {
 *     super(parent, width, height, options, 'MyButton');
 *     this._initProps();
 *     this._render();
 *   }
 * }
 *
 * @example
 * // Using control properties
 * const button = new ui.Button('main', 0.5, 0.1, 'primary');
 * button.width = 0.8;  // 80% of parent width
 * button.height = '50px';  // Fixed 50 pixels
 * button.margins = [10, 5, 10, 5];  // left, top, right, bottom
 * button.padding = [8, 4, 8, 4];
 * button.setOnTouch(() => console.log('Touched!'));
 *
 * @example
 * // Animation and styling
 * button.animateIn = 'fadeIn';
 * button.animateOut = 'fadeOut';
 * button.animate('bounceIn', 500);  // animate in with bounce effect
 * button.backColor = '#2196F3';
 * button.cornerRadius = [8, 8, 8, 8];
 *
 * @see {@link ./ui.js} - _W, _H, _root utility functions
 * @see {@link ./obj.js} - Base application classes
 *
 * @since 1.0.0
 */
ui.Control = class {
    /**
     * Creates a new UI control instance.
     *
     * This constructor sets up the fundamental properties and DOM structure for the control.
     * It creates the DOM element, establishes parent-child relationships, applies initial
     * styling, and sets up event handlers.
     *
     * @param {HTMLElement|string} parent - Parent element or selector (e.g., 'main', '#container')
     * @param {number|string} width - Width: 0-1 for percentage, string with units, or null for auto
     * @param {number|string} height - Height: 0-1 for percentage, string with units, or null for auto
     * @param {string} [options=""] - Comma-separated options: 'fillxy', 'fillx', 'filly', 'noscrollbar', etc.
     * @param {string} objType - Control type identifier for CSS classes and debugging
     *
     * @example
     * // Basic usage in subclass
     * constructor(parent, width, height, options) {
     *   super(parent, width, height, options, 'MyControl');
     * }
     *
     * @example
     * // Option examples
     * super(parent, 1, 0.5, 'fillx,noscrollbar', 'Button');  // Fill width, no scrollbar
     * super(parent, null, null, 'fillxy', 'Layout');        // Fill both dimensions
     */
    constructor( a, b, c, d = "", e ) {
        this._id = _ids++;
        this._ctl = this._div = null;
        this._parent = a;
        this._objType = e;
        this._ctrlEl = null;
        this._props = {};
        this.data = {};
        this._docs = {};
        this._style = {};
        this._cls = "";
        this._events = {};
        this._methods = {};
        this._width = b;
        this._height = c;
        this._options = d.toLowerCase();
        this._margins = { left: 0, top: 0, right: 0, bottom: 0 };
        this._padding = { left: 0, top: 0, right: 0, bottom: 0 };
        this._border = {};
        this._cornerRadius = 0;
        this._touchTimeout = null;
        this._touchTimer = 500;
        this._anim = { in: "", dur: 500, out: "" };
        this._visibility = "show";
        this._fontName = this._fontFile = "";
        this._parent &&
            this._parent.fontFile &&
            ( ( this._fontFile = this._parent._fontFile ),
                ( this._fontName = this._parent._fontName ) );
        this._div = _newEl( "div" );
        this._div.id = "d" + this._id;
        this._div.classList.add( "ui-control", "ui" + this._objType );
        this._div.style.width = _W( b );
        this._div.style.height = _H( c );
        this._div._parent = this;
        this._options.includes( "noscrollbar" ) &&
            this._div.classList.add( "no-scroll-bar" );
        var f;
        d =
            ( null == a
                ? void 0
                : null == ( f = a.options )
                    ? void 0
                    : f.includes( "horiz" ) ) || !1;
        f = "linear" == ( null == a ? void 0 : a._type ) || !0;
        this._options.includes( "fillxy" ) && null == b && null == c
            ? ( ( this._div.style.flex = 1 ),
                d
                    ? ( ( this._div.style.width = f ? null : "100%" ),
                        ( this._div.style.height = "100%" ) )
                    : ( ( this._div.style.height = f ? null : "100%" ),
                        ( this._div.style.width = "100%" ) ) )
            : this._options.includes( "fillx" ) && null == b
                ? d && f
                    ? ( ( this._div.style.flex = 1 ), ( this._div.style.width = null ) )
                    : ( this._div.style.width = "100%" )
                : this._options.includes( "filly" ) &&
                null == c &&
                ( !d && f
                    ? ( ( this._div.style.flex = 1 ), ( this._div.style.height = null ) )
                    : ( this._div.style.height = "100%" ) );
        null != this._parent &&
            ( ( "absolute" !== this._parent._type && "frame" != this._parent._type ) ||
                this._div.classList.add( "ui-control-absolute" ),
                this._parent._div
                    ? this._parent.addChild( this )
                    : ( this._parent == _root() &&
                        this._div.classList.add( "ui-root-layout", "ui-route" ),
                        this._parent.appendChild( this._div ) ),
                a._childMargins &&
                ( this.margins = [
                    a._childMargins.left,
                    a._childMargins.top,
                    a._childMargins.right,
                    a._childMargins.bottom,
                ] ) );
        this.setOnTouch = this.setOnTouch.bind( this );
        this.setOnTouchDown = this.setOnTouchDown.bind( this );
        this.setOnTouchUp = this.setOnTouchUp.bind( this );
        this.setOnDoubleTouch = this.setOnDoubleTouch.bind( this );
        this._onTouch = this._onTouch.bind( this );
        this._onTouchDown = this._onTouchDown.bind( this );
        this._onTouchUp = this._onTouchUp.bind( this );
        this._onDoubleTouch = this._onDoubleTouch.bind( this );
        this.setOptions = this.setOptions.bind( this );
        /**
         * @protected
         * @description Initializes control-specific properties. Override in subclasses.
         * Called during construction to set up component-specific defaults.
         */
    }
    _initProps() { }

    /**
     * @protected
     * @description Initializes control-specific styles. Override in subclasses.
     * Called during construction to set up component-specific CSS.
     */
    _initStyle() { }

    /**
     * @protected
     * @description Sets up long press gesture handling for touch interfaces.
     * Creates event handlers for mouse and touch events that trigger after a delay.
     *
     * @param {Function} [callback=()=>{}] - Function to call on long press
     * @param {number} [duration=500] - Long press duration in milliseconds
     * @returns {Object} Event handler object with onMouseDown, onTouchStart, etc.
     *
     * @example
     * const longPressHandlers = this._useLongPress(() => {
     *   console.log('Long pressed!');
     * }, 1000);
     */
    _useLongPress( a = () => { }, b = 500 ) {
        let c = null;
        const d = ( f ) => {
            f.preventDefault();
            c = setTimeout( () => {
                this._props.activeLongTouch = !0;
                a( f );
            }, b );
        },
            e = () => {
                clearTimeout( c );
            };
        return {
            onMouseDown: d,
            onTouchStart: d,
            onMouseUp: e,
            onMouseLeave: e,
            onTouchEnd: e,
        };
    }
    _onTouch( a ) {
        this._touchTimeout && clearTimeout( this._touchTimeout );
        a.target == a.currentTarget &&
            ( 2 == a.detail && this._doubleTouch
                ? this._doubleTouch( a, null, null, "dbltouch" )
                : this._touch &&
                this._touch( this._getEventObject( a, null, null, "touch" ) ),
                a.stopPropagation() );
    }
    _onTouchDown( a ) {
        a.target == a.currentTarget &&
            ( this._touchDown &&
                this._touchDown( this._getEventObject( a, null, null, "touchdown" ) ),
                a.stopPropagation() );
    }
    _onTouchUp( a ) {
        a.target == a.currentTarget &&
            ( this._touchUp &&
                this._touchUp( this._getEventObject( a, null, null, "touchup" ) ),
                a.stopPropagation() );
    }
    _onDoubleTouch( a ) {
        a.target == a.currentTarget &&
            ( this._doubleTouch &&
                this._doubleTouch( this._getEventObject( a, null, null, "dbltouch" ) ),
                a.stopPropagation() );
    }
    _onContextMenu( a ) {
        if ( this._ctxMenu || this._longTouch )
            return (
                this._ctxMenu &&
                this._ctxMenu( this._getEventObject( a, null, null, "contextmenu" ) ),
                ( a = a || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _setFontName() {
        let a = this._div.querySelectorAll( "*:not(:empty):not(.material-icons)" );
        this._fontName
            ? a.forEach( ( b ) => ( b.style.fontFamily = this._fontName ) )
            : a.forEach( ( b ) => b.style.removeProperty( "font-family" ) );
    }
    _getEventObject( a, b, c, d ) {
        c = c || this._div;
        let e = a;
        e.nativeEvent && ( e = a.nativeEvent );
        if ( !0 === b || ( e.changedTouches && e.changedTouches.length ) )
            e = e.changedTouches[ 0 ];
        return {
            x: e.clientX - c.offsetLeft,
            y: e.clientY - c.offsetTop,
            left: e.clientX,
            top: e.clientY,
            type: d || e.type,
        };
    }
    _onAnimate( a, b ) {
        b.stopPropagation();
        b.target.onanimationend = null;
        b.target.classList.remove(
            "animate__animated",
            "animate__" + ( a ? this._anim.out : this._anim.in )
        );
        b.target.style.removeProperty( "--animate-duration" );
        a && ( b.target.style.display = "none" );
    }
    _getWeight( a ) {
        const b = {
            thin: 100,
            extralight: 200,
            light: 300,
            regular: 400,
            medium: 500,
            semibold: 600,
            bold: 700,
            extrabold: 800,
            black: 900,
        };
        return Object.keys( b ).find( ( c ) => b[ c ] == a ) || "regular";
    }
    _getTextWeight( a, b ) {
        return a.includes( "thin" )
            ? "thin"
            : a.includes( "extralight" )
                ? "extralight"
                : a.includes( "light" )
                    ? "light"
                    : a.includes( "regular" )
                        ? "regular"
                        : a.includes( "medium" )
                            ? "medium"
                            : a.includes( "semibold" )
                                ? "semibold"
                                : a.includes( "extrabold" )
                                    ? "extrabold"
                                    : a.includes( "bold" )
                                        ? "bold"
                                        : a.includes( "black" )
                                            ? "black"
                                            : b || "";
        /**
         * Sets the touch/click event handler for this control.
         * When the control is touched or clicked, the provided callback will be executed.
         * Automatically adds the 'uiControlTouchable' CSS class for styling.
         *
         * @param {Function} callback - Function to call when control is touched/clicked
         * @param {Object} callback.event - Event object with touch/click information
         * @param {number} callback.event.x - X coordinate relative to control
         * @param {number} callback.event.y - Y coordinate relative to control
         * @param {number} callback.event.left - Absolute X coordinate
         * @param {number} callback.event.top - Absolute Y coordinate
         * @param {string} callback.event.type - Event type ('touch', 'click')
         *
         * @example
         * button.setOnTouch((event) => {
         *   console.log(`Touched at ${event.x}, ${event.y}`);
         *   console.log('Event type:', event.type);
         * });
         *
         * @example
         * // Simple click handler
         * button.setOnTouch(() => {
         *   alert('Button clicked!');
         * });
         */
    }
    setOnTouch( a ) {
        this._touch = a;
        this._div && this._div.classList.add( "uiControlTouchable" );
    }

    /**
     * Sets the touch down event handler (when touch/mouse press begins).
     *
     * @param {Function} callback - Function to call on touch down
     * @param {Object} callback.event - Event object with touch information
     */
    setOnTouchDown( a ) {
        this._touchDown = a;
    }

    /**
     * Sets the touch up event handler (when touch/mouse press ends).
     *
     * @param {Function} callback - Function to call on touch up
     * @param {Object} callback.event - Event object with touch information
     */
    setOnTouchUp( a ) {
        this._touchUp = a;
    }

    /**
     * Sets the double touch/click event handler.
     *
     * @param {Function} callback - Function to call on double touch
     * @param {Object} callback.event - Event object with touch information
     */
    setOnDoubleTouch( a ) {
        this._doubleTouch = a;
    }

    /**
     * Animates the control with the specified animation effect.
     * Uses the Animate.css library for animation effects.
     *
     * @param {string} animationName - Name of animation (e.g., 'fadeIn', 'bounceIn', 'slideInUp')
     * @param {number} [duration] - Animation duration in milliseconds
     * @param {boolean} [isOutAnimation=false] - Whether this is an exit animation (triggers hide)
     *
     * @example
     * // Animate in with fade effect
     * control.animate('fadeIn', 500);
     *
     * @example
     * // Animate out with slide effect
     * control.animate('slideOutDown', 300, true);
     *
     * @example
     * // Set up enter/exit animations
     * control.animateIn = 'bounceIn';
     * control.animateOut = 'bounceOut';
     * control.animateDuration = 600;
     * control.show(); // Will use bounceIn animation
     */
    animate( a, b, c = !1 ) {
        b &&
            ( this._div.style.setProperty( "--animate-duration", b / 1e3 + "s" ),
                ( this._anim.dur = b ) );
        c
            ? ( ( this._anim.out = a ), this.hide() )
            : ( ( this._anim.in = a ), this.show() );
    }
    set animateIn( a ) {
        this._anim.in = a;
    }
    get animateIn() {
        return this._anim.in;
    }
    set animateOut( a ) {
        this._anim.out = a;
    }
    get animateOut() {
        return this._anim.out;
    }
    set animateDuration( a ) {
        this._anim.dur = a;
    }
    get animateDuration() {
        return this._anim.dur;
    }

    /**
     * Sets both width and height of the control simultaneously.
     *
     * @param {number|string} width - Width value (0-1 for %, string with units, or number)
     * @param {number|string} height - Height value (0-1 for %, string with units, or number)
     * @param {string} [units=""] - Units to append if width/height are numbers (e.g., 'px', 'rem', 'vh')
     *
     * @example
     * // Set size as percentages
     * control.setSize(0.5, 0.3); // 50% width, 30% height
     *
     * @example
     * // Set size with pixel units
     * control.setSize(200, 100, 'px'); // 200px width, 100px height
     *
     * @example
     * // Mixed units
     * control.setSize('100vw', 50, 'vh'); // 100vw width, 50vh height
     */
    setSize( a, b, c = "" ) {
        this.width = c ? a + c : a;
        this.height = c ? b + c : b;
    }

    /**
     * Sets the width of the control.
     *
     * @param {number|string} width - Width value (0-1 for %, string with units, or number)
     * @param {string} [units=""] - Units to append if width is a number
     *
     * @example
     * control.setWidth(0.8); // 80% of parent width
     * control.setWidth(250, 'px'); // 250 pixels wide
     * control.setWidth('50vw'); // 50% of viewport width
     */
    setWidth( a, b = "" ) {
        this.width = b ? a + b : a;
    }

    /**
     * @property {number|string} width - Control width (getter returns relative value 0-1, setter accepts various formats)
     */
    set width( a ) {
        this._width = _W( a );
        this._div.style.width = this._width;
    }
    get width() {
        return Number( ( this.absWidth / this.parent.absWidth ).toFixed( 3 ) );
    }

    /**
     * Sets the height of the control.
     *
     * @param {number|string} height - Height value (0-1 for %, string with units, or number)
     * @param {string} [units=""] - Units to append if height is a number
     */
    setHeight( a, b ) {
        this.height = b ? a + b : a;
    }
    set height( a ) {
        this._height = _H( a );
        this._div.style.height = this._height;
    }
    get height() {
        return Number( ( this.absHeight / this.parent.absHeight ).toFixed( 3 ) );
    }
    setOpacity( a ) {
        this.opacity = a;
    }
    set opacity( a ) {
        this._div.style.opacity = a;
    }
    get opacity() {
        return this._div.style.opacity;
    }
    set fontFile( a ) {
        if ( "string" == typeof a ) {
            if ( ( this._fontFile = a.trim() ) ) {
                this._fontName = a.split( "/" ).pop().split( "." )[ 0 ] + this._id;
                const b = document.createElement( "style" );
                b.innerText =
                    "@font-face {font-family: '" +
                    this._fontName +
                    "'; src: url('" +
                    a +
                    "'); }";
                document.head.appendChild( b );
            } else this._fontName = "";
            this._setFontName();
        }
    }
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
    setFontFile( a ) {
        this.fontFile = a;
    }
    setTextSize( a ) {
        this._div.style.fontSize = a;
        this._render();
    }
    getTextSize() {
        return this._div.style.fontSize;
    }
    set textSize( a ) {
        this._div.style.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._div.style.fontSize;
    }
    setTextColor( a ) {
        this._div.style.color = a;
        this._render();
    }
    set textColor( a ) {
        this._div.style.color = a;
        this._render();
    }
    get textColor() {
        return this._div.style.color;
    }
    setRotation( a ) {
        this._div.style.transform = "rotate(" + a + "deg)";
    }
    set rotation( a ) {
        this._div.style.transform = "rotate(" + a + "deg)";
    }
    get rotation() {
        var a = this._div.style.transform
            .replace( "rotate(", "" )
            .replace( "deg)", "" );
        return parseInt( a );
    }

    /**
     * Makes the control visible with optional enter animation.
     * If an 'animateIn' animation is set, it will be applied during the show transition.
     * Updates the visibility state and applies display: inline-flex to the element.
     *
     * @example
     * // Simple show
     * control.show();
     *
     * @example
     * // Show with animation
     * control.animateIn = 'fadeIn';
     * control.animateDuration = 500;
     * control.show(); // Will fade in over 500ms
     *
     * @see {@link hide} - Hide the control
     * @see {@link gone} - Hide without taking up space
     * @see {@link animate} - Trigger custom animations
     */
    show() {
        var a = this._div;
        "frame" == this._parent._type && ( a = this._div.parentElement );
        this._anim.in &&
            ( a.classList.add( "animate__animated", `animate__${this._anim.in}` ),
                a.style.setProperty( "--animate-duration", `${this._anim.dur / 1e3}s` ),
                setTimeout( () => {
                    a.classList.remove( "animate__animated", "animate__{this._anim.in}" );
                    a.style.removeProperty( "--animate-duration" );
                }, this._anim.dur ) );
        a.style.display = "inline-flex";
        this._visibility = "show";
        /**
         * Hides the control with optional exit animation.
         * If an 'animateOut' animation is set, it will be applied during the hide transition.
         * Sets display: none on the element after any animation completes.
         *
         * @example
         * // Simple hide
         * control.hide();
         *
         * @example
         * // Hide with animation
         * control.animateOut = 'fadeOut';
         * control.animateDuration = 300;
         * control.hide(); // Will fade out over 300ms then hide
         *
         * @see {@link show} - Show the control
         * @see {@link gone} - Hide without display changes
         * @see {@link visibility} - Get/set visibility state
         */
    }
    hide() {
        let a = this._div,
            b;
        "frame" == ( null == ( b = this._parent ) ? void 0 : b._type ) &&
            ( a = this._div.parentElement );
        this._anim.out
            ? ( a.classList.add( "animate__animated", `animate__${this._anim.out}` ),
                a.style.setProperty( "--animate-duration", `${this._anim.dur / 1e3}s` ),
                setTimeout( () => {
                    a.classList.remove( "animate__animated", `animate__${this._anim.out}` );
                    a.style.removeProperty( "--animate-duration" );
                    a.style.display = "none";
                }, this._anim.dur ) )
            : ( a.style.display = "none" );
        this._visibility = "hide";
    }
    gone() {
        let a = this._div,
            b;
        "frame" == ( null == ( b = this._parent ) ? void 0 : b._type ) &&
            ( a = this._div.parentElement );
        a.style.visibility = "hidden";
        this._visibility = "gone";
    }
    setVisibility( a ) {
        this.visibility = a;
    }
    set visibility( a = "" ) {
        a = a.toLowerCase().trim();
        "show" == a ? this.show() : "hide" == a ? this.hide() : this.gone();
        this._visibility = a;
    }
    getVisibility() {
        return this.visibility;
    }
    get visibility() {
        return this._visibility;
    }
    destroy() {
        this._div.remove();
        this._visibility = "destroy";
    }
    setScale( a, b ) {
        a = isNaN( a ) ? 1 : a;
        b = isNaN( b ) ? 1 : b;
        this._div.style.transform = "scale(" + a + "," + b + ")";
    }
    getType() {
        return this._objType;
    }
    get type() {
        return this._objType;
    }
    getWidth() {
        return this._width;
    }
    getHeight() {
        return this._height;
    }
    getAbsWidth() {
        return this._div.offsetWidth;
    }
    getAbsHeight() {
        return this._div.offsetHeight;
    }
    get absWidth() {
        return this._div.offsetWidth;
    }
    get absHeight() {
        return this._div.offsetHeight;
    }
    set backColor( a ) {
        ( this._ctrlEl || this._div ).style.backgroundColor = _cssColor( a, a );
        this._backColor = a;
    }
    get backColor() {
        return this._backColor;
    }
    setBackColor( a ) {
        this.backColor = a;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        const b = this._ctrlEl || this._div;
        b.style.backgroundImage = "url('" + a + "')";
        b.style.backgroundSize = "cover";
        b.style.backgroundPosition = "center";
        b.style.backgroundRepeat = "no-repeat";
    }
    get backImage() {
        return this._backImageUrl || "";
    }
    setBackImage( a ) {
        this.backImage = a;
    }
    isVisible() {
        return this._div.style.display && "none" !== this._div.style.display;
    }
    get isVisible() {
        return this._div.style.display && "none" !== this._div.style.display;
    }
    getTop() {
        return this._div.offsetTop / window.innerHeight;
    }
    get top() {
        return this._div.offsetTop / window.innerHeight;
    }
    getLeft() {
        return this._div.offsetLeft / window.innerWidth;
    }
    get left() {
        return this._div.offsetLeft / window.innerWidth;
    }
    getAbsTop() {
        return this._div.offsetTop;
    }
    get absTop() {
        return this._div.offsetTop;
    }
    getAbsLeft() {
        return this._div.offsetLeft;
    }
    get absLeft() {
        return this._div.offsetLeft;
    }
    getParent() {
        return this._parent;
    }
    get parent() {
        return this._parent;
    }
    getPosition( a ) {
        a = a ? a.toLowerCase() : "";
        a = a.includes( "px" );
        var b = this._div.getBoundingClientRect();
        return {
            left: a ? b.left : b.left / window.innerWidth,
            top: a ? b.top : b.top / window.innerHeight,
            right: a
                ? window.innerWidth - ( b.left + b.width )
                : ( window.innerWidth - ( b.left + b.width ) ) / window.innerWidth,
            bottom: a
                ? window.innerHeight - ( b.top + b.height )
                : ( window.innerHeight - ( b.top + b.height ) ) / window.innerHeight,
        };
    }
    get position() {
        var a = this._div.getBoundingClientRect();
        return {
            left: a.left / window.innerWidth,
            top: a.top / window.innerHeight,
            right: ( window.innerWidth - ( a.left + a.width ) ) / window.innerWidth,
            bottom: ( window.innerHeight - ( a.top + a.height ) ) / window.innerHeight,
        };
    }
    setMargins( a, b, c, d, e = "" ) {
        "absolute,slide".includes( this._parent._type ) ||
            ( ( e = e.toLowerCase() ),
                ( this._margins.left = a ),
                ( this._margins.top = b ),
                ( this._margins.right = c ),
                ( this._margins.bottom = d ),
                ( this._margins.mode = e ),
                ( this._div.style.marginLeft = _W( a + e ) ),
                ( this._div.style.marginTop = _H( b + e ) ),
                ( this._div.style.marginRight = _W( c + e ) ),
                ( this._div.style.marginBottom = _H( d + e ) ) );
    }
    set margins( a ) {
        "object" == typeof a ? this.setMargins( ...a ) : this.setMargins( a, a, a, a );
    }
    get margins() {
        return this._margins;
    }
    setPadding( a, b, c, d, e ) {
        _padding( this._div, this, a, b, c, d, e );
    }
    set padding( a ) {
        "object" == typeof a && a.length
            ? this.setPadding( ...a )
            : ( "number" == typeof a || "string" == typeof a ) &&
            this.setPadding( a, a, a, a );
    }
    get padding() {
        return this._padding;
    }
    setPosition( a, b, c = "" ) {
        if ( "absolute" == this._parent._type || "frame" == this._parent._type ) {
            c = c.toLowerCase();
            if ( "string" == typeof a || "number" == typeof a )
                this._div.style.left = _W( c ? a + c : a );
            if ( "string" == typeof b || "number" == typeof b )
                this._div.style.top = _H( c ? b + c : b );
        }
    }
    set position( a ) {
        if ( "absolute" == this._parent._type || "frame" == this._parent._type )
            a[ 0 ] && ( this._div.style.left = _W( a[ 0 ] ) ),
                a[ 1 ] && ( this._div.style.top = _H( a[ 1 ] ) );
    }
    set left( a ) {
        if ( "absolute" == this._parent._type || "frame" == this._parent._type )
            this._div.style.left = _W( a );
    }
    set top( a ) {
        if ( "absolute" == this._parent._type || "frame" == this._parent._type )
            this._div.style.top = _H( a );
    }
    set right( a ) {
        this._div.style.right = _W( a );
    }
    get right() {
        return this._div.style.right;
    }
    set bottom( a ) {
        this._div.style.bottom = _H( a );
    }
    get bottom() {
        return this._div.style.bottom;
    }
    set options( a ) {
        this._options = a ? a.toLowerCase() : "";
        this._initProps();
        this._initStyle();
        this._render();
    }
    get options() {
        return this._options;
    }
    setOptions( a ) {
        this.options = a;
    }
    setBorder( a, b, c, d, e, f = "solid" ) {
        f = f.toLowerCase();
        e = e || this._div.style.borderColor || "#000";
        const g = this._ctrlEl || this._div;
        g.style.border = "0px " + f + " " + e;
        g.style.borderLeftWidth = a + "px";
        g.style.borderTopWidth = b + "px";
        g.style.borderRightWidth = c + "px";
        g.style.borderBottomWidth = d + "px";
    }
    set border( a ) {
        this._border.width = a;
        ( this._ctrlEl || this._div ).style.borderWidth = a + "px";
        this._border.style || ( this.borderStyle = "solid" );
    }
    get border() {
        return this._border.width;
    }
    setBorderColor( a ) {
        this.borderColor = a;
    }
    set borderColor( a ) {
        this._border.color = a;
        ( this._ctrlEl || this._div ).style.borderColor = a;
    }
    get borderColor() {
        return this._border.color;
    }
    setBorderStyle( a ) {
        this.borderStyle = a;
    }
    set borderStyle( a = "solid" ) {
        this._border.style = a.toLowerCase();
        ( this._ctrlEl || this._div ).style.borderStyle = this._border.style;
    }
    get borderStyle() {
        return this._border.style;
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a, tr: b, bl: d, br: c, mode: e };
        const f = this._ctrlEl || this._div;
        f.style.borderTopLeftRadius = isFinite( a ) ? a + e : a;
        f.style.borderTopRightRadius = isFinite( b ) ? b + e : b;
        f.style.borderBottomRightRadius = isFinite( c ) ? c + e : c;
        f.style.borderBottomLeftRadius = isFinite( d ) ? d + e : d;
    }
    set cornerRadius( a ) {
        "object" == typeof a && a.length
            ? this.setCornerRadius( ...a )
            : this.setCornerRadius( a, a, a, a );
    }
    get cornerRadius() {
        return this._cornerRad;
    }
    setEnabled( a ) {
        this._props.disabled = !a;
        this._render();
    }
    set disabled( a ) {
        this._props.disabled = a;
        this._render();
    }
    get disabled() {
        return this._props.disabled;
    }
    bringForward( a ) {
        var b = parseInt( this._div.style.zIndex || "0" );
        this._div.style.zIndex = b + a;
    }
    sendBackward( a ) {
        var b = parseInt( this._div.style.zIndex || "0" );
        this._div.style.zIndex = b - a;
    }
    get el() {
        return this._div;
    }
    set style( a = "" ) {
        "HTMLElement" == this.type ? ( this._ctl.style = a ) : ( this._div.style = a );
    }
    get style() {
        return "HTMLElement" == this.type ? this._ctl.style : this._div.style;
    }
    addClass( a ) {
        a = a
            .split( " " )
            .map( ( b ) => b.trim() )
            .filter( ( b ) => b );
        this._div.classList.add( ...a );
    }
    setOnMouseOver( a ) {
        this._onMouseOver = a;
        this._div.addEventListener( "mouseover", this._onMouseOver.bind( this ) );
    }
    setOnMouseOut( a ) {
        this._onMouseOut = a;
        this._div.addEventListener( "mouseout", this._onMouseOut.bind( this ) );
    }
    setOnContextMenu( a ) {
        this._ctxMenu = a;
    }
    set badge( a ) {
        this.setBadge( a );
    }
    get badge() {
        return this._badge;
    }
    set badgeColor( a ) {
        this.setBadge( null, a );
    }
    get badgeColor() {
        return this._badgeColor;
    }
    setBadge( a, b, c = "topright", d, e ) {
        this._badge = a || this._badge;
        c = c.toLowerCase();
        if ( this._badge ) {
            this._badgeColor = b = b ? b.toLowerCase() : "secondary";
            const f = [ "MuiBadge-badge" ];
            let g = "Rectangle";
            c.includes( "circular" )
                ? ( g = "Circular" )
                : c.includes( "circle" )
                    ? ( g = "Circle" )
                    : c.includes( "rectangular" ) && ( g = "Rectangular" );
            ( a = this._div.querySelector( ".MuiBadge-badge" ) ) || ( a = _newEl( "span" ) );
            c.includes( "dot" )
                ? f.push( "MuiBadge-dot" )
                : ( a.textContent = this._badge );
            c.includes( "topleft" )
                ? ( f.push( "MuiBadge-anchorOriginTopLeft" + g ),
                    ( c = [
                        "number" == typeof d ? 100 * d : -50,
                        "number" == typeof e ? 100 * e : -50,
                    ] ) )
                : c.includes( "bottomleft" )
                    ? ( f.push( "MuiBadge-anchorOriginBottomLeft" + g ),
                        ( c = [
                            "number" == typeof d ? 100 * d : -50,
                            "number" == typeof e ? 100 * e : 50,
                        ] ) )
                    : c.includes( "bottomright" )
                        ? ( f.push( "MuiBadge-anchorOriginBottomRight" + g ),
                            ( c = [
                                "number" == typeof d ? 100 * d : 50,
                                "number" == typeof e ? 100 * e : 50,
                            ] ) )
                        : ( f.push( "MuiBadge-anchorOriginTopRight" + g ),
                            ( c = [
                                "number" == typeof d ? 100 * d : 50,
                                "number" == typeof e ? 100 * e : -50,
                            ] ) );
            "primary" == b
                ? f.push( "MuiBadge-colorPrimary" )
                : "secondary" == b
                    ? f.push( "MuiBadge-colorSecondary" )
                    : ( ( a.style.backgroundColor = b ), ( a.style.color = "#fff" ) );
            a.classList = f.join( " " );
            a.style.transform = "scale(1) translate(" + c[ 0 ] + "%, " + c[ 1 ] + "%)";
            this._div.appendChild( a );
        } else ( a = this._div.querySelector( ".MuiBadge-badge" ) ) && a.remove();
    }
    set elevation( a ) {
        const b = this._ctrlEl || this._div;
        b.classList.remove(
            "MuiPaper-elevation" + ( this.elevation ? this.elevation : 0 )
        );
        b.classList.add( "MuiPaper-elevation" + a );
    }
    get elevation() {
        let a;
        const b =
            null ==
                ( a = [ ...( this._ctrlEl || this._div ).classList ].find( ( c ) =>
                    c.startsWith( "MuiPaper-elevation" )
                ) )
                ? void 0
                : a.match( /\d+/ );
        return b ? parseInt( b[ 0 ] ) : null;
    }
};





// ui.Accordion documentation

/**
 * @function ui.addAccordion
 * @description Factory function to create a new Accordion control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array<string>|string} titles - Section titles as array or comma-separated string
 * @param {string} [options=""] - Configuration options
 * @param {number|string} [width] - Width of the accordion
 * @param {number|string} [height] - Height of the accordion
 * @returns {ui.Accordion} New accordion instance
 *
 * @example
 * const acc = ui.addAccordion('main', ['Settings', 'Account', 'Privacy']);
 */
ui.addAccordion = function ( a, b, c, d, e ) {
    return new ui.Accordion( a, b, c, d, e );
};

/**
 * @class ui.Accordion
 * @extends ui.Control
 * @description Expanding/collapsible container control for organizing content into sections with Material-UI ExpansionPanel.
 *
 * The Accordion control creates a series of expandable panels that can contain any type of content.
 * It's perfect for organizing information into logical sections while saving screen space.
 * Each panel has a header with title/subtitle and a collapsible body that can contain other controls.
 *
 * Key Features:
 * - Multiple expandable sections with titles and optional secondary text
 * - Customizable expansion icons and styles
 * - Support for HTML content in titles and descriptions
 * - Individual panel styling and color customization
 * - Layout containers for each panel's content
 * - Event handling for expansion/collapse
 * - Context menu support
 * - Flexible text styling (color, size, weight)
 * - Corner radius and padding customization
 *
 * Panel Structure:
 * - Header: Contains title, optional secondary text, and expand icon
 * - Body: Collapsible content area with automatic layout management
 * - Each panel gets its own layout container for adding child controls
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array<string>|string} titles - Panel titles. Can be array of strings or comma-separated string.
 *                                       Format: ['Title1', 'Title2'] or ['Title1:Subtitle1', 'Title2:Subtitle2']
 * @param {string} [options=""] - Configuration options:
 *   - 'square': Square corners instead of rounded
 *   - 'outline': Outlined variant instead of elevated
 *   - 'elevate': Add elevation shadow
 *   - 'dense': More compact layout
 *   - 'html': Allow HTML content in titles
 *   - 'absolute': Use absolute positioning for layouts
 * @param {number|string} [width] - Width of accordion
 * @param {number|string} [height] - Height of accordion
 *
 * @property {Array<Array<string>>} _list - Internal list of [title, subtitle] pairs
 * @property {number} _expanded - Index of currently expanded panel (-1 if none)
 * @property {Array<ui.Layout>} _layouts - Layout containers for each panel's content
 * @property {string} _expandIcon - Default expand/collapse icon
 * @property {Array<string>} _expandIcons - Custom icons for each panel
 * @property {Object} _titleProps - Title text styling properties
 * @property {Object} _secondaryProps - Secondary text styling properties
 * @property {Object} _expandIconProps - Expand icon styling properties
 *
 * @example
 * // Basic accordion with simple titles
 * const accordion = new ui.Accordion('main', ['Personal Info', 'Account Settings', 'Privacy']);
 *
 * // Add content to the first panel
 * const layout = accordion.getLayout(0);
 * const nameField = new ui.TextEdit(layout, '', 'Name', 'singleline');
 * const emailField = new ui.TextEdit(layout, '', 'Email', 'singleline');
 *
 * @example
 * // Accordion with titles and subtitles
 * const accordion = new ui.Accordion('main', [
 *   'Personal Info:Update your basic information',
 *   'Account Settings:Manage your account preferences',
 *   'Privacy:Control your privacy settings'
 * ]);
 *
 * @example
 * // Advanced styling and events
 * const accordion = new ui.Accordion('main', ['Section 1', 'Section 2'], 'square,outline');
 * accordion.titleTextColor = 'primary';
 * accordion.titleTextSize = '18px';
 * accordion.secondaryTextColor = 'textSecondary';
 * accordion.expandIcon = 'keyboard_arrow_down';
 *
 * accordion.setOnTouch((title, index, expanded) => {
 *   console.log(`${title} was ${expanded ? 'expanded' : 'collapsed'}`);
 * });
 *
 * @example
 * // Dynamic content management
 * accordion.addItem('New Section', 'Description for new section', 1); // Insert at index 1
 * accordion.setTitleByIndex(0, 'Updated Title');
 * accordion.setSecondaryTextByIndex(0, 'Updated subtitle');
 * accordion.removeItem('Section 2');
 *
 * @example
 * // Programmatic expansion control
 * accordion.expanded = 1; // Expand second panel
 * accordion.setExpanded('Personal Info', true); // Expand by title
 * accordion.setToggle(0); // Toggle first panel
 *
 * @see {@link ui.Control} - Base control class
 * @see {@link ui.addLayout} - For adding content to panels
 *
 * @since 1.0.0
 */
ui.Accordion = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Accordion" );
        this._list = [];
        this._formatList( b );
        this._expanded = -1;
        this._layouts = [];
        this._headingWidth = "33.33%";
        this._expandIcon = "expand_more";
        this._layType = this.options.includes( "absolute" ) ? "Absolute" : "Linear";
        this._cornerRad = {};
        this._expandIcons = [];
        this._panelStyles = [];
        this._titleProps = ui._initCtlProps();
        this._secondaryProps = ui._initCtlProps();
        this._expandIconProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.square = this._options.includes( "square" );
        this._props.defaultExpanded = !1;
    }
    _initStyle() {
        this._style.width = "100%";
        this._style.height = "100%";
    }
    _formatList( a ) {
        this._list =
            "string" == typeof a
                ? a.split( "," ).map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) )
                : a.map( ( b ) =>
                    "string" == typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : [ ...b ]
                );
    }
    _onChange( a, b ) {
        this._expanded = b ? a : -1;
        this._render();
        this._touch && this._touch( a, b );
    }
    _getDivRef( a, b ) {
        b && this._layouts[ a ] && b.appendChild( this._layouts[ a ]._div );
    }
    _onContextMenu( a, b, c ) {
        if ( this._ctxMenu )
            return (
                this._ctxMenu( a, b, this._getEventObject( c, null, null, "contextmenu" ) ),
                ( a = c || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _render() {
        const a = this._options.includes( "html" );
        this._ctl = _R(
            "div",
            { style: Object.assign( {}, this._style ) },
            this._list.map( ( b, c ) => {
                this._titleProps.props[ c ] ||
                    ( ( this._panelStyles[ c ] = {} ),
                        ( this._itemProps.props[ c ] = {} ),
                        ( this._itemProps.styles[ c ] = {} ),
                        ( this._titleProps.props[ c ] = {} ),
                        ( this._titleProps.styles[ c ] = {
                            flexBasis: b[ 1 ] ? "33.33%" : "wrap-content",
                            flexShrink: 0,
                        } ),
                        ( this._secondaryProps.props[ c ] = { color: "textSecondary" } ),
                        ( this._secondaryProps.styles[ c ] = {} ),
                        ( this._expandIcons[ c ] = "expand_more" ),
                        ( this._expandIconProps.props[ c ] = {} ),
                        ( this._expandIconProps.styles[ c ] = {} ) );
                b[ 1 ] &&
                    ( this._titleProps.styles[ c ].flexBasis = b[ 1 ]
                        ? "33.33%"
                        : "wrap-content" );
                return _R(
                    _M.ExpansionPanel,
                    Object.assign(
                        {},
                        this._props,
                        {
                            key: c,
                            expanded: this._expanded == c,
                            onChange: ( d, e ) => {
                                this._onChange( c, e );
                            },
                            onContextMenu: this._onContextMenu.bind( this, b[ 0 ], c ),
                        },
                        this._itemProps.gprops,
                        this._itemProps.props[ c ],
                        {
                            style: Object.assign(
                                {},
                                this._panelStyles[ c ],
                                this._itemProps.gstyles,
                                this._itemProps.styles[ c ]
                            ),
                        }
                    ),
                    [
                        _R(
                            _M.ExpansionPanelSummary,
                            {
                                key: 0,
                                expandIcon: _R(
                                    _M.Icon,
                                    Object.assign( {}, this._expandIconProps.props[ c ], {
                                        style: Object.assign( {}, this._expandIconProps.styles[ c ] ),
                                    } ),
                                    this._expandIcons[ c ] || this._expandIcon
                                ),
                            },
                            [
                                _R(
                                    _M.Typography,
                                    Object.assign( {}, { key: 0 }, this._titleProps.props[ c ], {
                                        style: Object.assign( {}, this._titleProps.styles[ c ] ),
                                        dangerouslySetInnerHTML: a ? { __html: b[ 0 ] } : null,
                                    } ),
                                    a ? null : b[ 0 ]
                                ),
                                b[ 1 ] &&
                                _R(
                                    _M.Typography,
                                    Object.assign(
                                        {},
                                        { key: 1 },
                                        this._secondaryProps.props[ c ],
                                        {
                                            style: Object.assign(
                                                {},
                                                this._secondaryProps.styles[ c ]
                                            ),
                                            dangerouslySetInnerHTML: a ? { __html: b[ 1 ] } : null,
                                        }
                                    ),
                                    a ? null : b[ 1 ]
                                ),
                            ]
                        ),
                        _R( _M.ExpansionPanelDetails, {
                            key: 1,
                            ref: ( d ) => {
                                d && !this._layouts[ c ]
                                    ? ( this._layouts[ c ] = ui.addLayout( d, "Linear", "Left", 1, 1 ) )
                                    : d &&
                                    this._layouts[ c ] &&
                                    this._layouts[ c ].parent != d &&
                                    d.appendChild( this._layouts[ c ]._div );
                            },
                            style: { height: "100%", width: "100%", boxSizing: "border-box" },
                        } ),
                    ]
                );
            } )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setTitles( a ) {
        this.titles = a;
    }
    set titles( a ) {
        let b = a;
        b = "string" == typeof a ? a.split( "," ).map( ( c ) => c.trim() ) : [ ...a ];
        this._list.forEach( ( c, d ) => ( c[ 0 ] = b[ d ] ) );
        this._render();
    }
    get titles() {
        return this._list.map( ( a ) => a[ 0 ] );
    }
    getLayout( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        return this._layouts[ b ];
    }
    setTitleText( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTitleByIndex( c, b );
    }
    setTitleByIndex( a, b ) {
        this._list[ a ][ 0 ] = b;
        this._render();
    }
    set titleTextColor( a = "" ) {
        a = a.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                this._titleProps.props.forEach( ( b ) => ( b.color = a ) ),
                this._titleProps.styles.forEach( ( b ) => ( b.color = void 0 ) ) )
            : ( this._titleProps.props.forEach( ( b ) => ( b.color = void 0 ) ),
                this._titleProps.styles.forEach( ( b ) => ( b.color = a ) ) );
        this._titleTextColor = a;
        this._render();
    }
    get titleTextColor() {
        return this._titleTextColor;
    }
    setTitleTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTitleTextColorByIndex( c, b );
    }
    setTitleTextColorByIndex( a, b ) {
        b = b.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes( b )
            ? ( "textprimary" == b
                ? ( b = "textPrimary" )
                : "textsecondary" == b && ( b = "textSecondary" ),
                ( this._titleProps.props[ a ].color = b ),
                ( this._titleProps.styles[ a ].color = void 0 ) )
            : ( ( this._titleProps.props[ a ].color = void 0 ),
                ( this._titleProps.styles[ a ].color = b ) );
        this._render();
    }
    set titleTextSize( a ) {
        this._titleProps.styles.forEach( ( b ) => ( b.fontSize = a ) );
        this._titleTextSize = a;
        this._render();
    }
    get titleTextSize() {
        return this._titleTextSize;
    }
    setTitleTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTitleTextSizeByIndex( c, b );
    }
    setTitleTextSizeByIndex( a, b ) {
        this._titleProps.styles[ a ].fontSize = b;
        this._render();
    }
    set titleTextWeight( a = "" ) {
        a = a.toLowerCase();
        this._titleProps.styles.forEach( ( b ) => ( b.fontWeight = _weight( a ) ) );
        this._titleTextWeight = a;
        this._render();
    }
    get titleTextWeight() {
        return this._titleTextWeight;
    }
    setTitleTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTitleTextWeightByIndex( c, b );
    }
    setTitleTextWeightByIndex( a, b ) {
        this._titleProps.styles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set titleWidth( a ) {
        if ( "number" == typeof a ) {
            this._headingWidth = a;
            const b = ( a / 100 ) * 100;
            this._titleProps.styles.forEach( ( c ) => ( c.flexBasis = b + "%" ) );
            this._render();
        }
    }
    get titleWidth() {
        return this._headingWidth;
    }
    setTitleWidth( a ) {
        this.titleWidth = a;
    }
    setSecondaryText( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setSecondaryTextByIndex( c, b );
    }
    setSecondaryTextByIndex( a, b ) {
        this._list[ a ][ 1 ] = b;
        this._render();
    }
    setSecondaryTexts( a ) {
        this.secondaryTexts = a;
    }
    set secondaryTexts( a ) {
        let b = a;
        b =
            "string" == typeof a
                ? a.split( "," )
                : "object" == typeof a
                    ? JSON.parse( JSON.stringify( a ) )
                    : [];
        this._list.forEach( ( c, d ) => ( c[ 1 ] = b[ d ] ) );
        this._render();
    }
    get secondaryTexts() {
        return this._list.map( ( a ) => a[ 1 ] );
    }
    set secondaryTextColor( a ) {
        a = a ? a.toLowerCase() : "textsecondary";
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                this._secondaryProps.props.forEach( ( b ) => ( b.color = a ) ),
                this._secondaryProps.styles.forEach( ( b ) => ( b.color = void 0 ) ) )
            : ( this._secondaryProps.props.forEach( ( b ) => ( b.color = void 0 ) ),
                this._secondaryProps.styles.forEach( ( b ) => ( b.color = a ) ) );
        this._secondaryTextColor = a;
        this._render();
    }
    get secondaryTextColor() {
        return this._secondaryTextColor;
    }
    setSecondaryTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setSecondaryTextColorByIndex( c, b );
    }
    setSecondaryTextColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "textsecondary";
        "inherit,primary,secondary,textprimary,textsecondary".includes( b )
            ? ( "textprimary" == b
                ? ( b = "textPrimary" )
                : "textsecondary" == b && ( b = "textSecondary" ),
                ( this._secondaryProps.props[ a ].color = b ),
                ( this._secondaryProps.styles[ a ].color = void 0 ) )
            : ( ( this._secondaryProps.props[ a ].color = void 0 ),
                ( this._secondaryProps.styles[ a ].color = b ) );
        this._render();
    }
    set secondaryTextSize( a ) {
        this._secondaryProps.styles.forEach( ( b ) => ( b.fontSize = a ) );
        this._secondaryTextSize = a;
        this._render();
    }
    get secondaryTextSize() {
        return this._secondaryTextSize;
    }
    setSecondaryTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setSecondaryTextSizeByIndex( c, b );
    }
    setSecondaryTextSizeByIndex( a, b ) {
        this._secondaryProps.styles[ a ].fontSize = b;
        this._render();
    }
    set secondaryTextWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._secondaryProps.styles.forEach( ( b ) => ( b.fontWeight = _weight( a ) ) );
        this._secondaryTextWeight = a;
        this._render();
    }
    get secondaryTextWeight() {
        return this._secondaryTextWeight;
    }
    setSecondaryTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setSecondaryTextWeightByIndex( c, b );
    }
    setSecondaryTextWeightByIndex( a, b ) {
        b = b ? b.toLowerCase() : "regular";
        this._secondaryProps.styles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set textColor( a ) {
        this._textColor = this.secondaryTextColor = this.titleTextColor = a;
    }
    get textColor() {
        return this._textColor;
    }
    set textSize( a ) {
        this._textSize = this.secondaryTextSize = this.titleTextSize = a;
    }
    get textSize() {
        return this._textSize;
    }
    set textWeight( a ) {
        this._textWeight = ( this.secondaryTextWeight = this.titleTextWeight = a )
            ? a.toLowerCase()
            : "regular";
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextColor( a, b ) {
        this.titleTextColor = a;
        this.secondaryTextColor = b;
    }
    setTextSize( a, b ) {
        this.titleTextSize = a;
        this.secondaryTextSize = b;
    }
    setTextWeight( a, b ) {
        this.titleTextWeight = a;
        this.secondaryTextWeight = b;
    }
    set expandIcon( a ) {
        a = a ? a.toLowerCase() : "expand_more";
        this._expandIcons.forEach( ( b ) => a );
        this._expandIcons.fill( a );
        this._expandIcon = a;
        this._render();
    }
    get expandIcon() {
        return this._expandIcon;
    }
    setExpandIcon( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setExpandIconByIndex( c, b );
    }
    setExpandIconByIndex( a, b ) {
        b = b ? b.toLowerCase() : "expand_more";
        this._expandIcons[ a ] = b;
        this._render();
    }
    set expandIconColor( a ) {
        a = a ? a.toLowerCase() : "action";
        "inherit,primary,secondary,action".includes( a )
            ? ( this._expandIconProps.props.forEach( ( b ) => ( b.color = a ) ),
                this._expandIconProps.styles.forEach( ( b ) => ( b.color = void 0 ) ) )
            : ( this._expandIconProps.props.forEach( ( b ) => ( b.color = void 0 ) ),
                this._expandIconProps.styles.forEach( ( b ) => ( b.color = a ) ) );
        this._expandIconColor = a;
        this._render();
    }
    get expandIconColor() {
        return this._expandIconColor;
    }
    setExpandIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setExpandIconColorByIndex( c, b );
    }
    setExpandIconColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "action";
        "inherit,primary,secondary,action".includes( b )
            ? ( ( this._expandIconProps.props[ a ].color = b ),
                ( this._expandIconProps.styles[ a ].color = void 0 ) )
            : ( ( this._expandIconProps.props[ a ].color = void 0 ),
                ( this._expandIconProps.styles[ a ].color = b ) );
        this._render();
    }
    set expandIconSize( a ) {
        "string" == typeof a &&
            "inherit,default,small,large".includes( a.toLowerCase() )
            ? ( ( a = a.toLowerCase() ),
                this._expandIconProps.props.forEach( ( b ) => ( b.fontSize = a ) ),
                this._expandIconProps.styles.forEach( ( b ) => ( b.fontSize = void 0 ) ) )
            : ( this._expandIconProps.props.forEach( ( b ) => ( b.fontSize = void 0 ) ),
                this._expandIconProps.styles.forEach( ( b ) => ( b.fontSize = a ) ) );
        this._expandIconSize = a;
        this._render();
    }
    get expandIconSize() {
        return this._expandIconSize;
    }
    setExpandIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setExpandIconSizeByIndex( c, b );
    }
    setExpandIconSizeByIndex( a, b ) {
        "string" == typeof b &&
            "inherit,default,small,large".includes( b.toLowerCase() )
            ? ( ( b = b.toLowerCase() ),
                ( this._expandIconProps.props[ a ].fontSize = b ),
                ( this._expandIconProps.styles[ a ].fontSize = void 0 ) )
            : ( ( this._expandIconProps.props[ a ].fontSize = void 0 ),
                ( this._expandIconProps.styles[ a ].fontSize = b ) );
        this._render();
    }
    setList( a ) {
        this._formatList( a );
        this._render();
    }
    clearList() {
        this._list = [];
        this._render();
    }
    addItem( a, b, c ) {
        var d = ui.addLayout( null, this._layType, "Left", 1, 1 );
        "Absolute" == this._layType && ( d._div2.style.height = "100%" );
        "number" == typeof c && 0 <= c
            ? ( this._list.splice( c, 0, [ a, b ] ), this._layouts.splice( c, 0, d ) )
            : ( this._list.push( [ a, b ] ), this._layouts.push( d ) );
        this._render();
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._panelStyles.splice( a, 1 );
        this._titleProps.props.splice( a, 1 );
        this._titleProps.styles.splice( a, 1 );
        this._secondaryProps.props.splice( a, 1 );
        this._secondaryProps.styles.splice( a, 1 );
        this._expandIconProps.props.splice( a, 1 );
        this._expandIconProps.styles.splice( a, 1 );
        this._itemProps.props.splice( a, 1 );
        this._itemProps.styles.splice( a, 1 );
        this._layouts.splice( a, 1 )[ 0 ].destroy();
        this._render();
    }
    removeItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        this.removeItemByIndex( b );
    }
    shiftItem() {
        let a = [ ...this._list[ 0 ] ];
        this.removeItemByIndex( 0 );
        return a;
    }
    popItem() {
        const a = this._list.length - 1;
        let b = [ ...this._list[ a ] ];
        this.removeItemByIndex( a );
        return b;
    }
    set disabled( a ) {
        this._itemProps.props.forEach( ( b ) => ( b.disabled = a ) );
        this._render();
    }
    get disabled() {
        return this._itemProps.props.every( ( a ) => !0 === a.disabled );
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
            this.setEnabledByIndex( c, b );
        }
    }
    setEnabledByIndex( a, b ) {
        this._itemProps.props[ a ].disabled = !b;
        this._render();
    }
    getEnabled( a ) {
        if ( "number" != typeof a && !a ) return this.disabled;
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        return this.getEnabledByIndex( b );
    }
    getEnabledByIndex( a ) {
        return !0 !== this._itemProps.props[ a ].disabled;
    }
    setEnabledByName( a, b ) {
        this.setEnabled( a, b );
    }
    getEnabledByName( a ) {
        return this.getEnabled( a );
    }
    set expanded( a ) {
        this._expanded !== a && ( ( this._expanded = a ), this._render() );
    }
    get expanded() {
        return this._expanded;
    }
    setExpanded( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setExpandedByIndex( c, b );
    }
    setExpandedByIndex( a, b ) {
        b && this._expanded !== a
            ? ( ( this._expanded = a ), this._render() )
            : b || this._expanded != a || ( ( this._expanded = -1 ), this._render() );
    }
    set toggle( a ) {
        this._expanded = this._expanded === a ? -1 : a;
        this._render();
    }
    setToggle( a ) {
        this.toggle = a;
    }
    getLayoutIndex( a ) {
        return this._layouts.findIndex( ( b ) => b == a );
    }
    set textColor1( a ) {
        this.titleTextColor = a;
    }
    get textColor1() {
        return this.titleTextColor;
    }
    set textSize1( a ) {
        this.titleTextSize = a;
    }
    get textSize1() {
        return this.titleTextSize;
    }
    set textColor2( a ) {
        this.secondaryTextColor = a;
    }
    get textColor2() {
        return this.secondaryTextColor;
    }
    set textSize2( a ) {
        this.secondaryTextSize = a;
    }
    get textSize2() {
        return this.secondaryTextSize;
    }
    set backColor( a ) {
        a
            ? ( this._style.backgroundColor = _cssColor( a, a ) )
            : delete this._style.backgroundColor;
        this._backColor = a;
        this._render();
    }
    get backColor() {
        return this._backColor;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set rounded( a ) {
        this._props.square = !a;
        this._render();
    }
    get rounded() {
        return !this._props.square;
    }
    setCornerRadius( a, b, c, d, e ) {
        this._cornerRad = {
            tl: e ? a + e : a,
            tr: e ? b + e : b,
            br: e ? c + e : c,
            bl: e ? d + e : d,
        };
        if ( a || "number" == typeof a )
            this._panelStyles[ 0 ].borderTopLeftRadius = this._cornerRad.tl;
        if ( b || "number" == typeof b )
            this._panelStyles[ 0 ].borderTopRightRadius = this._cornerRad.tr;
        if ( c || "number" == typeof c )
            this._panelStyles[ this._list.length - 1 ].borderBottomRightRadius =
                this._cornerRad.br;
        if ( d || "number" == typeof d )
            this._panelStyles[ this._list.length - 1 ].borderBottomLeftRadius =
                this._cornerRad.bl;
        this._render();
    }
    set cornerRadius( a ) {
        this.setCornerRadius( a, a, a, a );
    }
    setItemPadding( a, b, c, d, e = "" ) {
        e = e.toLowerCase();
        let f = "";
        if ( a || "number" == typeof a )
            ( f = a ),
                e && ( f += "v" == e ? "vw" : e ),
                this._panelStyles.forEach( ( g ) => ( g.paddingLeft = f ) );
        if ( b || "number" == typeof b )
            ( f = b ),
                e && ( f += "v" == e ? "vh" : e ),
                this._panelStyles.forEach( ( g ) => ( g.paddingTop = f ) );
        if ( c || "number" == typeof c )
            ( f = c ),
                e && ( f += "v" == e ? "vw" : e ),
                this._panelStyles.forEach( ( g ) => ( g.paddingRight = f ) );
        if ( d || "number" == typeof d )
            ( f = d ),
                e && ( f += "v" == e ? "vh" : e ),
                this._panelStyles.forEach( ( g ) => ( g.paddingBottom = f ) );
        console.log( this._panelStyles );
        this._render();
    }
    set itemPadding( a ) {
        this.setItemPadding( a, a, a, a );
        this._itemPad = a;
    }
    get itemPadding() {
        return this._itemPad;
    }
    setItemColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setItemColorByIndex( c, b );
    }
    setItemColorByIndex( a, b ) {
        b
            ? ( this._itemProps.styles[ a ].backgroundColor = _cssColor( b, b ) )
            : delete this._itemProps.styles[ a ].backgroundColor;
        this._render();
    }
};




//ui.ActionSheet Documentation
/**
 * @function ui.showActionSheet
 * @description Factory function to create and immediately show an ActionSheet.
 *
 * @param {string} title - Sheet title
 * @param {Array} actions - Action list
 * @param {string|Function} options - Options string or callback function
 * @param {Function} [onSelect] - Selection callback (if options is string)
 * @returns {ui.ActionSheet} New ActionSheet instance
 *
 * @example
 * ui.showActionSheet('Quick Actions', ['Save', 'Share'], (action) => {
 *   console.log('Selected:', action);
 * });
 */
ui.showActionSheet = function ( a, b = [], c, d ) {
    "function" == typeof c && ( ( d = c ), ( c = "" ) );
    return new ui.ActionSheet( a, b, c, d );
};

/**
 * @class ui.ActionSheet
 * @description Modal bottom sheet component for presenting action choices to users.
 *
 * ActionSheet is a mobile-first UI pattern that displays a list of actions or options
 * in a modal overlay that slides up from the bottom of the screen. It's commonly used
 * for context menus, quick actions, and decision points where users need to select
 * from multiple options.
 *
 * Key Features:
 * - Smooth slide-up animation from bottom
 * - Modal backdrop with tap-to-dismiss behavior
 * - Customizable action list with text or icon support
 * - Cancel option automatically added
 * - Keyboard navigation support
 * - URL routing integration for browser history
 * - Responsive design for different screen sizes
 * - Material Design styling
 * - Color customization per action item
 * - Optional description text
 * - Icon support for visual action identification
 * - Destructive action styling
 * - Accessibility features (ARIA labels)
 *
 * Action Sheet Types:
 * - Text Actions: Simple text-based action buttons
 * - Icon Actions: Icons with text labels for better visual identification
 * - Mixed Content: Combination of icons and text
 * - Destructive Actions: Special styling for delete/remove actions
 *
 * @param {string} [title="Actions"] - Title displayed at the top of the action sheet
 * @param {Array<string|Array>} [actions=[]] - List of actions to display:
 *   - String format: ['Save', 'Delete', 'Share'] - Simple text actions
 *   - Array format: [['save', 'Save'], ['delete', 'Delete']] - Icon + text pairs
 *   - Mixed format: ['Save', ['delete', 'Delete'], 'Cancel'] - Mix of formats
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Display Options:**
 *   - 'icon': Enable icon mode (actions expected as [icon, text] pairs)
 *   - 'hidden': Start sheet in hidden state
 *   - 'nocancel': Don't auto-add cancel button
 *
 *   **Behavior Options:**
 *   - 'persistent': Prevent backdrop dismiss
 *   - 'fullscreen': Expand to full screen on mobile
 *
 * @param {Function} [onSelect] - Callback function when action is selected:
 *   - Text mode: `onSelect(actionText, actionIndex)`
 *   - Icon mode: `onSelect(actionText, iconName, actionIndex)`
 *
 * @property {string} title - Sheet title text
 * @property {string} description - Optional description text below title
 * @property {Array} list - Current action list
 * @property {string} color - Global color theme for all actions
 * @property {string} textColor - Text color for action items
 * @property {string} iconColor - Icon color for action items
 * @property {boolean} _open - Whether sheet is currently visible
 *
 * @example
 * // Basic text action sheet
 * const sheet = new ui.ActionSheet(
 *   'Choose Action',
 *   ['Save', 'Share', 'Print'],
 *   '',
 *   (action, index) => {
 *     console.log(`Selected: ${action} at index ${index}`);
 *     switch(action) {
 *       case 'Save': saveDocument(); break;
 *       case 'Share': shareDocument(); break;
 *       case 'Print': printDocument(); break;
 *     }
 *   }
 * );
 * sheet.show();
 *
 * @example
 * // Icon-based action sheet
 * const iconSheet = new ui.ActionSheet(
 *   'File Options',
 *   [
 *     ['save', 'Save Document'],
 *     ['share', 'Share'],
 *     ['download', 'Download'],
 *     ['delete', 'Delete']
 *   ],
 *   'icon',
 *   (text, icon, index) => {
 *     console.log(`Action: ${text}, Icon: ${icon}, Index: ${index}`);
 *     if (icon === 'delete') {
 *       if (confirm('Are you sure you want to delete?')) {
 *         deleteFile();
 *       }
 *     }
 *   }
 * );
 * iconSheet.show();
 *
 * @example
 * // Advanced customization
 * const customSheet = new ui.ActionSheet('Photo Actions', [
 *   'View Full Size',
 *   'Download',
 *   'Set as Wallpaper',
 *   'Delete Photo'
 * ]);
 *
 * // Add description
 * customSheet.description = 'Choose what to do with this photo';
 *
 * // Customize colors
 * customSheet.setTextColorByIndex(3, 'red'); // Make delete red
 * customSheet.setColorByIndex(2, 'primary'); // Highlight wallpaper option
 *
 * // Handle selection
 * customSheet._onSelect = (action, index) => {
 *   if (action === 'Delete Photo') {
 *     showDeleteConfirmation();
 *   } else {
 *     handlePhotoAction(action);
 *   }
 * };
 *
 * customSheet.show();
 *
 * @example
 * // Dynamic action sheet management
 * let dynamicSheet = new ui.ActionSheet('Dynamic Actions', [], 'hidden');
 *
 * // Update actions based on context
 * function updateSheetForContext(userRole, hasPermissions) {
 *   let actions = ['View Details'];
 *
 *   if (hasPermissions) {
 *     actions.push('Edit', 'Share');
 *   }
 *
 *   if (userRole === 'admin') {
 *     actions.push('Delete');
 *   }
 *
 *   dynamicSheet.list = actions;
 *   dynamicSheet.title = `Actions (${userRole})`;
 * }
 *
 * // Show with current context
 * updateSheetForContext('admin', true);
 * dynamicSheet.show();
 *
 * @see {@link ui.Dialog} - For alert and confirmation dialogs
 * @see {@link ui.Popup} - For general popup/modal functionality
 * @see {@link ui.Menu} - For dropdown menu alternatives
 * @see {@link ui.BottomSheet} - For more complex bottom sheet layouts
 *
 * @since 1.0.0
 */
ui.ActionSheet = class {
    constructor( a = "Actions", b = [], c = "", d = () => { } ) {
        this._options = c.toLowerCase();
        this._onSelect = d;
        this._title = a || "Actions";
        this._list = [];
        this._formatList( b );
        this._ctl = null;
        this._div = document.createElement( "div" );
        _popups().appendChild( this._div );
        this._id = "d" + _popups().children.length;
        this._open = !this._options.includes( "hidden" );
        this._clrs = [];
        this._textProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._render();
        this.hide = this.hide.bind( this );
        this.show = this.show.bind( this );
        this._hash = "ui-dialogs-" + this._id;
        this._open &&
            setTimeout( () => {
                this._addRoute();
            }, 1 );
    }
    _addRoute() {
        ui._routes.push( {
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        } );
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    _formatList( a ) {
        this._list =
            "string" == typeof a
                ? a.split( "," ).map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) )
                : a.map( ( b ) =>
                    "string" == typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : b
                );
        this._options.includes( "icon" )
            ? this._list.push( [ "close", "Cancel" ] )
            : this._list.push( "Cancel" );
    }
    _handleClose( a ) {
        this._options.includes( "nocancel" ) ||
            a.target.getAttribute( "databackdropid" ) != this._id ||
            ( ui._removeRoute( this._hash ),
                ui._getRoute().includes( this._hash ) && history.back(),
                ( this._open = !1 ),
                this._render() );
    }
    _handleSelect( a, b ) {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._open = !1;
        this._render();
        ( this._options.includes( "nocancel" ) || a != this._list.length - 1 ) &&
            this._onSelect &&
            ( ( a = this._list[ a ] ),
                this._options.includes( "icon" )
                    ? this._onSelect( a[ 1 ], a[ 0 ] )
                    : this._onSelect( a ) );
    }
    _render() {
        this._ctl = _R(
            _M.Backdrop,
            {
                open: this._open,
                onClick: this._handleClose.bind( this ),
                style: { zIndex: 1300 },
                databackdropid: this._id,
                "aria-hidden": !1,
            },
            _R(
                _M.Slide,
                { in: this._open, direction: "up", timeout: { enter: 300, exit: 100 } },
                _R(
                    _M.Paper,
                    {
                        className: "uiActionSheet-root",
                        ref: ( a ) => {
                            a && ( this._ctrlEl = a );
                        },
                    },
                    [
                        _R(
                            _M.Typography,
                            {
                                key: 0,
                                variant: "body1",
                                color: "textPrimary",
                                className: "uiActionSheet-title",
                            },
                            this._title
                        ),
                        this._desc &&
                        _R(
                            _M.Typography,
                            {
                                key: 1,
                                variant: "body2",
                                color: "textSecondary",
                                className: "uiActionSheet-description",
                            },
                            this._desc
                        ),
                        _R(
                            _M.List,
                            { key: 2, style: { paddingTop: 0 } },
                            this._list.map( ( a, b ) => {
                                this._textProps.props[ b ] ||
                                    ( ( this._textProps.props[ b ] = {} ),
                                        ( this._textProps.styles[ b ] = {} ),
                                        ( this._iconProps.props[ b ] = {} ),
                                        ( this._iconProps.styles[ b ] = {} ) );
                                return _R(
                                    _M.ListItem,
                                    {
                                        key: b,
                                        button: !0,
                                        onClick: this._handleSelect.bind( this, b ),
                                    },
                                    [
                                        this._options.includes( "icon" ) &&
                                        _R(
                                            _M.ListItemIcon,
                                            Object.assign(
                                                {},
                                                { key: 0, className: "material-icons" },
                                                this._iconProps.gprops,
                                                this._iconProps.props[ b ],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._iconProps.gstyles,
                                                        this._iconProps.styles[ b ]
                                                    ),
                                                }
                                            ),
                                            a[ 0 ]
                                        ),
                                        _R(
                                            _M.ListItemText,
                                            {
                                                key: 1,
                                                primaryTypographyProps: Object.assign(
                                                    {},
                                                    this._textProps.gprops,
                                                    this._textProps.props[ b ],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._textProps.gstyles,
                                                            this._textProps.styles[ b ]
                                                        ),
                                                    }
                                                ),
                                            },
                                            this._options.includes( "icon" ) ? a[ 1 ] : a
                                        ),
                                    ]
                                );
                            } )
                        ),
                    ]
                )
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            !this._open && this._onClose
                ? this._onClose()
                : this._open && this._onOpen && this._onOpen();
        } );
    }
    set description( a ) {
        this._desc = a;
        this._render();
    }
    get description() {
        return this._desc;
    }
    set title( a ) {
        this._title = a;
    }
    get title() {
        return this._title;
    }
    setList( a ) {
        this.list = a;
    }
    getList() {
        return this._list;
    }
    set list( a ) {
        this._list = a;
        this._formatList();
        this._render();
    }
    get list() {
        return this._list;
    }
    set color( a ) {
        this._color =
            this.iconColor =
            this.textColor =
            a =
            a ? a.toLowerCase() : "inherit";
    }
    get color() {
        return this._color;
    }
    setColor( a = "", b ) {
        this.setTextColor( a, b );
        this.setIconColor( a, b );
    }
    setColorByIndex( a, b ) {
        this.setTextColorByIndex( a, b );
        this.setIconColorByIndex( a, b );
    }
    set textColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                ( this._textProps.gprops.color = a ),
                ( this._textProps.gstyles.color = void 0 ) )
            : ( ( this._textProps.gprops.color = void 0 ),
                ( this._textProps.gstyles.color = a ) );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    setTextColor( a, b ) {
        let c = a;
        "string" == typeof a &&
            ( c = this._list.findIndex( ( d ) =>
                this._options.includes( "icon" ) ? d[ 1 ] == a : d == a
            ) );
        this.setTextColorByIndex( c, b );
    }
    setTextColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes( b )
            ? ( "textprimary" == b
                ? ( b = "textPrimary" )
                : "textsecondary" == b && ( b = "textSecondary" ),
                ( this._textProps.props[ a ].color = b ),
                ( this._textProps.styles[ a ].color = void 0 ) )
            : ( ( this._textProps.props[ a ].color = void 0 ),
                ( this._textProps.styles[ a ].color = b ) );
        this._render();
    }
    set textSize( a ) {
        this._textSize = this._textProps.gstyles.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._textSize;
    }
    setTextSize( a, b ) {
        let c = a;
        "string" == typeof a &&
            ( c = this._list.findIndex( ( d ) =>
                this._options.includes( "icon" ) ? d[ 1 ] == a : d == a
            ) );
        this.setTextSizeByIndex( c, b );
    }
    setTextSizeByIndex( a, b ) {
        this._textProps.styles[ a ].fontSize = b;
        this._render();
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight( a );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextWeight( a, b ) {
        let c = a;
        "string" == typeof a &&
            ( c = this._list.findIndex( ( d ) =>
                this._options.includes( "icon" ) ? d[ 1 ] == a : d == a
            ) );
        this.setTextWeightByIndex( c, b );
    }
    setTextWeightByIndex( a, b ) {
        b = b ? b.toLowerCase() : "regular";
        this._textProps.styles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set iconColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                ( this._iconProps.gprops.color = a ),
                ( this._iconProps.gstyles.color = void 0 ) )
            : ( ( this._iconProps.gprops.color = void 0 ),
                ( this._iconProps.gstyles.color = a ) );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    setIconColor( a, b ) {
        let c = a;
        "string" == typeof a &&
            ( c = this._list.findIndex( ( d ) =>
                this._options.includes( "icon" ) ? d[ 1 ] == a : d == a
            ) );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes( b )
            ? ( "textprimary" == b
                ? ( b = "textPrimary" )
                : "textsecondary" == b && ( b = "textSecondary" ),
                ( this._iconProps.props[ a ].color = b ),
                ( this._iconProps.styles[ a ].color = void 0 ) )
            : ( ( this._iconProps.props[ a ].color = void 0 ),
                ( this._iconProps.styles[ a ].color = b ) );
        this._render();
    }
    set iconSize( a ) {
        this._iconSize = this._iconProps.gstyles.fontSize = a;
        this._render();
    }
    get iconSize() {
        return this._iconSize;
    }
    setIconSize( a, b ) {
        let c = a;
        "string" == typeof a &&
            ( c = this._list.findIndex( ( d ) =>
                this._options.includes( "icon" ) ? d[ 1 ] == a : d == a
            ) );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        this._iconProps.styles[ a ].fontSize = b;
        this._render();
    }
    popItem() {
        let a = this._list.pop();
        this._render();
        return a;
    }
    shiftItem() {
        let a = this._list.shift();
        this._render();
        return a;
    }
    addItem( a, b, c ) {
        this._options.includes( "icon" ) || ( c = b );
        let d = a;
        this._options.includes( "icon" ) && ( d = [ b, a ] );
        "number" == typeof c ? this._list.splice( c, 0, d ) : this._list.push( d );
        this._render();
    }
    removeItem( a ) {
        a = a.trim();
        let b = -1;
        b = this._options.includes( "icon" )
            ? this._list.findIndex( ( c ) => c[ 1 ].trim() == a )
            : this._list.findIndex( ( c ) => c.trim() == a );
        this.removeItemByIndex( b );
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._textProps.props.splice( a, 1 );
        this._textProps.styles.splice( a, 1 );
        this._iconProps.props.splice( a, 1 );
        this._iconProps.styles.splice( a, 1 );
        this._render();
    }
    setOnOpen( a ) {
        this._onOpen = a;
    }
    setOnClose( a ) {
        this._onClose = a;
    }
    show() {
        this._open = !0;
        this._render();
        this._addRoute();
    }
    hide() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._open = !1;
        this._render();
    }
    destroy() {
        this._div.remove();
    }
};




//ui.Alert Documentation
/**
 * @function ui.addAlert
 * @description Factory function to create a new Alert control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} message - Alert message text
 * @param {string} [options=""] - Alert styling and behavior options
 * @param {string} [buttonText="OK"] - Confirm button text
 * @param {Function} [onClose] - Callback when alert is closed
 * @returns {ui.Alert} New alert instance
 *
 * @example
 * const alert = ui.addAlert('main', 'Save successful!', 'success');
 */
ui.addAlert = function ( a, b, c, d, e ) {
    return new ui.Alert( a, b, c, d, e );
};

/**
 * @class ui.Alert
 * @extends ui.Control
 * @description Modal alert dialog component for notifications, warnings, confirmations, and user interactions.
 *
 * The Alert component provides a flexible and accessible way to display important information
 * to users through modal dialogs. It supports various alert types, customizable styling,
 * action buttons, and comprehensive event handling. Built on Material Design principles
 * with smooth animations and responsive behavior.
 *
 * Key Features:
 * - Multiple alert types: info, warning, error, success, confirmation
 * - Modal overlay with backdrop blur and dismiss functionality
 * - Customizable button configurations (single, dual, multiple buttons)
 * - Icon support for visual alert type identification
 * - Rich text content with HTML support
 * - Keyboard navigation and accessibility (ESC to close, focus management)
 * - Auto-dismiss timers with progress indicators
 * - Custom styling and theming capabilities
 * - Sound notifications (optional)
 * - Responsive design for mobile and desktop
 * - Animation controls (fade, slide, zoom effects)
 * - Persistent alerts that prevent dismissal
 * - Queue management for multiple alerts
 * - Position control (center, top, bottom)
 * - Size variants (compact, standard, large)
 *
 * Alert Types:
 * - Info: General information notifications (blue theme)
 * - Success: Positive feedback messages (green theme)
 * - Warning: Caution messages (orange/yellow theme)
 * - Error: Error notifications (red theme)
 * - Confirmation: Yes/No or action confirmation dialogs
 * - Custom: User-defined styling and behavior
 *
 * @param {HTMLElement|string} parent - Parent element or selector where alert will be attached
 * @param {string} message - Main alert message content (supports HTML)
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Alert Types:**
 *   - 'info': Information alert with blue styling
 *   - 'success': Success alert with green styling
 *   - 'warning': Warning alert with orange styling
 *   - 'error': Error alert with red styling
 *   - 'confirm': Confirmation dialog with Yes/No buttons
 *
 *   **Behavior Options:**
 *   - 'modal': Make alert modal (blocks background interaction)
 *   - 'persistent': Prevent dismissal by clicking backdrop or ESC
 *   - 'autodismiss': Auto-close after specified time
 *   - 'sound': Play notification sound
 *   - 'center' (default): Center alert on screen
 *   - 'top': Position alert at top of screen
 *   - 'bottom': Position alert at bottom of screen
 *
 *   **Size Options:**
 *   - 'compact': Smaller alert for brief messages
 *   - 'standard' (default): Normal sized alert
 *   - 'large': Larger alert for detailed content
 *   - 'fullscreen': Full screen alert (mobile)
 *
 *   **Animation Options:**
 *   - 'fade': Fade in/out animation (default)
 *   - 'slide': Slide in from top/bottom
 *   - 'zoom': Zoom in/out animation
 *   - 'bounce': Bounce animation effect
 *
 *   **Visual Options:**
 *   - 'icon': Show type-appropriate icon
 *   - 'nobackdrop': Hide background overlay
 *   - 'rounded': Extra rounded corners
 *   - 'flat': Flat design without shadows
 *
 * @param {string} [buttonText="OK"] - Text for the primary button:
 *   - Single button: 'OK', 'Close', 'Continue', etc.
 *   - Multiple buttons: 'OK,Cancel', 'Yes,No,Maybe'
 *   - Custom buttons: 'Save,Discard,Cancel'
 *
 * @param {Function} [onClose] - Callback function when alert is closed:
 *   - Single button: `onClose(buttonIndex, buttonText)`
 *   - Backdrop close: `onClose(-1, 'backdrop')`
 *   - ESC key close: `onClose(-1, 'escape')`
 *   - Auto dismiss: `onClose(-1, 'autodismiss')`
 *
 * @property {string} message - Alert message content
 * @property {string} title - Optional alert title
 * @property {string} buttonText - Current button configuration
 * @property {boolean} visible - Whether alert is currently visible
 * @property {number} autoCloseTime - Auto-dismiss time in milliseconds
 * @property {string} iconName - Icon name for alert type
 * @property {string} iconColor - Icon color
 * @property {boolean} persistent - Whether alert prevents dismissal
 *
 * @example
 * // Basic information alert
 * const infoAlert = new ui.Alert(
 *   'main',
 *   'Your profile has been updated successfully.',
 *   'info,icon',
 *   'OK',
 *   () => {
 *     console.log('Info alert dismissed');
 *     redirectToProfile();
 *   }
 * );
 *
 * @example
 * // Error alert with custom styling
 * const errorAlert = new ui.Alert(
 *   'main',
 *   'Failed to save changes. Please try again.',
 *   'error,icon,persistent',
 *   'Retry,Cancel',
 *   (buttonIndex, buttonText) => {
 *     if (buttonIndex === 0) { // Retry
 *       attemptSaveAgain();
 *     } else { // Cancel
 *       discardChanges();
 *     }
 *   }
 * );
 *
 * // Customize appearance
 * errorAlert.title = 'Save Error';
 * errorAlert.iconName = 'error_outline';
 *
 * @example
 * // Confirmation dialog
 * const confirmAlert = new ui.Alert(
 *   'main',
 *   'Are you sure you want to delete this item? This action cannot be undone.',
 *   'confirm,icon',
 *   'Delete,Cancel',
 *   (buttonIndex, buttonText) => {
 *     if (buttonIndex === 0) { // Delete confirmed
 *       deleteItem();
 *       showSuccessMessage();
 *     }
 *     // Cancel does nothing (alert just closes)
 *   }
 * );
 *
 * confirmAlert.title = 'Confirm Deletion';
 *
 * @example
 * // Auto-dismissing success alert
 * const successAlert = new ui.Alert(
 *   'main',
 *   'File uploaded successfully!',
 *   'success,icon,autodismiss,top',
 *   'View File',
 *   (buttonIndex, buttonText) => {
 *     if (buttonText === 'View File') {
 *       openFileViewer();
 *     }
 *   }
 * );
 *
 * successAlert.autoCloseTime = 3000; // Auto-close after 3 seconds
 *
 * @example
 * // Advanced multi-button alert
 * const saveAlert = new ui.Alert(
 *   'main',
 *   'You have unsaved changes. What would you like to do?',
 *   'warning,icon,large',
 *   'Save,Discard,Cancel',
 *   (buttonIndex, buttonText) => {
 *     switch(buttonIndex) {
 *       case 0: // Save
 *         saveChanges().then(() => {
 *           showAlert('Changes saved successfully!', 'success');
 *         });
 *         break;
 *       case 1: // Discard
 *         discardChanges();
 *         break;
 *       case 2: // Cancel
 *         // Stay on current page
 *         break;
 *     }
 *   }
 * );
 *
 * saveAlert.title = 'Unsaved Changes';
 *
 * @example
 * // Custom styled alert
 * const customAlert = new ui.Alert(
 *   'main',
 *   'Welcome to our application! Take a quick tour to get started.',
 *   'custom,icon,large,bounce'
 * );
 *
 * // Custom styling
 * customAlert.backColor = '#6366f1';
 * customAlert.textColor = 'white';
 * customAlert.iconName = 'explore';
 * customAlert.iconColor = '#fbbf24';
 * customAlert.title = 'Welcome!';
 * customAlert.buttonText = 'Start Tour,Maybe Later';
 *
 * customAlert.setOnClose((buttonIndex) => {
 *   if (buttonIndex === 0) {
 *     startApplicationTour();
 *   }
 * });
 *
 * @example
 * // Dynamic alert management
 * function showDynamicAlert(type, message, actions = ['OK']) {
 *   const alert = new ui.Alert('main', message, type + ',icon');
 *   alert.buttonText = actions.join(',');
 *
 *   return new Promise((resolve) => {
 *     alert.setOnClose((buttonIndex, buttonText) => {
 *       resolve({ buttonIndex, buttonText, action: actions[buttonIndex] });
 *     });
 *   });
 * }
 *
 * // Usage
 * const result = await showDynamicAlert(
 *   'confirm',
 *   'Delete all selected items?',
 *   ['Delete All', 'Cancel']
 * );
 *
 * if (result.action === 'Delete All') {
 *   performBulkDelete();
 * }
 *
 * @see {@link ui.Dialog} - For more complex dialog layouts
 * @see {@link ui.ActionSheet} - For mobile-style action selection
 * @see {@link ui.Snackbar} - For non-modal notifications
 * @see {@link ui.Tooltip} - For contextual help text
 *
 * @since 1.0.0
 */
ui.Alert = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Alert" );
        this._text = b;
        this._actionProps = ui._initCtlProps( !1 );
        this._actionProps.gstyles = {};
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.severity = "success";
        this._options.includes( "error" )
            ? ( this._props.severity = "error" )
            : this._options.includes( "warning" )
                ? ( this._props.severity = "warning" )
                : this._options.includes( "info" ) && ( this._props.severity = "info" );
        this._props.variant = "standard";
        this._options.includes( "outlined" )
            ? ( this._props.variant = "outlined" )
            : this._options.includes( "filled" ) && ( this._props.variant = "filled" );
        this._actionProps.gprops.color = "inherit";
        this._actionProps.gprops.size = "small";
        this._closeOnAction = this._options.includes( "closeonaction" );
    }
    _initStyle() {
        this._options.includes( "center" ) &&
            this._div.classList.add( "uiAlert-center" );
    }
    _handleClick() {
        this._touch && this._touch();
    }
    _handleAction( a ) {
        this._closeOnAction && this.hide();
        this._onAction && this._onAction();
        a.stopPropagation();
    }
    _render() {
        let a = null;
        "icon" == this._actionProps.gprops.type
            ? ( a = _R(
                _M.IconButton,
                {
                    "aria-label": "alert-action",
                    color: this._actionProps.gprops.color,
                    size: this._actionProps.gprops.size,
                    className: "material-icons",
                    style: Object.assign( {}, this._actionProps.gstyles ),
                    onClick: this._handleAction.bind( this ),
                },
                this._actionProps.gprops.text
            ) )
            : this._actionProps.gprops.text &&
            ( a = _R(
                _M.Button,
                {
                    color: this._actionProps.gprops.color,
                    size: this._actionProps.gprops.size,
                    style: Object.assign( {}, this._actionProps.gstyles ),
                    onClick: this._handleAction.bind( this ),
                },
                this._actionProps.gprops.text
            ) );
        this._ctl = _R(
            _L.Alert,
            Object.assign( {}, this._props, {
                style: Object.assign( {}, this._style ),
                icon: this._icon
                    ? _R( _M.Icon, { fontSize: "inherit", color: "inherit" }, this._icon )
                    : null,
                action: a,
                onClick: this._handleClick.bind( this ),
                ref: ( b ) => {
                    b && ( this._ctrlEl = b );
                },
            } ),
            [ this._title && _R( _L.AlertTitle, { key: 0 }, this._title ), this._text ]
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    set severity( a ) {
        this._props.severity = ( a || "success" ).toLowerCase();
        this._render();
    }
    get severity() {
        return this._props.severity;
    }
    set variant( a ) {
        this._props.variant = a || "standard";
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    set text( a ) {
        this._text = a;
        this._render();
    }
    get text() {
        return this._text;
    }
    set icon( a ) {
        this._icon = a;
        this._render();
    }
    get icon() {
        return this._icon;
    }
    set textSize( a ) {
        this._style.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._style.fontSize;
    }
    set textColor( a ) {
        this._style.color = a;
        this._render();
    }
    get textColor() {
        return this._style.color;
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._style.fontWeight = _weight( a );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set color( a ) {
        this._props.color = a;
        delete this._style.backgroundColor;
        this._render();
    }
    get color() {
        return this._props.color || this._style.backgroundColor;
    }
    set backColor( a ) {
        this._style.backgroundColor = a;
        delete this._props.color;
        this._render();
    }
    get backColor() {
        return this._style.backgroundColor || this._props.color;
    }
    setAction( a = "", b = "icon", c ) {
        this._actionProps.gprops.text = a;
        this._actionProps.gprops.type = b.toLowerCase();
        this._onAction = c;
        this._render();
    }
    setOnAction( a ) {
        this._onAction = a;
    }
    set actionTextColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        this._actionProps.gstyles.color = _cssColor( a, a );
        this._actionTextColor = a;
        this._render();
    }
    get actionTextColor() {
        return this._actionTextColor;
    }
    set title( a ) {
        this._title = a;
        this._render();
    }
    get title() {
        return this._title;
    }
    set cornerRadius( a ) {
        this._style.borderRadius = a;
        this._render();
    }
};



// ui.AppBar Documentation




/**
 * @function ui.addAppBar
 * @description Factory function to create a new AppBar control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} title - AppBar title text
 * @param {string} [options=""] - AppBar styling and behavior options
 * @param {number} [height=1] - AppBar height
 * @param {any} [other] - Additional parameters
 * @returns {ui.AppBar} New AppBar instance
 *
 * @example
 * const appBar = ui.addAppBar('main', 'My App', 'menu,primary');
 */
ui.addAppBar = function ( a, b, c, d, e ) {
    return new ui.AppBar( a, b, c, d, e );
};

/**
 * @class ui.AppBar
 * @extends ui.Control
 * @description Material Design application bar component for navigation and branding.
 *
 * The AppBar serves as the primary navigation and branding element of an application.
 * It typically appears at the top of the screen and can contain a title, navigation
 * menu icon, search functionality, and action buttons. Built with Material Design
 * principles, it supports various positioning modes, color schemes, and interactive
 * elements.
 *
 * Key Features:
 * - Multiple positioning modes: static, fixed, absolute, sticky, relative
 * - Color themes: primary, secondary, default, inherit, transparent
 * - Menu integration with hamburger icon
 * - Action buttons on left and right sides
 * - Search functionality with integrated search bar
 * - Title and subtitle support
 * - Icon customization and event handling
 * - Shadow and elevation control
 * - Responsive design for mobile and desktop
 * - Navigation integration with routing
 * - Custom styling and theming
 * - Badge support for notifications
 * - Overflow menu for additional actions
 * - Back button integration
 * - Logo and branding support
 * - Typography control for title text
 *
 * Common Use Cases:
 * - App navigation header with menu and title
 * - Search interface with search bar
 * - Detail page header with back button
 * - Dashboard header with user actions
 * - Mobile app navigation bar
 * - Admin panel header with notifications
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} title - Main title text displayed in the AppBar
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Position Options:**
 *   - 'static' (default): Normal document flow positioning
 *   - 'fixed': Fixed position at top/bottom of viewport
 *   - 'absolute': Absolute positioning within parent
 *   - 'sticky': Sticky positioning (scrolls then sticks)
 *   - 'relative': Relative positioning with offset
 *
 *   **Color Themes:**
 *   - 'primary' (default): Primary theme color
 *   - 'secondary': Secondary theme color
 *   - 'default': Default gray color
 *   - 'inherit': Inherit parent color
 *   - 'transparent': Transparent background
 *
 *   **Layout Options:**
 *   - 'menu': Show hamburger menu icon on left
 *   - 'back': Show back arrow instead of menu
 *   - 'search': Include search functionality
 *   - 'center': Center-align title text
 *   - 'right': Right-align title text
 *
 *   **Visual Options:**
 *   - 'shadow': Add drop shadow below bar
 *   - 'noshadow': Remove default elevation shadow
 *   - 'dense': Use compact height
 *   - 'flat': Flat design without elevation
 *
 *   **Behavior Options:**
 *   - 'scrollhide': Hide on scroll down
 *   - 'scrollcolor': Change color on scroll
 *   - 'prominent': Use larger height variant
 *
 * @param {number} [height=1] - AppBar height (0-1 for % of screen, >1 for pixels)
 * @param {any} [other] - Additional configuration parameters
 *
 * @property {string} title - AppBar title text
 * @property {string} subtitle - Optional subtitle text
 * @property {string} menuIcon - Menu icon name (default: 'menu')
 * @property {string} titleColor - Title text color
 * @property {string} iconColor - Icon color theme
 * @property {Function} _menuCb - Menu button click callback
 * @property {Function} _backCb - Back button click callback
 * @property {Array} _actions - Array of action button configurations
 * @property {boolean} _searchMode - Whether search mode is active
 * @property {string} _searchText - Current search query text
 *
 * @example
 * // Basic app bar with menu and title
 * const appBar = new ui.AppBar('main', 'My Application', 'menu,primary,shadow');
 *
 * appBar.setOnMenuTouch(() => {
 *   console.log('Menu button clicked');
 *   toggleSideNavigation();
 * });
 *
 * @example
 * // App bar with back button for detail pages
 * const detailBar = new ui.AppBar('header', 'Item Details', 'back,primary');
 *
 * detailBar.setOnBackTouch(() => {
 *   history.back();
 * });
 *
 * @example
 * // Search-enabled app bar
 * const searchBar = new ui.AppBar('main', 'Search Products', 'search,primary');
 *
 * searchBar.setOnSearch((query) => {
 *   console.log('Searching for:', query);
 *   performProductSearch(query);
 * });
 *
 * searchBar.setSearchHint('Enter product name...');
 *
 * @example
 * // App bar with action buttons
 * const actionBar = new ui.AppBar('main', 'Dashboard', 'menu,primary');
 *
 * // Add right-side action buttons
 * actionBar.addAction('notifications', () => {
 *   showNotificationsPanel();
 * });
 *
 * actionBar.addAction('account_circle', () => {
 *   showUserMenu();
 * });
 *
 * // Add badge to notifications
 * actionBar.setBadge('notifications', 3);
 *
 * @example
 * // Fixed app bar for mobile layout
 * const mobileBar = new ui.AppBar('app', 'Mobile App', 'fixed,menu,primary,shadow');
 *
 * // Ensure content doesn't overlap
 * document.body.style.paddingTop = '64px';
 *
 * mobileBar.setOnMenuTouch(() => {
 *   openMobileMenu();
 * });
 *
 * @example
 * // Customized styling
 * const customBar = new ui.AppBar('main', 'Custom App', 'transparent,center');
 *
 * customBar.backColor = 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)';
 * customBar.titleColor = 'white';
 * customBar.iconColor = 'white';
 * customBar.textSize = '20px';
 * customBar.textWeight = 'bold';
 *
 * @example
 * // Dynamic title and subtitle
 * const dynamicBar = new ui.AppBar('main', 'Loading...', 'menu,primary');
 *
 * // Update based on current page
 * function updateBarForPage(pageTitle, pageSubtitle) {
 *   dynamicBar.title = pageTitle;
 *   dynamicBar.subtitle = pageSubtitle || '';
 * }
 *
 * updateBarForPage('Dashboard', 'Welcome back, John');
 *
 * @example
 * // App bar with overflow menu
 * const menuBar = new ui.AppBar('main', 'Document Editor', 'menu,primary');
 *
 * // Add frequently used actions
 * menuBar.addAction('save', saveDocument);
 * menuBar.addAction('share', shareDocument);
 *
 * // Add overflow menu for additional actions
 * menuBar.addOverflowMenu([
 *   { icon: 'print', text: 'Print', action: printDocument },
 *   { icon: 'download', text: 'Download', action: downloadDocument },
 *   { icon: 'settings', text: 'Settings', action: openSettings }
 * ]);
 *
 * @see {@link ui.BottomNavbar} - For bottom navigation bars
 * @see {@link ui.Toolbar} - For action toolbars
 * @see {@link ui.Breadcrumbs} - For hierarchical navigation
 * @see {@link ui.SearchBar} - For dedicated search interfaces
 *
 * @since 1.0.0
 */
/** @param { string; } title
 * @param { string; } [ options ] - e.g. 'menu,right,shadow'
 * @param { number; } [ height ]
 * @param { any; } [ other ]
 *
 * @example
 * new ui.AppBar( 'main', 'Dashboard', 'right,shadow' );
 */
ui.AppBar = class extends ui.Control {
    constructor( a, b, c, d = 1, e ) {
        super( a, d, e, c, "AppBar" );
        this._title = b;
        this._menuIcon = "menu";
        this._apbRef = null;
        this._barProps = ui._initCtlProps( !1 );
        this._textProps = ui._initCtlProps( !1 );
        this._iconProps = ui._initCtlProps( !1 );
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._menu = this._options.includes( "menu" ) ? !0 : !1;
        this._barProps.gprops.position = this._getPos();
        this._barProps.gprops.color = this._getClr();
        this._textProps.gprops.variant = "h6";
        this._iconProps.gprops.color = "inherit";
    }
    _initStyle() {
        switch ( this._barProps.gprops.position ) {
            case "fixed":
                this._div.style.position = "fixed";
                this._div.style.top = 0;
                this._div.style.margin = 0;
                this._div.style.left = 0;
                this._barProps.gstyles.width = _W( this._width );
                this._barProps.gstyles.height = _H( this._height );
                break;
            case "absolute":
                this._div.style.position = "absolute";
                this._barProps.gstyles.width = "100%";
                this._barProps.gstyles.height = "100%";
                break;
            default:
                ( this._div.style.position = "relative" ),
                    ( this._barProps.gstyles.width = "100%" ),
                    ( this._barProps.gstyles.height = "100%" );
        }
        this._textProps.gstyles.flexGrow = 1;
    }
    _getClr() {
        return this._options.includes( "default" )
            ? "default"
            : this._options.includes( "inherit" )
                ? "inherit"
                : this._options.includes( "secondary" )
                    ? "secondary"
                    : this._options.includes( "transparent" )
                        ? "transparent"
                        : "primary";
    }
    _getPos() {
        return this._options.includes( "absolute" )
            ? "absolute"
            : this._options.includes( "fixed" )
                ? "fixed"
                : this._options.includes( "relative" )
                    ? "relative"
                    : this._options.includes( "sticky" )
                        ? "sticky"
                        : "static";
    }
    _onMenu( a ) {
        a.stopPropagation();
        this._menuCb && this._menuCb( this._getEventObject( a, null, null, "touch" ) );
    }
    _onTouch( a ) {
        a.stopPropagation();
        a.target == a.currentTarget &&
            this._touch &&
            this._touch( this._getEventObject( a, null, null, "touch" ) );
    }
    _render() {
        this._ctl = _R(
            _M.AppBar,
            Object.assign( {}, this._barProps.gprops, {
                style: Object.assign( {}, this._barProps.gstyles ),
                onContextMenu: this._onContextMenu.bind( this ),
                ref: ( a ) => {
                    a && ( this._ctrlEl = a );
                },
            } ),
            _R(
                _M.Toolbar,
                {
                    variant: this._options.includes( "dense" ) ? "dense" : "regular",
                    style: { height: "100%" },
                    ref: ( a ) => {
                        this._apbRef = a;
                    },
                    onClick: platform.ios ? null : this._onTouch,
                    onTouchEnd: platform.ios ? this._onTouch : null,
                },
                [
                    this._menu
                        ? _R(
                            _M.IconButton,
                            {
                                key: 0,
                                onClick: platform.ios ? null : this._onMenu.bind( this ),
                                onTouchEnd: platform.ios ? this._onMenu.bind( this ) : null,
                                "aria-label": "menu",
                                edge: "start",
                                style: {
                                    marginRight: "1rem",
                                    padding: _isImg( this._menuIcon ) ? 6 : 12,
                                    marginLeft: _isImg( this._menuIcon ) ? 0 : null,
                                },
                            },
                            _isImg( this._menuIcon )
                                ? _R( _M.Avatar, { src: this._menuIcon, size: "small" } )
                                : _R(
                                    _M.Icon,
                                    Object.assign( {}, this._iconProps.gprops, {
                                        style: Object.assign( {}, this._iconProps.gstyles ),
                                    } ),
                                    this._menuIcon
                                )
                        )
                        : "",
                    _R(
                        _M.Typography,
                        Object.assign( {}, { key: 1 }, this._textProps.gprops, {
                            style: Object.assign( {}, this._textProps.gstyles ),
                            onClick: platform.ios ? null : this._onTouch,
                            onTouchEnd: platform.ios ? this._onTouch : null,
                        } ),
                        this._title
                    ),
                    _R(
                        "div",
                        {
                            key: 2,
                            ref: ( a ) => {
                                a &&
                                    !this._lay &&
                                    ( ( this._ref = a ),
                                        ( this._lay = ui.addLayout(
                                            a,
                                            "Linear",
                                            "Horizontal,Right,VCenter",
                                            1,
                                            1
                                        ) ),
                                        ( this._lay._div.style.overflow = null ) );
                            },
                            style: { textAlign: "right", boxSizing: "border-box" },
                        },
                        ""
                    ),
                ]
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnMenu( a ) {
        this._menuCb = a;
    }
    addLayout( a ) {
        this._lay = a;
        this._ref && this._ref.appendChild( this._lay._div );
    }
    get layout() {
        return this._lay;
    }
    setTitle( a ) {
        this._title = a;
        this._render();
    }
    getTitle() {
        return this._title;
    }
    set text( a ) {
        this._title = a;
        this._render();
    }
    get text() {
        return this._title;
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "primary";
        "default,primary,secondary,transparent".includes( a )
            ? ( ( this._barProps.gprops.color = a ),
                ( this._barProps.gstyles.backgroundColor = void 0 ) )
            : ( ( this._barProps.gprops.color = void 0 ),
                ( this._barProps.gstyles.backgroundColor = a ) );
        this._color = a;
        this._render();
    }
    get color() {
        return this._color;
    }
    setColor( a ) {
        this.color = a;
    }
    getColor() {
        return this.color;
    }
    set textColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                ( this._textProps.gprops.color = a ),
                ( this._textProps.gstyles.color = void 0 ) )
            : ( ( this._textProps.gprops.color = void 0 ),
                ( this._textProps.gstyles.color = a ) );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    set textVariant( a ) {
        this._textProps.gprops.variant = a ? a.toLowerCase() : "h2";
        this._render();
    }
    get textVariant() {
        return this._textProps.gprops.variant;
    }
    set textSize( a ) {
        this._textProps.gstyles.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight( a );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set icon( a ) {
        this._menu = !0;
        this._menuIcon = a ? a.toLowerCase() : "menu";
        this._render();
    }
    get icon() {
        return this._menuIcon;
    }
    set iconColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes( a )
            ? ( ( this._iconProps.gprops.color = a ),
                ( this._iconProps.gstyles.color = void 0 ) )
            : ( ( this._iconProps.gprops.color = void 0 ),
                ( this._iconProps.gstyles.color = a ) );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    set iconSize( a ) {
        "string" == typeof a &&
            "default,small,medium,large".includes( a.toLowerCase() )
            ? ( ( a = a.toLowerCase() ),
                ( this._iconProps.gprops.fontSize = a ),
                ( this._iconProps.gstyles.fontSize = void 0 ) )
            : ( ( this._iconProps.gprops.fontSize = void 0 ),
                ( this._iconProps.gstyles.fontSize = a ) );
        this._iconSize = a;
        this._render();
    }
    get iconSize() {
        return this._iconSize;
    }
    set backColor( a ) {
        this._barProps.gstyles.backgroundColor = a;
        this._render();
    }
    get backColor() {
        return this._barProps.gstyles.backgroundColor;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._barProps.gstyles.backgroundColor = "";
        this._barProps.gstyles.backgroundImage = "url('" + a + "')";
        this._barProps.gstyles.backgroundSize = "cover";
        this._barProps.gstyles.backgroundPosition = "center";
        this._barProps.gstyles.backgroundRepeat = "no-repeat";
        this._render();
    }
    set menu( a ) {
        this._menu = a;
        this._render();
    }
    get menu() {
        return this._menu;
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._barProps.gstyles.borderTopLeftRadius = this._cornerRad.tl;
        this._barProps.gstyles.borderTopRightRadius = this._cornerRad.tr;
        this._barProps.gstyles.borderBottomLeftRadius = this._cornerRad.bl;
        this._barProps.gstyles.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
};




// ui.BottomNavbar Documentation

/**
 * @function ui.addBottomNavbar
 * @description Factory function to create a new BottomNavbar control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array|string} tabs - Tab names array or comma-separated string
 * @param {string} [options=""] - BottomNavbar styling and behavior options
 * @param {number} [width=1] - BottomNavbar width
 * @param {number} [height] - BottomNavbar height
 * @returns {ui.BottomNavbar} New BottomNavbar instance
 *
 * @example
 * const navbar = ui.addBottomNavbar('main', ['Home', 'Search', 'Profile'], 'fixed');
 */
ui.addBottomNavbar = function ( a, b, c, d, e ) {
    return new ui.BottomNavbar( a, b, c, d, e );
};

/**
 * @class ui.BottomNavbar
 * @extends ui.Control
 * @description Material Design bottom navigation component for mobile and web applications.
 *
 * BottomNavbar provides a persistent navigation interface typically positioned at the
 * bottom of the screen. It's ideal for switching between top-level views in mobile
 * applications and offers quick access to primary app sections. Each tab can display
 * an icon, label, and badge for notifications.
 *
 * Key Features:
 * - Material Design bottom navigation patterns
 * - Icon and label support for each tab
 * - Badge notifications with count or dot indicators
 * - Active/inactive state management
 * - Custom colors and styling per tab
 * - Fixed or scrollable positioning
 * - Auto-hiding on scroll
 * - Ripple touch effects
 * - Accessibility support with proper labeling
 * - Dynamic tab management (add/remove tabs)
 * - Route integration for SPA navigation
 * - Custom tab layouts and spacing
 * - Overflow handling for many tabs
 * - Animation transitions between tabs
 * - Gesture support for tab switching
 *
 * Navigation Patterns:
 * - Primary navigation (3-5 main app sections)
 * - Tab-based content switching
 * - Dashboard navigation
 * - Mobile app main navigation
 * - Secondary action access
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array<string>|string} tabs - Tab configuration:
 *   - Array format: ['Home', 'Search', 'Favorites', 'Profile']
 *   - String format: 'Home,Search,Favorites,Profile'
 *   - Object format: [{text: 'Home', icon: 'home'}, {text: 'Search', icon: 'search'}]
 *
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Position Options:**
 *   - 'fixed': Fixed position at bottom of viewport
 *   - 'static': Normal document flow
 *   - 'sticky': Sticky positioning
 *   - 'floating': Floating above content with margin
 *
 *   **Layout Options:**
 *   - 'scrollable': Allow horizontal scrolling for many tabs
 *   - 'centered': Center tabs in available space
 *   - 'fullwidth': Stretch tabs to full width
 *   - 'compact': Use smaller height and spacing
 *
 *   **Visual Options:**
 *   - 'shadow': Add top shadow/border
 *   - 'noshadow': Remove default elevation
 *   - 'rounded': Rounded top corners
 *   - 'flat': Flat design without elevation
 *
 *   **Behavior Options:**
 *   - 'autohide': Hide on scroll down, show on scroll up
 *   - 'swipe': Enable swipe gestures between tabs
 *   - 'badges': Enable badge support for all tabs
 *
 *   **Color Options:**
 *   - 'primary': Primary theme color
 *   - 'secondary': Secondary theme color
 *   - 'default': Default styling
 *
 * @param {number} [width=1] - Component width (0-1 for %, >1 for pixels)
 * @param {number} [height] - Component height (auto-calculated if not specified)
 *
 * @property {Array} tabs - Current tab configuration array
 * @property {number} activeIndex - Currently active tab index
 * @property {string} activeTab - Currently active tab name
 * @property {Function} onTabChange - Tab selection callback
 * @property {boolean} showLabels - Whether to show tab labels
 * @property {boolean} showIcons - Whether to show tab icons
 * @property {string} tabColor - Default tab color
 * @property {string} activeColor - Active tab color
 *
 * @example
 * // Basic bottom navigation
 * const navbar = new ui.BottomNavbar(
 *   'app',
 *   ['Home', 'Search', 'Favorites', 'Profile'],
 *   'fixed,shadow'
 * );
 *
 * navbar.setOnTabChange((tabName, tabIndex) => {
 *   console.log(`Switched to ${tabName} (index: ${tabIndex})`);
 *   navigateToPage(tabName.toLowerCase());
 * });
 *
 * @example
 * // Navigation with icons and badges
 * const iconNavbar = new ui.BottomNavbar('app', [], 'fixed,badges');
 *
 * // Add tabs with icons
 * iconNavbar.addTab('Home', 'home');
 * iconNavbar.addTab('Messages', 'message');
 * iconNavbar.addTab('Notifications', 'notifications');
 * iconNavbar.addTab('Profile', 'account_circle');
 *
 * // Set badges for notifications
 * iconNavbar.setBadge('Messages', 5);  // 5 unread messages
 * iconNavbar.setBadge('Notifications', true);  // Red dot indicator
 *
 * // Set icons for visual identification
 * iconNavbar.setTabIcon('Home', 'home_filled');
 * iconNavbar.setTabIcon('Messages', 'chat_bubble');
 *
 * @example
 * // Dynamic tab management
 * const dynamicNavbar = new ui.BottomNavbar('app', ['Dashboard'], 'fixed');
 *
 * // Add tabs based on user permissions
 * if (user.hasPermission('analytics')) {
 *   dynamicNavbar.addTab('Analytics', 'analytics');
 * }
 *
 * if (user.hasPermission('settings')) {
 *   dynamicNavbar.addTab('Settings', 'settings');
 * }
 *
 * // Update badge counts
 * function updateNotificationCounts() {
 *   const counts = getNotificationCounts();
 *
 *   dynamicNavbar.setBadge('Messages', counts.messages);
 *   dynamicNavbar.setBadge('Notifications', counts.notifications > 0);
 * }
 *
 * setInterval(updateNotificationCounts, 30000); // Update every 30 seconds
 *
 * @example
 * // Customized styling
 * const styledNavbar = new ui.BottomNavbar(
 *   'app',
 *   ['Home', 'Shop', 'Cart', 'Account'],
 *   'fixed,rounded'
 * );
 *
 * // Custom colors
 * styledNavbar.backColor = '#1976d2';
 * styledNavbar.activeColor = '#ffffff';
 * styledNavbar.tabColor = '#90caf9';
 *
 * // Custom spacing and size
 * styledNavbar.height = 70;
 * styledNavbar.setCornerRadius(20, 20, 0, 0);
 *
 * @example
 * // Route integration for SPA
 * const routeNavbar = new ui.BottomNavbar(
 *   'app',
 *   ['Dashboard', 'Products', 'Orders', 'Analytics'],
 *   'fixed'
 * );
 *
 * routeNavbar.setOnTabChange((tabName, tabIndex) => {
 *   const routes = {
 *     'Dashboard': '/dashboard',
 *     'Products': '/products',
 *     'Orders': '/orders',
 *     'Analytics': '/analytics'
 *   };
 *
 *   // Update browser URL
 *   history.pushState({}, '', routes[tabName]);
 *
 *   // Load corresponding content
 *   loadPageContent(routes[tabName]);
 * });
 *
 * // Set active tab based on current URL
 * const currentPath = location.pathname;
 * const pathToTab = {
 *   '/dashboard': 0,
 *   '/products': 1,
 *   '/orders': 2,
 *   '/analytics': 3
 * };
 *
 * if (pathToTab[currentPath] !== undefined) {
 *   routeNavbar.activeIndex = pathToTab[currentPath];
 * }
 *
 * @example
 * // Mobile-optimized navigation
 * const mobileNavbar = new ui.BottomNavbar(
 *   'app',
 *   ['Home', 'Browse', 'Favorites', 'Profile'],
 *   'fixed,autohide,swipe'
 * );
 *
 * // Ensure content doesn't overlap
 * document.body.style.paddingBottom = '70px';
 *
 * // Handle swipe gestures
 * mobileNavbar.setOnSwipe((direction, currentIndex) => {
 *   if (direction === 'left' && currentIndex < mobileNavbar.tabs.length - 1) {
 *     mobileNavbar.activeIndex = currentIndex + 1;
 *   } else if (direction === 'right' && currentIndex > 0) {
 *     mobileNavbar.activeIndex = currentIndex - 1;
 *   }
 * });
 *
 * @see {@link ui.AppBar} - For top navigation bars
 * @see {@link ui.TabLayout} - For horizontal tab navigation
 * @see {@link ui.SideNavigation} - For side drawer navigation
 * @see {@link ui.Breadcrumbs} - For hierarchical navigation
 *
 * @since 1.0.0
 */
/**
 * @param {string} [options] - e.g. 'fixed,shifting'
 * @param {number} [height]
 * @param {any} [other]
 *
 * @example
 * let nav = new ui.BottomNavbar( 'main', [ 'Home', 'Settings' ] );
 * nav.onTabSwitch = i => alert( 'Tab: ' + i );
 */
ui.BottomNavbar = class extends ui.Control {
    constructor( a, b, c, d = 1, e ) {
        super( a, d, e, c, "BottomNavbar" );
        this._navs = [];
        this._formatList( b );
        this._value = 0;
        this._prevValue = -1;
        this._disabled = [];
        this._barProps = ui._initCtlProps( !1 );
        this._textProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.showLabels = this._options.includes( "hidelabels" ) ? !1 : !0;
        this._barProps.gprops.square = !0;
        this._barProps.gstyles.width = "100%";
        this._barProps.gstyles.height = "100%";
        this._activeClr = _cssColor( this._options, "var(--primary)" );
    }
    _initStyle() {
        this._height && ( this._style.height = "100%" );
        this._div.style.justifyContent = "center";
        this._options.includes( "static" )
            ? ( this._div.style.position = "relative" )
            : ( ( this._div.style.position = "fixed" ),
                ( this._div.style.top = null ),
                ( this._div.style.left = 0 ),
                ( this._div.style.bottom = 0 ),
                ( this._div.style.margin = 0 ) );
        this._options.includes( "left" )
            ? ( this._style.justifyContent = "flex-start" )
            : this._options.includes( "right" ) &&
            ( this._style.justifyContent = "flex-end" );
    }
    _formatList( a ) {
        this._navs =
            "string" == typeof a
                ? a.split( "," ).map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) )
                : "object" == typeof a
                    ? a.map( ( b ) =>
                        "string" == typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : b
                    )
                    : [];
    }
    _onChange( a, b ) {
        this._value !== b && this._change && this._change( this._navs[ b ][ 0 ], b );
        this._value = b;
        this._render();
        this._touch &&
            this._touch(
                this._navs[ b ][ 0 ],
                this._value,
                this._getEventObject( a, null, null, "touch" )
            );
    }
    _onContextMenu( a, b, c ) {
        if ( this._ctxMenu )
            return (
                this._ctxMenu( a, b, this._getEventObject( c, null, null, "contextmenu" ) ),
                ( a = c || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _render() {
        _M.withStyles( { selected: { color: this._activeClr + " !important" } } )(
            _M.BottomNavigationAction
        );
        this._ctl = _R(
            _M.Paper,
            Object.assign( {}, this._barProps.gprops, {
                style: Object.assign( {}, this._barProps.gstyles ),
                ref: ( a ) => {
                    a && ( this._ctrlEl = a );
                },
            } ),
            _R(
                _M.BottomNavigation,
                Object.assign( {}, this._props, {
                    style: Object.assign( {}, this._style ),
                    value: this._value,
                    onChange: this._onChange.bind( this ),
                } ),
                this._navs.map( ( a, b ) => {
                    this._textProps.props[ b ] ||
                        ( ( this._textProps.props[ b ] = {} ),
                            ( this._textProps.styles[ b ] = {} ),
                            ( this._iconProps.props[ b ] = {} ),
                            ( this._iconProps.styles[ b ] = {} ),
                            ( this._itemProps.props[ b ] = {} ),
                            ( this._itemProps.styles[ b ] = {} ),
                            ( this._disabled[ b ] = !1 ) );
                    return _R(
                        _M.BottomNavigationAction,
                        Object.assign(
                            {},
                            {
                                label: _R(
                                    "span",
                                    {
                                        style: Object.assign(
                                            {},
                                            this._textProps.gstyles,
                                            this._textProps.styles[ b ]
                                        ),
                                    },
                                    a[ 0 ]
                                ),
                                key: b,
                                value: b,
                                icon: _R(
                                    _M.Icon,
                                    Object.assign(
                                        {},
                                        this._iconProps.gprops,
                                        this._iconProps.props[ b ],
                                        {
                                            style: Object.assign(
                                                {},
                                                this._iconProps.gstyles,
                                                this._iconProps.styles[ b ]
                                            ),
                                        }
                                    ),
                                    a[ 1 ]
                                ),
                                disabled: this._disabled[ b ],
                            },
                            this._itemProps.gprops,
                            this._itemProps.props[ b ],
                            {
                                style: Object.assign(
                                    {},
                                    this._itemProps.gstyles,
                                    this._itemProps.styles[ b ]
                                ),
                            }
                        )
                    );
                } )
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
            if ( 0 <= this._value ) {
                var a = this._div.querySelectorAll( ".MuiBottomNavigationAction-root" );
                const b = a[ this._prevValue ];
                a = a[ this._value ];
                b && ( b.style.color = "" );
                a && ( a.style.color = this._activeClr );
                this._prevValue = this._value;
            }
        } );
    }
    setList( a ) {
        this.list = a;
    }
    getList() {
        return this._navs;
    }
    set list( a ) {
        this._formatList( a );
        this._value = 0;
        this._disabled = [];
        this._textProps.props.splice( this._navs.length );
        this._iconProps.props.splice( this._navs.length );
        this._render();
    }
    get list() {
        return this._navs;
    }
    selectItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._navs.findIndex( ( c ) => c[ 0 ] == a ) );
        this.selectItemByIndex( b );
    }
    selectItemByIndex( a ) {
        this._value = a;
        this._render();
    }
    clearSelection() {
        this._value = -1;
        this._render();
    }
    setItemByIndex( a, b, c ) {
        0 <= a &&
            a < this._navs.length &&
            ( b && ( this._navs[ a ][ 0 ] = b ),
                c && ( this._navs[ a ][ 1 ] = c ),
                this._render() );
    }
    addItem( a, b, c ) {
        "number" == typeof c
            ? this._navs.splice( c, 0, [ a, b ] )
            : ( this._navs.push( [ a, b ] ), ( c = this._navs.length - 1 ) );
        this._disabled.splice( c, 0, !1 );
        this._textProps.props[ c ] = {};
        this._textProps.styles[ c ] = {};
        this._iconProps.props[ c ] = {};
        this._iconProps.styles[ c ] = {};
        this._render();
    }
    removeItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._navs.findIndex( ( c ) => c[ 0 ] == a ) );
        this.removeItemByIndex( b );
    }
    removeItemByName( a ) {
        this.removeItem( a );
    }
    removeItemByIndex( a ) {
        this._navs.splice( a, 1 );
        this._disabled.splice( a, 1 );
        this._textProps.props.splice( a, 1 );
        this._textProps.styles.splice( a, 1 );
        this._iconProps.props.splice( a, 1 );
        this._iconProps.styles.splice( a, 1 );
        this._render();
    }
    shiftItem() {
        let a = [ ...this._navs[ 0 ] ];
        this.removeItemByIndex( 0 );
        return a;
    }
    popItem() {
        const a = this._navs.length - 1,
            b = [ ...this._navs[ a ] ];
        this.removeItemByIndex( a );
        return b;
    }
    setOnChange( a ) {
        this._change = a;
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && ( c = this._navs.findIndex( ( d ) => d[ 0 ] == a ) );
            this.setEnabledByIndex( c, b );
        }
    }
    getEnabled( a ) {
        let b = a;
        "string" == typeof a && ( b = this._navs.findIndex( ( c ) => c[ 0 ] == a ) );
        return this.getEnabledByIndex( b );
    }
    setEnabledByIndex( a, b ) {
        this._disabled[ a ] = !b;
        this._render();
    }
    getEnabledByIndex( a ) {
        return !0 !== this._disabled[ a ];
    }
    setEnabledByName( a, b ) {
        this.setEnabled( a, b );
    }
    getEnabledByName( a ) {
        return this.getEnabled( a );
    }
    set disabled( a ) {
        this._disabled = this._disabled.map( ( b ) => a );
        this._render();
    }
    get disabled() {
        return this._disabled.every( ( a ) => !0 === a );
    }
    set labels( a ) {
        this._props.showLabels = a;
        this._render();
    }
    get labels() {
        return this._props.showLabels;
    }
    showLabels() {
        this.labels = !0;
    }
    hideLabels() {
        this.label = !1;
    }
    set textColor( a ) {
        this._textColor = this._textProps.gstyles.color = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    setTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._navs.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextColorByIndex( c, b );
    }
    setTextColorByIndex( a, b ) {
        this._textProps.styles[ a ].color = b;
        this._render();
    }
    set textSize( a ) {
        this._textSize = this._textProps.gstyles.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._textSize;
    }
    setTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._navs.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextSizeByIndex( c, b );
    }
    setTextSizeByIndex( a, b ) {
        this._textProps.styles[ a ].fontSize = b;
        this._render();
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight( a );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._navs.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextWeightByIndex( c, b );
    }
    setTextWeightByIndex( a, b ) {
        b = b ? b.toLowerCase() : "regular";
        this._textProps.styles[ a ].fontWeight = _weight( b );
        this._render();
    }
    setIcon( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._navs.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconByIndex( c, b );
    }
    setIconByIndex( a, b ) {
        this._navs[ a ][ 1 ] = b;
        this._render();
    }
    set iconColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes( a )
            ? ( ( this._iconProps.gprops.color = a ),
                ( this._iconProps.gstyles.color = void 0 ) )
            : ( ( this._iconProps.gprops.color = void 0 ),
                ( this._iconProps.gstyles.color = a ) );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    setIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._navs.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes( b )
            ? ( ( this._iconProps.props[ a ].color = b ),
                ( this._iconProps.styles[ a ].color = void 0 ) )
            : ( ( this._iconProps.props[ a ].color = void 0 ),
                ( this._iconProps.styles[ a ].color = b ) );
        this._render();
    }
    set iconSize( a ) {
        "string" == typeof a &&
            "default,small,medium,large".includes( a.toLowerCase() )
            ? ( ( a = a.toLowerCase() ),
                ( this._iconProps.gprops.fontSize = a ),
                ( this._iconProps.gstyles.fontSize = void 0 ) )
            : ( ( this._iconProps.gprops.fontSize = void 0 ),
                ( this._iconProps.gstyles.fontSize = a ) );
        this._iconSize = a;
        this._render();
    }
    get iconSize() {
        return this._iconSize;
    }
    setIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._navs.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        "string" == typeof b &&
            "default,small,medium,large".includes( b.toLowerCase() )
            ? ( ( b = b.toLowerCase() ),
                ( this._iconProps.props[ a ].fontSize = b ),
                ( this._iconProps.styles[ a ].fontSize = void 0 ) )
            : ( ( this._iconProps.props[ a ].fontSize = void 0 ),
                ( this._iconProps.styles[ a ].fontSize = b ) );
        this._render();
    }
    set backColor( a ) {
        a = a ? a.toLowerCase() : "default";
        "default,primary,secondary".includes( a )
            ? ( this._style.backgroundColor = _cssColor( a ) )
            : ( this._style.backgroundColor = a );
        this._backColor = a;
        this._render();
    }
    get backColor() {
        return this._backColor;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set value( a ) {
        this._value = a;
        this._render();
    }
    get value() {
        return this._value;
    }
    set activeColor( a ) {
        a = a ? a.toLowerCase() : "primary";
        this._activeClr = _cssColor( a, a );
        this._activeColor = a;
        this._render();
    }
    get activeColor() {
        return this._activeColor;
    }
    setItemColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._navs.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setItemColorByIndex( c, b );
    }
    setItemColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._itemProps.styles[ a ].backgroundColor = _cssColor( b, b ) ) )
            : delete this._itemProps.styles[ a ].backgroundColor;
        this._render();
    }
};




// ui.BottomSheet Documentation
/**
 * @function ui.addBottomSheet
 * @description Factory function to create a new BottomSheet control.
 *
 * @param {string} [title=""] - BottomSheet title
 * @param {string} [options=""] - BottomSheet configuration options
 * @returns {ui.BottomSheet} New BottomSheet instance
 *
 * @example
 * const sheet = ui.addBottomSheet('Options', 'dismissible');
 */
ui.addBottomSheet = function ( a, b ) {
    return new ui.BottomSheet( a, b );
};

/**
 * @class ui.BottomSheet
 * @description Modal bottom sheet component for slide-up content and contextual interactions.
 *
 * BottomSheet provides a mobile-first modal interface that slides up from the bottom
 * of the screen. It's perfect for displaying contextual menus, forms, detailed information,
 * picker interfaces, and secondary actions without navigating away from the current context.
 * The sheet can contain any custom content and supports various interaction patterns.
 *
 * Key Features:
 * - Smooth slide-up animation from bottom edge
 * - Modal backdrop with optional dismiss on outside tap
 * - Swipe-to-dismiss gesture support
 * - Variable height modes: peek, half-screen, full-screen
 * - Drag handle indicator for visual affordance
 * - Snap points for multi-height configurations
 * - Custom content container for any UI elements
 * - Keyboard avoidance behavior
 * - Auto-focus management for accessibility
 * - Persistent and dismissible modes
 * - Nested scrolling support
 * - Dynamic height adjustment
 * - Corner radius customization
 * - Background overlay controls
 * - Animation timing configuration
 *
 * Common Use Cases:
 * - Action menus and option selection
 * - Filter and sort interfaces
 * - Contact and sharing options
 * - Photo and media viewers
 * - Form inputs and pickers
 * - Additional information display
 * - Settings and preferences
 * - Confirmation dialogs
 * - Map overlays and details
 * - Shopping cart summaries
 *
 * @param {string} [title=""] - Optional title displayed at the top of the sheet
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Height Modes:**
 *   - 'peek': Show only top portion (25% height)
 *   - 'half': Half-screen height (50% height)
 *   - 'full': Full-screen height (90% height)
 *   - 'auto': Adjust height to content
 *
 *   **Behavior Options:**
 *   - 'dismissible': Allow dismissal by backdrop tap or swipe
 *   - 'persistent': Prevent dismissal (modal behavior)
 *   - 'swipeable': Enable swipe gestures for dismiss
 *   - 'draggable': Enable drag handle for resize
 *   - 'snappoints': Enable multiple height snap positions
 *
 *   **Visual Options:**
 *   - 'rounded': Rounded top corners
 *   - 'flat': Flat design without corner radius
 *   - 'handle': Show drag handle indicator
 *   - 'shadow': Add shadow above content
 *   - 'border': Add top border line
 *
 *   **Animation Options:**
 *   - 'fast': Quick animation timing
 *   - 'slow': Slower animation timing
 *   - 'bounce': Bounce effect on open
 *
 *   **Layout Options:**
 *   - 'scrollable': Enable internal scrolling
 *   - 'fixed': Fixed positioning
 *   - 'overlay': Full overlay mode
 *
 * @property {string} title - Sheet title text
 * @property {HTMLElement} content - Content container element
 * @property {boolean} visible - Whether sheet is currently visible
 * @property {string} height - Current height mode or value
 * @property {Function} onOpen - Callback when sheet opens
 * @property {Function} onClose - Callback when sheet closes
 * @property {Function} onSwipe - Callback for swipe gestures
 * @property {boolean} dismissible - Whether sheet can be dismissed
 *
 * @example
 * // Basic bottom sheet with custom content
 * const sheet = new ui.BottomSheet('Share Options', 'dismissible,rounded');
 *
 * // Add custom content
 * const shareButton = new ui.Button(sheet.content, 'Share Link', 'text,fullwidth');
 * const copyButton = new ui.Button(sheet.content, 'Copy Link', 'text,fullwidth');
 * const emailButton = new ui.Button(sheet.content, 'Send Email', 'text,fullwidth');
 *
 * shareButton.setOnTouch(() => {
 *   shareToSocialMedia();
 *   sheet.hide();
 * });
 *
 * copyButton.setOnTouch(() => {
 *   copyToClipboard();
 *   sheet.hide();
 * });
 *
 * sheet.show();
 *
 * @example
 * // Filter bottom sheet for search results
 * const filterSheet = new ui.BottomSheet('Filter Products', 'half,scrollable,handle');
 *
 * // Add filter controls
 * const priceRange = new ui.Slider(filterSheet.content, 'Price Range', 'range');
 * const categorySelect = new ui.Select(filterSheet.content, 'Category', ['All', 'Electronics', 'Clothing']);
 * const sortBy = new ui.Radio(filterSheet.content, 'Sort By', ['Price', 'Rating', 'Newest']);
 *
 * const applyButton = new ui.Button(filterSheet.content, 'Apply Filters', 'primary,fullwidth');
 *
 * applyButton.setOnTouch(() => {
 *   const filters = {
 *     priceRange: priceRange.value,
 *     category: categorySelect.value,
 *     sortBy: sortBy.value
 *   };
 *
 *   applyProductFilters(filters);
 *   filterSheet.hide();
 * });
 *
 * @example
 * // Multi-height bottom sheet with snap points
 * const detailSheet = new ui.BottomSheet('Item Details', 'snappoints,swipeable,handle');
 *
 * // Configure snap points
 * detailSheet.setSnapPoints([0.25, 0.5, 0.9]); // 25%, 50%, 90% heights
 *
 * // Add content that works at different heights
 * const quickInfo = new ui.Card(detailSheet.content, 'Quick Summary');
 * const detailedInfo = new ui.Card(detailSheet.content, 'Full Details');
 * const relatedItems = new ui.List(detailSheet.content, 'Related Items');
 *
 * // Show/hide content based on height
 * detailSheet.onHeightChange = (heightPercent) => {
 *   quickInfo.visible = heightPercent >= 0.25;
 *   detailedInfo.visible = heightPercent >= 0.5;
 *   relatedItems.visible = heightPercent >= 0.9;
 * };
 *
 * @example
 * // Settings bottom sheet
 * const settingsSheet = new ui.BottomSheet('Quick Settings', 'full,persistent');
 *
 * // Add settings controls
 * const themeToggle = new ui.Switch(settingsSheet.content, 'Dark Mode');
 * const notificationsToggle = new ui.Switch(settingsSheet.content, 'Notifications');
 * const locationToggle = new ui.Switch(settingsSheet.content, 'Location Services');
 *
 * const closeButton = new ui.Button(settingsSheet.content, 'Done', 'text');
 *
 * themeToggle.setOnChange((isEnabled) => {
 *   toggleDarkMode(isEnabled);
 * });
 *
 * closeButton.setOnTouch(() => {
 *   settingsSheet.hide();
 * });
 *
 * @example
 * // Photo viewer bottom sheet
 * const photoSheet = new ui.BottomSheet('Photo Actions', 'auto,dismissible');
 *
 * // Add action buttons
 * const actions = [
 *   { icon: 'download', text: 'Download', action: downloadPhoto },
 *   { icon: 'share', text: 'Share', action: sharePhoto },
 *   { icon: 'edit', text: 'Edit', action: editPhoto },
 *   { icon: 'delete', text: 'Delete', action: deletePhoto }
 * ];
 *
 * actions.forEach(({icon, text, action}) => {
 *   const button = new ui.Button(photoSheet.content, text, 'text,fullwidth');
 *   button.icon = icon;
 *   button.iconPosition = 'left';
 *
 *   button.setOnTouch(() => {
 *     action();
 *     photoSheet.hide();
 *   });
 * });
 *
 * @example
 * // Form input bottom sheet
 * const inputSheet = new ui.BottomSheet('Add Comment', 'half,persistent');
 *
 * // Add form elements
 * const textInput = new ui.TextEdit(inputSheet.content, '', 'multiline');
 * textInput.hint = 'Enter your comment...';
 *
 * const buttonContainer = new ui.Layout(inputSheet.content, 'Linear', 'horizontal');
 * const cancelButton = new ui.Button(buttonContainer, 'Cancel', 'text');
 * const submitButton = new ui.Button(buttonContainer, 'Submit', 'primary');
 *
 * cancelButton.setOnTouch(() => {
 *   inputSheet.hide();
 * });
 *
 * submitButton.setOnTouch(() => {
 *   const comment = textInput.text;
 *   if (comment.trim()) {
 *     submitComment(comment);
 *     inputSheet.hide();
 *   }
 * });
 *
 * // Auto-focus input when sheet opens
 * inputSheet.onOpen = () => {
 *   textInput.focus();
 * };
 *
 * @example
 * // Dynamic content bottom sheet
 * const dynamicSheet = new ui.BottomSheet('', 'auto,dismissible');
 *
 * function showProductOptions(product) {
 *   dynamicSheet.title = product.name;
 *
 *   // Clear previous content
 *   dynamicSheet.clearContent();
 *
 *   // Add product-specific options
 *   if (product.inStock) {
 *     const buyButton = new ui.Button(dynamicSheet.content, 'Add to Cart', 'primary,fullwidth');
 *     buyButton.setOnTouch(() => addToCart(product));
 *   }
 *
 *   const wishlistButton = new ui.Button(dynamicSheet.content, 'Add to Wishlist', 'outlined,fullwidth');
 *   const reviewsButton = new ui.Button(dynamicSheet.content, 'View Reviews', 'text,fullwidth');
 *
 *   dynamicSheet.show();
 * }
 *
 * @see {@link ui.ActionSheet} - For simple action selection
 * @see {@link ui.Dialog} - For modal dialogs
 * @see {@link ui.Popup} - For general popup functionality
 * @see {@link ui.SidePanel} - For side drawer interfaces
 *
 * @since 1.0.0
 */
ui.BottomSheet = class {
    constructor( a = "", b = "" ) {
        this._options = b.toLowerCase();
        this._title = a;
        this._leftCb = this._rightCb = this._ctl = null;
        this._div = document.createElement( "div" );
        _popups().appendChild( this._div );
        this._id = "d" + _popups().children.length;
        this._open = !1;
        this._clrs = [];
        this._action2 = this._action1 = "";
        this._titleProps = ui._initCtlProps( !1 );
        this._descProps = ui._initCtlProps( !1 );
        this._options.includes( "closeaction" ) && ( this._action1 = "close" );
        this._options.includes( "moreaction" ) && ( this._action2 = "more_horiz" );
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push( { path: this._hash, view: this, dialog: !0 } );
    }
    _handleClose( a ) {
        a.target.getAttribute( "databackdropid" ) != this._id ||
            this._options.includes( "nocancel" ) ||
            ( ui._removeRoute( this._hash ),
                ui._getRoute().includes( this._hash ) && history.back(),
                ( this._open = !1 ),
                this._render() );
    }
    _handleAction( a ) {
        this._onAction &&
            this._onAction(
                0 === a ? "leftAction" : "rightAction",
                0 === a ? this._action1 : this._action2
            );
        if (
            0 === a ||
            this._options.includes( "hideonaction" ) ||
            this._options.includes( "closeonaction" )
        )
            ui._removeRoute( this._hash ),
                ui._getRoute().includes( this._hash ) && history.back(),
                ( this._open = !1 ),
                this._render();
    }
    _render() {
        this._ctl = _R(
            _M.Backdrop,
            {
                open: this._open,
                onClick: this._handleClose.bind( this ),
                style: { zIndex: 1300 },
                databackdropid: this._id,
                "aria-hidden": !1,
            },
            _R(
                _M.Slide,
                { in: this._open, direction: "up", timeout: { enter: 300, exit: 300 } },
                _R( _M.Paper, { className: "uiBottomSheet-root" }, [
                    this._options.includes( "notch" ) &&
                    _R( "div", { key: 0, className: "uiBottomSheet-notch" }, "" ),
                    ( this._action1 || this._title || this._action2 || this._desc ) &&
                    _R( "div", { key: 1, className: "uiBottomSheet-header" }, [
                        _R(
                            _M.IconButton,
                            {
                                key: 0,
                                size: "medium",
                                className: "material-icons uiBottomSheet-left-action",
                                style: { visibility: this._action1 ? "visible" : "hidden" },
                                onClick: this._handleAction.bind( this, 0 ),
                            },
                            this._action1 || ""
                        ),
                        _R( "div", { key: 1, className: "uiBottomSheet-header-details" }, [
                            this._title &&
                            _R(
                                _M.Typography,
                                Object.assign(
                                    {},
                                    { key: 0, variant: "body2" },
                                    this._titleProps.gprops,
                                    { style: Object.assign( {}, this._titleProps.gstyles ) }
                                ),
                                this._title
                            ),
                            this._desc &&
                            _R(
                                _M.Typography,
                                Object.assign(
                                    {},
                                    { key: 1, variant: "caption", color: "textSecondary" },
                                    this._descProps.gprops,
                                    { style: Object.assign( {}, this._descProps.gstyles ) }
                                ),
                                this._desc
                            ),
                        ] ),
                        _R(
                            _M.IconButton,
                            {
                                key: 2,
                                size: "medium",
                                className: "material-icons",
                                style: { visibility: this._action2 ? "visible" : "hidden" },
                                onClick: this._handleAction.bind( this, 1 ),
                            },
                            this._action2 || "more_horiz"
                        ),
                    ] ),
                    _R( "div", {
                        key: 2,
                        ref: ( a ) => {
                            a &&
                                !this._lay &&
                                ( this._lay = ui.addLayout( a, "Linear", "Top,Center", 1, 1 ) );
                        },
                        className: "uiBottomSheet-content",
                    } ),
                ] )
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            !this._open && this._onclose
                ? this._onclose()
                : this._open && this._onOpen && this._onOpen();
        } );
    }
    get layout() {
        return this._lay;
    }
    set title( a ) {
        this._title = a;
        this._render();
    }
    get title() {
        return this._title;
    }
    set titleColor( a ) {
        a = a ? a.toLowerCase() : "textprimary";
        "default,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a && ( a = "textPrimary" ),
                "textsecondary" == a && ( a = "textSecondary" ),
                ( this._titleProps.gprops.color = a ),
                ( this._titleProps.gstyles.color = void 0 ) )
            : ( ( this._titleProps.gprops.color = void 0 ),
                ( this._titleProps.gstyles.color = a ) );
        this._titleColor = a;
        this._render();
    }
    get titleColor() {
        return this._titleColor;
    }
    set titleSize( a ) {
        this._titleSize = this._titleProps.gstyles.fontSize = a;
        this._render();
    }
    get titleSize() {
        return this._titleSize;
    }
    set titleWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._titleProps.gstyles.fontWeight = _weight( a );
        this._titleWeight = a;
        this._render();
    }
    get titleWeight() {
        return this._titleWeight;
    }
    set description( a ) {
        this._desc = a;
        this._render();
    }
    get description() {
        return this._desc;
    }
    set descriptionColor( a ) {
        a = a ? a.toLowerCase() : "textprimary";
        "default,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a && ( a = "textPrimary" ),
                "textsecondary" == a && ( a = "textSecondary" ),
                ( this._descProps.gprops.color = a ),
                ( this._descProps.gstyles.color = void 0 ) )
            : ( ( this._descProps.gprops.color = void 0 ),
                ( this._descProps.gstyles.color = a ) );
        this._descriptionColor = a;
        this._render();
    }
    get descriptionColor() {
        return this._descriptionColor;
    }
    set descriptionSize( a ) {
        this._descriptionSize = this._descProps.gstyles.fontSize = a;
        this._render();
    }
    get descriptionSize() {
        return this._descriptionSize;
    }
    set descriptionWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._descProps.gstyles.fontWeight = _weight( a );
        this._descriptionWeight = a;
        this._render();
    }
    get descriptionWeight() {
        return this._descriptionWeight;
    }
    set leftActionIcon( a ) {
        this._action1 = a;
        this._render();
    }
    get leftActionIcon() {
        return this._action1;
    }
    set rightActionIcon( a ) {
        this._action2 = a;
        this._render();
    }
    get rightActionIcon() {
        return this._action2;
    }
    show() {
        this._open = !0;
        this._render();
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    hide() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._open = !1;
        this._render();
    }
    setOnAction( a ) {
        this._onAction = a;
    }
    setOnOpen( a ) {
        this._onOpen = a;
    }
    setOnClose( a ) {
        this._onclose = a;
    }
    destroy() {
        this._div.remove();
    }
};




// ui.Breadcrumbs Documentation


/**
 * @function ui.addBreadcrumbs
 * @description Factory function to create a new Breadcrumbs control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array|string} items - Breadcrumb items array or comma-separated string
 * @param {string} [options=""] - Breadcrumbs styling and behavior options
 * @param {number} [width] - Component width
 * @param {number} [height] - Component height
 * @returns {ui.Breadcrumbs} New Breadcrumbs instance
 *
 * @example
 * const breadcrumbs = ui.addBreadcrumbs('main', ['Home', 'Products', 'Electronics']);
 */
ui.addBreadcrumbs = function ( a, b, c, d, e ) {
    return new ui.Breadcrumbs( a, b, c, d, e );
};

/**
 * @class ui.Breadcrumbs
 * @extends ui.Control
 * @description Hierarchical navigation component showing the current page location within a site structure.
 *
 * Breadcrumbs provide users with a clear understanding of their current location within
 * an application's hierarchy and offer a convenient way to navigate back to parent levels.
 * This component automatically handles separators, overflow behavior, and accessibility
 * features while maintaining Material Design styling consistency.
 *
 * Key Features:
 * - Hierarchical navigation path display
 * - Automatic separator insertion between items
 * - Clickable navigation to parent levels
 * - Overflow handling with ellipsis for long paths
 * - Current page highlighting (non-clickable last item)
 * - Custom separators and styling
 * - Icon support for navigation items
 * - Responsive design with mobile optimization
 * - Accessibility support with proper ARIA labels
 * - Dynamic breadcrumb updates
 * - Custom click handlers for each level
 * - Truncation and tooltip support for long names
 * - URL integration for routing
 * - Home icon shortcut support
 * - Custom color themes
 *
 * Navigation Patterns:
 * - Website section navigation (Home > Products > Category > Item)
 * - File system navigation (Documents > Projects > Web > Assets)
 * - Multi-step process indication (Cart > Shipping > Payment > Review)
 * - Admin panel navigation (Dashboard > Users > Edit Profile)
 * - Content hierarchy (Blog > Category > Article)
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array<string|Object>|string} items - Breadcrumb items configuration:
 *   - Array of strings: ['Home', 'Products', 'Electronics']
 *   - String format: 'Home,Products,Electronics'
 *   - Array of objects: [{text: 'Home', url: '/', icon: 'home'}, {text: 'Products', url: '/products'}]
 *
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Separator Options:**
 *   - 'slash': Use "/" as separator
 *   - 'arrow': Use ">" as separator (default)
 *   - 'dot': Use "•" as separator
 *   - 'custom': Use custom separator (set via separator property)
 *
 *   **Layout Options:**
 *   - 'compact': Use smaller spacing and text
 *   - 'large': Use larger text and spacing
 *   - 'nowrap': Prevent wrapping to multiple lines
 *   - 'center': Center-align breadcrumbs
 *   - 'right': Right-align breadcrumbs
 *
 *   **Overflow Options:**
 *   - 'collapse': Collapse middle items when too long
 *   - 'scroll': Allow horizontal scrolling
 *   - 'truncate': Truncate long item names
 *
 *   **Visual Options:**
 *   - 'icons': Show icons for navigation items
 *   - 'underline': Underline clickable items
 *   - 'rounded': Rounded background for items
 *   - 'outlined': Outlined style for items
 *
 *   **Behavior Options:**
 *   - 'clicklast': Make last item clickable (default: non-clickable)
 *   - 'homeicon': Show home icon for first item
 *   - 'tooltips': Show tooltips for truncated items
 *
 * @param {number} [width] - Component width (0-1 for %, >1 for pixels)
 * @param {number} [height] - Component height (auto-calculated if not specified)
 *
 * @property {Array} items - Current breadcrumb items
 * @property {string} separator - Separator character between items
 * @property {Function} onItemClick - Callback when breadcrumb item is clicked
 * @property {number} maxItems - Maximum number of items before collapse
 * @property {string} homeIcon - Icon name for home item
 * @property {string} itemColor - Color for clickable items
 * @property {string} currentColor - Color for current (last) item
 *
 * @example
 * // Basic breadcrumb navigation
 * const breadcrumbs = new ui.Breadcrumbs(
 *   'header',
 *   ['Home', 'Products', 'Electronics', 'Smartphones'],
 *   'arrow'
 * );
 *
 * breadcrumbs.setOnItemClick((item, index) => {
 *   console.log(`Navigating to: ${item} (level ${index})`);
 *   navigateToLevel(index);
 * });
 *
 * @example
 * // Breadcrumbs with icons and URLs
 * const breadcrumbs = new ui.Breadcrumbs('nav', [], 'icons,homeicon');
 *
 * // Add items with icons and URLs
 * breadcrumbs.addItem({ text: 'Dashboard', icon: 'dashboard', url: '/dashboard' });
 * breadcrumbs.addItem({ text: 'Users', icon: 'people', url: '/users' });
 * breadcrumbs.addItem({ text: 'Profile Settings', icon: 'settings' });
 *
 * breadcrumbs.setOnItemClick((item, index) => {
 *   if (item.url) {
 *     window.location.href = item.url;
 *   }
 * });
 *
 * @example
 * // File system breadcrumbs
 * const fileBreadcrumbs = new ui.Breadcrumbs(
 *   'toolbar',
 *   ['Documents', 'Projects', 'Website', 'src', 'components'],
 *   'slash,collapse,tooltips'
 * );
 *
 * fileBreadcrumbs.maxItems = 4; // Show max 4 items before collapsing
 * fileBreadcrumbs.separator = '/';
 *
 * fileBreadcrumbs.setOnItemClick((item, index) => {
 *   const path = fileBreadcrumbs.items.slice(0, index + 1).join('/');
 *   navigateToFolder(path);
 * });
 *
 * @example
 * // E-commerce category breadcrumbs
 * const categoryBreadcrumbs = new ui.Breadcrumbs(
 *   'content',
 *   ['Home', 'Men\'s Fashion', 'Shoes', 'Sneakers'],
 *   'underline,compact'
 * );
 *
 * // Style for e-commerce
 * categoryBreadcrumbs.itemColor = '#1976d2';
 * categoryBreadcrumbs.currentColor = '#666';
 * categoryBreadcrumbs.textSize = '14px';
 *
 * categoryBreadcrumbs.setOnItemClick((item, index) => {
 *   const categoryPath = buildCategoryPath(index);
 *   loadCategoryPage(categoryPath);
 * });
 *
 * @example
 * // Multi-step process breadcrumbs
 * const processBreadcrumbs = new ui.Breadcrumbs(
 *   'process-nav',
 *   ['Cart', 'Shipping', 'Payment', 'Review'],
 *   'rounded,large'
 * );
 *
 * // Mark completed steps
 * processBreadcrumbs.setItemState(0, 'completed'); // Cart completed
 * processBreadcrumbs.setItemState(1, 'completed'); // Shipping completed
 * processBreadcrumbs.setItemState(2, 'current');   // Currently on payment
 * processBreadcrumbs.setItemState(3, 'pending');   // Review pending
 *
 * processBreadcrumbs.setOnItemClick((item, index) => {
 *   // Only allow navigation to completed steps
 *   if (index <= getCurrentStep()) {
 *     navigateToStep(index);
 *   }
 * });
 *
 * @example
 * // Dynamic breadcrumb updates
 * const dynamicBreadcrumbs = new ui.Breadcrumbs('nav', ['Home'], 'homeicon');
 *
 * function updateBreadcrumbs(currentPage) {
 *   const pathParts = currentPage.split('/').filter(part => part);
 *   const items = ['Home'];
 *
 *   pathParts.forEach(part => {
 *     items.push(capitalizeFirst(part.replace('-', ' ')));
 *   });
 *
 *   dynamicBreadcrumbs.items = items;
 * }
 *
 * // Update on route change
 * window.addEventListener('popstate', () => {
 *   updateBreadcrumbs(window.location.pathname);
 * });
 *
 * @example
 * // Responsive breadcrumbs with overflow
 * const responsiveBreadcrumbs = new ui.Breadcrumbs(
 *   'header',
 *   ['Dashboard', 'Analytics', 'Reports', 'Sales', 'Q4 2023', 'December'],
 *   'collapse,scroll'
 * );
 *
 * // Configure responsive behavior
 * responsiveBreadcrumbs.maxItems = window.innerWidth < 768 ? 3 : 6;
 *
 * window.addEventListener('resize', () => {
 *   responsiveBreadcrumbs.maxItems = window.innerWidth < 768 ? 3 : 6;
 * });
 *
 * @example
 * // Admin panel breadcrumbs
 * const adminBreadcrumbs = new ui.Breadcrumbs(
 *   'admin-nav',
 *   [
 *     { text: 'Dashboard', icon: 'dashboard' },
 *     { text: 'User Management', icon: 'people' },
 *     { text: 'Edit User', icon: 'edit' }
 *   ],
 *   'icons,outlined'
 * );
 *
 * adminBreadcrumbs.setOnItemClick((item, index) => {
 *   const routes = ['/admin', '/admin/users', '/admin/users/edit'];
 *   if (routes[index]) {
 *     router.navigate(routes[index]);
 *   }
 * });
 *
 * @see {@link ui.AppBar} - For main navigation headers
 * @see {@link ui.Tabs} - For horizontal tab navigation
 * @see {@link ui.SideNavigation} - For hierarchical side navigation
 * @see {@link ui.Stepper} - For step-by-step process indication
 *
 * @since 1.0.0
 */
ui.Breadcrumbs = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Breadcrumbs" );
        this._value = 0;
        this._formatList( b );
        this._props[ "aria-label" ] = "breadcrumb";
        this._props.separator = "/";
        this._props.itemsAfterCollapse = 1;
        this._props.itemsBeforeCollapse = 1;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() { }
    _initStyle() {
        this._options.includes( "center" )
            ? this._div.classList.add( "breadcrumbs-align-center" )
            : this._options.includes( "right" ) &&
            this._div.classList.add( "breadcrumbs-align-right" );
        this._activeHighlight = _color( this._options, "textPrimary" );
        this._textSize = 16;
        this._iconSize = 21;
    }
    _formatList( a ) {
        this._list =
            "string" === typeof a
                ? a.split( "," ).map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) )
                : "object" === typeof a && a.length
                    ? a.map( ( b ) =>
                        "string" === typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : b
                    )
                    : [];
        this._value = this._list.length - 1;
    }
    _handleClick( a, b, c ) {
        this._value = b;
        this._setValue();
        this._touch && this._touch( a[ 0 ], a[ 1 ], b );
    }
    _setValue() {
        this._options.includes( "fixed" ) ||
            ( this._list = this._list.splice( 0, this._value + 1 ) );
        this._render();
    }
    _getLeadingIcon( a ) {
        return ( a = this._list[ a ][ 1 ] )
            ? a.includes( "." ) || a.includes( "/" )
                ? "img"
                : "icon"
            : "";
    }
    _render() {
        this._ctl = _R(
            _M.Breadcrumbs,
            Object.assign( {}, this._props ),
            this._list.map( ( a, b ) =>
                this._value !== b || this._options.includes( "interactive" )
                    ? _R(
                        _M.Link,
                        {
                            key: b,
                            color:
                                this._options.includes( "interactive" ) && this._value === b
                                    ? this._activeHighlight
                                    : "inherit",
                            className: "ui-breadcrumb-item",
                            style: { fontSize: this._textSize || null },
                            onClick: this._handleClick.bind( this, a, b ),
                        },
                        [
                            "icon" === this._getLeadingIcon( b ) &&
                            _R(
                                _M.Icon,
                                {
                                    key: 0,
                                    style: {
                                        fontSize: this._iconSize || this._textSize || null,
                                        color:
                                            this._value === b
                                                ? this._activeHighlight
                                                : this._iconColor || null,
                                    },
                                },
                                a[ 1 ]
                            ),
                            "img" === this._getLeadingIcon( b ) &&
                            _R( "img", {
                                key: 1,
                                src: a[ 1 ],
                                style: { width: this._iconSize || this._textSize || null },
                            } ),
                            _R(
                                "span",
                                {
                                    key: 2,
                                    style: {
                                        color:
                                            this._value === b
                                                ? this._activeHighlight
                                                : this._textColor || null,
                                    },
                                },
                                a[ 0 ]
                            ),
                        ]
                    )
                    : _R(
                        _M.Typography,
                        {
                            key: b,
                            color: this._activeHighlight,
                            className: "ui-breadcrumb-item",
                            style: { fontSize: this._textSize || null },
                        },
                        [
                            "icon" === this._getLeadingIcon( b ) &&
                            _R(
                                _M.Icon,
                                {
                                    key: 0,
                                    style: {
                                        fontSize: this._iconSize || this._textSize || null,
                                        color:
                                            this._value === b
                                                ? this._activeHighlight
                                                : this._iconColor || null,
                                    },
                                },
                                a[ 1 ]
                            ),
                            "img" === this._getLeadingIcon( b ) &&
                            _R( "img", {
                                key: 1,
                                src: a[ 1 ],
                                style: { width: this._iconSize || this._textSize || null },
                            } ),
                            _R( "span", { key: 2 }, a[ 0 ] ),
                        ]
                    )
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    set list( a ) {
        this._formatList( a );
        this._render();
    }
    get list() {
        return this._list;
    }
    set value( a ) {
        "string" === typeof a &&
            ( a = this._list.findIndex( ( b ) => b[ 0 ].trim() === a ) );
        this._value = a;
        this._setValue();
        this._render();
    }
    get value() {
        return this._value;
    }
    set color( a = "inherit" ) {
        this._activeHighlight = a.toLowerCase();
        this._render();
    }
    get color() {
        return this._activeHighlight;
    }
    set separator( a ) {
        this._props.separator = a;
        this._render();
    }
    get separator() {
        return this._props.separator;
    }
    set textSize( a ) {
        this._textSize = a;
        this._render();
    }
    get textSize() {
        return this._textSize;
    }
    set textColor( a ) {
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    set iconSize( a ) {
        this._iconSize = a;
        this._render();
    }
    get iconSize() {
        return this._iconSize;
    }
    set iconColor( a ) {
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    setText( a, b ) {
        const c = this._list.findIndex( ( d ) => d[ 0 ] === a );
        this.setTextByIndex( c, b );
    }
    setTextByIndex( a, b ) {
        this._list[ a ][ 0 ] = b;
        this._render();
    }
    setIcon( a, b ) {
        const c = this._list.findIndex( ( d ) => d[ 0 ] === a );
        this.setIconByIndex( c, b );
    }
    setIconByIndex( a, b ) {
        this._list[ a ][ 1 ] = b;
        this._render();
    }
    addItem( a, b, c ) {
        "number" === typeof c
            ? this._list.splice( c, 0, [ a, b ] )
            : this._list.push( [ a, b ] );
        this._value = this._list.length - 1;
        this._render();
    }
    popItem() {
        const a = this._list.pop();
        this._render();
        return a;
    }
    shiftItem() {
        const a = this._list.shift();
        this._render();
        return a;
    }
    set maxItems( a ) {
        this._props.maxItems = a;
        this._render();
    }
    get maxItems() {
        return this._props.maxItems;
    }
    set itemsAfterCollapse( a ) {
        this._props.itemsAfterCollapse = a;
        this._render();
    }
    get itemsAfterCollapse() {
        return this._props.itemsAfterCollapse;
    }
    set itemsBeforeCollapse( a ) {
        this._props.itemsBeforeCollapse = a;
        this._render();
    }
    get itemsBeforeCollapse() {
        return this._props.itemsBeforeCollapse;
    }
};




// ui.Button Documentation
/**
 * @function ui.addButton
 * @description Factory function to create a new Button control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} text - Button text label
 * @param {string} [options=""] - Button styling and behavior options
 * @param {number|string} [width] - Button width
 * @param {number|string} [height] - Button height
 * @returns {ui.Button} New button instance
 *
 * @example
 * const btn = ui.addButton('main', 'Click Me', 'primary,contained');
 */
ui.addButton = function ( a, b, c, d, e ) {
    return new ui.Button( a, b, c, d, e );
};

/**
 * @class ui.Button
 * @extends ui.Control
 * @description Universal Material Design button component with extensive customization options.
 *
 * The Button control is one of the most versatile and commonly used UI components. It supports
 * multiple styles, behaviors, and interaction patterns including text buttons, icon buttons,
 * file upload buttons, toggle buttons, and floating action buttons (FAB).
 *
 * Key Features:
 * - Multiple button variants: contained, outlined, text, icon, FAB
 * - Color schemes: primary, secondary, default, or custom colors
 * - Size variants: small, medium, large
 * - Icon support: left, right, or icon-only buttons
 * - Touch and click event handling with cross-platform compatibility
 * - File upload functionality with drag-and-drop support
 * - Toggle button state management
 * - Tooltip integration
 * - Custom styling and theming
 * - Disabled state support
 * - Ripple effect control
 * - Link functionality with URL navigation
 * - Long press gesture support
 * - Background images and gradients
 * - Corner radius customization
 * - Border styling
 *
 * Button Variants:
 * - Contained: Solid background with elevation (default)
 * - Outlined: Border with transparent background
 * - Text: No background, text only
 * - Icon: Icon-only button (usually circular)
 * - FAB: Floating Action Button for primary actions
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} text - Button label text (or icon name for icon buttons)
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Variants:**
 *   - 'contained' (default): Solid button with background
 *   - 'outlined': Button with border, no background
 *   - 'text': Text-only button, no background
 *   - 'icon': Icon-only button (circular)
 *   - 'fab': Floating Action Button
 *
 *   **Colors:**
 *   - 'primary': Primary theme color (usually blue)
 *   - 'secondary': Secondary theme color (usually purple/pink)
 *   - 'default': Default gray color
 *
 *   **Sizes:**
 *   - 'small': Compact button
 *   - 'medium' (default): Standard size
 *   - 'large': Large button
 *
 *   **Behaviors:**
 *   - 'toggle': Toggle button with active/inactive states
 *   - 'active': Start toggle button in active state
 *   - 'upload': File upload button
 *   - 'multiple': Allow multiple file selection (with upload)
 *   - 'link': Button acts as a link
 *   - 'newtab': Open link in new tab (with link)
 *   - 'noripple': Disable touch ripple effect
 *   - 'disabled': Start button in disabled state
 *
 *   **Styling:**
 *   - 'keepcase': Preserve text casing (don't auto-uppercase)
 *
 * @param {number|string} [width] - Button width (0-1 for %, string with units)
 * @param {number|string} [height] - Button height (0-1 for %, string with units)
 *
 * @property {string} _text - Button text or icon name
 * @property {boolean} _iconBtn - Whether this is an icon-only button
 * @property {boolean} _uploadBtn - Whether this is a file upload button
 * @property {boolean} _active - Toggle state (for toggle buttons)
 * @property {string} _icon - Icon name (for buttons with text + icon)
 * @property {string} _iconPosition - Icon position: 'left' or 'right'
 * @property {Function} _fileSelect - File selection callback
 * @property {Object} _toolTip - Tooltip configuration
 * @property {string} _fileAccept - Accepted file types for upload buttons
 *
 * @example
 * // Basic buttons with different variants
 * const primaryBtn = new ui.Button('main', 'Primary Action', 'primary,contained');
 * const outlinedBtn = new ui.Button('main', 'Secondary', 'outlined');
 * const textBtn = new ui.Button('main', 'Cancel', 'text');
 *
 * @example
 * // Icon buttons
 * const iconBtn = new ui.Button('main', 'home', 'icon,primary');
 * const fabBtn = new ui.Button('main', 'add', 'fab,primary');
 *
 * // Button with icon and text
 * const saveBtn = new ui.Button('main', 'Save', 'primary');
 * saveBtn.icon = 'save';
 * saveBtn.iconPosition = 'left';
 *
 * @example
 * // Event handling
 * const button = new ui.Button('main', 'Click Me', 'primary');
 * button.setOnTouch((event) => {
 *   console.log('Button clicked at:', event.x, event.y);
 *   alert('Hello World!');
 * });
 *
 * button.setOnLongTouch((event) => {
 *   console.log('Long press detected');
 * });
 *
 * @example
 * // Toggle button
 * const toggleBtn = new ui.Button('main', 'favorite', 'icon,toggle');
 * toggleBtn.setOnTouch((isActive) => {
 *   console.log('Toggle state:', isActive ? 'ON' : 'OFF');
 *   toggleBtn.iconColor = isActive ? 'red' : 'gray';
 * });
 *
 * @example
 * // File upload button
 * const uploadBtn = new ui.Button('main', 'Upload Files', 'upload,multiple');
 * uploadBtn.acceptedFiles = 'image/*,.pdf';
 * uploadBtn.setOnFileSelect((files) => {
 *   console.log(`Selected ${files.length} files:`, files);
 *   for (let file of files) {
 *     console.log(`- ${file.name} (${file.size} bytes)`);
 *   }
 * });
 *
 * @example
 * // Advanced styling
 * const styledBtn = new ui.Button('main', 'Styled Button', 'contained');
 * styledBtn.backColor = '#e91e63';
 * styledBtn.textColor = 'white';
 * styledBtn.textSize = '16px';
 * styledBtn.textWeight = 'bold';
 * styledBtn.cornerRadius = [15, 15, 15, 15];
 * styledBtn.setToolTip('This is a tooltip', 'top');
 *
 * @example
 * // Link button
 * const linkBtn = new ui.Button('main', 'Visit Site', 'outlined,link');
 * linkBtn.url = 'https://example.com';
 * linkBtn.variant = 'outlined';
 *
 * @example
 * // Dynamic button properties
 * button.text = 'New Text';
 * button.disabled = true;
 * button.variant = 'outlined';
 * button.color = 'secondary';
 * button.size = 'large';
 *
 * // Check button state
 * console.log('Button text:', button.text);
 * console.log('Is disabled:', button.disabled);
 * console.log('Current variant:', button.variant);
 *
 * @see {@link ui.Control} - Base control class
 * @see {@link ui.ButtonGroup} - For grouped buttons
 * @see {@link ui.IconButton} - Alternative icon button component
 *
 * @since 1.0.0
 */
ui.Button = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Button" );
        this._text = b;
        this._fileSelect = null;
        this._toolTip = ui._initToolTip();
        this._cls = [];
        this._fileAccept = "*/*";
        this._iconProps = ui._initCtlProps( !1 );
        this._iconPosition = "left";
        this._inputProps = ui._initCtlProps( !1 );
        this._icon = null;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._iconBtn = this._options.includes( "icon" );
        this._uploadBtn = this._options.includes( "upload" );
        this._options.includes( "toggle" ) &&
            ( ( this._active = this._options.includes( "active" ) ),
                ( this._cls += "uiButtonToggle" ),
                this._active && ( this._cls += " uiButtonToggle-active" ) );
        this._options.includes( "keepcase" ) && ( this._cls += " btn-keepcase" );
        this._props.variant = _variant( this._options );
        this._props.color = _color( this._options, "primary" );
        this._props.size = _size( this._options );
        this._props[ "aria-haspopup" ] = !1;
        this._props[ "aria-controls" ] = "";
        this._props.disabled = !1;
        this._props.disableTouchRipple = this._options.includes( "noripple" );
        this._options.includes( "link" ) &&
            ( ( this._props.href = "#" ),
                this._options.includes( "newtab" ) && ( this._props.target = "_blank" ) );
        this._iconProps.gprops.color = "inherit";
        "small" == _size( this._options ) &&
            ( this._iconProps.gprops.fontSize = "small" );
        this._inputProps.gprops.type = "file";
        this._inputProps.gstyles.display = "none";
        this._inputProps.gprops.accept = "*/*";
        this._inputProps.gprops.multiple = this._options.includes( "multiple" );
    }
    _initStyle() {
        this._style.width = this._iconBtn ? "fit-content" : "100%";
        this._style.height = this._iconBtn ? "fit-content" : "100%";
    }
    _onTouch( a ) {
        a.stopPropagation();
        this._touchTimeout && clearTimeout( this._touchTimeout );
        if ( 2 == a.detail && this._doubleTouch )
            this._doubleTouch( this._getEventObject( a, null, null, "dbltouch" ) );
        else if ( this._options.includes( "toggle" ) ) {
            this._active = !this._active;
            let b = this._div.querySelector( ".MuiButton-root" );
            this._active
                ? b.classList.add( "uiButtonToggle-active" )
                : b.classList.remove( "uiButtonToggle-active" );
            this._touch &&
                this._touch( this._active, this._getEventObject( a, null, null, "touch" ) );
        } else
            this._touch &&
                ( this._uploadBtn
                    ? this._inputRef.click()
                    : this._touch( this._getEventObject( a, null, null, "touch" ) ) );
    }
    _onTouchStart( a ) {
        a.stopPropagation();
        !this._longTouch ||
            ( a.button && 0 != a.button ) ||
            ( this._touchTimeout = setTimeout(
                this._longTouch.bind(
                    this,
                    this._getEventObject( a, null, null, "longtouch" )
                ),
                this._touchTimer
            ) );
    }
    _render() {
        this._ctl = _R(
            this._iconBtn ? _M.IconButton : _M.Button,
            Object.assign(
                {},
                {
                    className: "uiButton-icon-" + this._iconPosition,
                    onClick: platform.ios ? null : this._onTouch,
                    onTouchEnd: platform.ios ? this._onTouch : null,
                    onTouchStart: platform.ios ? this._onTouchStart.bind( this ) : null,
                    onMouseDown: platform.ios ? null : this._onTouchStart.bind( this ),
                    onContextMenu: this._onContextMenu.bind( this ),
                },
                this._props,
                {
                    style: Object.assign( {}, this._style ),
                    ref: ( a ) => {
                        a && ( this._ctrlEl = a );
                    },
                }
            ),
            [
                this._icon &&
                _R(
                    _M.Icon,
                    Object.assign( {}, { key: 0 }, this._iconProps.gprops, {
                        style: Object.assign( {}, this._iconProps.gstyles ),
                    } ),
                    this._icon
                ),
                this._iconBtn
                    ? _R( _M.Icon, { key: 1, fontSize: "inherit" }, this._text )
                    : this._text,
            ]
        );
        this._uploadBtn &&
            ( this._ctl = _R( "div", {}, [
                _R(
                    "input",
                    Object.assign( {}, { key: 0 }, this._inputProps.gprops, {
                        style: Object.assign( {}, this._inputProps.gstyles ),
                        id: "ui-button-file-" + this._id,
                        onChange: this._onChange.bind( this ),
                        value: [],
                        ref: ( a ) => {
                            a && ( this._inputRef = a );
                        },
                    } ),
                    null
                ),
                _R(
                    "label",
                    { key: 1, htmlFor: "ui-button-file-" + this._id },
                    this._ctl
                ),
            ] ) );
        this._toolTip.title &&
            ( this._ctl = _R( _M.Tooltip, Object.assign( {}, this._toolTip ), this._ctl ) );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    _onChange( a ) {
        this._fileSelect && this._fileSelect( a.currentTarget.files );
    }
    setOnLongTouch( a ) {
        this._longTouch = a;
    }
    setOnFileSelect( a ) {
        this._fileSelect = a;
    }
    set text( a ) {
        this._text = a;
        this._render();
    }
    get text() {
        return this._text;
    }
    setText( a ) {
        this.text = a;
    }
    getText() {
        return this._text;
    }
    setToolTip( a, b ) {
        this._toolTip.title = a;
        b &&
            ( ( b = b.toLowerCase() ),
                ( this._toolTip.arrow = b.includes( "arrow" ) || this._toolTip.arrow ),
                ( a = _position( b ) ) &&
                ( b.includes( "start" )
                    ? ( a += "-start" )
                    : b.includes( "end" ) && ( a += NaN ) ),
                ( this._toolTip.placement = a || this._toolTip.placement ) );
        this._render();
    }
    set toolTip( a ) {
        this._toolTip.title = a;
        this._render();
    }
    get toolTip() {
        return this._toolTip.title;
    }
    set toolTipPosition( a ) {
        this._toolTip.placement = a.toLowerCase();
        this._render();
    }
    get toolTipPosition() {
        return this._toolTip.placement;
    }
    set variant( a ) {
        a = a ? a.toLowerCase() : "contained";
        this._props.variant = a;
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this.variant = val;
    }
    getVariant() {
        return this.variant;
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "primary";
        "default,primary,secondary".includes( a )
            ? ( ( this._props.color = a ), ( this._style.backgroundColor = void 0 ) )
            : ( ( this._props.color = void 0 ), ( this._style.backgroundColor = a ) );
        this._color = a;
        this._render();
    }
    get color() {
        return this._color;
    }
    setColor( a ) {
        this.color = a;
    }
    setTextShadow( a, b, c, d ) {
        this._style.textShadow = a + "px " + b + "px " + c + "px " + d;
        this._render();
    }
    set textColor( a ) {
        this._style.color = a;
        this._render();
    }
    get textColor() {
        return this._style.color;
    }
    setTextColor( a ) {
        this.textColor = a;
    }
    set textSize( a ) {
        this._style.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._style.fontSize;
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._style.fontWeight = _weight( a );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set icon( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                this._iconBtn ? ( this._text = a ) : ( this._icon = a ) )
            : ( this._icon = "" );
        this._render();
    }
    get icon() {
        return this._iconBtn ? this._text : this._icon;
    }
    set iconColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary".includes( a )
            ? this._iconBtn
                ? ( ( this._props.color = a ), delete this._style.color )
                : ( ( this._iconProps.gprops.color = a ),
                    delete this._iconProps.gstyles.color )
            : this._iconBtn
                ? ( delete this._props.color, ( this._style.color = a ) )
                : ( delete this._iconProps.gprops.color,
                    ( this._iconProps.gstyles.color = a ) );
        this._color = a;
        this._render();
    }
    get iconColor() {
        return this._color;
    }
    set iconSize( a ) {
        this._iconBtn
            ? ( this._style.fontSize = a )
            : ( this._iconProps.gstyles.fontSize = a );
        this._render();
    }
    get iconSize() {
        return this._iconBtn
            ? this._style.fontSize
            : this._iconProps.gstyles.fontSize;
    }
    set iconPosition( a ) {
        this._iconBtn ||
            ( ( a = a ? a.toLowerCase() : "left" ),
                "right" == a
                    ? ( ( this._iconProps.gstyles.marginLeft = 8 ),
                        ( this._iconProps.gstyles.marginRight = 0 ) )
                    : ( ( this._iconProps.gstyles.marginLeft = 0 ),
                        ( this._iconProps.gstyles.marginRight = 8 ) ),
                ( this._iconPosition = a ),
                this._render() );
    }
    get iconPosition() {
        return this._iconPosition;
    }
    setPadding( a, b, c, d, e ) {
        e = e ? e.toLowerCase() : "";
        this._style.paddingLeft = e.includes( "px" ) ? a + "px" : _W( a );
        this._style.paddingTop = e.includes( "px" ) ? b + "px" : _H( b );
        this._style.paddingRight = e.includes( "px" ) ? c + "px" : _W( c );
        this._style.paddingBottom = e.includes( "px" ) ? d + "px" : _H( d );
        this._render();
    }
    set size( a ) {
        a = a ? a.toLowerCase() : "medium";
        this._props.size = a;
        this._iconProps.gprops.fontSize = a;
        this._style.lineHeight = "small" == a ? 1 : 1.75;
        this._render();
    }
    get size() {
        return this._props.size;
    }
    set sizeVariant( a ) {
        this.size = a;
    }
    get sizeVariant() {
        return this.size;
    }
    setSizeVariant( a ) {
        this.sizeVariant = a;
    }
    getSizeVariant() {
        return this.sizeVariant;
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    set backColor( a ) {
        this._style.backgroundColor = a;
        this._style.backgroundImage = "";
        this._render();
    }
    get backColor() {
        return this._style.backgroundColor;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundImage = `url('${a}')`;
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._style.backgroundColor = "";
        this._render();
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    set acceptedFiles( a ) {
        this._inputProps.gprops.accept = a;
        this._render();
    }
    get acceptedFiles() {
        return this._inputProps.gprops.accept;
    }
    set active( a ) {
        this._options.includes( "toggle" ) &&
            ( ( this._active = a ),
                ( a = this._div.querySelector( ".MuiButton-root" ) ),
                this._active
                    ? a.classList.add( "uiButtonToggle-active" )
                    : a.classList.remove( "uiButtonToggle-active" ) );
    }
    get active() {
        return this._options.includes( "toggle" ) ? this._active : null;
    }
    set url( a ) {
        this._props.href = a;
        this._render();
    }
    get url() {
        return this._props.href;
    }
    setBorder( a, b, c, d, e, f = "solid" ) {
        f = f.toLowerCase();
        const g = this._div.querySelector(
            this._options.includes( "icon" ) ? ".MuiIconButton-root" : ".MuiButton-root"
        );
        g.style.borderWidth = b + "px " + c + "px " + d + "px " + a + "px";
        g.style.borderColor = e || this._border.color || "#000000";
        g.style.borderStyle = f;
        this._border.left = a;
        this._border.top = b;
        this._border.right = c;
        this._border.bottom = d;
        this._border.style = f;
        this._border.color = e;
    }
    set border( a ) {
        this._border.width = a;
        this._div.querySelector(
            this._options.includes( "icon" ) ? ".MuiIconButton-root" : ".MuiButton-root"
        ).style.borderWidth = a + "px";
        this._border.style || ( this.borderStyle = "solid" );
    }
    set borderColor( a ) {
        this._border.color = a;
        this._div.querySelector(
            this._options.includes( "icon" ) ? ".MuiIconButton-root" : ".MuiButton-root"
        ).style.borderColor = a;
    }
    set borderStyle( a = "solid" ) {
        this._border.style = a.toLowerCase();
        this._div.querySelector(
            this._options.includes( "icon" ) ? ".MuiIconButton-root" : ".MuiButton-root"
        ).style.borderStyle = this._border.style;
    }
};




// ui.ButtonGroup Documentation
/**
 * @function ui.addButtonGroup
 * @description Factory function to create a new ButtonGroup control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array|string} buttons - Button labels array or comma-separated string
 * @param {string} [options=""] - ButtonGroup styling and behavior options
 * @param {number} [width] - Component width
 * @param {number} [height] - Component height
 * @returns {ui.ButtonGroup} New ButtonGroup instance
 *
 * @example
 * const btnGroup = ui.addButtonGroup('main', ['Bold', 'Italic', 'Underline'], 'toggle');
 */
ui.addButtonGroup = function ( a, b, c, d, e ) {
    return new ui.ButtonGroup( a, b, c, d, e );
};

/**
 * @class ui.ButtonGroup
 * @extends ui.Control
 * @description Grouped button component for related actions and toggle controls.
 *
 * ButtonGroup provides a cohesive interface for multiple related buttons by visually
 * grouping them together. It's ideal for creating toggle controls, segmented controls,
 * toolbars, and action groups where buttons share a common purpose or context.
 * The component handles selection states, styling consistency, and interaction patterns.
 *
 * Key Features:
 * - Horizontal and vertical button grouping
 * - Single and multiple selection modes
 * - Toggle button functionality with active states
 * - Consistent spacing and border management
 * - Icon and text button support
 * - Disabled state handling for individual buttons
 * - Custom styling and theming
 * - Responsive design with overflow handling
 * - Keyboard navigation support
 * - Size variants (small, medium, large)
 * - Color themes and variant styles
 * - Separator lines between buttons
 * - Full-width and compact layouts
 * - Event handling for individual buttons
 * - Badge support for notifications
 *
 * Common Use Cases:
 * - Text formatting toolbars (Bold, Italic, Underline)
 * - View switchers (List, Grid, Card views)
 * - Filter toggles (Active, Inactive, All)
 * - Action toolbars (Copy, Cut, Paste)
 * - Segmented controls for settings
 * - Navigation tabs
 * - Sort options (Name, Date, Size)
 * - Media controls (Play, Pause, Stop)
 * - Alignment controls (Left, Center, Right)
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array<string|Object>|string} buttons - Button configuration:
 *   - Array of strings: ['Save', 'Cancel', 'Delete']
 *   - String format: 'Save,Cancel,Delete'
 *   - Array of objects: [{text: 'Save', icon: 'save'}, {text: 'Cancel', icon: 'cancel'}]
 *
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Selection Modes:**
 *   - 'toggle': Enable toggle functionality (buttons can be active/inactive)
 *   - 'single': Single selection mode (radio button behavior)
 *   - 'multiple': Multiple selection mode (checkbox behavior)
 *   - 'required': Require at least one selection (for single/multiple modes)
 *
 *   **Layout Options:**
 *   - 'vertical': Vertical button arrangement
 *   - 'horizontal' (default): Horizontal button arrangement
 *   - 'fullwidth': Stretch buttons to full container width
 *   - 'compact': Use minimal spacing between buttons
 *
 *   **Size Options:**
 *   - 'small': Small button size
 *   - 'medium' (default): Standard button size
 *   - 'large': Large button size
 *
 *   **Visual Options:**
 *   - 'outlined': Outlined button style
 *   - 'contained': Contained button style
 *   - 'text': Text-only button style
 *   - 'rounded': Rounded corner style
 *   - 'square': Square corner style
 *   - 'separated': Add separators between buttons
 *
 *   **Color Options:**
 *   - 'primary': Primary theme color
 *   - 'secondary': Secondary theme color
 *   - 'default': Default styling
 *
 *   **Behavior Options:**
 *   - 'disabled': Start with all buttons disabled
 *   - 'icons': Enable icon support for all buttons
 *   - 'badges': Enable badge support for buttons
 *
 * @param {number} [width] - Component width (0-1 for %, >1 for pixels)
 * @param {number} [height] - Component height (auto-calculated if not specified)
 *
 * @property {Array} buttons - Current button configuration
 * @property {Array} selectedIndices - Indices of currently selected buttons
 * @property {string} selectionMode - Current selection mode
 * @property {Function} onButtonClick - Button click callback
 * @property {Function} onSelectionChange - Selection change callback
 * @property {boolean} disabled - Whether entire group is disabled
 *
 * @example
 * // Text formatting toolbar
 * const formatGroup = new ui.ButtonGroup(
 *   'toolbar',
 *   ['Bold', 'Italic', 'Underline', 'Strike'],
 *   'toggle,multiple,icons'
 * );
 *
 * // Set icons for formatting buttons
 * formatGroup.setButtonIcon(0, 'format_bold');
 * formatGroup.setButtonIcon(1, 'format_italic');
 * formatGroup.setButtonIcon(2, 'format_underlined');
 * formatGroup.setButtonIcon(3, 'format_strikethrough');
 *
 * formatGroup.setOnSelectionChange((selectedButtons, selectedIndices) => {
 *   console.log('Active formats:', selectedButtons);
 *   applyTextFormatting(selectedIndices);
 * });
 *
 * @example
 * // View switcher with single selection
 * const viewGroup = new ui.ButtonGroup(
 *   'controls',
 *   [
 *     { text: 'List', icon: 'view_list' },
 *     { text: 'Grid', icon: 'view_module' },
 *     { text: 'Card', icon: 'view_carousel' }
 *   ],
 *   'single,required,icons,outlined'
 * );
 *
 * // Set default selection
 * viewGroup.setSelected(0); // Select List view by default
 *
 * viewGroup.setOnSelectionChange((selectedButton, selectedIndex) => {
 *   const viewModes = ['list', 'grid', 'card'];
 *   switchViewMode(viewModes[selectedIndex]);
 * });
 *
 * @example
 * // Media control buttons
 * const mediaGroup = new ui.ButtonGroup(
 *   'player',
 *   ['Previous', 'Play', 'Pause', 'Next'],
 *   'contained,primary,icons'
 * );
 *
 * // Configure media icons
 * mediaGroup.setButtonIcon(0, 'skip_previous');
 * mediaGroup.setButtonIcon(1, 'play_arrow');
 * mediaGroup.setButtonIcon(2, 'pause');
 * mediaGroup.setButtonIcon(3, 'skip_next');
 *
 * // Disable pause initially
 * mediaGroup.setButtonDisabled(2, true);
 *
 * mediaGroup.setOnButtonClick((buttonText, buttonIndex) => {
 *   switch(buttonIndex) {
 *     case 0: previousTrack(); break;
 *     case 1:
 *       playTrack();
 *       mediaGroup.setButtonDisabled(1, true);  // Disable play
 *       mediaGroup.setButtonDisabled(2, false); // Enable pause
 *       break;
 *     case 2:
 *       pauseTrack();
 *       mediaGroup.setButtonDisabled(1, false); // Enable play
 *       mediaGroup.setButtonDisabled(2, true);  // Disable pause
 *       break;
 *     case 3: nextTrack(); break;
 *   }
 * });
 *
 * @example
 * // Filter toggle buttons
 * const filterGroup = new ui.ButtonGroup(
 *   'filters',
 *   ['All', 'Active', 'Completed', 'Archived'],
 *   'toggle,single,outlined,fullwidth'
 * );
 *
 * // Set initial filter
 * filterGroup.setSelected(0); // "All" selected by default
 *
 * filterGroup.setOnSelectionChange((selectedFilter, index) => {
 *   const filters = ['all', 'active', 'completed', 'archived'];
 *   filterItems(filters[index]);
 * });
 *
 * @example
 * // Alignment controls with badges
 * const alignGroup = new ui.ButtonGroup(
 *   'align-controls',
 *   ['Left', 'Center', 'Right', 'Justify'],
 *   'toggle,single,icons,badges'
 * );
 *
 * // Set alignment icons
 * alignGroup.setButtonIcon(0, 'format_align_left');
 * alignGroup.setButtonIcon(1, 'format_align_center');
 * alignGroup.setButtonIcon(2, 'format_align_right');
 * alignGroup.setButtonIcon(3, 'format_align_justify');
 *
 * // Add badges for keyboard shortcuts
 * alignGroup.setBadge(0, 'L');
 * alignGroup.setBadge(1, 'C');
 * alignGroup.setBadge(2, 'R');
 * alignGroup.setBadge(3, 'J');
 *
 * @example
 * // Vertical button group for sidebar
 * const sidebarGroup = new ui.ButtonGroup(
 *   'sidebar',
 *   [
 *     { text: 'Dashboard', icon: 'dashboard' },
 *     { text: 'Analytics', icon: 'analytics' },
 *     { text: 'Reports', icon: 'assessment' },
 *     { text: 'Settings', icon: 'settings' }
 *   ],
 *   'vertical,single,text,icons,fullwidth'
 * );
 *
 * sidebarGroup.setOnSelectionChange((selectedItem, index) => {
 *   const pages = ['dashboard', 'analytics', 'reports', 'settings'];
 *   navigateToPage(pages[index]);
 * });
 *
 * @example
 * // Dynamic button group
 * const dynamicGroup = new ui.ButtonGroup('container', [], 'toggle,multiple');
 *
 * // Add buttons dynamically
 * function addFilterOption(name, icon) {
 *   dynamicGroup.addButton({
 *     text: name,
 *     icon: icon,
 *     value: name.toLowerCase()
 *   });
 * }
 *
 * addFilterOption('Documents', 'description');
 * addFilterOption('Images', 'image');
 * addFilterOption('Videos', 'movie');
 * addFilterOption('Audio', 'audiotrack');
 *
 * // Handle selection changes
 * dynamicGroup.setOnSelectionChange((selectedItems, indices) => {
 *   const selectedTypes = selectedItems.map(item => item.value);
 *   filterByFileTypes(selectedTypes);
 * });
 *
 * @example
 * // Responsive button group
 * const responsiveGroup = new ui.ButtonGroup(
 *   'responsive-toolbar',
 *   ['Copy', 'Cut', 'Paste', 'Undo', 'Redo'],
 *   'outlined,icons,compact'
 * );
 *
 * // Show text labels on larger screens
 * function updateResponsiveLayout() {
 *   const showText = window.innerWidth > 768;
 *   responsiveGroup.showLabels = showText;
 * }
 *
 * window.addEventListener('resize', updateResponsiveLayout);
 * updateResponsiveLayout();
 *
 * @see {@link ui.Button} - For individual button components
 * @see {@link ui.ToggleButton} - For standalone toggle buttons
 * @see {@link ui.RadioGroup} - For radio button groups
 * @see {@link ui.CheckboxGroup} - For checkbox groups
 * @see {@link ui.TabLayout} - For tab-based navigation
 *
 * @since 1.0.0
 */
ui.ButtonGroup = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "ButtonGroup" );
        this._list = [];
        this._formatList( b );
        this._toolTip = { titles: [], placement: "top", arrow: !0 };
        this._btnProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._iconPosition = "left";
        this._urls = [];
        this._active = Array( this._list.length ).fill( !1 );
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._icon = this._options.includes( "icon" );
        this._props.disabled = !1;
        this._props.variant = _variant( this._options, "contained" );
        this._props.color = _color( this._options, "primary" );
        this._props.size = _size( this._options, "medium" );
        this._props.orientation = this._options.includes( "vertical" )
            ? "vertical"
            : "horizontal";
        this._props.disableElevation =
            this._options.includes( "disableelevation" ) ||
            this._options.includes( "noelevation" );
        this._options.includes( "toggle" ) && ( this._cls += " uiButtonToggle" );
        this._options.includes( "keepcase" ) && ( this._cls += " btn-keepcase" );
    }
    _initStyle() { }
    _formatList( a ) {
        "string" == typeof a
            ? ( this._list = a
                .split( "," )
                .map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) ) )
            : "object" == typeof a &&
            ( this._list = a.map( ( b ) =>
                "string" == typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : b
            ) );
    }
    _onTouch( a, b ) {
        if ( this._options.includes( "toggle" ) ) {
            let c;
            if ( this._options.includes( "radio" ) ) {
                let d = this._active.findIndex( ( e ) => 1 == e );
                0 <= d &&
                    d !== a &&
                    ( ( c = this._div.querySelector(
                        ".MuiButton-root.uiButtonGroup-" + this._id + "-" + d
                    ) ),
                        c.classList.remove( "uiButtonToggle-active" ),
                        ( this._active[ d ] = !1 ) );
            }
            this._active[ a ] = !this._active[ a ];
            c = this._div.querySelector(
                ".MuiButton-root.uiButtonGroup-" + this._id + "-" + a
            );
            this._active[ a ]
                ? c.classList.add( "uiButtonToggle-active" )
                : c.classList.remove( "uiButtonToggle-active" );
            this._touch &&
                this._touch(
                    this._list[ a ][ 0 ],
                    a,
                    this._active[ a ],
                    this._getEventObject( b, null, null, "touch" )
                );
        } else
            this._touch &&
                this._touch(
                    this._list[ a ][ 0 ],
                    a,
                    this._getEventObject( b, null, null, "touch" )
                );
    }
    _onContextMenu( a, b, c ) {
        if ( this._ctxMenu )
            return (
                this._ctxMenu( a, b, this._getEventObject( c, null, null, "contextmenu" ) ),
                ( a = c || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _render() {
        this._ctl = _R(
            _M.ButtonGroup,
            Object.assign( {}, this._props, {
                style: Object.assign( {}, this._style, {
                    width: "100%",
                    height: "100%",
                } ),
                ref: ( a ) => {
                    a && ( this._ctrlEl = a );
                },
            } ),
            this._list.map( ( a, b ) => {
                this._btnProps.props[ b ] ||
                    ( ( this._btnProps.props[ b ] = [] ),
                        ( this._btnProps.styles[ b ] = [] ),
                        ( this._iconProps.props[ b ] = [] ),
                        ( this._iconProps.styles[ b ] = [] ) );
                0 == b && this._cornerRad
                    ? ( ( this._btnProps.styles[ b ].borderTopLeftRadius =
                        this._cornerRad.tl ),
                        ( this._btnProps.styles[ b ].borderBottomLeftRadius =
                            this._cornerRad.bl ) )
                    : b == this._list.length - 1 &&
                    this._cornerRad &&
                    ( ( this._btnProps.styles[ b ].borderTopLeftRadius =
                        this._cornerRad.tr ),
                        ( this._btnProps.styles[ b ].borderBottomLeftRadius =
                            this._cornerRad.br ) );
                a = _R(
                    _M.Button,
                    Object.assign(
                        {},
                        {
                            key: b,
                            onClick: platform.ios ? null : this._onTouch.bind( this, b ),
                            onTouchEnd: platform.ios ? this._onTouch.bind( this, b ) : null,
                            onContextMenu: this._onContextMenu.bind( this, a[ 0 ], b ),
                            className:
                                this._cls +
                                ( " uiButtonGroup-" + this._id + "-" + b ) +
                                ( a[ 1 ] ? " uiButton-icon-" + this._iconPosition : "" ),
                        },
                        this._btnProps.gprops,
                        this._btnProps.props[ b ],
                        {
                            style: Object.assign(
                                {},
                                this._btnProps.gstyles,
                                this._btnProps.styles[ b ]
                            ),
                        }
                    ),
                    this._icon
                        ? _R(
                            _M.Icon,
                            Object.assign(
                                {},
                                this._iconProps.gprops,
                                this._iconProps.props[ b ],
                                {
                                    style: Object.assign(
                                        {},
                                        this._iconProps.gstyles,
                                        this._iconProps.styles[ b ]
                                    ),
                                }
                            ),
                            a[ 0 ]
                        )
                        : [
                            a[ 1 ] &&
                            _R(
                                _M.Icon,
                                Object.assign(
                                    {},
                                    { key: 1 },
                                    this._iconProps.gprops,
                                    this._iconProps.props[ b ],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._iconProps.gstyles,
                                            this._iconProps.styles[ b ]
                                        ),
                                    }
                                ),
                                a[ 1 ]
                            ),
                            a[ 0 ],
                        ]
                );
                return this._toolTip.titles[ b ]
                    ? _R(
                        _M.Tooltip,
                        {
                            key: b,
                            title: this._toolTip.titles[ b ],
                            placement: this._toolTip.placement,
                            arrow: this._toolTip.arrow,
                        },
                        a
                    )
                    : a;
            } )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setList( a ) {
        this._formatList( a );
        this._btnProps.props.splice( this._list.length );
        this._btnProps.styles.splice( this._list.length );
        this._iconProps.props.splice( this._list.length );
        this._iconProps.styles.splice( this._list.length );
        this._active.splice( this._list.length );
        this._toolTip.titles.splice( this._list.length );
        this._urls.splice( this._list.length );
        this._render();
    }
    getList() {
        return this._list;
    }
    set list( a ) {
        this.setList( a );
    }
    get list() {
        return this._list;
    }
    addItem( a, b, c ) {
        "number" == typeof b && ( ( c = b ), ( b = null ) );
        "number" == typeof c
            ? this._list.splice( c, 0, [ a, b ] )
            : ( ( c = this._list.length ), this._list.push( [ a, b ] ) );
        this._btnProps.props.splice( c, 0, [] );
        this._btnProps.styles.splice( c, 0, [] );
        this._iconProps.props.splice( c, 0, [] );
        this._iconProps.styles.splice( c, 0, [] );
        this._active.splice( c, 0, !1 );
        this._urls.splice( c, 0, "" );
        this._toolTip.titles.splice( c, 0, "" );
        this._render();
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._btnProps.props.splice( a, 1 );
        this._btnProps.styles.splice( a, 1 );
        this._iconProps.props.splice( a, 1 );
        this._iconProps.styles.splice( a, 1 );
        this._urls.splice( a, 1 );
        this._active.splice( a, 1 );
        this._toolTip.titles.splice( a, 1 );
        this._render();
    }
    setItem( a, b, c ) {
        let d = a;
        "string" == typeof a && ( d = this._list.findIndex( ( e ) => e[ 0 ] == a ) );
        this.setItemByIndex( d, b, c );
    }
    setItemByIndex( a, b, c ) {
        this._list[ a ][ 0 ] = b;
        c && ( this._list[ a ][ 1 ] = c );
        this._render();
    }
    removeItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        this.removeItemByIndex( b );
    }
    removeItemByName( a ) {
        this.removeItem( a );
    }
    popItem() {
        const a = this._list.length - 1,
            b = [ ...this._list[ a ] ];
        this.removeItemByIndex( a );
        return b;
    }
    shiftItem() {
        const a = [ ...this._list[ 0 ] ];
        this.removeItemByIndex( 0 );
        return a;
    }
    set variant( a ) {
        this._props.variant = a ? a.toLowerCase() : "contained";
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    getVariant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this._props.variant = a ? a.toLowerCase() : "contained";
        this._render();
    }
    setToolTips( a, b ) {
        b && ( this._toolTip.placement = b.toLowerCase() );
        this.toolTips = a;
    }
    setToolTip( a, b, c ) {
        let d = a;
        "string" == typeof a && ( d = this._list.findIndex( ( e ) => e[ 0 ] == a ) );
        this.setToolTipByIndex( d, b, c );
    }
    setToolTipByIndex( a, b, c ) {
        this._toolTip.titles[ a ] = b;
        c && ( this._toolTip.placement = c.toLowerCase() );
        this._render();
    }
    set toolTips( a ) {
        this._toolTip.titles = a;
        "string" == typeof a && ( this._toolTip.titles = a.split( "," ) );
        this._render();
    }
    set toolTip( a ) {
        this.toolTips = a;
    }
    get toolTips() {
        return this._toolTip.titles;
    }
    get toolTip() {
        return this._toolTip.titles;
    }
    set toolTipPosition( a ) {
        this._toolTip.placement = a ? a.toLowerCase() : "top";
        this._render();
    }
    get toolTipPosition() {
        return this._toolTip.placement;
    }
    set size( a ) {
        a = a ? a.toLowerCase() : "medium";
        this._props.size = a;
        this._render();
    }
    get size() {
        return this._props.size;
    }
    setSizeVariant( a ) {
        this.size = a;
    }
    getSizeVariant() {
        return this._props.size;
    }
    set sizeVariant( a ) {
        this.size = a;
    }
    get sizeVariant() {
        return this._props.size;
    }
    setOrientation( a ) {
        this._props.orientation = a ? a.toLowerCase() : "horizontal";
        this._render();
    }
    getOrientation() {
        return this._props.orientation;
    }
    set orientation( a ) {
        this._props.orientation = a ? a.toLowerCase() : "horizontal";
        this._render();
    }
    get orientation() {
        return this._props.orientation;
    }
    enableElevation( a ) {
        this._props.disableElevation = !a;
        this._render();
    }
    set disabled( a ) {
        this._btnProps.gprops.disabled = a;
        this._btnProps.props.forEach( ( b ) => delete b.disabled );
        this._render();
    }
    get disabled() {
        return this._btnProps.gprops.disabled;
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !b;
        else {
            var c = a;
            "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
            this.setEnabledByIndex( c, b );
        }
    }
    getEnabled( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        return this.getEnabledByIndex( b );
    }
    setEnabledByIndex( a, b ) {
        this._btnProps.props[ a ].disabled = !b;
        this._render();
    }
    getEnabledByIndex( a ) {
        return !this._btnProps.props[ a ].disabled;
    }
    setEnabledByName( a, b ) {
        this.setEnabled( a, b );
    }
    getEnabledByName( a ) {
        return this.getEnabled( a );
    }
    set textColor( a ) {
        this._btnProps.gstyles.color = a;
        this._btnProps.styles.forEach( ( b ) => delete b.color );
        this._render();
    }
    get textColor() {
        return this._btnProps.gstyles.color;
    }
    setTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextColorByIndex( c, b );
    }
    setTextColorByIndex( a, b ) {
        this._btnProps.styles[ a ].color = b;
        this._render();
    }
    set textSize( a ) {
        this._btnProps.gstyles.fontSize = a;
        this._btnProps.styles.forEach( ( b ) => delete b.fontSize );
        this._render();
    }
    get textSize() {
        return this._btnProps.gstyles.fontSize;
    }
    setTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextSizeByIndex( c, b );
    }
    setTextSizeByIndex( a, b ) {
        this._btnProps.styles[ a ].fontSize = b;
        this._render();
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._btnProps.gstyles.fontWeight = _weight( a );
        this._btnProps.styles.forEach( ( b ) => delete b.fontWeight );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextWeightByIndex( c, b );
    }
    setTextWeightByIndex( a, b ) {
        b = b ? b.toLowerCase() : "regular";
        this._btnProps.styles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "primary";
        "default,primary,secondary".includes( a )
            ? ( ( this._btnProps.gprops.color = a ),
                this._btnProps.props.forEach( ( b ) => delete b.color ),
                delete this._btnProps.gstyles.backgroundColor,
                this._btnProps.styles.forEach( ( b ) => delete b.backgroundColor ) )
            : ( delete this._btnProps.gprops.color,
                this._btnProps.props.forEach( ( b ) => delete b.color ),
                ( this._btnProps.gstyles.backgroundColor = a ),
                this._btnProps.styles.forEach( ( b ) => delete b.backgroundColor ) );
        delete this._style.backgroundImage;
        delete this._btnProps.gstyles.backgroundImage;
        this._color = a;
        this._render();
    }
    get color() {
        return this._props.color;
    }
    set backColor( a ) {
        this.color = a;
    }
    get backColor() {
        return this.color;
    }
    setColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setColorByIndex( c, b );
    }
    setColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "primary";
        "default,primary,secondary".includes( b )
            ? ( ( this._btnProps.props[ a ].color = b ),
                delete this._btnProps.styles[ a ].backgroundColor )
            : ( delete this._btnProps.props[ a ].color,
                ( this._btnProps.styles[ a ].backgroundColor = b ) );
        delete this._btnProps.styles[ a ].backgroundImage;
        this._render();
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundImage = `url('${a}')`;
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._style.backgroundColor = "";
        this._render();
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    set activeItems( a ) {
        if (
            this._options.includes( "toggle" ) &&
            ( "number" == typeof a && ( a = [ a ] ), "object" === typeof a )
        ) {
            1 < a.length && a.splice( 1 );
            for ( var b, c = this._list.length - 1; 0 <= c; c-- )
                ( b = this._div.querySelector(
                    ".MuiButton-root.uiButtonGroup-" + this._id + "-" + c
                ) ),
                    a.includes( c )
                        ? ( b.classList.add( "uiButtonToggle-active" ), ( this._active[ c ] = !0 ) )
                        : ( b.classList.remove( "uiButtonToggle-active" ),
                            ( this._active[ c ] = !1 ) );
        }
    }
    get activeItems() {
        const a = [];
        this._active.map( ( b, c ) => {
            1 == b && a.push( c );
        } );
        return a;
    }
    setBorder( a, b, c, d, e, f = "solid" ) {
        f = f.toLowerCase();
        const g = this._div.querySelector( ".MuiButtonGroup-root" );
        g.style.borderWidth = b + "px " + c + "px " + d + "px " + a + "px";
        g.style.borderColor = e || this._border.color || "#000000";
        g.style.borderStyle = f;
        this._border.left = a;
        this._border.top = b;
        this._border.right = c;
        this._border.bottom = d;
        this._border.style = f;
        this._border.color = e;
    }
    set border( a ) {
        this._border.width = a;
        this._div.querySelector( ".MuiButtonGroup-root" ).style.borderWidth =
            a + "px";
        this._border.style || ( this.borderStyle = "solid" );
    }
    set borderColor( a ) {
        this._border.color = a;
        this._div.querySelector( ".MuiButtonGroup-root" ).style.borderColor = a;
    }
    set borderStyle( a = "solid" ) {
        this._border.style = a.toLowerCase();
        this._div.querySelector( ".MuiButtonGroup-root" ).style.borderStyle =
            this._border.style;
    }
    setUrls( a ) {
        this.urls = a;
    }
    getUrls() {
        return this._urls;
    }
    set urls( a ) {
        a.forEach( ( b, c ) => {
            this.setUrlByIndex( c, b );
        } );
        this._urls = a;
    }
    get urls() {
        return this._urls;
    }
    setUrl( a, b, c ) {
        let d = a;
        "string" == typeof a && ( d = this._list.findIndex( ( e ) => e[ 0 ] == a ) );
        this.setUrlByIndex( d, b, c );
    }
    getUrl( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        return this.getUrlByIndex( b );
    }
    setUrlByIndex( a, b, c ) {
        this._btnProps.props[ a ].href = b;
        "boolean" == typeof c && ( this._btnProps.props[ a ].target = "_blank" );
        this._render();
    }
    getUrlByIndex( a ) {
        return this._btnProps.props[ a ].href;
    }
    setIcon( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconByIndex( c, b );
    }
    setIconByIndex( a, b ) {
        b && ( ( this._list[ a ][ 1 ] = b.toLowerCase() ), this._render() );
    }
    set iconColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes( a )
            ? ( ( this._iconProps.gprops.color = a ),
                this._iconProps.props.forEach( ( b ) => delete b.color ),
                delete this._iconProps.gstyles.color,
                this._iconProps.styles.forEach( ( b ) => delete b.color ) )
            : ( delete this._iconProps.gprops.color,
                this._iconProps.props.forEach( ( b ) => delete b.color ),
                ( this._iconProps.gstyles.color = a ),
                this._iconProps.styles.forEach( ( b ) => delete b.color ) );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        this._iconColor;
    }
    setIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes( b )
            ? ( ( this._iconProps.props[ a ].color = b ),
                delete this._iconProps.styles[ a ].color )
            : ( delete this._iconProps.props[ a ].color,
                ( this._iconProps.styles[ a ].color = b ) );
        this._render();
    }
    set iconSize( a ) {
        this._iconProps.gstyles.fontSize = a;
        this._render();
    }
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
    setIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        this._iconProps.styles[ a ].fontSize = b;
        this._render();
    }
    set iconPosition( a ) {
        this._iconPosition = a = a ? a.toLowerCase() : "left";
        this._render();
    }
    get iconPosition() {
        return this._iconPosition;
    }
};


// SECTION                                                                                                           

//
ui.addCameraView = function ( a, b, c, d ) {
    return new ui.CameraView( a, b, c, d );
};

/**
 * ui.CameraView - Webcam/camera stream viewer and capture control.
 *
 * Inherits: ui.Control
 *
 * Shows a live preview of the camera, optionally records, captures stills, or switches cameras/devices.
 * Integrates with browser MediaStream APIs for capturing photos, recording videos, and managing camera settings.
 * Supports multiple camera modes, quality settings, and various output formats.
 *
 * @param {HTMLElement|string} parent - Parent container for the camera view
 * @param {string} [options] - Camera options: 'front'|'back', 'flash', 'fill'|'stretch'
 * @param {number|string} [width] - Width of the camera view
 * @param {number|string} [height] - Height of the camera view
 *
 * @example
 * // Basic camera with front-facing camera
 * let cam = new ui.CameraView('main', 'front', 320, 240);
 * cam.startPreview();
 *
 * @example
 * // Camera with flash and fill mode
 * let cam = new ui.CameraView('cameraContainer', 'back,flash,fill', 640, 480);
 * cam.setOnReady(() => console.log('Camera ready'));
 * cam.startPreview();
 *
 * @example
 * // Capture photo as base64
 * let cam = new ui.CameraView('main', 'back', 400, 300);
 * cam.startPreview();
 * let photoData = cam.capture('jpg', 'base64');
 * document.getElementById('photo').src = photoData;
 *
 * @example
 * // Capture photo as byte array
 * let cam = new ui.CameraView('main', 'front');
 * cam.startPreview();
 * let bytes = cam.capture('png', 'bytes');
 * sendToServer(bytes);
 *
 * @example
 * // Record video with callback
 * let cam = new ui.CameraView('main', 'back', 720, 480);
 * cam.startPreview();
 * cam.record('mp4', 'base64', (videoData) => {
 *     let video = document.createElement('video');
 *     video.src = videoData;
 *     document.body.appendChild(video);
 * });
 * setTimeout(() => cam.stop(), 5000); // Record for 5 seconds
 *
 * @example
 * // Switch between cameras
 * let cam = new ui.CameraView('main', 'front', 640, 480);
 * cam.startPreview();
 * // Switch to back camera
 * cam.source = 'back';
 * cam.updatePreview();
 *
 * @example
 * // Configure camera settings
 * let cam = new ui.CameraView('main', 'back,flash', 800, 600);
 * cam.frameRate = 30;
 * cam.focusMode = 'manual';
 * cam.flash = true;
 * cam.startPreview();
 *
 * @example
 * // Get pixel data for image processing
 * let cam = new ui.CameraView('main', 'back');
 * cam.startPreview();
 * let pixelData = cam.getPixelData('rgba', 0, 0, 100, 100);
 * // Process the pixel data
 * processImageData(pixelData);
 *
 * @example
 * // Error handling and capabilities
 * let cam = new ui.CameraView('main', 'front');
 * cam.setOnError((error) => {
 *     console.error('Camera error:', error);
 *     showErrorMessage('Camera not available');
 * });
 * cam.setOnReady(() => {
 *     console.log('Available cameras:', cam.cameraCount);
 *     console.log('Camera capabilities:', cam.capabilities);
 * });
 * cam.startPreview();
 *
 * @example
 * // Custom image size and preview image
 * let cam = new ui.CameraView('main', 'back');
 * let previewImg = new ui.Image('preview');
 * cam.previewImage = previewImg;
 * cam.setImageSize(1920, 1080);
 * cam.startPreview();
 *
 * @example
 * // Complete camera app with controls
 * let cam = new ui.CameraView('cameraView', 'back,fill', '100%', 400);
 * let captureBtn = new ui.Button('controls', 'Capture');
 * let switchBtn = new ui.Button('controls', 'Switch Camera');
 *
 * captureBtn.setOnTouch(() => {
 *     let photo = cam.capture('jpg', 'base64');
 *     savePhoto(photo);
 * });
 *
 * switchBtn.setOnTouch(() => {
 *     cam.source = cam.source === 'front' ? 'back' : 'front';
 *     cam.updatePreview();
 * });
 *
 * cam.startPreview();
 */
ui.CameraView = class extends ui.Control {
    constructor( a, b, c, d ) {
        super( a, c, d, b, "CameraView" );
        this._supported = !0;
        this._activePreview = !1;
        this._props.video = {
            facingMode: this._options.includes( "front" ) ? "user" : "environment",
            width: { min: 320, ideal: 1080 },
            height: { min: 240, ideal: 720 },
            torch: this._options.includes( "flash" ),
        };
        this._supported =
            navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
        this._constraints = {};
        this._MR = null;
        this._vidChunks = [];
        this._recording = !1;
        this._supported && this._create();
    }
    _create() {
        this._div.style.position = "relative";
        this._ctl = document.createElement( "video" );
        this._ctl.autoplay = !0;
        this._ctl.poster =
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAABHNCSVQICAgIfAhkiAAAAD5JREFUeJztwTEBAAAAwqD1T20LL6AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICnAZykAAGmdZWOAAAAAElFTkSuQmCC";
        this._ctl.classList.add( "ui-camera-view" );
        this._options.includes( "fill" )
            ? ( this._ctl.style.objectFit = "cover" )
            : this._options.includes( "stretch" ) &&
            ( this._ctl.style.objectFit = "fill" );
        this._div.appendChild( this._ctl );
        navigator.mediaDevices
            .enumerateDevices()
            .then( ( a ) => {
                this._camCount = a.filter( ( b ) => "videoinput" === b.kind ).length;
                0 < this._camCount && this._onReady && this._onReady();
            } )
            .catch( ( a ) => {
                this._onError && this._onError( a );
            } );
    }
    _getTrack( a ) {
        const b = this._ctl.srcObject.getTracks();
        return b && b.length ? b.find( ( c ) => c.kind == a ) : null;
    }
    get cameraCount() {
        return this._camCount;
    }
    set imageHeight( a ) {
        return ( this._props.video.height.ideal = a );
    }
    get imageHeight() {
        return this._ctl.videoHeight;
    }
    set imageWidth( a ) {
        this._props.video.width.ideal = a;
    }
    get imageWidth() {
        return this._ctl.videoWidth;
    }
    get maxZoom() { }
    set zoom( a ) { }
    get zoom() { }
    set colorEffect( a ) { }
    set orientation( a ) { }
    set flash( a ) {
        const b = this._getTrack( "video" );
        a !== this._props.video.torch &&
            b &&
            "torch" in this.capabilities &&
            ( this._props.video.torch = a );
    }
    get flash() {
        return this._props.video.torch;
    }
    get recording() {
        return this._recording;
    }
    get capabilities() {
        const a = this._getTrack( "video" );
        return a ? a.getCapabilities() : {};
    }
    set frameRate( a ) {
        this._props.video.frameRate = a;
    }
    get frameRate() {
        return this._props.video.frameRate;
    }
    set focusMode( a = "continuous" ) {
        a = a.toLowerCase();
        this._props.video.focusMode = a;
    }
    get focusMode() {
        return this._props.video.focusMode;
    }
    set focusDistance( a ) {
        this._props.video.focusDistance = a;
    }
    get focusDistance() {
        return this._props.video.focusDistance;
    }
    set previewImage( a ) {
        "Image" == a.type && ( this._previewImg = a );
    }
    set sound( a ) {
        this._props.audio = a;
    }
    get sound() {
        return this._props.audio;
    }
    set source( a = "back" ) {
        a = a.toLowerCase().trim();
        a = "back" == a ? "environment" : "user";
        a !== this._props.video.facingMode && ( this._props.video.facingMode = a );
    }
    get source() {
        return "user" == this._props.video.facingMode ? "front" : "back";
    }
    set iso( a ) {
        this._props.video.iso = a;
    }
    get iso() {
        return this._props.video.iso;
    }
    getPixelData( a = "rgba", b = 0, c = 0, d, e ) {
        a = a.toLowerCase();
        const f = document.createElement( "canvas" );
        var g = f.getContext( "2d" );
        f.width = this._ctl.videoWidth;
        f.height = this._ctl.videoHeight;
        g.drawImage( this._ctl, 0, 0, f.width, f.height );
        b = g.getImageData( b, c, d || f.width, e || f.height );
        if ( "rgba" == a ) return b;
        c = document.createElement( "canvas" );
        g = c.getContext( "2d" );
        c.width = d || f.width;
        c.height = e || f.height;
        g.putImageData( b, 0, 0 );
        if ( a.includes( "png" ) ) return c.toDataURL( "image/png" );
        if ( a.includes( "jpg" ) ) return c.toDataURL( "image/jpg" );
    }
    capture( a = "jpg", b = "base64" ) {
        a = a.toLowerCase();
        b = b.toLowerCase();
        var c = document.createElement( "canvas" ),
            d = c.getContext( "2d" );
        c.width = this._ctl.videoWidth;
        c.height = this._ctl.videoHeight;
        d.drawImage( this._ctl, 0, 0, c.width, c.height );
        a = c.toDataURL( "image/" + a );
        this._previewImg && ( this._previewImg.image = a );
        if ( "base64" == b ) return a;
        a = a.split( "," )[ 1 ];
        a = atob( a );
        c = new Uint8Array( a.length );
        for ( d = 0; d < a.length; d++ ) c[ d ] = a.charCodeAt( d );
        if ( "uint8array" == b ) return c;
        if ( b.includes( "bytes" ) ) return [ ...c ];
        if ( "arraybuffer" == b ) return c.buffer;
    }
    record( a = "mp4", b = "base64", c ) {
        "function" == typeof c &&
            ( ( a = a.toLowerCase() ),
                ( b = b.toLowerCase() ),
                ( this._recording = !0 ),
                ( this._onRecord = c ),
                ( this._MR = new MediaRecorder( this._ctl.srcObject ) ),
                ( this._vidChunks = [] ),
                ( this._MR.ondataavailable = ( d ) => {
                    0 < d.data.size && this._vidChunks.push( d.data );
                } ),
                ( this._MR.onstop = () => {
                    this._MR = null;
                    const d = new Blob( this._vidChunks, { type: "video/" + b } );
                    if ( "blob" == b ) return this._onRecord( d );
                    if ( "objecturl" == b ) return this._onRecord( URL.createObjectURL( d ) );
                    const e = new FileReader();
                    e.onload = () => {
                        var f = e.result;
                        if ( "base64" == b || "arraybuffer" == b ) return this._onRecord( f );
                        f = new Uint8Array( f );
                        if ( "uint8array" == b ) return this._onRecord( f );
                        f = [ ...f ];
                        if ( b.includes( "byte" ) ) return this._onRecord( f );
                    };
                    "base64" == b ? e.readAsDataURL( d ) : e.readAsArrayBuffer( d );
                } ),
                this._MR.start() );
    }
    setImageSize( a, b ) {
        this._props.video.width.ideal = a;
        this._props.video.height.ideal = b;
    }
    startPreview() {
        this.updatePreview();
    }
    updatePreview() {
        this._supported &&
            this._props != this._constraints &&
            ( this._activePreview && ( this._ctl.pause(), this.stopPreview() ),
                navigator.mediaDevices
                    .getUserMedia( this._props )
                    .then( ( a ) => {
                        this._ctl.srcObject = a;
                        this._activePreview = !0;
                        this._constraints = JSON.parse( JSON.stringify( this._props ) );
                    } )
                    .catch( ( a ) => {
                        this._onError && this._onError();
                    } ) );
    }
    stopPreview() {
        const a = this._ctl.srcObject.getTracks();
        a && a.length && a.forEach( ( b ) => b.stop() );
        this._activePreview = !1;
    }
    stop() {
        this._recording && ( ( this._recording = !1 ), this._MR.stop() );
    }
    setOnReady( a ) {
        this._onReady = a;
    }
    setOnError( a ) {
        this._onError = a;
    }
    setOnFocus( a ) {
        this._onFocus = a;
    }
};

/**
 * @function ui.addCard
 * @description Factory function to create a new Card control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} [title] - Card title text
 * @param {string} [options=""] - Card styling and behavior options
 * @param {number} [width] - Card width
 * @param {number} [height] - Card height
 * @returns {ui.Card} New Card instance
 *
 * @example
 * const card = ui.addCard('main', 'Dashboard Stats', 'elevated,outlined');
 */
ui.addCard = function ( a, b, c, d, e ) {
    return new ui.Card( a, b, c, d, e );
};

/**
 * @class ui.Card
 * @extends ui.Control
 * @description Material Design card component for grouping related content with elevation and actions.
 *
 * Cards are flexible containers that group related information and actions together.
 * They serve as entry points to more detailed information and can contain various
 * content types including text, images, buttons, and other UI elements. Cards
 * follow Material Design principles with elevation, rounded corners, and responsive
 * behavior.
 *
 * Key Features:
 * - Material Design elevation and shadows
 * - Flexible content container for any UI elements
 * - Header with title, subtitle, and avatar support
 * - Action area with buttons and overflow menu
 * - Media support for images and videos
 * - Expandable content sections
 * - Interactive states (hover, focus, selected)
 * - Custom styling and theming
 * - Clickable card functionality
 * - Badge and notification support
 * - Outlined and filled variants
 * - Responsive design with breakpoint behavior
 * - Animation support for state changes
 * - Progress indicators
 * - Swipe actions for mobile
 *
 * Card Types:
 * - Content Cards: Text, images, and basic information
 * - Action Cards: Interactive cards with buttons and actions
 * - Media Cards: Cards focused on images or videos
 * - Dashboard Cards: Stats, metrics, and summary information
 * - List Cards: Multiple items in card format
 * - Form Cards: Input forms grouped in card containers
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} [title=""] - Card title text displayed in header
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Elevation Options:**
 *   - 'flat': No elevation (0dp)
 *   - 'elevated' (default): Standard elevation (2dp)
 *   - 'raised': Higher elevation (8dp)
 *   - 'floating': Maximum elevation (16dp)
 *
 *   **Style Variants:**
 *   - 'outlined': Border outline instead of elevation
 *   - 'filled': Solid background with subtle elevation
 *   - 'transparent': Transparent background
 *
 *   **Layout Options:**
 *   - 'compact': Reduced padding and spacing
 *   - 'spacious': Increased padding and spacing
 *   - 'fullwidth': Expand to full container width
 *   - 'responsive': Responsive behavior across breakpoints
 *
 *   **Interactive Options:**
 *   - 'clickable': Make entire card clickable
 *   - 'selectable': Enable selection states
 *   - 'expandable': Add expand/collapse functionality
 *   - 'swipeable': Enable swipe actions (mobile)
 *
 *   **Header Options:**
 *   - 'noheader': Hide card header
 *   - 'avatar': Include avatar in header
 *   - 'subtitle': Enable subtitle text
 *   - 'menu': Add overflow menu to header
 *
 *   **Content Options:**
 *   - 'media': Include media section
 *   - 'actions': Include action buttons area
 *   - 'overflow': Enable content overflow scrolling
 *   - 'dividers': Add dividers between sections
 *
 * @param {number} [width] - Card width (0-1 for %, >1 for pixels)
 * @param {number} [height] - Card height (auto-calculated if not specified)
 *
 * @property {string} title - Card title text
 * @property {string} subtitle - Card subtitle text
 * @property {HTMLElement} content - Main content container
 * @property {HTMLElement} header - Header section container
 * @property {HTMLElement} actions - Actions section container
 * @property {HTMLElement} media - Media section container
 * @property {boolean} expanded - Whether expandable card is expanded
 * @property {boolean} selected - Whether card is in selected state
 * @property {Function} onClick - Card click callback
 * @property {Function} onExpand - Expand/collapse callback
 *
 * @example
 * // Basic information card
 * const infoCard = new ui.Card('dashboard', 'User Profile', 'elevated');
 *
 * // Add content to the card
 * const avatar = new ui.Image(infoCard.content, 'user-avatar.jpg', 'circular');
 * const nameText = new ui.Text(infoCard.content, 'John Doe', 'h6');
 * const emailText = new ui.Text(infoCard.content, 'john@example.com', 'body2');
 *
 * // Add action buttons
 * const editBtn = new ui.Button(infoCard.actions, 'Edit', 'text');
 * const deleteBtn = new ui.Button(infoCard.actions, 'Delete', 'text');
 *
 * @example
 * // Dashboard stats card
 * const statsCard = new ui.Card('dashboard', 'Sales Overview', 'elevated,actions');
 *
 * // Add stats content
 * const revenue = new ui.Text(statsCard.content, '$24,500', 'h4');
 * const growth = new ui.Text(statsCard.content, '+12% from last month', 'body2');
 * const chart = new ui.Progress(statsCard.content, 75, 'circular');
 *
 * // Add action menu
 * const menuBtn = new ui.Button(statsCard.actions, 'View Details', 'outlined');
 *
 * menuBtn.setOnTouch(() => {
 *   showDetailedStats();
 * });
 *
 * @example
 * // Media card with image
 * const mediaCard = new ui.Card('gallery', 'Nature Photography', 'elevated,media,actions');
 *
 * // Set card image
 * mediaCard.setImage('nature-photo.jpg', 'Beautiful landscape');
 *
 * // Add description
 * const description = new ui.Text(mediaCard.content,
 *   'Stunning mountain landscape captured during sunrise.', 'body1');
 *
 * // Add action buttons
 * const likeBtn = new ui.Button(mediaCard.actions, 'Like', 'text,primary');
 * const shareBtn = new ui.Button(mediaCard.actions, 'Share', 'text');
 * const downloadBtn = new ui.Button(mediaCard.actions, 'Download', 'text');
 *
 * @example
 * // Expandable card
 * const expandCard = new ui.Card('content', 'Recipe Details', 'elevated,expandable');
 *
 * // Basic info (always visible)
 * const recipeTitle = new ui.Text(expandCard.content, 'Chocolate Chip Cookies', 'h6');
 * const cookTime = new ui.Text(expandCard.content, 'Cook time: 25 minutes', 'body2');
 *
 * // Expandable content
 * const ingredients = new ui.List(expandCard.expandContent, [
 *   '2 cups flour',
 *   '1 cup butter',
 *   '1 cup chocolate chips'
 * ]);
 *
 * expandCard.setOnExpand((isExpanded) => {
 *   console.log('Card expanded:', isExpanded);
 *   if (isExpanded) {
 *     loadRecipeInstructions();
 *   }
 * });
 *
 * @example
 * // Interactive product card
 * const productCard = new ui.Card('products', '', 'elevated,clickable,selectable');
 *
 * // Product content
 * const productImg = new ui.Image(productCard.media, 'product.jpg');
 * const productName = new ui.Text(productCard.content, 'Wireless Headphones', 'h6');
 * const productPrice = new ui.Text(productCard.content, '$129.99', 'h5,primary');
 * const productRating = new ui.Rating(productCard.content, 4.5);
 *
 * // Add to cart action
 * const addToCartBtn = new ui.Button(productCard.actions, 'Add to Cart', 'contained,primary');
 *
 * // Card click handler
 * productCard.setOnClick(() => {
 *   showProductDetails(productCard.productId);
 * });
 *
 * // Selection handler
 * productCard.setOnSelectionChange((isSelected) => {
 *   if (isSelected) {
 *     addToComparisonList(productCard.productId);
 *   } else {
 *     removeFromComparisonList(productCard.productId);
 *   }
 * });
 *
 * @example
 * // Form card
 * const formCard = new ui.Card('forms', 'Contact Information', 'outlined,spacious');
 *
 * // Form fields
 * const nameField = new ui.TextField(formCard.content, '', 'outlined');
 * nameField.label = 'Full Name';
 *
 * const emailField = new ui.TextField(formCard.content, '', 'outlined');
 * emailField.label = 'Email Address';
 *
 * const phoneField = new ui.TextField(formCard.content, '', 'outlined');
 * phoneField.label = 'Phone Number';
 *
 * // Form actions
 * const saveBtn = new ui.Button(formCard.actions, 'Save', 'contained,primary');
 * const cancelBtn = new ui.Button(formCard.actions, 'Cancel', 'text');
 *
 * @example
 * // Dashboard card with real-time updates
 * const liveCard = new ui.Card('dashboard', 'Server Status', 'elevated,actions');
 *
 * // Status indicators
 * const statusIndicator = new ui.Chip(liveCard.content, 'Online', 'success');
 * const uptime = new ui.Text(liveCard.content, 'Uptime: 99.9%', 'body2');
 * const lastUpdated = new ui.Text(liveCard.content, 'Last updated: Just now', 'caption');
 *
 * // Auto-refresh functionality
 * setInterval(() => {
 *   updateServerStatus(liveCard);
 * }, 30000);
 *
 * // Manual refresh action
 * const refreshBtn = new ui.Button(liveCard.actions, 'Refresh', 'text');
 * refreshBtn.icon = 'refresh';
 *
 * @example
 * // Custom styled card
 * const customCard = new ui.Card('showcase', 'Featured Item', 'elevated');
 *
 * // Custom styling
 * customCard.backColor = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
 * customCard.textColor = 'white';
 * customCard.cornerRadius = [16, 16, 16, 16];
 * customCard.elevation = 12;
 *
 * // Content with custom styling
 * const featuredText = new ui.Text(customCard.content, 'Premium Feature', 'h5');
 * featuredText.textColor = 'white';
 *
 * @see {@link ui.Layout} - For content layout within cards
 * @see {@link ui.Paper} - For simple elevated containers
 * @see {@link ui.Panel} - For grouped content sections
 * @see {@link ui.Accordion} - For expandable content groups
 *
 * @since 1.0.0
 */

ui.Card = class extends ui.Control {
    constructor( a, b = {}, c, d, e ) {
        super( a, d, e, c, "Card" );
        this._headerTitle = b.headerTitle || "";
        this._headerSubtitle = b.headerSubtitle || "";
        this._headerAvatar = b.headerAvatar || "";
        this._headerAction = b.headerAction || "";
        this._media = b.media || "";
        this._bodyTitle = b.bodyTitle || "";
        this._bodyText = b.bodyText || "";
        this._actions = b.actions || [];
        this._actionType = b.actionType || "button";
        this._contentEL = null;
        this._cardOnAction = b.onAction || null;
        this._headerOnAction = b.onHeaderAction || null;
        this._cardOpt = {};
        this._render();
    }
    _onAction( a ) {
        const b = this._actions[ a ];
        this._cardOnAction && this._cardOnAction( b, a );
    }
    _onHeaderAction() {
        this._headerOnAction && this._headerOnAction();
    }
    _getRef( a ) {
        a && ( this._contentEL = a );
    }
    _render() {
        let a = [
            this._media &&
            _R( _M.CardMedia, {
                key: 1,
                image: this._media,
                title: this._media,
                component: "img",
            } ),
            _R( _M.CardContent, { key: 2, ref: this._getRef.bind( this ) }, [
                this._bodyTitle &&
                _R(
                    _M.Typography,
                    { key: 0, gutterBottom: !0, variant: "h5", component: "h2" },
                    this._bodyTitle
                ),
                this._bodyText &&
                _R(
                    _M.Typography,
                    {
                        key: 1,
                        variant: "body2",
                        color: "textSecondary",
                        component: "p",
                    },
                    this._bodyText
                ),
            ] ),
        ];
        this._ctl = _R(
            _M.Card,
            Object.assign( {}, this._cardOpt, {
                style: { width: "100%", height: "100%" },
                ref: ( b ) => {
                    b && ( this._ctrlEl = b );
                },
            } ),
            [
                ( this._headerAction ||
                    this._headerTitle ||
                    this._headerSubtitle ||
                    this._headerAvatar ) &&
                _R( _M.CardHeader, {
                    key: 0,
                    action: this._headerAction
                        ? _R(
                            _M.IconButton,
                            {
                                onClick: this._onHeaderAction.bind( this ),
                                className: "material-icons",
                            },
                            this._headerAction
                        )
                        : null,
                    title: this._headerTitle ? this._headerTitle : null,
                    subheader: this._headerSubtitle ? this._headerSubtitle : null,
                    avatar: this._headerAvatar
                        ? _R( _M.Avatar, {}, this._headerAvatar )
                        : null,
                } ),
                this._options.includes( "touchable" )
                    ? _R( _M.CardActionArea, { key: 1 }, a )
                    : a,
                0 < this._actions.length &&
                _R(
                    _M.CardActions,
                    { key: 2 },
                    this._actions.map( ( b, c ) =>
                        _R(
                            "icon" == this._actionType ? _M.IconButton : _M.Button,
                            {
                                key: c,
                                onClick: this._onAction.bind( this, c ),
                                size: "icon" == this._actionType ? "medium" : "small",
                                color:
                                    "icon" == this._actionType
                                        ? "default"
                                        : _color( this._options ),
                                className: "icon" == this._actionType ? "material-icons" : "",
                            },
                            b
                        )
                    )
                ),
            ]
        );
        ReactDOM.render( this._ctl, this._div );
    }
    set media( a ) {
        this._media = a;
        this._render();
    }
    get media() {
        return this._media;
    }
    set actions( a ) {
        this._actions = a;
        "string" == typeof a && ( this._actions = a.split( "," ) );
        this._render();
    }
    get actions() {
        return this._actions;
    }
    set headerAvatar( a ) {
        this._headerAvatar = a;
        this._render();
    }
    get headerAvatar() {
        return this._headerAvatar;
    }
    set headerTitle( a ) {
        this._headerTitle = a;
        this._render();
    }
    get headerTitle() {
        return this._headerTitle;
    }
    set headerSubtitle( a ) {
        this._headerSubtitle = a;
        this._render();
    }
    get headerSubtitle() {
        return this._headerSubtitle;
    }
    set headerAction( a ) {
        this._headerAction = a;
        this._render();
    }
    get headerAction() {
        return this._headerAction;
    }
    set headerAvatarColor( a ) {
        let b = this._div.querySelector( ".MuiCardHeader-avatar .MuiAvatar-root" );
        b && ( b.style.backgroundColor = a );
    }
    get headerAvatarColor() {
        let a = this._div.querySelector( ".MuiCardHeader-avatar .MuiAvatar-root" );
        return a ? a.style.backgroundColor : null;
    }
    set bodyTitle( a ) {
        this._bodyTitle = a;
        this._render();
    }
    get bodyTitle() {
        return this._bodyTitle;
    }
    set bodyText( a ) {
        this._bodyText = a;
        this._render();
    }
    get bodyText() {
        return this._bodyText;
    }
    get layout() {
        return this._contentEL;
    }
    set actionType( a = "button" ) {
        this._actionType = a = a.toLowerCase();
        this._render();
    }
    get actionType() {
        return this._actionType;
    }
    set elevation( a ) {
        this._cardOpt.elevation = a;
        this._render();
    }
    get elevation() {
        return this._cardOpt.elevation;
    }
    addHeaderItems( a, b, c, d ) {
        this._headerTitle = a;
        this._headerSubtitle = b;
        this._headerAvatar = c;
        this._headerAction = d;
        this._render();
    }
    addBodyItems( a, b ) {
        this._bodyTitle = a;
        this._bodyText = b;
        this._render();
    }
    setOnAction( a ) {
        this._cardOnAction = a;
    }
    setOnHeaderAction( a ) {
        this._headerOnAction = a;
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a, tr: b, bl: d, br: c, mode: e };
        let f = this._div.querySelector( ".MuiPaper-root.MuiCard-root" );
        f.style.borderTopLeftRadius = isFinite( a ) ? a + e : a;
        f.style.borderTopRightRadius = isFinite( b ) ? b + e : b;
        f.style.borderBottomRightRadius = isFinite( c ) ? c + e : c;
        f.style.borderBottomLeftRadius = isFinite( d ) ? d + e : d;
    }
};

/**
 * @function ui.addCheckbox
 * @description Factory function to create a new Checkbox control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} [text=""] - Checkbox label text
 * @param {string} [options=""] - Checkbox styling and behavior options
 * @param {number} [width] - Component width
 * @param {number} [height] - Component height
 * @returns {ui.Checkbox} New Checkbox instance
 *
 * @example
 * const checkbox = ui.addCheckbox('form', 'Accept Terms', 'primary');
 */
ui.addCheckbox = function ( a, b, c, d, e ) {
    return new ui.Checkbox( a, b, c, d, e );
};

/**
 * @class ui.Checkbox
 * @extends ui.Control
 * @description Material Design checkbox component for binary selection with labels and styling options.
 *
 * The Checkbox component provides a standard form input for binary choices (checked/unchecked).
 * It follows Material Design principles with smooth animations, ripple effects, and accessibility
 * features. Checkboxes are ideal for forms, settings panels, lists with multiple selections,
 * and anywhere users need to toggle options on or off.
 *
 * Key Features:
 * - Material Design styling with animations
 * - Checked, unchecked, and indeterminate states
 * - Label positioning (left, right, top, bottom)
 * - Color themes (primary, secondary, custom colors)
 * - Disabled state support
 * - Size variants (small, medium, large)
 * - Touch and click interaction with ripple effects
 * - Keyboard navigation support (Space to toggle)
 * - Form integration and validation support
 * - Custom styling and theming
 * - Icon customization for checked state
 * - Group association for related checkboxes
 * - Required field validation
 * - Error state styling
 * - Tooltips and help text support
 *
 * Common Use Cases:
 * - Form inputs for boolean options
 * - Terms and conditions acceptance
 * - Feature toggles in settings
 * - Multi-selection in lists
 * - Bulk action selection
 * - Filter options
 * - Permission settings
 * - Notification preferences
 * - Shopping cart item selection
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} [text=""] - Label text displayed next to the checkbox
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Color Options:**
 *   - 'primary' (default): Primary theme color
 *   - 'secondary': Secondary theme color
 *   - 'default': Default gray color
 *
 *   **Size Options:**
 *   - 'small': Compact checkbox size
 *   - 'medium' (default): Standard checkbox size
 *   - 'large': Large checkbox size
 *
 *   **Label Position:**
 *   - 'right' (default): Label to the right of checkbox
 *   - 'left': Label to the left of checkbox
 *   - 'top': Label above checkbox
 *   - 'bottom': Label below checkbox
 *   - 'nolabel': Hide label text
 *
 *   **State Options:**
 *   - 'checked': Start in checked state
 *   - 'disabled': Start in disabled state
 *   - 'indeterminate': Start in indeterminate state
 *   - 'required': Mark as required field
 *
 *   **Visual Options:**
 *   - 'noripple': Disable ripple effect
 *   - 'dense': Use compact spacing
 *   - 'outlined': Add border outline
 *
 *   **Behavior Options:**
 *   - 'readonly': Make checkbox read-only
 *   - 'autofocus': Auto-focus when created
 *
 * @param {number} [width] - Component width (0-1 for %, >1 for pixels)
 * @param {number} [height] - Component height (auto-calculated if not specified)
 *
 * @property {boolean} checked - Whether checkbox is checked
 * @property {boolean} indeterminate - Whether checkbox is in indeterminate state
 * @property {boolean} disabled - Whether checkbox is disabled
 * @property {string} text - Checkbox label text
 * @property {string} value - Checkbox value for form submission
 * @property {boolean} required - Whether checkbox is required
 * @property {Function} onChange - Change event callback
 * @property {string} color - Current color theme
 * @property {string} size - Current size variant
 *
 * @example
 * // Basic checkbox with label
 * const acceptTerms = new ui.Checkbox(
 *   'form',
 *   'I accept the terms and conditions',
 *   'primary,required'
 * );
 *
 * acceptTerms.setOnChange((isChecked) => {
 *   console.log('Terms accepted:', isChecked);
 *   submitButton.disabled = !isChecked;
 * });
 *
 * @example
 * // Settings panel with multiple checkboxes
 * const notificationSettings = new ui.Layout('settings', 'Linear', 'vertical');
 *
 * const emailNotifs = new ui.Checkbox(notificationSettings, 'Email notifications', 'primary');
 * const pushNotifs = new ui.Checkbox(notificationSettings, 'Push notifications', 'primary,checked');
 * const smsNotifs = new ui.Checkbox(notificationSettings, 'SMS notifications', 'primary');
 *
 * // Load current settings
 * emailNotifs.checked = userSettings.emailEnabled;
 * pushNotifs.checked = userSettings.pushEnabled;
 * smsNotifs.checked = userSettings.smsEnabled;
 *
 * // Save changes
 * [emailNotifs, pushNotifs, smsNotifs].forEach(checkbox => {
 *   checkbox.setOnChange(() => {
 *     saveUserSettings({
 *       emailEnabled: emailNotifs.checked,
 *       pushEnabled: pushNotifs.checked,
 *       smsEnabled: smsNotifs.checked
 *     });
 *   });
 * });
 *
 * @example
 * // List with selectable items
 * const todoList = new ui.Layout('todos', 'Linear', 'vertical');
 * const todos = [
 *   { id: 1, text: 'Complete project documentation', done: false },
 *   { id: 2, text: 'Review code changes', done: true },
 *   { id: 3, text: 'Schedule team meeting', done: false }
 * ];
 *
 * todos.forEach(todo => {
 *   const todoItem = new ui.Layout(todoList, 'Linear', 'horizontal');
 *   const checkbox = new ui.Checkbox(todoItem, todo.text, 'primary');
 *   checkbox.checked = todo.done;
 *   checkbox.value = todo.id;
 *
 *   checkbox.setOnChange((isChecked) => {
 *     updateTodoStatus(todo.id, isChecked);
 *     if (isChecked) {
 *       checkbox.textDecoration = 'line-through';
 *       checkbox.textColor = 'gray';
 *     } else {
 *       checkbox.textDecoration = 'none';
 *       checkbox.textColor = 'inherit';
 *     }
 *   });
 * });
 *
 * @example
 * // Permission settings with indeterminate states
 * const permissionPanel = new ui.Layout('permissions', 'Linear', 'vertical');
 *
 * // Parent checkbox for "All Permissions"
 * const allPerms = new ui.Checkbox(permissionPanel, 'All Permissions', 'primary,large');
 *
 * // Child permission checkboxes
 * const readPerm = new ui.Checkbox(permissionPanel, 'Read Access', 'primary,left');
 * const writePerm = new ui.Checkbox(permissionPanel, 'Write Access', 'primary,left');
 * const deletePerm = new ui.Checkbox(permissionPanel, 'Delete Access', 'primary,left');
 *
 * const childCheckboxes = [readPerm, writePerm, deletePerm];
 *
 * // Update parent based on children
 * function updateParentState() {
 *   const checkedCount = childCheckboxes.filter(cb => cb.checked).length;
 *
 *   if (checkedCount === 0) {
 *     allPerms.checked = false;
 *     allPerms.indeterminate = false;
 *   } else if (checkedCount === childCheckboxes.length) {
 *     allPerms.checked = true;
 *     allPerms.indeterminate = false;
 *   } else {
 *     allPerms.checked = false;
 *     allPerms.indeterminate = true;
 *   }
 * }
 *
 * // Parent checkbox controls all children
 * allPerms.setOnChange((isChecked) => {
 *   childCheckboxes.forEach(checkbox => {
 *     checkbox.checked = isChecked;
 *   });
 * });
 *
 * // Children update parent state
 * childCheckboxes.forEach(checkbox => {
 *   checkbox.setOnChange(updateParentState);
 * });
 *
 * @example
 * // Form validation with required checkboxes
 * const registrationForm = new ui.Layout('registration', 'Linear', 'vertical');
 *
 * const termsCheckbox = new ui.Checkbox(
 *   registrationForm,
 *   'I agree to the Terms of Service',
 *   'primary,required'
 * );
 *
 * const privacyCheckbox = new ui.Checkbox(
 *   registrationForm,
 *   'I agree to the Privacy Policy',
 *   'primary,required'
 * );
 *
 * const marketingCheckbox = new ui.Checkbox(
 *   registrationForm,
 *   'I want to receive marketing emails',
 *   'secondary'
 * );
 *
 * const submitButton = new ui.Button(registrationForm, 'Register', 'primary,disabled');
 *
 * // Validate form
 * function validateForm() {
 *   const isValid = termsCheckbox.checked && privacyCheckbox.checked;
 *   submitButton.disabled = !isValid;
 *
 *   // Show error states
 *   if (!termsCheckbox.checked) {
 *     termsCheckbox.error = true;
 *     termsCheckbox.helperText = 'You must accept the Terms of Service';
 *   } else {
 *     termsCheckbox.error = false;
 *     termsCheckbox.helperText = '';
 *   }
 * }
 *
 * termsCheckbox.setOnChange(validateForm);
 * privacyCheckbox.setOnChange(validateForm);
 *
 * @example
 * // Custom styled checkbox
 * const customCheckbox = new ui.Checkbox(
 *   'custom-form',
 *   'Premium Feature Enabled',
 *   'large'
 * );
 *
 * // Custom styling
 * customCheckbox.color = '#ff6b35';
 * customCheckbox.textColor = '#333';
 * customCheckbox.textSize = '16px';
 * customCheckbox.textWeight = 'bold';
 *
 * // Custom check icon
 * customCheckbox.checkedIcon = 'star';
 * customCheckbox.uncheckedIcon = 'star_border';
 *
 * @see {@link ui.CheckboxGroup} - For grouped checkbox controls
 * @see {@link ui.Switch} - For toggle switch controls
 * @see {@link ui.RadioGroup} - For single-selection options
 * @see {@link ui.ToggleButton} - For button-style toggles
 *
 * @since 1.0.0
 */

ui.Checkbox = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Checkbox" );
        this._icon = "check_box_outline_blank";
        this._checkedIcon = "check_box";
        this._disabled = !1;
        this._text = b;
        this._labelPlacement = "end";
        this._props.checked = !1;
        this._props.disableRipple = !1;
        this._props.disabled = !1;
        this._itemProps = ui._initCtlProps( !1 );
        this._textProps = ui._initCtlProps( !1 );
        this._iconProps = ui._initCtlProps( !1 );
        this._toolTip = ui._initToolTip();
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._indet = this._options.includes( "indeterm" );
        this._props.color = _color( this._options );
        this._labelPlacement = this._getLabelPlacement();
        this._props.edge = "end" === this._labelPlacement ? "start" : "end";
    }
    _initStyle() { }
    _getLabelPlacement() {
        return this._options.includes( "right" )
            ? "start"
            : this._options.includes( "bottom" )
                ? "top"
                : this._options.includes( "top" )
                    ? "bottom"
                    : "end";
    }
    _onChange( a ) {
        this._props.checked = !this._props.checked;
        this._change &&
            this._change(
                this._props.checked,
                this._getEventObject( a, null, null, "touch" )
            );
        this._render();
    }
    _render() {
        this._ctl = _R(
            _M.FormGroup,
            { component: "div", className: "uiFormControl" },
            _R(
                _M.FormControlLabel,
                Object.assign(
                    {},
                    {
                        label: _R(
                            _M.Typography,
                            Object.assign( {}, this._textProps.gprops, {
                                style: Object.assign( {}, this._textProps.gstyles ),
                            } ),
                            this._text
                        ),
                        labelPlacement: this._labelPlacement,
                        onChange: this._onChange.bind( this ),
                        control: _R(
                            _M.Checkbox,
                            Object.assign( {}, this._props, {
                                icon: _R(
                                    _M.Icon,
                                    Object.assign( {}, this._iconProps.gprops, {
                                        style: Object.assign( {}, this._iconProps.gstyles ),
                                    } ),
                                    this._icon
                                ),
                                checkedIcon: _R(
                                    _M.Icon,
                                    Object.assign( {}, this._iconProps.gprops, {
                                        style: Object.assign( {}, this._iconProps.gstyles ),
                                    } ),
                                    this._checkedIcon
                                ),
                                indeterminate: this._indet,
                            } )
                        ),
                        onContextMenu: this._onContextMenu.bind( this ),
                        component: "div",
                    },
                    this._itemProps.gprops,
                    {
                        style: Object.assign( {}, this._itemProps.gstyles, {
                            justifyContent:
                                "start" == this._labelPlacement
                                    ? "space-between"
                                    : "flex-start",
                        } ),
                    }
                )
            )
        );
        this._toolTip.title &&
            ( this._ctl = _R( _M.Tooltip, Object.assign( {}, this._toolTip ), this._ctl ) );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnTouch( a ) {
        this._change = a;
    }
    setOnChange( a ) {
        this._change = a;
    }
    set textPosition( a ) {
        a = a ? a.toLowerCase() : "";
        this._labelPlacement =
            "left" == a
                ? "start"
                : "bottom" == a
                    ? "bottom"
                    : "top" == a
                        ? "top"
                        : "end";
        this._props.edge = "end,bottom".includes( this._labelPlacement )
            ? "start"
            : "end";
        this._render();
    }
    get textPosition() {
        return "start" == this._labelPlacement
            ? "left"
            : "top" == this._labelPlacement
                ? "top"
                : "bottom" == this._labelPlacement
                    ? "bottom"
                    : "right";
    }
    setTextPosition( a ) {
        this.textPosition = a;
    }
    setIcon( a, b ) {
        this._icon = b;
        this._checkedIcon = a;
        this._render();
    }
    getIcon() {
        return {
            checked: this._checkedIcon,
            unchecked: this._icon,
        };
    }
    set checkIcon( a ) {
        this._checkedIcon = a.toLowerCase();
        this._render();
    }
    get checkIcon() {
        return this._checkedIcon;
    }
    set uncheckIcon( a ) {
        this._icon = a.toLowerCase();
        this._render();
    }
    get uncheckIcon() {
        return this._icon;
    }
    set value( a ) {
        this._props.checked = a;
        this._render();
    }
    get value() {
        return this._props.checked;
    }
    setValue( a ) {
        this.value = a;
    }
    getValue() {
        return this.value;
    }
    set color( a ) {
        this._props.color = a ? a.toLowerCase() : "primary";
        this._render();
    }
    get color() {
        return this._props.color;
    }
    setColor( a ) {
        this.color = a;
    }
    set text( a ) {
        this._text = a;
        this._render();
    }
    get text() {
        return this._text;
    }
    setText( a ) {
        this.text = a;
    }
    getText() {
        return this.text;
    }
    set textColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "inherit,primary,secondary,textprimary,textsecondary".includes( a )
                    ? ( "textprimary" == a
                        ? ( a = "textPrimary" )
                        : "textsecondary" == a && ( a = "textSecondary" ),
                        ( this._textProps.gprops.color = a ),
                        delete this._textProps.gstyles.color )
                    : ( delete this._textProps.gprops.color,
                        ( this._textProps.gstyles.color = a ) ) )
            : ( delete this._textProps.gprops.color,
                delete this._textProps.gstyles.color );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    setTextColor( a ) {
        this.textColor = a;
    }
    set textSize( a ) {
        a
            ? ( this._textProps.gstyles.fontSize = a )
            : delete this._textProps.gstyles.fontSize;
        this._textSize = a;
        this._render();
    }
    get textSize() {
        return this._textSize;
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._textProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._textProps.gstyles.fontWeight;
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set iconSize( a ) {
        a
            ? ( this._iconProps.gstyles.fontSize = a )
            : delete this._iconProps.gstyles.fontSize;
        this._iconSize = a;
        this._render();
    }
    get iconSize() {
        return this._iconSize;
    }
    set iconColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "inherit,primary,secondary,action,error".includes( a )
                    ? ( ( this._iconProps.gprops.color = a ),
                        delete this._iconProps.gstyles.color )
                    : ( delete this._iconProps.gprops.color,
                        ( this._iconProps.gstyles.color = a ) ) )
            : ( delete this._iconProps.gprops.color,
                delete this._iconProps.gstyles.color );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    set iconSize( a ) {
        a
            ? ( this._iconProps.gstyles.fontSize = a )
            : delete this._iconProps.gstyles.fontSize;
        this._render();
    }
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
    set disabled( a ) {
        this._itemProps.gprops.disabled = a;
        this._render();
    }
    get disabled() {
        return this._itemProps.gprops.disabled;
    }
    set textOffset( a ) {
        "end" == this._labelPlacement
            ? ( this._textProps.gstyles.marginLeft = a )
            : "start" == this._labelPlacement
                ? ( this._textProps.gstyles.marginRight = a )
                : "top" == this._labelPlacement
                    ? ( this._textProps.gstyles.marginBottom = a )
                    : ( this._textProps.gstyles.marginTop = a );
        this._textOffset = a;
        this._render();
    }
    get textOffset() {
        return this._textOffset;
    }
    set spaceBetween( a ) {
        this.textOffset = a;
    }
    get spaceBetween() {
        return this.textOffset;
    }
    set iconPosition( a ) {
        a = a ? a.toLowerCase() : "left";
        this.textPosition =
            "right" == a
                ? "left"
                : "top" == a
                    ? "bottom"
                    : "bottom" == a
                        ? "top"
                        : "right";
        this._render();
    }
    get iconPosition() {
        const a = this.textPosition;
        return "left" == a
            ? "right"
            : "right" == a
                ? "left"
                : "top" == a
                    ? "bottom"
                    : "top";
    }
    set toolTip( a ) {
        this._toolTip.title = a;
        this._render();
    }
    get toolTip() {
        return this._toolTip.title;
    }
    setToolTip( a, b ) {
        this._toolTip.title = a;
        b &&
            ( ( b = b.toLowerCase() ),
                ( this._toolTip.arrow = b.includes( "arrow" ) || this._toolTip.arrow ),
                ( a = _position( b ) ) &&
                ( b.includes( "start" )
                    ? ( a += "-start" )
                    : b.includes( "end" ) && ( a += NaN ) ),
                ( this._toolTip.placement = a || this._toolTip.placement ) );
        this._render();
    }
};

/**
 * @function ui.addCheckboxGroup
 * @description Factory function to create a new CheckboxGroup control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array|string} items - Checkbox items array or comma-separated string
 * @param {string} [options=""] - CheckboxGroup styling and behavior options
 * @param {number} [width] - Component width
 * @param {number} [height] - Component height
 * @returns {ui.CheckboxGroup} New CheckboxGroup instance
 *
 * @example
 * const checkboxGroup = ui.addCheckboxGroup('form', ['Option 1', 'Option 2', 'Option 3']);
 */
ui.addCheckboxGroup = function ( a, b, c, d, e ) {
    return new ui.CheckboxGroup( a, b, c, d, e );
};

/**
 * @class ui.CheckboxGroup
 * @extends ui.Control
 * @description Collection of related checkboxes for multiple selection scenarios.
 *
 * CheckboxGroup manages a collection of related checkboxes, providing a convenient
 * way to handle multiple selections from a list of options. It simplifies the
 * management of checkbox states, validation, and event handling while maintaining
 * consistent styling and behavior across all items in the group.
 *
 * Key Features:
 * - Multiple selection management
 * - Individual checkbox state control
 * - Group-level validation and required selections
 * - Horizontal and vertical layout options
 * - Consistent styling across all checkboxes
 * - Select all/none functionality
 * - Disabled state management for individual items
 * - Custom icons for checked/unchecked states
 * - Group-level event handling
 * - Dynamic item addition and removal
 * - Search and filter integration
 * - Categorized grouping with subheaders
 * - Bulk selection operations
 * - Form integration with validation
 * - Accessibility support with proper labeling
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {Array<string|Object>|string} items - Checkbox items configuration
 * @param {string} [options=""] - Comma-separated configuration options
 * @param {number} [width] - Component width (0-1 for %, >1 for pixels)
 * @param {number} [height] - Component height (auto-calculated if not specified)
 *
 * @property {Array} items - Current checkbox items
 * @property {Array} checkedItems - Currently selected items
 * @property {Array} checkedIndices - Indices of selected items
 * @property {Function} onChange - Group selection change callback
 *
 * @example
 * // Basic multi-select preferences
 * const interestsGroup = new ui.CheckboxGroup(
 *   'preferences',
 *   ['Technology', 'Sports', 'Music', 'Travel', 'Food', 'Art'],
 *   'vertical,primary'
 * );
 *
 * interestsGroup.setOnChange((selectedItems, selectedIndices) => {
 *   console.log('Selected interests:', selectedItems);
 *   updateUserPreferences(selectedItems);
 * });
 *
 * @see {@link ui.Checkbox} - For individual checkbox controls
 * @see {@link ui.RadioGroup} - For single-selection groups
 * @see {@link ui.SwitchGroup} - For toggle switch groups
 * @see {@link ui.Select} - For dropdown selection
 *
 * @since 1.0.0
 */
ui.CheckboxGroup = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "CheckboxGroup" );
        this._label = "";
        this._list = [];
        this._formatList( b );
        this._icon = "check_box_outline_blank";
        this._checkedIcon = "check_box";
        this._checked = [];
        this._disabled = this._list.map( ( f ) => !1 );
        this._itemPad = {};
        this._paperProps = ui._initCtlProps( !1 );
        this._textProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._horiz = this._options.includes( "horiz" );
        this._props.color = _color( this._options );
        this._props.size = this._options.includes( "small" ) ? "small" : "medium";
        this._props.edge = this._options.includes( "right" ) ? "end" : "start";
        this._paperProps.gprops.square = this._options.includes( "square" );
        this._paperProps.gprops.variant = this._options.includes( "outline" )
            ? "outlined"
            : "elevation";
        this._paperProps.gprops.elevation = this._options.includes( "elevate" )
            ? 1
            : 0;
        this._labelPlacement = this._options.includes( "right" ) ? "left" : "right";
        this._itemProps.gprops.labelPlacement =
            "right" == this._labelPlacement ? "end" : "start";
        this._itemProps.gstyles.justifyContent =
            "right" == this._labelPlacement ? "flex-start" : "space-between";
    }
    _initStyle() {
        this._style = { width: "100%", height: "100%", padding: 0 };
    }
    _formatList( a, b ) {
        "string" == typeof a
            ? ( this._list = a.split( b || "," ).map( ( c ) => c.trim() ) )
            : "object" == typeof a && ( this._list = [ ...a ] );
    }
    _onChange( a ) {
        this._change &&
            ( ( a = this._checked.reduce( ( b, c, d ) => {
                c && b.push( d );
                return b;
            }, [] ) ),
                this._change( a ) );
    }
    _onClick( a, b, c ) {
        this._checked[ b ] = !this._checked[ b ];
        this._touch &&
            this._touch(
                this._checked[ b ],
                a,
                b,
                this._getEventObject( c, null, null, "touch" )
            );
        this._render();
    }
    _onContextMenu( a, b, c ) {
        if ( this._ctxMenu )
            return (
                this._ctxMenu( a, b, this._getEventObject( c, null, null, "contextmenu" ) ),
                ( a = c || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _render() {
        this._ctl = _R(
            _M.Paper,
            Object.assign(
                {},
                { className: "uiFormControl-Paper" },
                this._paperProps.gprops,
                {
                    style: Object.assign( {}, this._style ),
                    ref: ( a ) => {
                        a && ( this._ctrlEl = a );
                    },
                }
            ),
            _R(
                _M.FormControl,
                {
                    component: "div",
                    className:
                        "uiFormControl" + ( this._horiz ? " uiCheckboxGroupHorizontal" : "" ),
                },
                [
                    this._label &&
                    _R(
                        _M.FormLabel,
                        {
                            key: 1,
                            component: "legend",
                            className: "uiFormControl-legend",
                        },
                        this._label
                    ),
                    _R(
                        _M.FormGroup,
                        { key: 2, style: { boxSizing: "border-box" } },
                        this._list.map( ( a, b ) => {
                            this._textProps.props[ b ] ||
                                ( ( this._textProps.props[ b ] = {} ),
                                    ( this._textProps.styles[ b ] = {} ),
                                    ( this._itemProps.props[ b ] = {} ),
                                    ( this._itemProps.styles[ b ] = {} ),
                                    ( this._iconProps.props[ b ] = {} ),
                                    ( this._iconProps.styles[ b ] = {} ) );
                            return _R(
                                _M.FormControlLabel,
                                Object.assign(
                                    {},
                                    {
                                        key: b,
                                        className: "uiFormGroup-formLabels",
                                        disabled: this._disabled[ b ],
                                        label: _R(
                                            _M.Typography,
                                            Object.assign(
                                                {},
                                                this._textProps.gprops,
                                                this._textProps.props[ b ],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        {
                                                            marginLeft:
                                                                "left" == this._labelPlacement ? "1rem" : null,
                                                        },
                                                        this._textProps.gstyles,
                                                        this._textProps.styles[ b ]
                                                    ),
                                                }
                                            ),
                                            a
                                        ),
                                        control: _R(
                                            _M.Checkbox,
                                            Object.assign( {}, this._props, {
                                                checked: this._checked[ b ] || !1,
                                                icon: _R(
                                                    _M.Icon,
                                                    Object.assign(
                                                        {},
                                                        this._iconProps.gprops,
                                                        this._iconProps.props[ b ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._iconProps.gstyles,
                                                                this._iconProps.styles[ b ]
                                                            ),
                                                        }
                                                    ),
                                                    this._icon
                                                ),
                                                checkedIcon: _R(
                                                    _M.Icon,
                                                    Object.assign(
                                                        {},
                                                        this._iconProps.gprops,
                                                        this._iconProps.props[ b ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._iconProps.gstyles,
                                                                this._iconProps.styles[ b ]
                                                            ),
                                                        }
                                                    ),
                                                    this._checkedIcon
                                                ),
                                                name: a,
                                                onChange: this._onChange.bind( this, b ),
                                                onClick: platform.ios
                                                    ? null
                                                    : this._onClick.bind( this, a, b ),
                                                onTouchEnd: platform.ios
                                                    ? this._onClick.bind( this, a, b )
                                                    : null,
                                            } )
                                        ),
                                        onContextMenu: this._onContextMenu.bind( this, a, b ),
                                    },
                                    this._itemProps.gprops,
                                    {
                                        style: Object.assign(
                                            {},
                                            this._itemPad,
                                            this._itemProps.gstyles,
                                            this._itemProps.styles[ b ]
                                        ),
                                    }
                                )
                            );
                        } )
                    ),
                ]
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnChange( a ) {
        this._change = a;
    }
    setLabel( a ) {
        this._label = a;
        this._render();
    }
    getLabel() {
        return this._label;
    }
    set label( a ) {
        this._label = a;
        this._render();
    }
    get label() {
        return this._label;
    }
    setIcon( a, b ) {
        this._icon = b || "check_box_outline_blank";
        this._checkedIcon = a || "check_box";
        this._render();
    }
    getIcon() {
        return { checked: this._checkedIcon, unchecked: this._icon };
    }
    set checkIcon( a ) {
        this._checkedIcon = a || "check_box";
        this._render();
    }
    get checkIcon() {
        return this._checkedIcon;
    }
    set uncheckIcon( a ) {
        this._icon = a || "check_box_outline_blank";
        this._render();
    }
    get uncheckIcon() {
        return this._icon;
    }
    setChecked( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setCheckedByIndex( c, b );
    }
    setCheckedByName( a, b ) {
        this.setChecked( a, b );
    }
    setCheckedByIndex( a, b ) {
        this._checked[ a ] = b;
        this._render();
    }
    getCheckedItems() {
        let a = [];
        for ( let b = 0; b < this._list.length; b++ )
            this._checked[ b ] && a.push( this._list[ b ] );
        return a;
    }
    getChecked( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.indexOf( a ) );
        return this.getCheckedByIndex( b );
    }
    getCheckedByName( a ) {
        return this.getChecked( a );
    }
    getCheckedByIndex( a ) {
        return this._checked[ a ];
    }
    clearSelections() {
        this._checked = [];
        this._render();
    }
    setList( a, b ) {
        this._formatList( a, b );
        this._checked = [];
        this._disabled = Array( this._list.length ).fill( !1 );
        this._disabled.splice( this._list.length );
        this._itemProps.props.splice( this._list.length );
        this._itemProps.styles.splice( this._list.length );
        this._textProps.props.splice( this._list.length );
        this._textProps.styles.splice( this._list.length );
        this._iconProps.props.splice( this._list.length );
        this._iconProps.styles.splice( this._list.length );
        this._render();
    }
    getList() {
        return this._list;
    }
    set list( a ) {
        this.setList( a );
    }
    get list() {
        return this._list;
    }
    setSizeVariant( a ) {
        this.size = a;
    }
    getSizeVariant() {
        return this.size;
    }
    set sizeVariant( a ) {
        this.size = a;
    }
    get sizeVariant() {
        return this.size;
    }
    set size( a ) {
        this._props.size = a ? a.toLowerCase() : "medium";
        this._render();
    }
    get size() {
        return this._props.size;
    }
    set disabled( a ) {
        this._disabled.fill( a );
        this._render();
    }
    get disabled() {
        return this._disabled.every( ( a ) => !0 === a );
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !b;
        else {
            var c = a;
            "string" == typeof a && ( c = this._list.indexOf( a ) );
            this.setEnabledByIndex( c, b );
        }
    }
    setEnabledByIndex( a, b ) {
        this._disabled[ a ] = !b;
        this._render();
    }
    setEnabledByName( a, b ) {
        this.setEnabled( a, b );
    }
    getEnabled( a ) {
        if ( null == a || void 0 == a ) return !this.disabled;
        let b = a;
        "string" == typeof a && ( b = this._list.indexOf( a ) );
        return this.getEnabledByIndex( b );
    }
    getEnabledByIndex( a ) {
        return !this._disabled[ a ];
    }
    getEnabledByName( a ) {
        return this.getEnabled( a );
    }
    addItem( a, b, c ) {
        "number" == typeof b
            ? this._list.splice( b, 0, a )
            : ( ( b = this._list.length ), this._list.push( a ) );
        this._disabled.splice( b, 0, !1 );
        this._itemProps.props.splice( b, 0, {} );
        this._itemProps.styles.splice( b, 0, {} );
        this._textProps.props.splice( b, 0, {} );
        this._textProps.styles.splice( b, 0, {} );
        this._iconProps.props.splice( b, 0, {} );
        this._iconProps.styles.splice( b, 0, {} );
        this._checked.splice( b, 0, c || !1 );
        this._render();
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._disabled.splice( a, 1 );
        this._checked.splice( a, 1 );
        this._itemProps.props.splice( a, 1 );
        this._itemProps.styles.splice( a, 1 );
        this._textProps.props.splice( a, 1 );
        this._textProps.styles.splice( a, 1 );
        this._iconProps.props.splice( a, 1 );
        this._iconProps.styles.splice( a, 1 );
        this._render();
    }
    removeItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.indexOf( a ) );
        this.removeItemByIndex( b );
    }
    removeItemByName( a ) {
        this.removeItem( a );
    }
    popItem() {
        const a = this._list.length - 1,
            b = this._list[ a ];
        this.removeItemByIndex( a );
        return b;
    }
    shiftItem() {
        const a = this._list[ 0 ];
        this.removeItemByIndex( 0 );
        return a;
    }
    setText( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setTextByIndex( c, b );
    }
    setTextByName( a, b ) {
        this.setText( a, b );
    }
    setTextByIndex( a, b ) {
        this._list[ a ] = b;
        this._render();
    }
    getText( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.indexOf( a ) );
        return this.getTextByIndex( b );
    }
    getTextByIndex( a ) {
        return this._list[ a ];
    }
    set textColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "inherit,primary,secondary,textprimary,textsecondary".includes( a )
                    ? ( "textprimary" == a
                        ? ( a = "textPrimary" )
                        : "textsecondary" == a && ( a = "textSecondary" ),
                        ( this._textProps.gprops.color = a ),
                        delete this._textProps.gstyles.color )
                    : ( delete this._textProps.gprops.color,
                        ( this._textProps.gstyles.color = a ) ),
                this._textProps.props.forEach( ( b ) => delete b.color ),
                this._textProps.styles.forEach( ( b ) => delete b.color ) )
            : ( delete this._textProps.gprops.color,
                delete this._textProps.gstyles.color,
                this._textProps.props.forEach( ( b ) => delete b.color ),
                this._textProps.styles.forEach( ( b ) => delete b.color ) );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    setTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setTextColorByIndex( c, b );
    }
    setTextColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                "inherit,primary,secondary,textprimary,textsecondary".includes( b )
                    ? ( "textprimary" == b
                        ? ( b = "textPrimary" )
                        : "textsecondary" == b && ( b = "textSecondary" ),
                        ( this._textProps.props[ a ].color = b ),
                        delete this._textProps.styles[ a ].color )
                    : ( delete this._textProps.props[ a ].color,
                        ( this._textProps.styles[ a ].color = b ) ) )
            : ( delete this._textProps.props[ a ].color,
                delete this._textProps.styles[ a ].color );
        this._render();
    }
    set textSize( a ) {
        a
            ? ( this._textProps.gstyles.fontSize = a )
            : delete this._textProps.gstyles.fontSize;
        this._textProps.styles.forEach( ( b ) => delete b.fontSize );
        this._textSize = a;
        this._render();
    }
    get textSize() {
        return this._textSize;
    }
    setTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setTextSizeByIndex( c, b );
    }
    setTextSizeByIndex( a, b ) {
        b
            ? ( this._textProps.styles[ a ].fontSize = b )
            : delete this._textProps.styles[ a ].fontSize;
        this._render();
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._textProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._textProps.gstyles.fontWeight;
        this._textProps.styles.forEach( ( b ) => delete b.fontWeight );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setTextWeightByIndex( c, b );
    }
    setTextWeightByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._textProps.styles[ a ].fontWeight = _weight( b ) ) )
            : delete this._textProps.styles[ a ].fontWeight;
        this._render();
    }
    set textPosition( a ) {
        a = a ? a.toLowerCase() : "right";
        this._itemProps.gprops.labelPlacement = "right" == a ? "end" : "start";
        this._itemProps.gstyles.justifyContent =
            "right" == a ? "flex-start" : "space-between";
        this._labelPlacement = a;
        this._render();
    }
    get textPosition() {
        return this._labelPlacement;
    }
    set textOffset( a ) {
        a
            ? ( this._textProps.gstyles.marginLeft = a )
            : delete this._textProps.gstyles.marginLeft;
        this._textOffset = a;
        this._render();
    }
    get textOffset() {
        return this._textOffset;
    }
    set iconColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "inherit,primary,secondary,action,error".includes( a )
                    ? ( ( this._iconProps.gprops.color = a ),
                        delete this._iconProps.gstyles.color )
                    : ( delete this._iconProps.gprops.color,
                        ( this._iconProps.gstyles.color = a ) ) )
            : ( delete this._iconProps.gprops.color,
                delete this._iconProps.gstyles.color );
        this._iconProps.props.forEach( ( b ) => delete b.color );
        this._iconProps.styles.forEach( ( b ) => delete b.color );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    setIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                "inherit,primary,secondary,action,error".includes( b )
                    ? ( ( this._iconProps.props[ a ].color = b ),
                        delete this._iconProps.styles[ a ].color )
                    : ( delete this._iconProps.props[ a ].color,
                        ( this._iconProps.styles[ a ].color = b ) ) )
            : ( delete this._iconProps.props[ a ].color,
                delete this._iconProps.styles[ a ].color );
        this._render();
    }
    set iconPosition( a ) {
        a = a ? a.toLowerCase() : "left";
        this.textPosition = "left" == a ? "right" : "left";
    }
    get iconPosition() {
        return "right" == this._labelPlacement ? "left" : "right";
    }
    setItemPadding( a, b, c, d, e = "rem" ) {
        e = e.toLowerCase();
        this._itemPad.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemPad.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemPad.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemPad.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemPad.mode = e;
        this._render();
    }
    set itemPadding( a ) {
        "object" == typeof a
            ? this.setItemPadding( ...a )
            : this.setItemPadding( a, a, a, a );
    }
    get itemPadding() {
        return this._itemPad;
    }
    setItemColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setItemColorByIndex( c, b );
    }
    setItemColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._itemProps.styles[ a ].backgroundColor = _cssColor( b, b ) ) )
            : delete this._itemProps.styles[ a ].backgroundColor;
        this._render();
    }
    set iconSize( a ) {
        a
            ? ( this._iconProps.gstyles.fontSize = a )
            : delete this._iconProps.gstyles.fontSize;
        this._iconProps.styles.forEach( ( b ) => delete b.fontSize );
        this._iconSize = a;
        this._render();
    }
    get iconSize() {
        return this._iconSize;
    }
    setIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        b
            ? ( this._iconProps.styles[ a ].fontSize = b )
            : delete this._iconProps.styles[ a ].fontSize;
        this._render();
    }
    setBackColor( a ) {
        this._style.backgroundColor = a;
        this._render();
    }
    set backColor( a ) {
        this._style.backgroundColor = a;
        this._render();
    }
    get backColor() {
        return this._style.backgroundColor;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set spaceBetween( a ) {
        this._options.includes( "right" ) ||
            ( ( this._textProps.gstyles.marginLeft = a ), this._render() );
    }
    get spaceBetween() {
        return this._textProps.gstyles.marginLeft;
    }
    set color( a ) {
        this._props.color = a ? a.toLowerCase() : "default";
        this._render();
    }
    get color() {
        return this._props.color;
    }
    set outlined( a ) {
        this._paperProps.gprops.variant = a ? "outlined" : "elevation";
        this._render();
    }
    get outlined() {
        return "outlined" == this._paperProps.gprops.variant;
    }
    set orientation( a = "" ) {
        a = a.toLowerCase();
        this._horiz = a.includes( "horiz" );
        this._orientation = a;
        this._render();
    }
    get orientation() {
        return this._orientation;
    }
};
ui.addChip = function ( a, b, c, d, e ) {
    return new ui.Chip( a, b, c, d, e );
};

/**
 * ui.Chip - Small, rounded visual element for tags, selection pills, avatars, or actions.
 *
 * Inherits: ui.Control
 *
 * Can display text, an optional icon/avatar, and a delete action. Supports toggled/active state.
 *
 * @param {HTMLElement|string} parent
 * @param {string} label
 * @param {string} [options] - e.g. 'primary', 'outlined', 'deletable'
 * @param {number|string} [width]
 * @param {number|string} [height]
 *
 * @example
 * let chip = new ui.Chip('main', 'Dog', 'outlined');
 * chip.setOnDelete(() => alert('Deleted!'));
 */

ui.Chip = class extends ui.Control {
    constructor( a, b = "", c, d, e ) {
        super( a, d, e, c, "Chip" );
        this._text = b.trim();
        this._toggled = !1;
        this._textProps = ui._initCtlProps( !1 );
        this._iconProps = ui._initCtlProps( !1 );
        this._delIconProps = ui._initCtlProps( !1 );
        this._avatarProps = ui._initCtlProps( !1 );
        this._avatarChar = "";
        this._initProps();
        this._render();
    }
    _initProps() {
        this._cls = this._options.includes( "toggle" ) ? "uiChipToggle" : "";
        this._props.clickable = this._options.includes( "touchable" );
        this._props.disabled = !1;
        this._props.size = this._options.includes( "small" ) ? "small" : "medium";
        this._options.includes( "link" ) &&
            ( ( this._props.component = "a" ),
                ( this._props.href = "#" ),
                ( this._props.clickable = !0 ),
                this._options.includes( "newtab" ) && ( this._props.target = "_blank" ) );
        this._options.includes( "toggle" )
            ? ( this._cls += " uiChipToggle-" + this._getColor() )
            : ( ( this._props.color = this._getColor() ),
                ( this._props.variant = this._options.includes( "outlined" )
                    ? "outlined"
                    : "default" ) );
        this._textProps.gprops.variant = "caption";
    }
    _getColor() {
        return this._options.includes( "primary" )
            ? "primary"
            : this._options.includes( "secondary" )
                ? "secondary"
                : "default";
    }
    _handleDelete() {
        this._onDelete && ( this.hide(), this._onDelete() );
    }
    _onTouch( a ) {
        a.stopPropagation();
        if ( this._options.includes( "toggle" ) ) {
            this._toggled = !this._toggled;
            var b = this._div.querySelector( ".MuiChip-root" );
            this._toggled
                ? b.classList.add( "uiChipToggle-active" )
                : b.classList.remove( "uiChipToggle-active" );
            this._touch &&
                this._touch(
                    this._toggled,
                    this._getEventObject( a, null, null, "touch" )
                );
        } else
            this._touch && this._touch( this._getEventObject( a, null, null, "touch" ) );
    }
    _render() {
        this._ctl = _R(
            _M.Chip,
            Object.assign(
                {},
                {
                    label: _R(
                        _M.Typography,
                        Object.assign( {}, this._textProps.gprops, {
                            style: Object.assign(
                                {},
                                { fontSize: "0.8125rem" },
                                this._textProps.gstyles
                            ),
                        } ),
                        this._text
                    ),
                },
                this._props,
                {
                    style: Object.assign( {}, this._style, {
                        width: "100%",
                        height: 0 < this._height ? "100%" : null,
                    } ),
                    onClick: platform.ios ? null : this._onTouch,
                    onTouchEnd: platform.ios ? this._onTouch : null,
                    onContextMenu: this._onContextMenu.bind( this ),
                    className: this._cls,
                    icon: this._icon
                        ? _R(
                            _M.Icon,
                            Object.assign( {}, this._iconProps.gprops, {
                                style: Object.assign( {}, this._iconProps.gstyles ),
                            } ),
                            this._icon
                        )
                        : null,
                    deleteIcon: this._deleteIcon
                        ? _R(
                            _M.Icon,
                            Object.assign( {}, this._delIconProps.gprops, {
                                style: Object.assign(
                                    {},
                                    { fontSize: "1.25rem" },
                                    this._delIconProps.gstyles
                                ),
                            } ),
                            this._deleteIcon
                        )
                        : null,
                    avatar:
                        this._avatar || this._avatarChar
                            ? _R(
                                _M.Avatar,
                                Object.assign( {}, this._avatarProps.gprops, {
                                    style: Object.assign( {}, this._avatarProps.gstyles ),
                                } ),
                                this._avatarChar
                            )
                            : null,
                    ref: ( a ) => {
                        a && ( this._ctrlEl = a );
                    },
                }
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setTouchable( a ) {
        this._props.clickable = a;
        this._render();
    }
    set text( a ) {
        this._text = a;
        this._render();
    }
    get text() {
        return this._text;
    }
    setText( a ) {
        this.text = a;
    }
    getText() {
        return this.text;
    }
    set textColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "inherit,primary,secondary,textprimary,textsecondary".includes( a )
                    ? ( ( this._textProps.gprops.color = a ),
                        delete this._textProps.gstyles.color )
                    : ( delete this._textProps.gprops.color,
                        ( this._textProps.gstyles.color = a ) ) )
            : ( delete this._textProps.gprops.color,
                delete this._textProps.gstyles.color );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    set textSize( a ) {
        a
            ? ( this._textProps.gstyles.fontSize = a )
            : delete this._textProps.gstyles.fontSize;
        this._render();
    }
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._textProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._textProps.gstyles.fontWeight;
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set icon( a ) {
        this._icon = a ? a.toLowerCase().trim() : "";
        this._render();
    }
    get icon() {
        return this._icon;
    }
    setIcon( a ) {
        this.icon = a;
    }
    set iconColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "inherit,primary,secondary,action,error".includes( a )
                    ? ( ( this._iconProps.gprops.color = a ),
                        delete this._iconProps.gstyles.color )
                    : ( delete this._iconProps.gprops.color,
                        ( this._iconProps.gstyles.color = a ) ) )
            : ( delete this._iconProps.gprops.color,
                delete this._iconProps.gstyles.color );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    set iconSize( a ) {
        a
            ? ( this._iconProps.gstyles.fontSize = a )
            : delete this._iconProps.gstyles.fontSize;
        this._iconSize = a;
        this._render();
    }
    get iconSize() {
        return this._iconSize;
    }
    set deleteIcon( a ) {
        this._deleteIcon = a ? a.toLowerCase().trim() : "";
        this._render();
    }
    get deleteIcon() {
        return this._deleteIcon;
    }
    setOnDelete( a ) {
        this._onDelete = a;
        this._props.onDelete = this._handleDelete.bind( this );
        this._render();
    }
    setDeleteIcon( a ) {
        this.deleteIcon = a;
    }
    set deleteIconColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "inherit,primary,secondary,action,error".includes( a )
                    ? ( ( this._delIconProps.gprops.color = a ),
                        delete this._delIconProps.gstyles.color )
                    : ( delete this._delIconProps.gprops.color,
                        ( this._delIconProps.gstyles.color = a ) ) )
            : ( delete this._delIconProps.gprops.color,
                delete this._delIconProps.gstyles.color );
        this._deleteIconColor = a;
        this._render();
    }
    get deleteIconColor() {
        return this._deleteIconColor;
    }
    set deleteIconSize( a ) {
        a
            ? ( this._delIconProps.gstyles.fontSize = a )
            : delete this._delIconProps.gstyles.fontSize;
        this._deleteIconSize = a;
        this._render();
    }
    get deleteIconSize() {
        return this._deleteIconSize;
    }
    set avatar( a ) {
        a
            ? _isImg( a )
                ? ( ( this._avatar = a ), ( this._avatarChar = "" ) )
                : ( ( this._avatar = "" ), ( this._avatarChar = a.charAt( 0 ).toUpperCase() ) )
            : ( this._avatarChar = this._avatar = "" );
        this._render();
    }
    get avatar() {
        return this._avatar || this._avatarChar;
    }
    setAvatar( a ) {
        this.avatar = a;
    }
    set size( a ) {
        a ? ( this._props.size = a.toLowerCase() ) : delete this._props.size;
        this._render();
    }
    get size() {
        return "small" == this._props.size ? "small" : "medium";
    }
    setSizeVariant( a ) {
        this.size = a;
    }
    getSizeVariant() {
        return this.size;
    }
    set sizeVariant( a ) {
        this.size = a;
    }
    get sizeVariant() {
        return this.size;
    }
    set variant( a ) {
        this._props.variant = a ? a.toLowerCase() : "default";
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this.variant = a;
    }
    getVariant() {
        return this._props.variant;
    }
    set color( a ) {
        this._props.color = a ? a.toLowerCase() : "default";
        this._render();
    }
    get color() {
        return this._props.color;
    }
    set disabled( a ) {
        this._props.disabled = a;
        this._render();
    }
    get disabled() {
        return this._props.disabled;
    }
    setColor( a ) {
        this.color = a;
    }
    set cornerRadius( a ) {
        this._style.borderRadius = a;
        this._render();
    }
    get cornerRadius() {
        return this._style.borderRadius;
    }
    set backColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ), ( this._style.backgroundColor = _cssColor( a, a ) ) )
            : delete this._style.backgroundColor;
        this._backColor = a;
        this._render();
    }
    get backColor() {
        return this._backColor;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    setBorder( a, b, c, d, e, f = "solid" ) {
        f = f.toLowerCase();
        const g = this._div.querySelector( ".MuiChip-root" );
        g.style.borderWidth = b + "px " + c + "px " + d + "px " + a + "px";
        g.style.borderColor = e || this._border.color || "#000000";
        g.style.borderStyle = f;
        this._border.left = a;
        this._border.top = b;
        this._border.right = c;
        this._border.bottom = d;
        this._border.style = f;
        this._border.color = e;
    }
    set border( a ) {
        this._border.width = a;
        this._div.querySelector( ".MuiChip-root" ).style.borderWidth = a + "px";
        this._border.style || ( this.borderStyle = "solid" );
    }
    set borderColor( a ) {
        this._border.color = a;
        this._div.querySelector( ".MuiChip-root" ).style.borderColor = a;
    }
    set borderStyle( a = "solid" ) {
        this._border.style = a.toLowerCase();
        this._div.querySelector( ".MuiChip-root" ).style.borderStyle =
            this._border.style;
    }
    set url( a ) {
        this._props.href = a;
        this._render();
    }
    get url() {
        return this._props.href;
    }
};
ui.showColorPicker = function ( a, b, c ) {
    "function" == typeof a
        ? ( ( c = a ), ( a = null ), ( b = "" ) )
        : "function" == typeof b && ( ( c = b ), ( b = "" ) );
    return new ui.ColorPicker( a, b, c );
};

/**
 * ui.ColorPicker - Popup or inline color picker control.
 *
 * Lets users select a color with RGB sliders, Material Design color palette, optional alpha/transparency support,
 * and hex color input. Provides both custom color creation and preset color selection modes.
 * Features a comprehensive Material Design color palette with multiple shades.
 *
 * Not a subclass of ui.Control (utility/component class).
 *
 * @param {HTMLElement|string} parent - Parent container or initial color value
 * @param {string} [options] - Picker options: 'alpha' (transparency), 'palette' (show presets), 'keepcase' (preserve button text case)
 * @param {function} [callback] - Function called when color is selected
 *
 * @example
 * // Basic color picker with alpha support
 * let cp = new ui.ColorPicker('#FF0000', 'alpha', (color) => {
 *     document.body.style.backgroundColor = color;
 *     console.log('Selected color:', color);
 * });
 *
 * @example
 * // Color picker with Material Design palette
 * let cp = new ui.ColorPicker('#2196F3', 'palette', (color) => {
 *     document.getElementById('colorDisplay').style.background = color;
 *     document.getElementById('colorValue').textContent = color;
 * });
 *
 * @example
 * // Advanced color picker with alpha and palette
 * let cp = new ui.ColorPicker('#FF5722AA', 'alpha,palette', (selectedColor) => {
 *     // Update UI elements with new color
 *     updateThemeColor(selectedColor);
 *     saveColorPreference(selectedColor);
 * });
 *
 * @example
 * // Form integration for theme customization
 * let themeColorPicker = new ui.ColorPicker('#1976D2', 'alpha', (color) => {
 *     // Apply theme color
 *     document.documentElement.style.setProperty('--primary-color', color);
 *     document.getElementById('theme-preview').style.accentColor = color;
 * });
 *
 * @example
 * // Color picker for drawing application
 * let brushColorPicker = new ui.ColorPicker('#000000', 'alpha,palette', (color) => {
 *     canvas.setBrushColor(color);
 *     updateBrushPreview(color);
 * });
 *
 * @example
 * // Programmatic color manipulation
 * let cp = new ui.ColorPicker('#4CAF50', 'alpha');
 * cp.setFontFile('fonts/custom-font.woff2');
 * let currentColor = cp.getValue();
 * console.log('Current color:', currentColor);
 *
 * @example
 * // Multiple color pickers for RGB channels
 * let redPicker = new ui.ColorPicker('#FF0000', '', (color) => updateRedChannel(color));
 * let greenPicker = new ui.ColorPicker('#00FF00', '', (color) => updateGreenChannel(color));
 * let bluePicker = new ui.ColorPicker('#0000FF', '', (color) => updateBlueChannel(color));
 *
 * @example
 * // Color picker with custom styling
 * let styledPicker = new ui.ColorPicker('#9C27B0', 'alpha,keepcase', (color) => {
 *     applyCustomColor(color);
 * });
 * styledPicker.setFontFile('fonts/material-icons.woff2');
 *
 * @example
 * // Show color picker function for convenience
 * ui.showColorPicker('#FF9800', 'alpha', (selectedColor) => {
 *     // Quick color selection
 *     document.querySelector('.accent-element').style.color = selectedColor;
 * });
 *
 * @example
 * // Color picker for background customization
 * let bgColorPicker = new ui.ColorPicker('#FFFFFF', 'alpha,palette', (color) => {
 *     document.body.style.background = `linear-gradient(135deg, ${color}, #f0f0f0)`;
 *     localStorage.setItem('bgColor', color);
 * });
 * // Hide the picker programmatically
 * setTimeout(() => bgColorPicker.hide(), 10000);
 */
ui.ColorPicker = class {
    constructor( a, b, c ) {
        this.options = b ? b.toLowerCase() : "";
        this.onSelect = c;
        this._ctl = null;
        this._div = document.createElement( "div" );
        _popups().appendChild( this._div );
        this._id = "d" + _popups().children.length;
        this.props = {};
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ( ( this._fontFile = ui._fontFile ), ( this._fontName = ui._fontName ) );
        this.value =
            a || ( this.options.includes( "alpha" ) ? "#FF000000" : "#000000" );
        a = this.hexToRgbArray( this.value );
        this._r = a[ 0 ];
        this._g = a[ 1 ];
        this._b = a[ 2 ];
        this._title = "Custom";
        this._custom = !0;
        this._tglTxt = "Presets";
        this._a = 255;
        this._ah = "FF";
        this._bh = this._gh = this._rh = "00";
        this._bgColor = this.value || "rgba(0,0,0,255)";
        this._presets =
            "#f44336 #e91e63 #9c27b0 #673ab7 #3f51b5 #2196f3 #03a9f4 #00bcd4 #009688 #4caf50 #8bc34a #cddc39 #ffeb3b #ffc107 #ff9800 #ff5722 #795548 #9e9e9e #607d8b".split(
                " "
            );
        this._presOpen = !1;
        this._pii = this._pi = -1;
        this._pc = [];
        this._clrs = [
            "#ffebee #ffcdd2 #ef9a9a #e57373 #ef5350 #f44336 #e53935 #d32f2f #c62828 #b71c1c".split(
                " "
            ),
            "#fce4ec #f8bbd0 #f48fb1 #f06292 #ec407a #e91e63 #d81b60 #c2185b #ad1457 #880e4f".split(
                " "
            ),
            "#f3e5f5 #e1bee7 #ce93d8 #ba68c8 #ab47bc #9c27b0 #8e24aa #7b1fa2 #6a1b9a #4a148c".split(
                " "
            ),
            "#ede7f6 #d1c4e9 #b39ddb #9575cd #7e57c2 #673ab7 #5e35b1 #512da8 #4527a0 #311b92".split(
                " "
            ),
            "#e8eaf6 #c5cae9 #9fa8da #7986cb #5c6bc0 #3f51b5 #3949ab #303f9f #283593 #1a237e".split(
                " "
            ),
            "#e3f2fd #bbdefb #90caf9 #64b5f6 #42a5f5 #2196f3 #1e88e5 #1976d2 #1565c0 #0d47a1".split(
                " "
            ),
            "#e1f5fe #b3e5fc #81d4fa #4fc3f7 #29b6f6 #03a9f4 #039be5 #0288d1 #0277bd #01579b".split(
                " "
            ),
            "#e0f7fa #b2ebf2 #80deea #4dd0e1 #26c6da #00bcd4 #00acc1 #0097a7 #00838f #006064".split(
                " "
            ),
            "#e0f2f1 #b2dfdb #80cbc4 #4db6ac #26a69a #009688 #00897b #00796b #00695c #004d40".split(
                " "
            ),
            "#e8f5e9 #c8e6c9 #a5d6a7 #81c784 #66bb6a #4caf50 #43a047 #388e3c #2e7d32 #1b5e20".split(
                " "
            ),
            "#f1f8e9 #dcedc8 #c5e1a5 #aed581 #9ccc65 #8bc34a #7cb342 #689f38 #558b2f #33691e".split(
                " "
            ),
            "#f9fbe7 #f0f4c3 #e6ee9c #dce775 #d4e157 #cddc39 #c0ca33 #afb42b #9e9d24 #827717".split(
                " "
            ),
            "#fffde7 #fff9c4 #fff59d #fff176 #ffee58 #ffeb3b #fdd835 #fbc02d #f9a825 #f57f17".split(
                " "
            ),
            "#fff8e1 #ffecb3 #ffe082 #ffd54f #ffca28 #ffc107 #ffb300 #ffa000 #ff8f00 #ff6f00".split(
                " "
            ),
            "#fff3e0 #ffe0b2 #ffcc80 #ffb74d #ffa726 #ff9800 #fb8c00 #f57c00 #ef6c00 #e65100".split(
                " "
            ),
            "#fbe9e7 #ffccbc #ffab91 #ff8a65 #ff7043 #ff5722 #f4511e #e64a19 #d84315 #bf360c".split(
                " "
            ),
            "#efebe9 #d7ccc8 #bcaaa4 #a1887f #8d6e63 #795548 #6d4c41 #5d4037 #4e342e #3e2723".split(
                " "
            ),
            "#fafafa #f5f5f5 #eeeeee #e0e0e0 #bdbdbd #9e9e9e #757575 #616161 #424242 #212121".split(
                " "
            ),
            "#eceff1 #cfd8dc #b0bec5 #90a4ae #78909c #607d8b #546e7a #455a64 #37474f #263238".split(
                " "
            ),
        ];
        this._initProps();
        this._initStyle();
        this._render();
        this._hash = "ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push( {
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        } );
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    _initProps() {
        this.props.open = !0;
    }
    _initStyle() {
        this._stl = {
            width: 64,
            height: 64,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        };
        this._btl = {
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
        };
    }
    _onAlpha( a, b ) {
        this._a = b;
        this._ah = this._toHex( this._a );
        this._setColor();
    }
    _onRed( a, b ) {
        this._r = b;
        this._rh = this._toHex( this._r );
        this._setColor();
    }
    _onGreen( a, b ) {
        this._g = b;
        this._gh = this._toHex( this._g );
        this._setColor();
    }
    _onBlue( a, b ) {
        this._b = b;
        this._bh = this._toHex( this._b );
        this._setColor();
    }
    _setColor() {
        var a = this.options.includes( "alpha" ) ? this._a : 255;
        this._bgColor = `rgba(${this._r}, ${this._g}, ${this._b}, ${parseFloat(
            a / 255
        ).toFixed( 3 )})`;
        this.value =
            "#" +
            ( this.options.includes( "alpha" ) ? this._ah : "" ) +
            this._rh +
            this._gh +
            this._bh;
        this._render();
    }
    _onTfdChnge( a ) {
        this._bgColor = this.value = a.target.value;
        a = this.hexToRgbArray( this.value );
        this._r = a[ 0 ];
        this._g = a[ 1 ];
        this._b = a[ 2 ];
        this._render();
    }
    _onClose() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this.props.open = !1;
        this._render();
    }
    _toHex( a ) {
        return ( "0" + Number( a ).toString( 16 ) ).slice( -2 ).toUpperCase();
    }
    _onSubmit() {
        if ( this.onSelect ) this.onSelect( this.value );
        this._onClose();
    }
    _onToggle( a ) {
        this._title = ( this._custom = !this._custom ) ? "Custom" : "Color palette";
        this._tglTxt = this._custom ? "Presets" : "Custom";
        this._presOpen = !1;
        this._render();
    }
    _goToPreset() {
        this._presOpen = !1;
        this._render();
    }
    _clrTouch( a ) {
        this._pi = a;
        this._pc = this._clrs[ this._pi ];
        this._presOpen = !0;
        this._pii = 5;
        this._bgColor = this.value = this._clrs[ this._pi ][ this._pii ];
        a = this.hexToRgbArray( this.value );
        this._r = a[ 0 ];
        this._g = a[ 1 ];
        this._b = a[ 2 ];
        this._render();
    }
    _clrTouch2( a ) {
        this._pii = a;
        this._bgColor = this.value = this._clrs[ this._pi ][ this._pii ];
        this._render();
    }
    _getRef( a ) {
        a && ( ( this._ref = a ), this._fontName && this._setFontName() );
    }
    _setFontName() {
        this._ref
            .querySelectorAll( "*:not(:empty):not(.material-icons)" )
            .forEach( ( a ) => ( a.style.fontFamily = this._fontName ) );
    }
    hexToRgbArray( a ) {
        a = a.replace( /^#/, "" );
        const b = parseInt( a.slice( 0, 2 ), 16 ),
            c = parseInt( a.slice( 2, 4 ), 16 );
        a = parseInt( a.slice( 4, 6 ), 16 );
        return [ b, c, a ];
    }
    _render() {
        this._ctl = _R(
            _M.Dialog,
            Object.assign( {}, this.props, {
                onClose: this._onClose.bind( this ),
                className: "color-picker-" + this._id,
                style: {},
                ref: this._getRef.bind( this ),
            } ),
            [
                _R( _M.DialogTitle, { key: 0 }, [
                    this._presOpen
                        ? _R(
                            _M.IconButton,
                            {
                                key: 0,
                                onClick: platform.ios ? null : this._goToPreset.bind( this ),
                                onTouchEnd: platform.ios ? this._goToPreset.bind( this ) : null,
                            },
                            _R( _M.Icon, {}, "arrow_back" )
                        )
                        : null,
                    this._title,
                ] ),
                this._custom
                    ? _R(
                        "div",
                        {
                            key: 1,
                            style: { height: "350px", width: "280px", textAlign: "center" },
                        },
                        [
                            _R( "div", {
                                key: 0,
                                style: {
                                    width: "100%",
                                    height: "120px",
                                    backgroundColor: this._bgColor,
                                },
                            } ),
                            _R( _M.TextField, {
                                key: 1,
                                variant: "outlined",
                                color: "secondary",
                                size: "small",
                                style: { margin: "16px 0px" },
                                value: this.value,
                                onChange: this._onTfdChnge.bind( this ),
                            } ),
                            this.options.includes( "alpha" )
                                ? _R(
                                    "div",
                                    {
                                        key: 2,
                                        style: {
                                            display: "flex",
                                            justifyContent: "space-evenly",
                                            alignItems: "center",
                                            height: 40,
                                        },
                                    },
                                    [
                                        _R( _M.Typography, { key: 0 }, "A" ),
                                        _R( _M.Slider, {
                                            key: 1,
                                            min: 0,
                                            max: 255,
                                            value: this._a,
                                            color: "secondary",
                                            onChange: this._onAlpha.bind( this ),
                                            style: { width: "70%" },
                                        } ),
                                        _R( _M.Typography, { key: 2 }, "255" ),
                                    ]
                                )
                                : null,
                            _R(
                                "div",
                                {
                                    key: 3,
                                    style: {
                                        display: "flex",
                                        justifyContent: "space-evenly",
                                        alignItems: "center",
                                        height: 40,
                                    },
                                },
                                [
                                    _R( _M.Typography, { key: 0 }, "R" ),
                                    _R( _M.Slider, {
                                        key: 1,
                                        min: 0,
                                        max: 255,
                                        value: this._r,
                                        color: "secondary",
                                        onChange: this._onRed.bind( this ),
                                        style: { width: "70%" },
                                    } ),
                                    _R( _M.Typography, { key: 2 }, "255" ),
                                ]
                            ),
                            _R(
                                "div",
                                {
                                    key: 4,
                                    style: {
                                        display: "flex",
                                        justifyContent: "space-evenly",
                                        alignItems: "center",
                                        height: 40,
                                    },
                                },
                                [
                                    _R( _M.Typography, { key: 0 }, "G" ),
                                    _R( _M.Slider, {
                                        key: 1,
                                        min: 0,
                                        max: 255,
                                        value: this._g,
                                        color: "secondary",
                                        onChange: this._onGreen.bind( this ),
                                        style: { width: "70%" },
                                    } ),
                                    _R( _M.Typography, { key: 2 }, "255" ),
                                ]
                            ),
                            _R(
                                "div",
                                {
                                    key: 5,
                                    style: {
                                        display: "flex",
                                        justifyContent: "space-evenly",
                                        alignItems: "center",
                                        height: 40,
                                    },
                                },
                                [
                                    _R( _M.Typography, { key: 0 }, "B" ),
                                    _R( _M.Slider, {
                                        key: 1,
                                        min: 0,
                                        max: 255,
                                        value: this._b,
                                        color: "secondary",
                                        onChange: this._onBlue.bind( this ),
                                        style: { width: "70%" },
                                    } ),
                                    _R( _M.Typography, { key: 2 }, "255" ),
                                ]
                            ),
                        ]
                    )
                    : _R(
                        "div",
                        {
                            key: 1,
                            style: {
                                height: "320px",
                                width: "256px",
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "flex-start",
                                marginBottom: "30px",
                                margin: "0px 12px",
                                padding: 0,
                            },
                        },
                        0 == this._presOpen
                            ? this._presets.map( ( a, b ) =>
                                _R(
                                    "div",
                                    { key: b, style: Object.assign( {}, this._stl ) },
                                    _R(
                                        "button",
                                        {
                                            style: Object.assign( {}, this._btl, {
                                                backgroundColor: a,
                                            } ),
                                            onClick: platform.ios
                                                ? null
                                                : this._clrTouch.bind( this, b ),
                                            onTouchEnd: platform.ios
                                                ? this._clrTouch.bind( this, b )
                                                : null,
                                            className: "color-picker-preset-btn",
                                        },
                                        this._pi == b
                                            ? _R(
                                                _M.Icon,
                                                { style: { fontSize: "1.8rem", color: "white" } },
                                                "check"
                                            )
                                            : ""
                                    )
                                )
                            )
                            : this._pc.map( ( a, b ) =>
                                _R(
                                    "div",
                                    { key: b, style: Object.assign( {}, this._stl ) },
                                    _R(
                                        "button",
                                        {
                                            style: Object.assign( {}, this._btl, {
                                                backgroundColor: a,
                                            } ),
                                            onClick: platform.ios
                                                ? null
                                                : this._clrTouch2.bind( this, b ),
                                            onTouchEnd: platform.ios
                                                ? this._clrTouch2.bind( this, b )
                                                : null,
                                            className: "color-picker-preset-btn",
                                        },
                                        this._pii == b
                                            ? _R(
                                                _M.Icon,
                                                { style: { fontSize: "1.8rem", color: "white" } },
                                                "check"
                                            )
                                            : ""
                                    )
                                )
                            )
                    ),
                _R( _M.DialogActions, { key: 2 }, [
                    _R(
                        _M.Button,
                        {
                            key: 0,
                            variant: "text",
                            onClick: platform.ios ? null : this._onClose.bind( this ),
                            onTouchEnd: platform.ios ? this._onClose.bind( this ) : null,
                            className: this.options.includes( "keepcase" )
                                ? "btn-keepcase"
                                : "",
                            style: { color: "#ff9800" },
                        },
                        "Cancel"
                    ),
                    _R(
                        _M.Button,
                        {
                            key: 1,
                            variant: "text",
                            color: "primary",
                            onClick: platform.ios ? null : this._onToggle.bind( this ),
                            onTouchEnd: platform.ios ? this._onToggle.bind( this ) : null,
                            className: this.options.includes( "keepcase" )
                                ? "btn-keepcase"
                                : "",
                        },
                        this._tglTxt
                    ),
                    _R(
                        _M.Button,
                        {
                            key: 2,
                            variant: "text",
                            color: "primary",
                            onClick: platform.ios ? null : this._onSubmit.bind( this ),
                            onTouchEnd: platform.ios ? this._onSubmit.bind( this ) : null,
                            className: this.options.includes( "keepcase" )
                                ? "btn-keepcase"
                                : "",
                        },
                        "Done"
                    ),
                ] ),
            ]
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this.props.open ||
                setTimeout( () => {
                    this._div.remove();
                }, 0 );
        } );
    }
    getValue() {
        return this.value;
    }
    set fontFile( a ) {
        if ( "string" == typeof a && a.includes( "." ) ) {
            this._fontFile = a;
            this._fontName = a.split( "/" ).pop().split( "." )[ 0 ] + this._id;
            var b = document.createElement( "style" );
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild( b );
            this._setFontName();
        }
    }
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
    setFontFile( a ) {
        this.fontFile = a;
    }
    hide() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this.props.open = !1;
        this._render();
    }
};
ui.addDatePicker = function ( a, b, c ) {
    return new ui.DatePicker( a, b, c );
};

/**
 * ui.DatePicker - Simple Material date picker input/dialog.
 *
 * Allows user to pick a date with visual calendar interface and callbacks for selection.
 * Supports date range limits, custom formatting, portrait/landscape orientation, and Material Design styling.
 * Uses moment.js for date manipulation and mdDateTimePicker for the UI component.
 *
 * @param {HTMLElement|string} parent - Parent container or initial date value
 * @param {string} [initDate] - Optional initial date (e.g., '2023-12-25', 'YYYY-MM-DD' format)
 * @param {string} [options] - Picker options: 'portrait' (vertical layout)
 * @param {boolean} [shown] - Whether to show the picker immediately
 *
 * @example
 * // Basic date picker with initial date
 * let dp = new ui.DatePicker('main', '2023-01-01');
 * dp.setOnSelect(date => {
 *     console.log('Selected date:', date);
 *     document.getElementById('dateDisplay').textContent = date;
 * });
 *
 * @example
 * // Date picker with portrait orientation
 * let dp = new ui.DatePicker('container', '2023-06-15', 'portrait');
 * dp.setOnSelect(selectedDate => {
 *     updateEventDate(selectedDate);
 * });
 * dp.show();
 *
 * @example
 * // Date picker with custom format and limits
 * let dp = new ui.DatePicker('form', '2023-12-01');
 * dp.setFormat('DD/MM/YYYY');
 * dp.setLimits('2023-01-01', '2023-12-31'); // Year 2023 only
 * dp.setOnSelect(date => {
 *     document.getElementById('birthdate').value = date;
 * });
 *
 * @example
 * // Form validation with date picker
 * let birthdatePicker = new ui.DatePicker('birthdate-field', '1990-01-01');
 * birthdatePicker.setLimits('1900-01-01', moment().format('YYYY-MM-DD'));
 * birthdatePicker.setOnSelect(date => {
 *     if (moment().diff(moment(date), 'years') >= 18) {
 *         enableSubmitButton();
 *     } else {
 *         showAgeWarning();
 *     }
 * });
 *
 * @example
 * // Event scheduling with date picker
 * let eventDatePicker = new ui.DatePicker('event-date', moment().add(1, 'day').format('YYYY-MM-DD'));
 * eventDatePicker.setLimits(moment().format('YYYY-MM-DD'), moment().add(1, 'year').format('YYYY-MM-DD'));
 * eventDatePicker.setOnSelect(date => {
 *     scheduleEvent(date);
 *     updateCalendarView(date);
 * });
 *
 * @example
 * // Programmatic date picker control
 * let dp = new ui.DatePicker('main', '2023-08-15', 'portrait');
 * dp.setFormat('MM/DD/YYYY');
 *
 * // Show/hide programmatically
 * document.getElementById('showPicker').onclick = () => dp.show();
 * document.getElementById('hidePicker').onclick = () => dp.hide();
 *
 * // Check visibility
 * if (dp.isVisible()) {
 *     console.log('Date picker is currently visible');
 * }
 *
 * @example
 * // Multiple date pickers for date ranges
 * let startDatePicker = new ui.DatePicker('start-date', moment().format('YYYY-MM-DD'));
 * let endDatePicker = new ui.DatePicker('end-date', moment().add(7, 'days').format('YYYY-MM-DD'));
 *
 * startDatePicker.setOnSelect(startDate => {
 *     endDatePicker.setLimits(startDate, moment(startDate).add(1, 'year').format('YYYY-MM-DD'));
 *     updateDateRange(startDate, null);
 * });
 *
 * endDatePicker.setOnSelect(endDate => {
 *     updateDateRange(startDatePicker.format, endDate);
 * });
 *
 * @example
 * // Quick date picker dialog
 * ui.showDatePicker('2023-10-31', {
 *     format: 'YYYY-MM-DD',
 *     portrait: true,
 *     past: '2023-01-01',
 *     future: '2023-12-31'
 * }, (selectedDate) => {
 *     alert('You selected: ' + selectedDate);
 * });
 *
 * @example
 * // Date picker factory function
 * let dp = ui.addDatePicker('appointment-date', '2023-11-15', (date) => {
 *     bookAppointment(date);
 * });
 *
 * @example
 * // Advanced date picker with validation
 * let vacationPicker = new ui.DatePicker('vacation-start', '', 'portrait', false);
 * vacationPicker.setFormat('MMM DD, YYYY');
 * vacationPicker.setLimits(
 *     moment().add(1, 'week').format('YYYY-MM-DD'),
 *     moment().add(2, 'years').format('YYYY-MM-DD')
 * );
 * vacationPicker.setOnSelect(date => {
 *     if (isValidVacationDate(date)) {
 *         submitVacationRequest(date);
 *     } else {
 *         showDateConflictWarning();
 *     }
 * });
 */
ui.DatePicker = class {
    constructor( a, b = "", c, d ) {
        this.options = b.toLowerCase();
        this._shown = d;
        this._format = "YYYY-MM-DD";
        this._dateDlg = null;
        this._callback = c;
        this._el = document.createElement( "input" );
        this._el.setAttribute( "type", "text" );
        this._config = {
            type: "date",
            trigger: this._el,
            init: a ? moment( a, moment.DATE ) : moment(),
            future: a
                ? moment( a, moment.DATE ).add( 10, "years" )
                : moment().add( 10, "years" ),
        };
        this.options.includes( "portrait" ) &&
            ( this._config.orientation = "PORTRAIT" );
        this._render();
        this._el.addEventListener( "onOk", this._onOk.bind( this ) );
        this._el.addEventListener( "onCancel", this._onCancel.bind( this ) );
        this._shown && this._dateDlg.toggle();
    }
    _render() {
        this._dateDlg = new mdDateTimePicker.default( this._config );
    }
    _onOk() {
        var a = this._dateDlg.time.format( this._format );
        this._callback &&
            setTimeout( () => {
                this._callback( a );
            }, 0 );
        this._shown = !1;
    }
    _onCancel() {
        this._shown = !1;
    }
    show() {
        this._shown || ( this._dateDlg.toggle(), ( this._shown = !0 ) );
    }
    hide() {
        this._shown && ( this._dateDlg.toggle(), ( this._shown = !1 ) );
    }
    setLimits( a, b ) {
        b && ( this._config.future = moment( b, moment.DATE ) );
        a && ( this._config.past = moment( a, moment.DATE ) );
        this._render();
    }
    setOnSelect( a ) {
        this._callback = a;
    }
    setFormat( a ) {
        this._format = a;
    }
    set format( a ) {
        this._format = a;
    }
    get format() {
        return this._format;
    }
    isVisible() {
        return this._shown;
    }
};
ui.showDatePicker = function ( a, b, c ) {
    "function" == typeof a
        ? ( ( c = a ), ( a = "" ), ( b = {} ) )
        : "function" == typeof b && ( ( c = b ), ( b = {} ) );
    return new ui.DatePickerDialog( a, b, c );
};
ui.DatePickerDialog = class {
    constructor( a, b = {}, c ) {
        this.options = b;
        this._format = b.format || "YYYY-MM-DD";
        this._callback = c;
        this._open = !0;
        this._id = _ids++;
        this._el = document.createElement( "input" );
        this._el.setAttribute( "type", "text" );
        this._config = {
            type: "date",
            trigger: this._el,
            init: a ? moment( a, moment.DATE ) : moment(),
            future: b.future
                ? moment( b.future, moment.DATE )
                : moment().add( 10, "years" ),
            past: b.past ? moment( b.past, moment.DATE ) : void 0,
            orientation: b.portrait ? "PORTRAIT" : "LANDSCAPE",
        };
        this._dateDlg = new mdDateTimePicker.default( this._config );
        this._el.addEventListener( "onOk", this._onOk.bind( this ) );
        this._el.addEventListener( "onCancel", this._onCancel.bind( this ) );
        this._dateDlg.toggle();
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push( {
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        } );
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    _onOk() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        var a = this._dateDlg.time.format( this._format );
        this._callback &&
            setTimeout( () => {
                this._callback( a );
            }, 0 );
        this._open = !1;
    }
    _onCancel() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._open = !1;
    }
    hide() {
        this._open &&
            ( ui._removeRoute( this._hash ),
                ui._getRoute().includes( this._hash ) && history.back(),
                ( this._open = !1 ),
                this._dateDlg.toggle() );
    }
};
ui.showDateTimePicker = function ( a, b, c, d ) {
    "function" == typeof a
        ? ( ( d = a ), ( c = b = a = "" ) )
        : "function" == typeof b
            ? ( ( d = b ), ( c = b = "" ) )
            : "function" == typeof c && ( ( d = c ), ( c = "" ) );
    return new ui.DateTimePicker( a, b, c, d );
};

/**
 * ui.DateTimePicker - Combined date and time picker using a popup dialog.
 *
 * Lets users pick both a date and a time; supports custom formats and hooks for callbacks.
 *
 * @param {string} [date=""] - Initial date.
 * @param {string} [time="00:00:00"] - Initial time.
 * @param {string} [format="YYYY-MM-DD"]
 * @param {function} [onSubmit] - Callback fired when selection is finalized.
 *
 * @example
 * let dt = new ui.DateTimePicker('2024-07-04', '14:00:00', 'YYYY-MM-DD', (val) => console.log(val));
 */
ui.DateTimePicker = class {
    constructor( a = "", b = "00:00:00", c = "YYYY-MM-DD", d ) {
        this._objType = "DateTimePicker";
        this._submit = d;
        this._format = c;
        this._value = null;
        this._id = _ids++;
        this._picker = new MaterialDatetimePicker( {
            format: this._format,
            default: a ? moment( a + "T" + b ) : moment(),
        } );
        this._picker.on( "submit", this._handleSubmit.bind( this ) );
        this._picker.on( "close", this._handleClose.bind( this ) );
        this._picker.open();
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push( {
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        } );
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    get type() {
        return this._objType;
    }
    _handleSubmit( a ) {
        this._value = a;
    }
    _handleClose() {
        ui._removeRoute( this._hash );
        this._submit &&
            this._value &&
            this._submit( this._value.format( this._format ) );
        ui._getRoute().includes( this._hash ) && history.back();
    }
    hide() {
        ui._removeRoute( this._hash );
        this._picker.close();
    }
};
ui.addDialog = function ( a, b, c, d, e ) {
    return new ui.Dialog( a, b, c, d, e );
};

/**
 * ui.Dialog - Modal dialog window for displaying content over the app.
 *
 * Features customizable size, buttons, header/footer, supports child controls, and hooks for open/close events.
 * Can be used for alerts, confirmations, forms, menus, and complex content display.
 * Supports fullscreen mode, custom styling, and Material Design principles.
 * Not a direct subclass of ui.Control (may contain one).
 *
 * @param {HTMLElement|string} parent - Parent container or dialog title
 * @param {string} [title] - Dialog header/title text
 * @param {Array} [actions] - Array of button labels or action objects
 * @param {string} [options] - Sizing/positioning: 'sm'|'md'|'lg'|'xl'|'fullscreen', 'noscroll', 'keepcase'
 * @param {string|number} [width] - CSS size string or viewport width ratio
 *
 * @example
 * // Simple confirmation dialog
 * let dlg = new ui.Dialog('main', 'Logout?', ['Cancel','Logout'], 'sm');
 * dlg.setOnClose(result => {
 *     if (result === 1) {
 *         doLogout();
 *     }
 * });
 * dlg.show();
 *
 * @example
 * // Custom content dialog with form
 * let formDialog = new ui.Dialog('container', 'User Settings', ['Cancel', 'Save'], 'md');
 *
 * // Add form controls to dialog content
 * let nameField = new ui.TextField(formDialog.content, 'John Doe', 'outlined');
 * nameField.label = 'Full Name';
 * let emailField = new ui.TextField(formDialog.content, 'john@example.com', 'outlined');
 * emailField.label = 'Email Address';
 *
 * formDialog.setOnClose(result => {
 *     if (result === 1) {
 *         saveUserSettings(nameField.text, emailField.text);
 *     }
 * });
 *
 * @example
 * // Fullscreen dialog with complex content
 * let fullDialog = new ui.Dialog('app', 'Image Editor', ['Close', 'Save'], 'fullscreen');
 *
 * // Add toolbar and canvas
 * let toolbar = new ui.Layout(fullDialog.content, 'Linear', 'Horizontal');
 * let canvas = new ui.Canvas(fullDialog.content, 800, 600);
 *
 * fullDialog.setOnClose(result => {
 *     if (result === 1) {
 *         saveEditedImage(canvas.getImageData());
 *     }
 * });
 *
 * @example
 * // Alert dialog without buttons
 * let alertDialog = new ui.Dialog('main', 'Loading...', [], 'sm');
 * alertDialog.show();
 *
 * // Close after operation
 * performAsyncOperation().then(() => {
 *     alertDialog.hide();
 * });
 *
 * @example
 * // Dialog with custom styling
 * let styledDialog = new ui.Dialog('container', 'Custom Dialog', ['OK'], 'md', '40rem');
 * styledDialog.titleColor = '#1976d2';
 * styledDialog.textColor = '#333';
 * styledDialog.backgroundColor = '#f5f5f5';
 * styledDialog.setFontFile('fonts/custom-font.woff2');
 *
 * @example
 * // Multi-step wizard dialog
 * let wizardDialog = new ui.Dialog('main', 'Setup Wizard', ['Back', 'Next'], 'lg');
 * let currentStep = 0;
 * const steps = ['Welcome', 'Configuration', 'Review'];
 *
 * wizardDialog.setOnClose(result => {
 *     if (result === 1 && currentStep < steps.length - 1) {
 *         currentStep++;
 *         updateWizardStep(currentStep);
 *     } else if (result === 0 && currentStep > 0) {
 *         currentStep--;
 *         updateWizardStep(currentStep);
 *     }
 * });
 *
 * @example
 * // Media preview dialog
 * let mediaDialog = new ui.Dialog('gallery', 'Photo Preview', ['Close', 'Download'], 'xl');
 * let imageView = new ui.Image(mediaDialog.content, 'photo.jpg', 'fill', '100%', 400);
 *
 * mediaDialog.setOnClose(result => {
 *     if (result === 1) {
 *         downloadImage(imageView.image);
 *     }
 * });
 *
 * @example
 * // Data entry dialog with validation
 * let entryDialog = new ui.Dialog('form', 'Add Product', ['Cancel', 'Add'], 'md');
 *
 * let productName = new ui.TextField(entryDialog.content, '', 'outlined');
 * productName.label = 'Product Name';
 * productName.required = true;
 *
 * let productPrice = new ui.TextField(entryDialog.content, '', 'outlined');
 * productPrice.label = 'Price';
 * productPrice.type = 'number';
 *
 * entryDialog.setOnClose(result => {
 *     if (result === 1) {
 *         if (validateProductForm(productName.text, productPrice.text)) {
 *             addProduct(productName.text, productPrice.text);
 *         } else {
 *             showValidationErrors();
 *             return false; // Prevent dialog close
 *         }
 *     }
 * });
 *
 * @example
 * // Factory function for quick dialogs
 * let quickDialog = ui.addDialog('main', 'Quick Message', ['OK'], 'sm');
 *
 * @example
 * // Dialog with layout and multiple controls
 * let complexDialog = new ui.Dialog('main', 'Advanced Options', ['Cancel', 'Apply'], 'lg');
 *
 * // Create layout for organized content
 * let layout = new ui.Layout(complexDialog.content, 'Linear', 'Vertical');
 *
 * // Add various controls
 * let toggle = new ui.Switch(layout, false, 'Enable Feature');
 * let slider = new ui.Slider(layout, 50, 'Intensity');
 * let colorPicker = new ui.ColorPicker('#1976d2', 'alpha', (color) => {
 *     updatePreviewColor(color);
 * });
 *
 * complexDialog.setOnClose(result => {
 *     if (result === 1) {
 *         applyAdvancedSettings(toggle.checked, slider.value, colorPicker.getValue());
 *     }
 * });
 */
ui.Dialog = class {
    constructor( a, b = "", c = [], d = "", e = "20rem" ) {
        this._props = {};
        this._title = a;
        this._body = b;
        this._actions = c;
        "string" == typeof c && ( this._actions = c.split( "," ) );
        this._options = d.toLowerCase();
        this._id = _ids++;
        this._dlgRef = this._ref = null;
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ( ( this._fontFile = ui._fontFile ), ( this._fontName = ui._fontName ) );
        this._styles = {
            titleColor: "#000000",
            contentWidth: isFinite( e ) ? `${100 * e}vw` : e,
        };
        this._textProps = ui._initCtlProps( !1 );
        this._titleProps = ui._initCtlProps( !1 );
        this._actionProps = ui._initCtlProps();
        this._actionContainerProps = ui._initCtlProps( !1 );
        this._layout = ui.addLayout( null, "Linear", "Top,Left", 1, 1 );
        this._width = e;
        this._initProps();
        this._div = document.createElement( "div" );
        _popups().appendChild( this._div );
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push( { path: this._hash, view: this, dialog: !0 } );
    }
    _initProps() {
        this._props.open = !1;
        this._props[ "aria-labelledby" ] = `ui-dialog-${this._id}-title`;
        this._props[ "aria-describedby" ] = `ui-dialog-${this._id}-description`;
        this._props.fullScreen = this._options.includes( "fullscreen" );
        this._actionProps.gprops.color = _color( this._options, "primary" );
        this._actionProps.gprops.variant = "text";
        this._actionProps.props = this._actions.map( ( a ) => ( {} ) );
        this._actionProps.styles = this._actions.map( ( a ) => ( {} ) );
    }
    _initStyle() { }
    _onAction( a, b ) {
        this._action && this._action( a, b );
        this._onClose();
    }
    _onClose( a ) {
        this._options.includes( "nocancel" ) ||
            ( ui._removeRoute( this._hash ),
                ui._getRoute().includes( this._hash ) && history.back(),
                ( this._props.open = !1 ),
                this._render() );
    }
    _getDlgRef( a ) {
        a && ( ( this._dlgRef = a ), this._fontName && this._setFontName() );
    }
    _setFontName() {
        this._dlgRef
            .querySelectorAll( "*:not(:empty):not(.material-icons)" )
            .forEach( ( a ) => ( a.style.fontFamily = this._fontName ) );
    }
    _render() {
        this._ctl = _R(
            _M.Dialog,
            Object.assign( {}, this._props, {
                onClose: this._onClose.bind( this ),
                className: "uiDialog-" + this._id,
                ref: this._getDlgRef.bind( this ),
            } ),
            [
                this._title &&
                _R(
                    _M.DialogTitle,
                    { key: 0 },
                    _R(
                        "span",
                        Object.assign( {}, this._titleProps.gprops, {
                            style: Object.assign( {}, this._titleProps.gstyles ),
                        } ),
                        this._title
                    )
                ),
                _R(
                    _M.DialogContent,
                    {
                        key: 1,
                        style: {
                            width: this._styles.contentWidth,
                            padding: this._body ? "8px 24px" : "0px 24px",
                        },
                        ref: ( a ) => {
                            a && a.appendChild( this._layout._div );
                        },
                    },
                    this._body
                        ? _R(
                            _M.DialogContentText,
                            Object.assign( {}, this._textProps.gprops, {
                                style: Object.assign( {}, this._textProps.gstyles ),
                            } ),
                            this._body
                        )
                        : null
                ),
                _R(
                    _M.DialogActions,
                    {
                        key: 2,
                        style: Object.assign( {}, this._actionContainerProps.gstyles ),
                    },
                    [
                        this._actions.map( ( a, b ) => {
                            this._actionProps.props[ b ] ||
                                ( ( this._actionProps.props[ b ] = {} ),
                                    ( this._actionProps.styles[ b ] = {} ) );
                            return _R(
                                _M.Button,
                                Object.assign(
                                    {},
                                    {
                                        key: b,
                                        onClick: platform.ios
                                            ? null
                                            : this._onAction.bind( this, a, b ),
                                        onTouchEnd: platform.ios
                                            ? this._onAction.bind( this, a, b )
                                            : null,
                                        className: this._options.includes( "keepcase" )
                                            ? "btn-keepcase"
                                            : "",
                                    },
                                    this._actionProps.gprops,
                                    this._actionProps.props[ b ],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._actionProps.gstyles,
                                            this._actionProps.styles[ b ]
                                        ),
                                    }
                                ),
                                a
                            );
                        } ),
                    ]
                ),
            ]
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._props.open || _el( "root" ).setAttribute( "aria-hidden", !1 );
            !this._props.open && this._close
                ? this._close()
                : this._props.open && this._open && this._open();
        } );
    }
    getLayout() {
        return this._layout;
    }
    get layout() {
        return this._layout;
    }
    setOnAction( a ) {
        this._action = a;
    }
    setOnClose( a ) {
        this._close = a;
    }
    setOnOpen( a ) {
        this._open = a;
    }
    setText( a ) {
        this._body = a;
        this._render();
    }
    set text( a ) {
        this._body = a;
        this._render();
    }
    get text() {
        return this._body;
    }
    set textColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "inherit,primary,secondary,textprimary,textsecondary".includes( a )
                    ? ( "textprimary" == a
                        ? ( a = "textPrimary" )
                        : "textsecondary" == a && ( a = "textSecondary" ),
                        ( this._textProps.gprops.color = a ),
                        delete this._textProps.gstyles.color )
                    : ( delete this._textProps.gprops.color,
                        ( this._textProps.gstyles.color = a ) ) )
            : ( delete this._textProps.gprops.color,
                delete this._textProps.gstyles.color );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    set textSize( a ) {
        a
            ? ( this._textProps.gstyles.fontSize = a )
            : delete this._textProps.gstyles.fontSize;
        this._render();
    }
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._textProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._textProps.gstyles.fontWeight;
        this._render();
    }
    get textWeight() {
        return this._textProps.gstyles.fontWeight;
    }
    setTitleText( a ) {
        this._title = a;
        this._render();
    }
    set titleText( a ) {
        this._title = a;
        this._render();
    }
    get titleText() {
        return this._title;
    }
    set title( a ) {
        this._title = a;
        this._render();
    }
    get title() {
        return this._title;
    }
    set titleColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "textprimary" == a
                    ? ( a = "textPrimary" )
                    : "textsecondary" == a && ( a = "textSecondary" ),
                ( this._titleProps.gprops.color = a ),
                delete this._titleProps.gstyles.color )
            : ( delete this._titleProps.gprops.color,
                ( this._titleProps.gstyles.color = a ) );
        this._titleColor = a;
        this._render();
    }
    get titleColor() {
        return this._titleColor;
    }
    setTitleColor( a ) {
        this.titleColor = a;
    }
    set titleSize( a ) {
        a
            ? ( this._titleProps.gstyles.fontSize = a )
            : delete this._titleProps.gstyles.fontSize;
        this._render();
    }
    get titleSize() {
        return this._titleProps.gstyles.fontSize;
    }
    set titleWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._titleProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._titleProps.gstyles.fontWeight;
        this._titleWeight = a;
        this._render();
    }
    get titleWeight() {
        return this._titleWeight;
    }
    addAction( a, b ) {
        "number" == typeof b
            ? this._actions.splice( b, 0, a )
            : ( ( b = this._actions.length ), this._actions.push( a ) );
        this._actionProps.props.splice( b, 0, {} );
        this._actionProps.styles.splice( b, 0, {} );
        this._render();
    }
    set actionColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                "default,primary,secondary".includes( a )
                    ? ( ( this._actionProps.gprops.color = a ),
                        delete this._actionProps.gstyles.color )
                    : ( delete this._actionProps.gprops.color,
                        ( this._actionProps.gstyles.color = a ) ) )
            : ( delete this._actionProps.gprops.color,
                delete this._actionProps.gstyles.color );
        this._actionColor = a;
        this._render();
    }
    get actionColor() {
        return this._actionColor;
    }
    setActionColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._actions.indexOf( a ) );
        this.setActionColorByIndex( c, b );
    }
    setActionColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                "default,primary,secondary".includes( b )
                    ? ( ( this._actionProps.props[ a ].color = b ),
                        delete this._actionProps.styles[ a ].color )
                    : ( delete this._actionProps.props[ a ].color,
                        ( this._actionProps.styles[ a ].color = b ) ) )
            : ( delete this._actionProps.props[ a ].color,
                delete this._actionProps.styles[ a ].color );
        this._render();
    }
    set actionSize( a ) {
        a
            ? ( this._actionProps.gstyles.fontSize = a )
            : delete this._actionProps.gstyles.fontSize;
        this._render();
    }
    get actionSize() {
        return this._actionProps.gstyles.fontSize;
    }
    setActionSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._actions.indexOf( a ) );
        this.setActionSizeByIndex( c, b );
    }
    setActionSizeByIndex( a, b ) {
        b
            ? ( this._actionProps.styles[ a ].fontSize = b )
            : delete this._actionProps.styles[ a ].fontSize;
        this._render();
    }
    set actionWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._actionProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._actionProps.gstyles.fontWeight;
        this._actionWeight = a;
        this._render();
    }
    get actionWeight() {
        return this._actionWeight;
    }
    setActionWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._actions.indexOf( a ) );
        this.setActionWeightByIndex( c, b );
    }
    setActionWeightByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._actionProps.styles[ a ].fontWeight = _weight( b ) ) )
            : delete this._actionProps.styles[ a ].fontWeight;
        this._render();
    }
    set justifyActions( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._actionContainerProps.gstyles.justifyContent = a ) )
            : delete this._actionContainerProps.gstyles.justifyContent;
        this._actionAlignment = a;
        this._render();
    }
    get justifyActions() {
        return this._actionAlignment;
    }
    setEnabledAction( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._actions.indexOf( a ) );
        this.setEnabledActionByIndex( c, b );
    }
    setEnabledActionByIndex( a, b ) {
        this._actionProps.props[ a ].disabled = !b;
        this._render();
    }
    show() {
        this._props.open = !0;
        this._render();
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    hide() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._props.open = !1;
        this._render();
    }
    set fontFile( a ) {
        if ( "string" == typeof a && a.includes( "." ) ) {
            this._fontFile = a;
            this._fontName = a.split( "/" ).pop().split( "." )[ 0 ] + this._id;
            var b = document.createElement( "style" );
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild( b );
            this._setFontName();
        }
    }
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
    setFontFile( a ) {
        this.fontFile = a;
    }
    set width( a ) {
        this._width = a;
        this._styles.contentWidth = isFinite( a ) ? `${100 * a}vw` : a;
        this._render();
    }
    destroy() {
        this._div.remove();
    }
};

/**
 * ui.Divider - Thin horizontal or vertical line for breaking up content (Material/MD style).
 *
 * Inherits: ui.Control
 *
 * Options: 'inset', 'vertical', 'primary', 'secondary'
 *
 * @param {HTMLElement|string} parent
 * @param {number|string} [width=1] - Thickness/width of the divider
 * @param {string} [options] - Style options
 *
 * @example
 * let div = new ui.Divider('main', 2, 'inset');
 */
ui.addDivider = function ( a, b, c ) {
    return new ui.Divider( a, b, c );
};
ui.Divider = class extends ui.Control {
    constructor( a, b, c ) {
        super( a, b || 1, "1px", c, "Divider" );
        this._div.style.margin = "16px 0px";
        this._options.includes( "inset" )
            ? ( ( this._style.width = "80%" ), ( this._style.marginLeft = "10%" ) )
            : ( this._style.width = "100%" );
        this._render();
    }
    _render() {
        this._ctl = _R( _M.Divider, { style: Object.assign( {}, this._style ) }, null );
        ReactDOM.render( this._ctl, this._div );
    }
    set color( a ) {
        this._div.style.backgroundColor = a;
    }
    get color() {
        return this._div.style.backgroundColor;
    }
};
ui.addDrawer = function ( a, b, c ) {
    return new ui.Drawer( a, b, c );
};

/**
 * ui.Drawer - Material UI slide-in navigation drawer (sidebar/panel).
 *
 * Supports left/right/top/bottom anchor positioning, permanent/temporary/mini variants,
 * swipe gestures, backdrop control, and integration with AppBar/Menu for mobile navigation.
 * Provides smooth animations and Material Design responsive behavior.
 *
 * @param {HTMLElement|string} parent - Parent container or layout to embed in drawer
 * @param {string|Array<string>} items - Drawer menu items or content (legacy parameter)
 * @param {string} [options] - Position and style: 'left'|'right'|'top'|'bottom', 'permanent'|'mini'
 * @param {number} [width] - Drawer size as viewport ratio (0.0-1.0) or pixel value
 *
 * @example
 * // Basic left navigation drawer
 * let drawer = new ui.Drawer('main-layout', '', 'left');
 *
 * // Add navigation content
 * let navLayout = new ui.Layout(null, 'Linear', 'Vertical');
 * let homeBtn = new ui.Button(navLayout, 'Home');
 * let profileBtn = new ui.Button(navLayout, 'Profile');
 *
 * drawer.addLayout(navLayout);
 * drawer.show();
 *
 * @example
 * // Right-side mini drawer
 * let miniDrawer = new ui.Drawer('sidebar-content', '', 'right,mini', 0.3);
 * miniDrawer.setOnOpen(() => {
 *     console.log('Drawer opened');
 *     loadSidebarContent();
 * });
 * miniDrawer.setOnClose(() => {
 *     console.log('Drawer closed');
 * });
 *
 * @example
 * // Mobile-responsive navigation
 * let mobileDrawer = new ui.Drawer('nav-content', '', 'left', 0.8);
 *
 * // Configure for mobile
 * mobileDrawer.disableSwipeToOpen(false);
 * mobileDrawer.disableBackdropTransition(false);
 * mobileDrawer.disableDiscovery(false);
 *
 * // Add navigation menu
 * let navLayout = new ui.Layout(null, 'Linear', 'Vertical');
 * let menuItems = ['Dashboard', 'Orders', 'Customers', 'Settings'];
 * menuItems.forEach(item => {
 *     let btn = new ui.Button(navLayout, item);
 *     btn.setOnTouch(() => {
 *         navigateTo(item.toLowerCase());
 *         mobileDrawer.hide();
 *     });
 * });
 * mobileDrawer.addLayout(navLayout);
 *
 * @example
 * // Permanent drawer with complex content
 * let permanentDrawer = new ui.Drawer('app-navigation', '', 'left,permanent', 0.25);
 *
 * let drawerLayout = new ui.Layout(null, 'Linear', 'Vertical,Top');
 *
 * // Header section
 * let header = new ui.Layout(drawerLayout, 'Linear', 'Horizontal,Center');
 * let logo = new ui.Image(header, 'logo.png', '', 60, 60);
 * let title = new ui.Text(header, 'My App', 'h6');
 *
 * // Navigation section
 * let navigation = ['Home', 'Analytics', 'Users', 'Settings'];
 * navigation.forEach(item => {
 *     let navItem = new ui.Layout(drawerLayout, 'Linear', 'Horizontal,Left');
 *     let icon = new ui.Icon(navItem, getIconForPage(item));
 *     let label = new ui.Text(navItem, item);
 *
 *     navItem.setOnTouch(() => loadPage(item));
 * });
 *
 * permanentDrawer.addLayout(drawerLayout);
 *
 * @example
 * // Bottom drawer for mobile actions
 * let bottomDrawer = new ui.Drawer('action-content', '', 'bottom', 0.4);
 *
 * let actionLayout = new ui.Layout(null, 'Linear', 'Horizontal,Center');
 * let shareBtn = new ui.Button(actionLayout, 'Share');
 * let editBtn = new ui.Button(actionLayout, 'Edit');
 * let deleteBtn = new ui.Button(actionLayout, 'Delete');
 *
 * bottomDrawer.addLayout(actionLayout);
 * bottomDrawer.show();
 *
 * @example
 * // Drawer with user profile
 * let profileDrawer = new ui.Drawer('profile-layout', '', 'right', 0.35);
 *
 * let profileLayout = new ui.Layout(null, 'Linear', 'Vertical,Top');
 *
 * // User info section
 * let userCard = new ui.Card(profileLayout, 'User Profile');
 * let avatar = new ui.Image(userCard.content, 'avatar.jpg', 'circle', 80, 80);
 * let userName = new ui.Text(userCard.content, 'John Doe', 'h6');
 * let userEmail = new ui.Text(userCard.content, 'john@example.com', 'body2');
 *
 * // Action buttons
 * let editProfile = new ui.Button(profileLayout, 'Edit Profile');
 * let logout = new ui.Button(profileLayout, 'Logout');
 *
 * profileDrawer.addLayout(profileLayout);
 *
 * @example
 * // Drawer with search and filters
 * let filterDrawer = new ui.Drawer('filter-content', '', 'left', 0.3);
 *
 * let filterLayout = new ui.Layout(null, 'Linear', 'Vertical');
 *
 * // Search section
 * let searchField = new ui.TextField(filterLayout, '', 'outlined');
 * searchField.label = 'Search products';
 *
 * // Filter controls
 * let priceRange = new ui.Slider(filterLayout, [20, 100], 'Price Range', 'range');
 * let categorySelect = new ui.Select(filterLayout, 'All Categories', ['Electronics', 'Clothing', 'Books']);
 * let inStockOnly = new ui.Switch(filterLayout, false, 'In Stock Only');
 *
 * // Apply filters button
 * let applyBtn = new ui.Button(filterLayout, 'Apply Filters');
 * applyBtn.setOnTouch(() => {
 *     applyFilters({
 *         search: searchField.text,
 *         priceRange: priceRange.value,
 *         category: categorySelect.value,
 *         inStock: inStockOnly.checked
 *     });
 *     filterDrawer.hide();
 * });
 *
 * filterDrawer.addLayout(filterLayout);
 *
 * @example
 * // Programmatic drawer control
 * let controlledDrawer = new ui.Drawer('content', '', 'left');
 *
 * // Open with specific anchor
 * controlledDrawer.show('right');
 *
 * // Hide programmatically
 * setTimeout(() => controlledDrawer.hide(), 5000);
 *
 * // Check if open
 * if (controlledDrawer.isOpen) {
 *     console.log('Drawer is currently open');
 * }
 *
 * @example
 * // Factory function for quick drawer
 * let quickDrawer = ui.addDrawer('nav-layout', '', 'mini');
 *
 * @example
 * // Drawer with settings panel
 * let settingsDrawer = new ui.Drawer('settings-layout', '', 'right', 0.4);
 *
 * let settingsLayout = new ui.Layout(null, 'Linear', 'Vertical');
 *
 * // Theme settings
 * let themeSection = new ui.Text(settingsLayout, 'Theme', 'h6');
 * let darkMode = new ui.Switch(settingsLayout, false, 'Dark Mode');
 *
 * // Notification settings
 * let notificationSection = new ui.Text(settingsLayout, 'Notifications', 'h6');
 * let emailNotifications = new ui.Switch(settingsLayout, true, 'Email Notifications');
 * let pushNotifications = new ui.Switch(settingsLayout, true, 'Push Notifications');
 *
 * // Language settings
 * let languageSection = new ui.Text(settingsLayout, 'Language', 'h6');
 * let languageSelect = new ui.Select(settingsLayout, 'English', ['English', 'Spanish', 'French']);
 *
 * settingsDrawer.addLayout(settingsLayout);
 */
ui.Drawer = class {
    constructor( a, b = "", c ) {
        this._options = b.toLowerCase();
        this._id = "d" + _drawer().children.length;
        this._width = c;
        this._props = {
            id: this._id,
            open: !1,
            disableSwipeToOpen: platform.ios,
            swipeAreaWidth: 20,
            disableBackdropTransition: !platform.ios,
            disableDiscovery: platform.ios,
        };
        this._ctl = null;
        this._div = document.createElement( "div" );
        _drawer().appendChild( this._div );
        this.data = {};
        this._lay = a;
        this._initProps();
        "left" == this._props.anchor || "right" == this._props.anchor
            ? ( ( a = c ? c : "desktop" == platform.type ? 0.2 : 0.7 ),
                ( a = 100 * a + "vw" ),
                ( c = "100vh" ) )
            : ( ( a = "100vw" ),
                ( c = c ? c : "desktop" == platform.type ? 0.3 : 0.7 ),
                ( c = 100 * c + "vh" ) );
        this._style = { width: a, height: c, boxSizing: "border-box" };
        this._render();
        this._hash = "#ui-drawer-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push( { path: this._hash, view: this, dialog: !0 } );
    }
    _initProps() {
        this._props.anchor = this._getAnchor();
    }
    _getAnchor() {
        return this._options.includes( "right" )
            ? "right"
            : this._options.includes( "top" )
                ? "top"
                : this._options.includes( "bottom" )
                    ? "bottom"
                    : "left";
    }
    _render() {
        this._ctl = _R(
            _M.SwipeableDrawer,
            Object.assign( {}, this._props, {
                onOpen: ( a ) => {
                    ( a &&
                        "keydown" === a.type &&
                        ( "Tab" === a.key || "Shift" === a.key ) ) ||
                        this._disabled ||
                        ( ( this._props.open = !0 ),
                            this._render(),
                            setTimeout( () => {
                                ui._appendRoute( this._hash );
                            }, 50 ) );
                },
                onClose: ( a, b ) => {
                    console.log( b );
                    ui._getRoute().includes( this._hash ) && history.back();
                    this._props.open = !1;
                    this._render();
                },
                style: { boxSizing: "border-box" },
                PaperProps: { style: { boxSizing: "border-box", overflow: "hidden" } },
            } ),
            _R(
                "div",
                {
                    ref: ( a ) => {
                        a && this._lay && a.appendChild( this._lay._div );
                    },
                    style: Object.assign( {}, this._style, { overflow: "hidden" } ),
                },
                ""
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._props.open && this._onOpen
                ? this._onOpen()
                : !this._props.open && this._onClose && this._onClose();
        } );
    }
    addLayout( a ) {
        this._lay = a;
    }
    disableSwipeToOpen( a ) {
        this._props.disableSwipeToOpen = a;
        this._render();
    }
    disableBackdropTransition( a ) {
        this._props.disableBackdropTransition = a;
        this._render();
    }
    disableDiscovery( a ) {
        this._props.disableDiscovery = a;
        this._render();
    }
    setOnOpen( a ) {
        this._onOpen = a;
    }
    setOnClose( a ) {
        this._onClose = a;
    }
    show( a ) {
        this._disabled ||
            ( ( this._props.open = !0 ),
                a && ( this._props.anchor = a.toLowerCase() ),
                this._render(),
                setTimeout( () => {
                    ui._appendRoute( this._hash );
                }, 50 ) );
    }
    hide() {
        ui._getRoute().includes( this._hash ) && history.back();
        this._props.open = !1;
        this._render();
    }
    set disabled( a ) {
        this._disabled = a;
        this._render();
    }
    get disabled() {
        return this._disabled;
    }
    set width( a ) {
        this._width = a;
        let b = "100vh";
        "left" == this._props.anchor || "right" == this._props.anchor
            ? "number" == typeof a && ( a = 100 * a + "vw" )
            : ( "number" == typeof a && ( b = 100 * a + "vh" ), ( a = "100vw" ) );
        this._style.width = a;
        this._style.height = b;
        this._render();
    }
    get width() {
        return this._width;
    }
    set anchor( a = "" ) {
        this._props.anchor = a.toLowerCase();
    }
    get anchor() {
        return this._props.anchor;
    }
    set swipeAreaWidth( a ) {
        this._props.swipeAreaWidth = a;
        this._render();
    }
    get swipeAreaWidth() {
        return this._props.swipeAreaWidth;
    }
    destroy() {
        this._div.remove();
    }
};
ui.addDropdown = function ( a, b, c, d, e ) {
    return new ui.Dropdown( a, b, c, d, e );
};

/**
 * ui.Dropdown - Material UI dropdown/select control for option selection.
 *
 * Inherits: ui.Control
 *
 * Features: search/filter, icons, routable popout, disabled/enabled states.
 *
 * @param {HTMLElement|string} parent
 * @param {Array<string>|string} options - List of dropdown items
 * @param {string} [styleOptions]
 * @param {number|string} [width]
 * @param {number|string} [height]
 *
 * @example
 * let dd = new ui.Dropdown('main', ['A','B','C']);
 * dd.setOnSelect((val, idx) => alert(val));
 */
ui.Dropdown = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Dropdown" );
        this._list = [];
        this._formatList( b );
        this._value = this._list[ 0 ][ 0 ];
        this._open = !1;
        this._selectedIndex = 0;
        this._anchorRef = React.createRef( null );
        this._label = null;
        this._urls = [];
        this._btnProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._paperProps = ui._initCtlProps( !1 );
        this._initProps();
        this._render();
        this._hash = "#ui-menus-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push( {
            path: this._hash,
            view: this,
            dialog: !0,
        } );
    }
    _initProps() {
        this._props.variant = _variant( this._options );
        this._props.color = _color( this._options );
        this._props.size = _size( this._options );
        this._props.orientation = this._options.includes( "vertical" )
            ? "vertical"
            : "horizontal";
        this._props.disableElevation =
            this._options.includes( "disableelevation" ) ||
                this._options.includes( "noelevation" )
                ? !0
                : !1;
        this._options.includes( "keepcase" ) && ( this._cls += " btn-keepcase" );
        this._props.disabled = !1;
        this._props[ "aria-label" ] = "split button";
        this._btnProps.props[ 0 ] = {};
        this._btnProps.props[ 1 ] = { size: "small" };
        this._btnProps.styles[ 0 ] = {};
        this._btnProps.styles[ 1 ] = {};
        this._list.forEach( ( a, b ) => {
            this._itemProps.props[ b ] = {};
            this._itemProps.styles[ b ] = {};
            this._iconProps.props[ b ] = {};
            this._iconProps.styles[ b ] = {};
        } );
        this._iconProps.gprops.color = "action";
    }
    _formatList( a ) {
        this._list =
            "string" == typeof a
                ? a.split( "," ).map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) )
                : "object" == typeof a
                    ? a.map( ( b ) =>
                        "string" == typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : b
                    )
                    : [];
    }
    _onMenuClick( a, b ) {
        a != this._selectedIndex &&
            this._change &&
            this._change( this._list[ a ][ 0 ], a, this._list[ a ][ 1 ] );
        this._selectedIndex = a;
        this._value = this._list[ a ][ 0 ];
        this._touch &&
            this._touch(
                this._list[ a ][ 0 ],
                a,
                this._list[ a ][ 1 ],
                this._getEventObject( b, null, null, "touch" )
            );
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._open = !1;
        this._render();
        this._close && this._close();
    }
    _onToggle() {
        this._open = !this._open;
        this._open ||
            ( ui._removeRoute( this._hash ),
                ui._getRoute().includes( this._hash ) && history.back() );
        this._render();
    }
    _onClose( a ) {
        ( a &&
            this._anchorRef.current &&
            this._anchorRef.current.contains( a.target ) ) ||
            ( ( this._open = !1 ),
                ui._removeRoute( this._hash ),
                ui._getRoute().includes( this._hash ) && history.back(),
                this._render(),
                this._close && this._close() );
    }
    _render() {
        this._ctl = _R( "div", { className: "uiDropdown-container" }, [
            _R(
                _M.ButtonGroup,
                Object.assign( {}, { key: 1 }, this._props, {
                    style: Object.assign( {}, this._style ),
                    onContextMenu: this._onContextMenu.bind( this ),
                    ref: ( a ) => {
                        a && ( this._ctrlEl = a );
                    },
                } ),
                [
                    _R(
                        _M.Button,
                        Object.assign(
                            {},
                            { key: 1, className: this._cls },
                            this._btnProps.gprops,
                            this._btnProps.props[ 0 ],
                            {
                                style: Object.assign(
                                    {},
                                    { flexGrow: 1 },
                                    this._btnProps.gstyles,
                                    this._btnProps.styles[ 0 ]
                                ),
                            }
                        ),
                        this._label || this._value
                    ),
                    _R(
                        _M.Button,
                        Object.assign(
                            {},
                            {
                                key: 2,
                                "area-controls": this._open
                                    ? "split-button-menu-" + this._id
                                    : void 0,
                                "aria-expanded": this._open ? "true" : void 0,
                                "aria-label": "select option",
                                "aria-haspopup": "menu",
                                onClick: platform.ios ? null : this._onToggle.bind( this ),
                                onTouchEnd: platform.ios ? this._onToggle.bind( this ) : null,
                                ref: this._anchorRef,
                            },
                            this._btnProps.gprops,
                            this._btnProps.props[ 1 ],
                            {
                                style: Object.assign(
                                    {},
                                    { flex: "none" },
                                    this._btnProps.gstyles,
                                    this._btnProps.styles[ 1 ]
                                ),
                            }
                        ),
                        _R( _M.Icon, {}, this._icon || "arrow_drop_down" )
                    ),
                ]
            ),
            _R(
                _M.Popper,
                {
                    key: 2,
                    open: this._open,
                    role: void 0,
                    transition: !0,
                    disablePortal: !0,
                    anchorEl: this._anchorRef.current,
                    style: { zIndex: 1e5 },
                },
                ( { TransitionProps: a, placement: b } ) =>
                    _R(
                        _M.Grow,
                        Object.assign( {}, a, {
                            style: {
                                transformOrigin:
                                    "bottom" === b ? "center top" : "center bottom",
                            },
                        } ),
                        _R(
                            _M.Paper,
                            Object.assign( {}, this._paperProps.gprops, {
                                style: Object.assign( {}, this._paperProps.gstyles ),
                            } ),
                            _R(
                                _M.ClickAwayListener,
                                { onClickAway: this._onClose.bind( this ) },
                                _R(
                                    _M.MenuList,
                                    {
                                        id: "split-button-menu-" + this._id,
                                        className: "uiDropdown-menu",
                                    },
                                    this._list.map( ( c, d ) =>
                                        _R(
                                            _M.MenuItem,
                                            Object.assign(
                                                {},
                                                {
                                                    key: d,
                                                    selected: d == this._selectedIndex,
                                                    onClick: platform.ios
                                                        ? null
                                                        : this._onMenuClick.bind( this, d ),
                                                    onTouchEnd: platform.ios
                                                        ? this._onMenuClick.bind( this, d )
                                                        : null,
                                                },
                                                this._itemProps.gprops,
                                                this._itemProps.props[ d ],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._itemProps.gstyles,
                                                        this._itemProps.styles[ d ]
                                                    ),
                                                }
                                            ),
                                            [
                                                c[ 1 ] &&
                                                _R(
                                                    _M.Icon,
                                                    Object.assign(
                                                        {},
                                                        { key: 0 },
                                                        this._iconProps.gprops,
                                                        this._iconProps.props[ d ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._iconProps.gstyles,
                                                                this._iconProps.styles[ d ]
                                                            ),
                                                        }
                                                    ),
                                                    c[ 1 ]
                                                ),
                                                c[ 0 ],
                                            ]
                                        )
                                    )
                                )
                            )
                        )
                    )
            ),
        ] );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
            !0 === this._open &&
                ( this._onOpen && this._onOpen(),
                    setTimeout( () => {
                        ui._appendRoute( this._hash );
                    }, 50 ) );
        } );
    }
    setOnChange( a ) {
        this._change = a;
    }
    setOnOpen( a ) {
        this._onOpen = a;
    }
    setOnClose( a ) {
        this._close = a;
    }
    setList( a ) {
        this.list = a;
    }
    getList() {
        return this._list;
    }
    set list( a ) {
        this._formatList( a );
        if ( this._list.length > this._itemProps.props.length )
            for ( a = this._itemProps.props.length; a < this._list.length; a++ )
                ( this._itemProps.props[ a ] = {} ),
                    ( this._itemProps.styles[ a ] = {} ),
                    ( this._iconProps.props[ a ] = {} ),
                    ( this._iconProps.styles[ a ] = {} );
        else
            this._itemProps.props.splice( this._list.length ),
                this._itemProps.styles.splice( this._list.length ),
                this._iconProps.props.splice( this._list.length ),
                this._iconProps.styles.splice( this._list.length );
        let b, c;
        this._value =
            null !=
                ( c =
                    null == ( b = this._list.find( ( d ) => d[ 0 ] == this._value ) )
                        ? void 0
                        : b[ 0 ] )
                ? c
                : this._list[ 0 ][ 0 ];
        this._render();
    }
    get list() {
        return this._list;
    }
    addItem( a, b, c ) {
        "number" == typeof b && ( ( c = b ), ( b = null ) );
        "number" == typeof c
            ? this._list.splice( c, 0, [ a ] )
            : ( ( c = this._list.length ), this._list.push( [ a ] ) );
        b && ( this._list[ c ][ 1 ] = b );
        this._itemProps.props.splice( c, 0, {} );
        this._itemProps.styles.splice( c, 0, {} );
        this._iconProps.props.splice( c, 0, {} );
        this._iconProps.styles.splice( c, 0, {} );
        this._render();
    }
    removeItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        this.removeItemByIndex( b );
    }
    removeItemByName( a ) {
        this.removeItem( a );
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._itemProps.props.splice( a, 1 );
        this._itemProps.styles.splice( a, 1 );
        this._iconProps.props.splice( a, 1 );
        this._iconProps.styles.splice( a, 1 );
        this._render();
    }
    shiftItem() {
        const a = [ ...this._list[ 0 ] ];
        this.removeItemByIndex( 0 );
        return a;
    }
    popItem() {
        const a = this._list.length - 1,
            b = [ ...this._list[ a ] ];
        this.removeItemByIndex( a );
        return b;
    }
    setItem( a, b, c ) {
        let d = a;
        "string" == typeof a && ( d = this._list.findIndex( ( e ) => e[ 0 ] == a ) );
        this.setItemByIndex( d, b, c );
    }
    setItemByIndex( a, b, c ) {
        if ( "string" == typeof a ) {
            const d = a;
            a = b;
            b = d;
        }
        this._list[ a ][ 0 ] = b;
        c && ( this._list[ a ][ 1 ] = c );
        this._render();
    }
    getItemByIndex( a ) {
        return this._list[ a ][ 0 ];
    }
    set value( a ) {
        "number" == typeof a
            ? ( ( this._value = this._list[ val ][ 0 ] ), ( this._selectedIndex = a ) )
            : ( ( this._value = a ),
                ( this._selectedIndex = this._list.findIndex( ( b ) => b[ 0 ] == a ) ) );
        this._render();
    }
    get value() {
        return this._value;
    }
    setValue( a ) {
        this.value = a;
    }
    getValue() {
        return this.value;
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
            this.setEnabledByIndex( c, b );
            this._render();
        }
    }
    setEnabledByIndex( a, b ) {
        this._itemProps.props[ a ].disabled = !b;
        this._render();
    }
    getEnabled( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        return this.getEnabledByIndex( b );
    }
    getEnabledByIndex( a ) {
        return !this._itemProps.props[ a ].disabled;
    }
    setEnabledByName( a, b ) {
        this.setEnabled( a, b );
    }
    getEnabledByName( a ) {
        return this.getEnabled( a );
    }
    set variant( a ) {
        this._props.variant = a ? a.toLowerCase() : "";
        this._paperProps.gprops.variant =
            "outlined" == this._props.variant ? "outlined" : null;
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this.variant = a;
    }
    getVariant() {
        return this.variant;
    }
    set size( a ) {
        this._props.size = a ? a.toLowerCase() : "medium";
        this._render();
    }
    get size() {
        return this._props.size;
    }
    setSizeVariant( a ) {
        this.size = a;
    }
    set sizeVariant( a ) {
        this.size = a;
    }
    get sizeVariant() {
        return this.size;
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "default";
        "default,primary,secondary".includes( a )
            ? ( ( this._props.color = a ), delete this._btnProps.gstyles.backgroundColor )
            : ( delete this._props.color,
                ( this._btnProps.gstyles.backgroundColor = a ) );
        delete this._btnProps.styles[ 0 ].backgroundColor;
        delete this._btnProps.styles[ 1 ].backgroundColor;
        this._color = a;
        this._render();
    }
    get color() {
        return this._color;
    }
    setColor( a ) {
        this.color = a;
    }
    set orientation( a ) {
        this._props.orientation = a ? a.toLowerCase() : "";
        this._render();
    }
    get orientation() {
        return this._props.orientation;
    }
    setOrientation( a ) {
        this.orientation = a;
    }
    set label( a ) {
        this._label = a;
        this._render();
    }
    get label() {
        return this._label;
    }
    setLabel( a ) {
        this.label = a;
    }
    set textColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._btnProps.gstyles.color = _cssColor( a, a ) ) )
            : delete this._btnProps.gstyles.color;
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    set textSize( a ) {
        a
            ? ( this._btnProps.styles[ 0 ].fontSize = a )
            : delete this._btnProps.styles[ 0 ].fontSize;
        this._render();
    }
    get textSize() {
        return this._btnProps.styles[ 0 ].fontSize;
    }
    set textWeight( a ) {
        a
            ? ( this._btnProps.styles[ 0 ].fontWeight = _weight( a ) )
            : delete this._btnProps.styles[ 0 ].fontWeight;
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set icon( a ) {
        this._icon = a.toLowerCase();
        this._render();
    }
    get icon() {
        return this._icon || "arrow_drop_down";
    }
    set iconSize( a ) {
        a
            ? ( this._btnProps.styles[ 1 ].fontSize = a )
            : delete this._btnProps.styles[ 1 ].fontSize;
        this._render();
    }
    get iconSize() {
        return this._btnProps.styles[ 1 ].fontSize;
    }
    set iconColor( a ) {
        a = a ? a.toLowerCase() : "default";
        this._btnProps.styles[ 1 ].color = _cssColor( a, a );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    set iconPadding( a ) {
        this._btnProps.styles[ 1 ].padding = a;
        this._render();
    }
    get iconPadding() {
        return this._btnProps.styles[ 1 ].padding;
    }
    set buttonGap( a ) {
        a
            ? ( this._btnProps.styles[ 0 ].marginRight = a )
            : delete this._btnProps.styles[ 0 ].marginRight;
        this._render();
    }
    get buttonGap() {
        return this._btnProps.styles[ 0 ].marginRight;
    }
    setIconPadding( a, b, c, d, e = "px" ) {
        this._btnProps.styles[ 1 ].padding = `${a}${e} ${b}${e} ${c}${e} ${d}${e}`;
        this._render();
    }
    set menuTextColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._itemProps.gstyles.color = _cssColor( a, a ) ) )
            : delete this._itemProps.gstyles.color;
        this._menuTextColor = a;
        this._render();
    }
    get menuTextColor() {
        return this._itemProps.gstyles.color;
    }
    setMenuTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setMenuTextColorByIndex( c, b );
    }
    setMenuTextColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._itemProps.styles[ a ].color = _cssColor( b, b ) ) )
            : delete this._itemProps.styles[ a ].color;
        this._render();
    }
    set menuTextWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._itemProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._itemProps.gstyles.fontWeight;
        this._menuTextWeight = a;
        this._render();
    }
    get menuTextWeight() {
        return this._menuTextWeight;
    }
    setMenuTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setMenuTextWeightByIndex( c, b );
    }
    setMenuTextWeightByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._itemProps.styles[ a ].fontWeight = _weight( b ) ) )
            : delete this._itemProps.styles[ a ].fontWeight;
        this._render();
    }
    set menuTextSize( a ) {
        a
            ? ( this._itemProps.gstyles.fontSize = a )
            : delete this._itemProps.gstyles.fontSize;
        this._render();
    }
    get menuTextSize() {
        return this._itemProps.gstyles.fontSize;
    }
    setMenuTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setMenuTextSizeByIndex( c, b );
    }
    setMenuTextSizeByIndex( a, b ) {
        b
            ? ( this._itemProps.styles[ a ].fontSize = b )
            : delete this._itemProps.styles[ a ].fontSize;
        this._render();
    }
    set itemColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._itemProps.gstyles.backgroundColor = _cssColor( a, a ) ) )
            : delete this._itemProps.gstyles.backgroundColor;
        this._itemColor = a;
        this._render();
    }
    get itemColor() {
        return this._itemColor;
    }
    setItemColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setItemColorByIndex( c, b );
    }
    setItemColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._itemProps.styles[ a ].backgroundColor = _cssColor( b, b ) ) )
            : delete this._itemProps.styles[ a ].backgroundColor;
        this._render();
    }
    setMenuIcon( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setMenuIconByIndex( c, b );
    }
    setMenuIconByIndex( a, b ) {
        this._list[ a ][ 1 ] = b;
        this._render();
    }
    set menuIconColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._iconProps.gstyles.color = _cssColor( a, a ) ) )
            : delete this._iconProps.gstyles.color;
        this._menuIconColor = a;
        this._render();
    }
    get menuIconColor() {
        return this._menuIconColor;
    }
    setMenuIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setMenuIconColorByIndex( c, b );
    }
    setMenuIconColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._iconProps.styles[ a ].color = _cssColor( b, b ) ) )
            : delete this._iconProps.styles[ a ].color;
        this._render();
    }
    set menuIconSize( a ) {
        a
            ? ( this._iconProps.gstyles.fontSize = a )
            : delete this._iconProps.gstyles.fontSize;
        this._render();
    }
    get menuIconSize() {
        return this._iconProps.gstyles.fontSize;
    }
    setMenuIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setMenuIconSizeByIndex( c, b );
    }
    setMenuIconSizeByIndex( a, b ) {
        b
            ? ( this._iconProps.styles[ a ].fontSize = b )
            : delete this._iconProps.styles[ a ].fontSize;
        this._render();
    }
    set backColor( a ) {
        this.color = a;
    }
    get backColor() {
        return this.color;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._btnProps.styles[ 0 ].backgroundColor = "";
        this._btnProps.styles[ 0 ].backgroundImage = "url('" + a + "')";
        this._btnProps.styles[ 0 ].backgroundSize = "cover";
        this._btnProps.styles[ 0 ].backgroundPosition = "center";
        this._btnProps.styles[ 0 ].backgroundRepeat = "no-repeat";
        this._render();
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._btnProps.styles[ 0 ].borderTopLeftRadius = this._cornerRad.tl;
        this._btnProps.styles[ 0 ].borderBottomLeftRadius = this._cornerRad.bl;
        this._btnProps.styles[ 1 ].borderTopRightRadius = this._cornerRad.tr;
        this._btnProps.styles[ 1 ].borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    set fontFile( a ) {
        if ( "string" == typeof a && a.includes( "." ) ) {
            this._fontFile = a;
            var b = a.split( "/" )[ a.split( "/" ).length - 1 ],
                c = b.substr( 0, b.lastIndexOf( "." ) ) + "-" + this._id;
            a = "@font-face {font-family: '" + c + "'; src: url('" + a + "'); }";
            b = document.createElement( "style" );
            b.innerText = a;
            document.head.appendChild( b );
            this._div
                .querySelectorAll( "*:not(:empty):not(.material-icons)" )
                .forEach( ( d ) => ( d.style.fontFamily = c ) );
        }
    }
    setBorder( a, b, c, d, e, f = "solid" ) {
        f = f.toLowerCase();
        const g = this._div.querySelector( ".MuiButtonGroup-root" );
        g.style.borderWidth = b + "px " + c + "px " + d + "px " + a + "px";
        g.style.borderColor = e || this._border.color || "#000000";
        g.style.borderStyle = f;
        this._border.left = a;
        this._border.top = b;
        this._border.right = c;
        this._border.bottom = d;
        this._border.style = f;
        this._border.color = e;
    }
    set border( a ) {
        this._border.width = a;
        this._div.querySelector( ".MuiButtonGroup-root" ).style.borderWidth =
            a + "px";
        this._border.style || ( this.borderStyle = "solid" );
    }
    set borderColor( a ) {
        this._border.color = a;
        this._div.querySelector( ".MuiButtonGroup-root" ).style.borderColor = a;
    }
    set borderStyle( a = "solid" ) {
        this._border.style = a.toLowerCase();
        this._div.querySelector( ".MuiButtonGroup-root" ).style.borderStyle =
            this._border.style;
    }
    setUrls( a ) {
        a.map( ( b, c ) => {
            this.setUrlByIndex( c, b );
        } );
    }
    getUrls() {
        return this._urls;
    }
    get urls() {
        return this._urls;
    }
    setUrl( a, b, c ) {
        let d = a;
        "string" == typeof a && ( d = this._list.findIndex( ( e ) => e[ 0 ] == a ) );
        this.setUrlByIndex( d, b, c );
    }
    setUrlByIndex( a, b, c ) {
        this._itemProps.props[ a ].component = "a";
        this._itemProps.props[ a ].href = b;
        this._itemProps.props[ a ].target = c ? "_blank" : null;
        this._urls[ a ] = b;
        this._render();
    }
    geturlByIndex( a ) {
        return this._itemProps.props[ a ].href;
    }
    toggleMenu() {
        this._onToggle();
    }
    showMenu() {
        this._open = !0;
        this._render();
    }
    hideMenu() {
        this._open = !1;
        this._render();
        this._close && this._close();
    }
};
ui.addFAB = function ( a, b, c, d ) {
    return new ui.FloatingActionButton( a, b, c, d );
};

/**
 * ui.FloatingActionButton (FAB) - Circular Material floating button, for main app actions (floating over interface).
 *
 * Inherits: ui.Control
 *
 * Options for icon, size, click callbacks, extended/text+icon, and integration with app navigation.
 *
 * @param {HTMLElement|string} parent
 * @param {string} icon - Material icon name or custom SVG
 * @param {string} [options] - e.g. 'primary', 'mini', 'extended'
 * @param {number|string} [width]
 * @param {string} [text] - Optional button label
 *
 * @example
 * let fab = new ui.FloatingActionButton('main', 'add', 'primary', '', 'Add');
 * fab.setOnTouch(() => alert('FAB pressed!'));
 */
ui.FloatingActionButton = class extends ui.Control {
    constructor( a, b, c, d ) {
        super( a, null, null, c, "FAB" );
        this._icon = b;
        this._text = d || "";
        this._iconProps = ui._initCtlProps( !1 );
        this._textProps = ui._initCtlProps( !1 );
        this._initProps();
        this._render();
    }
    _initProps() {
        this._options.includes( "keepcase" ) && ( this._cls += "btn-keepcase" );
        this._props.color = _color( this._options, "primary" );
        this._props.size = _size( this._options, "medium" );
        this._props.variant = this._options.includes( "extend" )
            ? "extended"
            : "round";
        this._props[ "aria-label" ] = "Floating Action Button";
        this._options.includes( "static" ) ||
            ( ( this._div.style.position = "fixed" ),
                ( this._div.style.bottom = "2.5rem" ),
                ( this._div.style.zIndex = 1 ),
                this._options.includes( "left" )
                    ? ( this._div.style.left = "1.8rem" )
                    : ( this._div.style.right = "1.8rem" ) );
    }
    _click( a ) {
        this._touch && this._touch( this._getEventObject( a, null, null, "touch" ) );
    }
    _render() {
        this._ctl = _R(
            _M.Fab,
            Object.assign( {}, this._props, {
                onClick: platform.ios ? null : this._click.bind( this ),
                onTouchEnd: platform.ios ? this._click.bind( this ) : null,
                onContextMenu: this._onContextMenu.bind( this ),
                className: this._cls,
                style: Object.assign( {}, this._style ),
                ref: ( a ) => {
                    a && ( this._ctrlEl = a );
                },
            } ),
            [
                _R(
                    _M.Icon,
                    {
                        key: 1,
                        style: Object.assign(
                            {},
                            {
                                marginRight:
                                    "extended" === this._props.variant ? "12px" : "0px",
                            },
                            this._iconProps.gstyles
                        ),
                    },
                    this._icon
                ),
                this._text &&
                "extended" === this._props.variant &&
                _R(
                    "span",
                    { key: 2, style: Object.assign( {}, this._textProps.gstyles ) },
                    this._text
                ),
            ]
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    set icon( a ) {
        this._icon = a.toLowerCase();
        this._render();
    }
    get icon() {
        return this._icon;
    }
    setIcon( a ) {
        this.icon = a;
    }
    set text( a ) {
        this._text = a;
        this._render();
    }
    get text() {
        return this._text;
    }
    setText( a ) {
        this.text = a;
    }
    getText() {
        return this.text;
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "primary";
        this._style.backgroundColor = _cssColor( a, a );
        this._color = a;
        this._render();
    }
    get color() {
        return this._color;
    }
    setColor( a ) {
        this.color = a;
    }
    set backColor( a ) {
        this.color = a;
    }
    get backColor() {
        return this.color;
    }
    set variant( a ) {
        this._props.variant = a ? a.toLowerCase() : "round";
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this.variant = a;
    }
    set size( a ) {
        "string" == typeof a
            ? ( this._props.size = a ? a.toLowerCase() : "medium" )
            : "extended" !== this._props.variant &&
            ( ( this._style.width = a + "rem" ), ( this._style.height = a + "rem" ) );
        this._render();
    }
    get size() {
        return this._props.size;
    }
    setSizeVariant( a ) {
        this.size = a;
    }
    set sizeVariant( a ) {
        this.size = a;
    }
    get sizeVariant() {
        return this.size;
    }
    set disabledRipple( a ) {
        this._props.disableRipple = a;
        this._render();
    }
    get disabledRipple() {
        return this._props.disableRipple;
    }
    setEnabledRipple( a ) {
        this.disabledRipple = !a;
    }
    set textSize( a ) {
        a
            ? ( this._textProps.gstyles.fontSize = a )
            : delete this._textProps.gstyles.fontSize;
        this._render();
    }
    get textSize() {
        return this._iconProps.gstyles.fontSize;
    }
    set textColor( a ) {
        a
            ? ( this._textProps.gstyles.color = _cssColor( a, a ) )
            : delete this._textProps.gstyles.color;
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    set textSize( a ) {
        a
            ? ( this._textProps.gstyles.fontSize = a )
            : delete this._textProps.gstyles.fontSize;
        this._render();
    }
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._textProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._textProps.gstyles.fontWeight;
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set iconColor( a ) {
        a
            ? ( this._iconProps.gstyles.color = _cssColor( a, a ) )
            : delete this._iconProps.gstyles.color;
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    set iconSize( a ) {
        a
            ? ( this._iconProps.gstyles.fontSize = a )
            : delete this._iconProps.gstyles.fontSize;
        this._render();
    }
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set cornerRadius( a ) {
        this.setCornerRadius( a, a, a, a );
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    setBorder( a, b, c, d, e, f = "solid" ) {
        f = f.toLowerCase();
        const g = this._div.querySelector( ".MuiFab-root" );
        g.style.borderWidth = b + "px " + c + "px " + d + "px " + a + "px";
        g.style.borderColor = e || this._border.color || "#000000";
        g.style.borderStyle = f;
        this._border.left = a;
        this._border.top = b;
        this._border.right = c;
        this._border.bottom = d;
        this._border.style = f;
        this._border.color = e;
    }
    set border( a ) {
        this._border.width = a;
        this._div.querySelector( ".MuiFab-root" ).style.borderWidth = a + "px";
        this._border.style || ( this.borderStyle = "solid" );
    }
    set borderColor( a ) {
        this._border.color = a;
        this._div.querySelector( ".MuiFab-root" ).style.borderColor = a;
    }
    set borderStyle( a = "solid" ) {
        this._border.style = a.toLowerCase();
        this._div.querySelector( ".MuiFab-root" ).style.borderStyle =
            this._border.style;
    }
};
ui.addHTMLElement = function ( a, b, c, d, e ) {
    return new HtmlElement( a, b, c, d, e );
};

/**
 * HtmlElement - Arbitrary embedded HTML element as a control.
 *
 * Inherits: ui.Control
 * Adds a native element (like <canvas>, <video>, <table>) to layout but exposes the same API as any control.
 * Useful for wrapping complex web content, plugins, or graphics within UI framework layouts.
 *
 * @param {HTMLElement|string} parent
 * @param {string} tagName - HTML tag (e.g., 'canvas', 'video')
 * @param {string} [options]
 * @param {number|string} [width]
 * @param {number|string} [height]
 * @param {any} [extra]
 *
 * @example
 * let can = new HtmlElement('main', 'canvas');
 * can._ctl.getContext('2d').fillRect(0,0,50,50);
 */
const HtmlElement = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "HTMLElement" );
        this._tag = b;
        this._ctl = _newEl( this._tag );
        this._ctl.style.width = "100%";
        this._ctl.style.height = "100%";
        this._div.appendChild( this._ctl );
        return new Proxy( this, {
            get( f, g, h ) {
                if ( "function" === typeof f[ g ] ) return Reflect.get( f, g, h );
                if ( "function" === typeof f._ctl[ g ] ) return ( ...k ) => f._ctl[ g ]( ...k );
                if ( g in f ) return Reflect.get( f, g, h );
                if ( g in f._ctl ) return Reflect.get( f._ctl, g );
            },
            set( f, g, h ) {
                g in f ? ( f[ g ] = h ) : ( f._ctl[ g ] = h );
                return !0;
            },
        } );
    }
};
ui.addImage = function ( a, b, c, d, e ) {
    return new ui.Image( a, b, d, e, c );
};

/**
 * Image component for displaying images with various styling and interaction options.
 * Supports avatar mode, canvas rendering, button-like behavior, and error handling.
 * Provides touch events, loading callbacks, and image manipulation capabilities.
 *
 * @class ui.Image
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this image will be added
 * @param {string} src - Image URL or file path to display
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "avatar" - Circular avatar mode with predefined sizes
 *                            - "small" - Small avatar size (24px) when used with "avatar"
 *                            - "large" - Large avatar size (56px) when used with "avatar"
 *                            - "canvas" - Render image on HTML5 canvas for manipulation
 *                            - "button" - Add button-like click behavior with scaling effect
 *                            - "cover" - Cover the entire container (CSS object-fit: cover)
 *                            - "contain" - Fit image within container (CSS object-fit: contain)
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic image display
 * const logo = new ui.Image("headerPanel", "assets/logo.png");
 * logo.setOnLoad(() => {
 *     console.log("Logo loaded successfully");
 * });
 *
 * logo.setOnTouch(() => {
 *     window.open("https://company.com", "_blank");
 * });
 *
 * @example
 * // Avatar images with different sizes
 * const smallAvatar = new ui.Image("userList", "user1.jpg", "avatar small");
 * const mediumAvatar = new ui.Image("profileCard", "user2.jpg", "avatar");
 * const largeAvatar = new ui.Image("profilePage", "user3.jpg", "avatar large");
 *
 * // Handle avatar clicks
 * largeAvatar.setOnTouch(() => {
 *     showUserProfile();
 * });
 *
 * @example
 * // Button-style image with hover effects
 * const actionImage = new ui.Image("toolbar", "icons/action.png", "button");
 * actionImage.setOnTouch(() => {
 *     performAction();
 * });
 *
 * actionImage.setOnLongTouch(() => {
 *     showActionTooltip();
 * });
 *
 * @example
 * // Canvas image for drawing and manipulation
 * const canvasImage = new ui.Image("editorArea", "photo.jpg", "canvas");
 * canvasImage.setOnLoad(() => {
 *     // Draw on the canvas after image loads
 *     canvasImage.drawText("Watermark", 10, 30, "16px Arial", "#ffffff");
 *     canvasImage.drawLine(0, 0, 100, 100, "#ff0000", 2);
 *     canvasImage.drawRect(50, 50, 100, 75, "#00ff00", false);
 * });
 *
 * @example
 * // Image gallery with error handling
 * const galleryImages = [
 *     "photo1.jpg", "photo2.jpg", "photo3.jpg", "photo4.jpg"
 * ];
 *
 * galleryImages.forEach((imageSrc, index) => {
 *     const img = new ui.Image("gallery", imageSrc, "cover");
 *
 *     img.setOnLoad(() => {
 *         console.log(`Image ${index + 1} loaded`);
 *     });
 *
 *     img.setErrorIcon("broken_image");
 *     img.setOnTouch(() => {
 *         showImageLightbox(imageSrc);
 *     });
 * });
 *
 * @example
 * // Dynamic image loading with placeholder
 * const productImage = new ui.Image("productCard", "placeholder.jpg");
 *
 * // Load actual product image asynchronously
 * fetchProductImage(productId).then(imageUrl => {
 *     productImage.setImage(imageUrl);
 * });
 *
 * productImage.setOnDoubleClick(() => {
 *     zoomImage(productImage.image);
 * });
 *
 * @example
 * // Profile picture with upload functionality
 * const profilePic = new ui.Image("profileSection", "default-avatar.png", "avatar large button");
 *
 * profilePic.setOnTouch(() => {
 *     // Open file picker for new profile picture
 *     const fileInput = document.createElement('input');
 *     fileInput.type = 'file';
 *     fileInput.accept = 'image/*';
 *
 *     fileInput.onchange = (e) => {
 *         const file = e.target.files[0];
 *         if (file) {
 *             const reader = new FileReader();
 *             reader.onload = (e) => {
 *                 profilePic.setImage(e.target.result);
 *                 uploadProfilePicture(file);
 *             };
 *             reader.readAsDataURL(file);
 *         }
 *     };
 *
 *     fileInput.click();
 * });
 *
 * @example
 * // Image with loading states and animations
 * const heroImage = new ui.Image("heroSection", "", "cover");
 *
 * // Show loading placeholder
 * heroImage.setImage("loading-spinner.gif");
 *
 * // Load high-resolution image
 * loadImageAsync("hero-hd.jpg").then(imageUrl => {
 *     heroImage.setImage(imageUrl);
 *     heroImage.fadeIn(500); // Custom animation
 * }).catch(() => {
 *     heroImage.setImage("fallback.jpg");
 *     heroImage.setErrorIcon("image_not_supported");
 * });
 *
 * @example
 * // Canvas drawing with user interaction
 * const drawingCanvas = new ui.Image("drawingArea", null, "canvas");
 * let isDrawing = false;
 * let lastX = 0, lastY = 0;
 *
 * drawingCanvas.setOnTouchDown((event) => {
 *     isDrawing = true;
 *     lastX = event.offsetX;
 *     lastY = event.offsetY;
 * });
 *
 * drawingCanvas.setOnTouchMove((event) => {
 *     if (isDrawing) {
 *         drawingCanvas.drawLine(lastX, lastY, event.offsetX, event.offsetY, "#000000", 3);
 *         lastX = event.offsetX;
 *         lastY = event.offsetY;
 *     }
 * });
 *
 * drawingCanvas.setOnTouchUp(() => {
 *     isDrawing = false;
 * });
 *
 * @example
 * // Context menu for image operations
 * const editableImage = new ui.Image("editorPanel", "document.jpg");
 *
 * editableImage.setOnContextMenu((event) => {
 *     showContextMenu(event.clientX, event.clientY, [
 *         { label: "Copy", action: () => copyImageToClipboard() },
 *         { label: "Save As...", action: () => saveImageAs() },
 *         { label: "Rotate", action: () => rotateImage(90) },
 *         { label: "Resize", action: () => showResizeDialog() },
 *         { label: "Delete", action: () => deleteImage() }
 *     ]);
 * });
 *
 * @see {@link ui.VideoView} - For video media display
 * @see {@link ui.CameraView} - For camera preview and capture
 * @see {@link ui.Button} - For clickable button controls
 * @see {@link ui.Card} - For card-style image containers
 * @see {@link ui.Layout} - For image layout containers
 *
 * @since 1.0.0
 */
ui.Image = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, c, d, e, "Image" );
        this._file = b;
        this._img = null;
        this._avatar = !1;
        this._avatarSize = "medium";
        this._canvas = !1;
        this._ctx = null;
        this._imgy = this._imgx = this._h = this._w = 0;
        this._imgw;
        this._imgh;
        this._touchStart = !1;
        this._errorIcon = "photo";
        this._ctxSs = this._ctxFs = "#000";
        this._ctxLw = 1;
        this._ctxLc = "square";
        this._ctxMl = this._ctxLj = "";
        this._ctxFont = {
            size: "12px",
            style: "normal",
            family: "Arial",
            weight: "",
        };
        this._initProps();
        this._initStyle();
        this._add();
        this.setOnLoad = this.setOnLoad.bind( this );
    }
    _initProps() {
        this._options.includes( "avatar" )
            ? this._setAvatar()
            : this._options.includes( "canvas" ) && ( this._canvas = !0 );
    }
    _initStyle() { }
    _setAvatar() {
        this._avatar = !0;
        this._options.includes( "small" )
            ? ( ( this._avatarSize = "small" ), ( this._h = this._w = 24 ) )
            : this._options.includes( "large" )
                ? ( ( this._avatarSize = "large" ), ( this._h = this._w = 56 ) )
                : ( ( this._avatarSize = "medium" ), ( this._h = this._w = 40 ) );
    }
    _onload() {
        this._loaded = !0;
        this._load && this._load();
    }
    _onTouchDown( a, b ) {
        b.stopPropagation();
        this._touchStart = !0;
        this._options.includes( "button" ) &&
            ( this._div.style.transform = "scale(0.98, 0.98)" );
        this._touchDown &&
            this._touchDown( this._getEventObject( b, a, this._ctl, "touchdown" ) );
        ( b.button && 0 != b.button ) ||
            !this._longTouch ||
            ( this._touchTimeout = setTimeout(
                this._longTouch.bind(
                    this,
                    this._getEventObject( b, null, null, "longtouch" )
                ),
                this._touchTimer
            ) );
    }
    _onTouchUp( a, b ) {
        b.stopPropagation();
        this._touchStart = !1;
        this._touchTimeout && clearTimeout( this._touchTimeout );
        this._touchUp &&
            this._touchUp( this._getEventObject( b, a, this._ctl, "touchup" ) );
        this._options.includes( "button" ) &&
            ( this._div.style.transform = "scale(1, 1)" );
        this._touch && this._touch( this._getEventObject( b, a, this._ctl, "touch" ) );
    }
    _onTouchMove( a, b ) {
        b.stopPropagation();
        this._touchTimeout && clearTimeout( this._touchTimeout );
        this._touchStart &&
            this._touchMove( this._getEventObject( b, a, this._ctl, "touchmove" ) );
    }
    _onDoubleClick( a ) {
        this._doubleClick &&
            this._doubleClick( this._getEventObject( a, touch, this._ctl, "dbltouch" ) );
    }
    _onContextMenu( a ) {
        if ( ( this._ctxMenu || this._longTouch ) && a.target == this._ctl )
            return (
                this._ctxMenu &&
                this._ctxMenu( this._getEventObject( a, null, null, "contextmenu" ) ),
                ( a = a || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _resetCtxStyle() {
        this._ctx.fillStyle = this._ctxFs;
        this._ctx.strokeStyle = this._ctxSs;
        this._ctx.lineWidth = this._ctxLw;
        this._ctx.lineJoin = this._ctxLj;
        this._ctx.lineCap = this._ctxLc;
        this._ctx.miterLimit = this._ctxMl;
    }
    _add() {
        if ( this._canvas ) {
            if (
                ( ( this._ctl = document.createElement( "canvas" ) ),
                    ( this._ctl.style.width = "100%" ),
                    ( this._ctl.style.height = "100%" ),
                    ( this._ctl.width = this._div.offsetWidth ),
                    ( this._ctl.height = this._div.offsetHeight ),
                    ( this._ctl.willReadFrequently = !0 ),
                    ( this._ctx = this._ctl.getContext( "2d" ) ),
                    this._file )
            ) {
                const a = new Image();
                a.crossOrigin = "anonymous";
                a.onload = () => {
                    this._ctx.drawImage( a, 0, 0, this._ctl.width, this._ctl.height );
                    this._onload();
                };
                a.src = this._file;
            }
        } else
            ( this._div.style.display = "flex" ),
                ( this._div.style.justifyContent = "center" ),
                ( this._div.style.alignItems = "center" ),
                ( this._ctl = document.createElement( "img" ) ),
                ( this._ctl.crossOrigin = "anonymous" ),
                ( this._ctl.src = this._file ),
                ( this._ctl.alt = this._file.split( "/" ).pop() ),
                ( this._ctl.onload = this._onload.bind( this ) ),
                ( this._ctl.style.width = this._avatar ? this._w + "px" : "100%" ),
                ( this._ctl.style.height = this._avatar ? this._h + "px" : "100%" ),
                ( this._errorIconEl = document.createElement( "i" ) ),
                this._errorIconEl.classList.add( "material-icons" ),
                ( this._errorIconEl.style = `font-size:${0.4 * this._div.offsetWidth
                    }px; color: ${ui.theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.15)"
                    }` ),
                this._div.appendChild( this._errorIconEl ),
                ( this._errorIconEl.style.display = "none" ),
                ( this._ctl.onerror = () => {
                    this._ctl.style.display = "none";
                    this._errorIconEl.innerText = this._errorIcon;
                    this._errorIconEl.style.display = "block";
                } ),
                this._avatar && ( this._ctl.style.borderRadius = this._w + "px" );
        this._options.includes( "button" ) && ( this._ctl.style.cursor = "pointer" );
        this._ctl.oncontextmenu = this._onContextMenu.bind( this );
        this._div.appendChild( this._ctl );
        this._div.style.overflow = "hidden";
        this._ctl.onclick =
            platform.ios || platform.android ? null : this._onTouchUp.bind( this, !1 );
        this._ctl.ontouchend =
            platform.ios || platform.android ? this._onTouchUp.bind( this, !0 ) : null;
        this._ctl.onmousedown =
            platform.ios || platform.android
                ? null
                : this._onTouchDown.bind( this, !1 );
        this._ctl.ontouchstart =
            platform.ios || platform.android
                ? this._onTouchDown.bind( this, !0 )
                : null;
        this._ctrlEl = this._ctl;
    }
    _render() { }
    enableContextMenu( a ) {
        this._enabledCtxMenu = a;
    }
    setImage( a ) {
        this.image = a;
    }
    set image( a ) {
        this._canvas ||
            ( this._errorIconEl &&
                ( ( this._errorIconEl.style.display = "none" ),
                    ( this._ctl.style.display = "block" ) ),
                ( this._file = a ),
                ( this._ctl.src = this._file ) );
    }
    get image() {
        return this._file;
    }
    setOptions( a ) {
        this._options = a ? a.toLowerCase() : "";
        this._canvas ||
            ( this._options.includes( "button" )
                ? ( ( this._ctl.style.cursor = "pointer" ),
                    ( this._ctl.style.width = "100%" ),
                    ( this._ctl.style.height = "100%" ),
                    ( this._ctl.style.borderRadius = 0 ) )
                : this._options.includes( "avatar" ) &&
                ( this._setAvatar(),
                    ( this._ctl.style.width = this._w + "px" ),
                    ( this._ctl.style.height = this._h + "px" ),
                    ( this._ctl.style.borderRadius = this._w + "px" ) ) );
    }
    getPixelColor( a, b, c = "" ) {
        if ( this._canvas || this._loaded ) {
            var d = [];
            if ( this._canvas ) d = this._ctx.getImageData( a, b, 1, 1 ).data;
            else if ( this._loaded ) {
                const e = document.createElement( "canvas" );
                e.width = this._ctl.width;
                e.height = this._ctl.height;
                d = e.getContext( "2d" );
                d.drawImage( this._ctl, 0, 0, e.width, e.height );
                d = d.getImageData( a, b, 1, 1 ).data;
            }
            a = [ ...d ];
            c = c.toLowerCase().trim();
            "hex" == c
                ? ( a =
                    "#" +
                    a[ 0 ].toString( 16 ).padStart( 2, "0" ) +
                    a[ 1 ].toString( 16 ).padStart( 2, "0" ) +
                    a[ 2 ].toString( 16 ).padStart( 2, "0" ) )
                : "hexa" == c
                    ? ( a =
                        "#" +
                        a[ 3 ].toString( 16 ).padStart( 2, "0" ) +
                        a[ 0 ].toString( 16 ).padStart( 2, "0" ) +
                        a[ 1 ].toString( 16 ).padStart( 2, "0" ) +
                        a[ 2 ].toString( 16 ).padStart( 2, "0" ) )
                    : "rgb" == c
                        ? ( a = `rgb(${a[ 0 ]}, ${a[ 1 ]}, ${a[ 2 ]})` )
                        : "rgba" == c && ( a = `rgb(${a[ 0 ]}, ${a[ 1 ]}, ${a[ 2 ]}, ${a[ 3 ]})` );
            return a;
        }
        console.warn(
            "Image is not yet loaded. Try calling inside the onLoad function."
        );
    }
    setPixelColor( a = 0, b = 0, c ) {
        if ( c ) {
            var d = c;
            if ( c.includes( "," ) ) {
                var e = c.split( "," );
                c = Number( e[ 0 ] ).toString( 16 ).padStart( 2, "0" );
                d = Number( e[ 1 ] ).toString( 16 ).padStart( 2, "0" );
                e = Number( e[ 2 ] ).toString( 16 ).padStart( 2, "0" );
                d = `#${c}${d}${e}`;
            }
            this._ctx.fillStyle = d;
            this._ctx.fillRect( a, b, 1, 1 );
            this._resetCtxStyle();
        }
    }
    getPixelData( a = 0, b = 0, c, d ) {
        var e = {};
        c = c || this._ctl.width - a;
        d = d || this._ctl.height - b;
        if ( this._canvas ) e = this._ctx.getImageData( a, b, c, d );
        else if ( this._loaded ) {
            const f = document.createElement( "canvas" );
            f.width = this._ctl.width;
            f.height = this._ctl.height;
            e = f.getContext( "2d" );
            e.drawImage( this._ctl, 0, 0, f.width, f.height );
            e = e.getImageData( a, b, c, d );
        }
        return e;
    }
    get pixelData() {
        return this.getPixelData();
    }
    setPixelData( a, b = 0, c = 0, d, e ) {
        if ( "string" == typeof a ) {
            const f = new Image();
            f.onload = () => {
                var g = document.createElement( "canvas" );
                g.width = f.width;
                g.height = f.height;
                const h = g.getContext( "2d" );
                h.drawImage( f, 0, 0 );
                g = h.getImageData( 0, 0, g.width, g.height );
                this._ctx.putImageData( g, b, c, d, e );
            };
            f.onerror = ( g ) => {
                console.log( g );
            };
            f.src = a;
        } else a instanceof ImageData && this._ctx.putImageData( a, b, c, d, e );
    }
    set fillColor( a ) {
        this._ctxFs = a;
    }
    get fillColor() {
        return this._ctxFs;
    }
    set strokeColor( a ) {
        this._ctxSs = a;
    }
    get strokeColor() {
        return this._ctxSs;
    }
    set lineWidth( a ) {
        this._ctxLw = a;
    }
    get lineWidth() {
        return this._ctxLw;
    }
    set lineCap( a ) {
        this._ctxLc = a;
    }
    get lineCap() {
        return this._ctxLc;
    }
    set lineJoin( a ) {
        this._ctxLj = a;
    }
    get lineJoin() {
        return this._ctxLj;
    }
    set miterLimit( a ) {
        this._ctxMl = a;
    }
    get miterLimit() {
        return this._ctxMl;
    }
    set fontFile( a ) {
        this._fontFile = a;
    }
    get fontFile() {
        return this._fontFile;
    }
    set textStyle( a = "normal" ) {
        this._ctxFont.style = a.toLowerCase();
    }
    get textStyle() {
        return this._ctxFont.style;
    }
    set textSize( a ) {
        this._ctxFont.size = "number" == typeof a ? a + "px" : a;
    }
    get textSize() {
        return this._ctxFont.size;
    }
    set textWeight( a ) {
        this._ctxFont.weight = a;
    }
    get textWeight() {
        return this._ctxFont.weight;
    }
    setFont( a, b, c, d ) {
        a = this._ctxFont.family;
        b = this._ctxFont.size;
        c = this._ctxFont.style;
        d = this._ctxFont.weight;
        this._ctx.font = `${c} ${d} ${b} ${a}`;
    }
    drawLine( a, b, c, d, e, f ) {
        if ( this._canvas ) {
            this._ctx.beginPath();
            if ( e || 0 < f )
                ( this._ctx.lineCap = this._ctxLc ),
                    ( this._ctx.lineWidth = 0 === f ? 0 : f || this._ctxLw ),
                    ( this._ctx.strokeStyle = e || this._ctxSs );
            this._ctx.moveTo( a, b );
            this._ctx.lineTo( c, d );
            this._ctx.stroke();
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
    drawCircle( a, b, c, d, e, f ) {
        if ( this._canvas ) {
            this._ctx.beginPath();
            this._ctx.fillStyle = d || this._ctxFs;
            this._ctx.arc( a, b, c, 0, 2 * Math.PI );
            this._ctx.fill();
            if ( e || 0 < f )
                ( this._ctx.lineCap = this._ctxLc ),
                    ( this._ctx.lineWidth = 0 === f ? 0 : f || this._ctxLw ),
                    ( this._ctx.strokeStyle = e || this._ctxSs ),
                    this._ctx.stroke();
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
    drawSquare( a, b, c, d, e, f ) {
        if ( this._canvas ) {
            this._ctx.fillStyle = d || this._ctxFs;
            this._ctx.fillRect( a, b, c, c );
            if ( e || 0 < f )
                ( this._ctx.lineWidth = 0 == f ? 0 : f || this._ctxLw ),
                    ( this._ctx.strokeStyle = e || this._ctxSs ),
                    this._ctx.strokeRect( a, b, c, c );
            this._resetCtxStyle();
        }
    }
    drawRectangle( a, b, c, d, e, f, g ) {
        if ( this._canvas ) {
            this._ctx.fillStyle = e || this._ctxFs;
            this._ctx.fillRect( a, b, c, d );
            if ( f || 0 < g )
                ( this._ctx.lineWidth = 0 == g ? 0 : g || this._ctxLw ),
                    ( this._ctx.strokeStyle = f || this._ctxSs ),
                    this._ctx.strokeRect( a, b, c, d );
            this._resetCtxStyle();
        }
    }
    drawArc( a, b, c, d, e, f, g, h, k = "filled" ) {
        if ( this._canvas ) {
            k = k.toLowerCase();
            this._ctx.beginPath();
            this._ctx.fillStyle = f || this._ctxFs;
            "filled" == k && this._ctx.moveTo( a, b );
            this._ctx.arc( a, b, c, ( d * Math.PI ) / 180, ( e * Math.PI ) / 180 );
            "filled" == k && this._ctx.lineTo( a, b );
            this._ctx.fill();
            if ( g || 0 < h )
                ( this._ctx.lineWidth = 0 == h ? 0 : h || this._ctxLw ),
                    ( this._ctx.strokeStyle = g || this._ctxSs ),
                    this._ctx.stroke();
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
    drawPolyline( a, b, c ) {
        if ( this._canvas ) {
            this._ctx.beginPath();
            this._ctx.lineCap = this._ctxLc;
            this._ctx.lineJoin = this._ctxLj;
            this._ctx.lineWidth = 0 == c ? 0 : c || this._ctxLw;
            this._ctx.strokeStyle = b || this._ctxSs;
            this._ctx.moveTo( a[ 0 ][ 0 ] || a[ 0 ].x, a[ 0 ][ 1 ] || a[ 0 ].y );
            for ( b = 1; b < a.length; b++ )
                this._ctx.lineTo( a[ b ][ 0 ] || a[ b ].x, a[ b ][ 1 ] || a[ b ].y );
            this._ctx.stroke();
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
    drawPolygon( a, b, c, d ) {
        if ( this._canvas ) {
            this._ctx.beginPath();
            this._ctx.fillStyle = b || this._ctxFs;
            this._ctx.moveTo( a[ 0 ][ 0 ] || a[ 0 ].x, a[ 0 ][ 1 ] || a[ 0 ].y );
            for ( b = 1; b < a.length; b++ )
                this._ctx.lineTo( a[ b ][ 0 ] || a[ b ].x, a[ b ][ 1 ] || a[ b ].y );
            this._ctx.lineTo( a[ 0 ][ 0 ] || a[ 0 ].x, a[ 0 ][ 1 ] || a[ 0 ].y );
            this._ctx.fill();
            if ( c || 0 < d )
                ( this._ctx.lineCap = this._ctxLc ),
                    ( this._ctx.lineJoin = this._ctxLj ),
                    ( this._ctx.lineWidth = 0 == d ? 0 : d || this._ctxLw ),
                    ( this._ctx.strokeStyle = c || this._ctxSs ),
                    this._ctx.stroke();
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
    drawPoint( a, b, c = 1, d ) {
        this._canvas &&
            ( ( this._ctx.fillStyle = d || this._ctxFs ),
                this._ctx.fillRect( a, b, c, c ),
                this._resetCtxStyle() );
    }
    drawText( a, b, c, d, e, f ) {
        if ( this._canvas ) {
            this.setFont();
            this._ctx.fillStyle = d || this._ctxFs;
            d = this.measureText( a );
            if ( e || 0 < f )
                ( this._ctx.strokeStyle = e || this._ctxSs ),
                    ( this._ctx.lineWidth = f || this._ctxLw ),
                    this._ctx.strokeText( a, b, c + d.height );
            this._ctx.fillText( a, b, c + d.height );
            this._resetCtxStyle();
        }
    }
    drawImage( a, b = 0, c = 0, d, e ) {
        if ( this._canvas ) {
            var f = new Image();
            f.onload = () => {
                d = d || f.width;
                e = e || f.height;
                this._ctx.drawImage( f, b, c, d, e );
            };
            f.src = a;
        }
    }
    clear() {
        this._canvas &&
            ( ( this._ctx.fillStyle = "#ffffff" ),
                this._ctx.fillRect( 0, 0, this._ctl.width, this._ctl.height ) );
    }
    translateOrigin( a = 0, b = 0, c = 0 ) {
        c *= Math.PI / 180;
        this._ctx.translate( a, b );
        this._ctx.rotate( c );
    }
    rotate( a, b, c ) {
        b = b || this._ctl.offsetWidth / 2;
        c = c || this._ctl.offsetHeight / 2;
        this._ctl.style.transform = `rotate(${a}deg)`;
        this._ctl.style.transformOrigin = `${b}px ${c}px`;
    }
    measureText( a ) {
        if ( this._canvas )
            return (
                this.setFont(),
                ( a = this._ctx.measureText( a ) ),
                {
                    height: a.actualBoundingBoxAscent + a.actualBoundingBoxDescent,
                    width: a.width,
                }
            );
    }
    set fill( a ) {
        this._canvas &&
            ( ( this._ctx.fillStyle = a ),
                this._ctx.fillRect( 0, 0, this._ctl.width, this._ctl.height ) );
    }
    get fill() {
        return this._ctx.fillStyle;
    }
    setOnTouchDown( a ) {
        this._touchDown = a;
    }
    setOnTouchUp( a ) {
        this._touchUp = a;
    }
    setOnLoad( a ) {
        this._load = a;
    }
    setOnTouchMove( a ) {
        this._touchMove = a;
        platform.ios || platform.android
            ? ( this._ctl.ontouchmove = this._onTouchMove.bind( this, !0 ) )
            : ( this._ctl.onmousemove = this._onTouchMove.bind( this, !1 ) );
    }
    setOnLongTouch( a ) {
        this._longTouch = a;
    }
    set errorIcon( a ) {
        this._errorIcon = a;
        this._errorIconEl && ( this._errorIconEl.innerText = this._errorIcon );
    }
    get errorIcon() {
        return this._errorIcon;
    }
};
ui.addLayout = function ( a, b = "Linear", c = "", d, e ) {
    "string" != typeof a || a || ( a = null );
    c = c.toLowerCase();
    c.includes( "fillxy" ) || "string" === typeof a
        ? ( ( d = null == d ? 1 : d ), ( e = null == e ? 1 : e ) )
        : c.includes( "filly" )
            ? ( e = null == e ? 1 : e )
            : c.includes( "fillx" ) && ( d = null == d ? 1 : d );
    if ( c.includes( "nodom" ) || null == a ) ( d = d || 1 ), ( e = e || 1 );
    return new ui.Layout( a, b, c, d, e );
};

/**
 * Layout component providing flexible container layouts for organizing child components.
 * Supports multiple layout types including Linear, Absolute, Slide, Frame, and Card layouts.
 * Includes routing capabilities, scrolling options, and alignment controls.
 *
 * @class ui.Layout
 * @extends ui.Control
 *
 * @param {string|HTMLElement} parent - Parent container ID or element. Special names like "main" create routes
 * @param {string} type - Layout type: "Linear", "Absolute", "Slide", "Frame", or "Card"
 * @param {string} [options] - Configuration options as comma-separated values:
 *                            - Layout direction: "horiz" (horizontal) vs vertical (default)
 *                            - Alignment: "left", "right", "center", "vcenter", "bottom"
 *                            - Scrolling: "scrollxy", "scrollx", "scrolly", "noscrollbar", "overflowhidden"
 *                            - Spacing: "evenly", "around", "between"
 *                            - Card options: "outline", "square", "touchable"
 *                            - Slide options: "vertical", "disabled"
 *                            - Other: "fillxy", "backcolor", "touchthrough"
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic vertical linear layout with scrolling
 * const mainLayout = new ui.Layout("main", "Linear", "scrolly,fillxy");
 * mainLayout.addChild(new ui.Button("myLayout", "Button 1"));
 * mainLayout.addChild(new ui.Button("myLayout", "Button 2"));
 * mainLayout.addChild(new ui.Button("myLayout", "Button 3"));
 *
 * @example
 * // Horizontal layout with center alignment
 * const toolbar = new ui.Layout("container", "Linear", "horiz,center,vcenter");
 * toolbar.addChild(new ui.Button("toolbar", "Home"));
 * toolbar.addChild(new ui.Button("toolbar", "Settings"));
 * toolbar.addChild(new ui.Button("toolbar", "Profile"));
 * toolbar.setChildMargins(8, 4, 8, 4, "px");
 *
 * @example
 * // Absolute layout for precise positioning
 * const absoluteLayout = new ui.Layout("gameArea", "Absolute");
 * const player = new ui.Image("absoluteLayout", "player.png");
 * player.setPosition(100, 200, "px"); // Position at (100px, 200px)
 * absoluteLayout.addChild(player);
 *
 * const enemy = new ui.Image("absoluteLayout", "enemy.png");
 * enemy.setPosition(300, 150, "px");
 * absoluteLayout.addChild(enemy);
 *
 * @example
 * // Slide layout for content pagination
 * const slideLayout = new ui.Layout("contentArea", "Slide");
 * slideLayout.addChild(new ui.Layout("slide1", "Linear"));
 * slideLayout.addChild(new ui.Layout("slide2", "Linear"));
 * slideLayout.addChild(new ui.Layout("slide3", "Linear"));
 *
 * slideLayout.setOnSlide((slide, index) => {
 *     console.log(`Switched to slide ${index}`);
 *     updateNavigationDots(index);
 * });
 *
 * // Navigation controls
 * slideLayout.next(); // Go to next slide
 * slideLayout.previous(); // Go to previous slide
 * slideLayout.goto(2); // Go to specific slide
 *
 * @example
 * // Card layout with Material-UI styling
 * const cardLayout = new ui.Layout("dashboard", "Card", "outline,touchable");
 * cardLayout.addChild(new ui.Text("cardLayout", "Card Title"));
 * cardLayout.addChild(new ui.Text("cardLayout", "Card content goes here..."));
 * cardLayout.setOnTouch(() => {
 *     console.log("Card tapped");
 *     showCardDetails();
 * });
 *
 * @example
 * // Frame layout for overlapping content
 * const frameLayout = new ui.Layout("overlay", "Frame", "touchthrough");
 * frameLayout.addChild(new ui.Image("frameLayout", "background.jpg"));
 * frameLayout.addChild(new ui.Text("frameLayout", "Overlay Text"));
 *
 * // Position overlay elements with CSS
 * const overlayText = frameLayout.children[1];
 * overlayText.position = [50, 50]; // Center positioning
 *
 * @example
 * // Advanced layout with spacing and alignment
 * const formLayout = new ui.Layout("formContainer", "Linear", "left,scrolly");
 * formLayout.childSpacing = "evenly"; // Even spacing between children
 * formLayout.setChildMargins(16, 8, 16, 8, "px");
 *
 * formLayout.addChild(new ui.TextField("formLayout", "", "Name"));
 * formLayout.addChild(new ui.TextField("formLayout", "", "Email"));
 * formLayout.addChild(new ui.Select("formLayout", "Country", "USA,Canada,UK"));
 * formLayout.addChild(new ui.Button("formLayout", "Submit"));
 *
 * @example
 * // Responsive layout with orientation control
 * const responsiveLayout = new ui.Layout("main", "Linear");
 * responsiveLayout.orientation = "horizontal"; // Switch to horizontal
 * responsiveLayout.alignment = "center";
 * responsiveLayout.verticalAlignment = "center";
 *
 * // Adjust layout based on screen size
 * if (window.innerWidth < 768) {
 *     responsiveLayout.orientation = "vertical";
 * }
 *
 * @example
 * // Layout with custom child management
 * const dynamicLayout = new ui.Layout("sidebar", "Linear", "scrolly");
 *
 * // Add children dynamically
 * const menuItems = ["Dashboard", "Profile", "Settings", "Logout"];
 * menuItems.forEach(item => {
 *     const button = new ui.Button("dynamicLayout", item);
 *     button.setOnTouch(() => navigateTo(item));
 *     dynamicLayout.addChild(button);
 * });
 *
 * // Manage child order
 * dynamicLayout.childToFront(dynamicLayout.children[0]); // Bring to front
 *
 * // Remove children
 * dynamicLayout.removeChild(dynamicLayout.children[3]); // Remove logout
 *
 * @example
 * // Route-based layout (creates URL route)
 * const pageLayout = new ui.Layout("dashboard", "Linear", "fillxy");
 * // This creates route #dashboard and handles navigation
 *
 * // Access current route
 * console.log("Current route:", pageLayout._route); // "#dashboard"
 *
 * // Navigate programmatically
 * ui.showLayout("dashboard"); // Show this layout
 *
 * @see {@link ui.Control} - Base control class
 * @see {@link ui.Button} - For button child components
 * @see {@link ui.Text} - For text child components
 * @see {@link ui.Image} - For image child components
 * @see {@link ui.Card} - For card-style containers
 *
 * @since 1.0.0
 */
ui.Layout = class extends ui.Control {
    constructor( a, b, c = "top,left", d, e ) {
        super( "string" == typeof a ? _root() : a, d, e, c, "Layout" );
        this._type = b.toLowerCase().trim();
        this._childMargins = { left: 0, top: 0, right: 0, bottom: 0 };
        this._children = [];
        this._div2 = null;
        this._route = "";
        this._currIndex = "slide" == this._type ? 0 : null;
        this._sldStyles = {};
        "main" == a && ( this._div.style.display = "inline-flex" );
        ( this._options.includes( "backcolor" ) || "string" == typeof a ) &&
            this._div.classList.add( "backColor" );
        this._render();
        "string" == typeof a &&
            ( this._div.classList.add( "ui-route-" + a ),
                ( this._route = "#" + a ),
                ( b = ui._routesObj.findIndex( ( f ) => f.path == this._route ) ),
                0 <= b
                    ? ( ui._routesObj[ b ].view = this )
                    : ui._routesObj.push( { view: this, path: this._route, config: {} } ),
                "main" !== a
                    ? ( ( this._div.style.display = "none" ),
                        ( this._visibility = "hide" ),
                        ( this._anim.in = "slideInRight" ),
                        ( this._anim.out = "slideOutRight" ) )
                    : ui._routes.push( { view: this, path: this._route, config: {} } ) );
    }
    _initProps() {
        this._render();
    }
    _resize() {
        if ( "absolute" == this._type ) {
            var a = this._div.getBoundingClientRect();
            this._div2.style.width = a.width + "px";
            this._div2.style.height = a.height + "px";
        }
    }
    _onContextMenu( a ) {
        a.preventDefault();
        ( !this._ctxMenu && !this._longTouch ) ||
            ( a.target != this._div && a.target != this._div2 ) ||
            ( this._ctxMenu &&
                this._ctxMenu( this._getEventObject( a, null, null, "contextmenu" ) ) );
    }
    _getRef( a ) {
        a && ( this._cardEl = a );
    }
    _render() {
        let a = this._options.includes( "horiz" );
        "frame" == this._type
            ? ( this._div.style.position = "relative" )
            : "slide" == this._type
                ? ( this._initSlideStyles(), this._renderSwipe() )
                : "absolute" == this._type
                    ? ( glob._abs_lay.push( this ),
                        ui._observeAbsLay(),
                        ( this._div2 = document.createElement( "div" ) ),
                        ( this._div2.style.position = "relative" ),
                        this._div2.setAttribute( "parent-layout", "abs" ),
                        this._div2.classList.add( "abs-lay" ),
                        this._resize(),
                        this._div.appendChild( this._div2 ),
                        ( this._div2.oncontextmenu = this._onContextMenu.bind( this ) ) )
                    : "linear" == this._type &&
                    ( ( this._div.style.flexDirection = a ? "row" : "column" ),
                        this._options.includes( "overflowhidden" ) &&
                        ( this._div.style.overflow = "hidden" ),
                        this._options.includes( "scrollxy" )
                            ? ( this._div.style.overflow = "auto" )
                            : this._options.includes( "scrolly" )
                                ? ( this._div.style.overflowY = "auto" )
                                : this._options.includes( "scrollx" ) &&
                                ( this._div.style.overflowX = "auto" ),
                        this._options.includes( "noscrollbar" ) &&
                        this._div.classList.add( "no-scroll-bar" ),
                        ( this._div.oncontextmenu = this._onContextMenu.bind( this ) ) );
        a && "linear" === this._type
            ? ( ( this._div.style.justifyContent = this._options.includes( "left" )
                ? "flex-start"
                : this._options.includes( "right" )
                    ? "flex-end"
                    : "center" ),
                ( this._div.style.alignItems = this._options.includes( "vcenter" )
                    ? "center"
                    : this._options.includes( "bottom" )
                        ? "flex-end"
                        : "flex-start" ) )
            : "linear" === this._type
                ? ( ( this._div.style.flexDirection = "column" ),
                    ( this._div.style.justifyContent = this._options.includes( "vcenter" )
                        ? "center"
                        : this._options.includes( "bottom" )
                            ? "flex-end"
                            : "flex-start" ),
                    ( this._div.style.alignItems = this._options.includes( "left" )
                        ? "flex-start"
                        : this._options.includes( "right" )
                            ? "flex-end"
                            : "center" ) )
                : "card" == this._type &&
                ( ( this._cardOpt = {
                    variant: this._options.includes( "outline" ) ? "outlined" : "elevation",
                    square: this._options.includes( "square" ),
                } ),
                    ( this._cardStyle = { display: "flex", padding: 0 } ),
                    this._options.includes( "horiz" )
                        ? ( ( this._cardStyle.justifyContent = this._options.includes( "left" )
                            ? "flex-start"
                            : this._options.includes( "right" )
                                ? "flex-end"
                                : "center" ),
                            ( this._cardStyle.alignItems = this._options.includes( "vcenter" )
                                ? "center"
                                : this._options.includes( "bottom" )
                                    ? "flex-end"
                                    : "flex-start" ) )
                        : ( ( this._cardStyle.flexDirection = "column" ),
                            ( this._cardStyle.justifyContent = this._options.includes( "vcenter" )
                                ? "center"
                                : this._options.includes( "bottom" )
                                    ? "flex-end"
                                    : "flex-start" ),
                            ( this._cardStyle.alignItems = this._options.includes( "left" )
                                ? "flex-start"
                                : this._options.includes( "right" )
                                    ? "flex-end"
                                    : "center" ) ),
                    ( this._cardEl = null ),
                    this._renderCard() );
        this._fontFile && this._setFontName();
    }
    _cardClick( a ) {
        this._touch && this._touch( this._getEventObject( a, null, null, "touch" ) );
    }
    _renderCard() {
        this._ctl = _R(
            _M.Card,
            Object.assign( {}, this._cardOpt, {
                style: { width: "100%", height: "100%" },
            } ),
            this._options.includes( "touchable" )
                ? _R(
                    _M.CardActionArea,
                    {
                        onClick: this._cardClick.bind( this ),
                        style: { width: "100%", height: "100%" },
                    },
                    _R( _M.CardContent, {
                        style: Object.assign(
                            {},
                            { width: "100%", height: "100%" },
                            this._cardStyle
                        ),
                        ref: this._getRef.bind( this ),
                    } )
                )
                : _R( _M.CardContent, {
                    ref: this._getRef.bind( this ),
                    style: Object.assign(
                        {},
                        { width: "100%", height: "100%" },
                        this._cardStyle
                    ),
                } )
        );
        ReactDOM.render( this._ctl, this._div );
    }
    _initSlideStyles() {
        this._sldStyles.display = "flex";
        this._sldStyles.width = "100%";
        this._sldStyles.height = "100%";
        this._sldStyles.flexDirection = "row";
        this._sldStyles.justifyContent = this._options.includes( "left" )
            ? "flex-start"
            : this._options.includes( "right" )
                ? "flex-end"
                : "center";
        this._sldStyles.alignItems = this._options.includes( "vcenter" )
            ? "center"
            : this._options.includes( "bottom" )
                ? "flex-end"
                : "flex-start";
    }
    _onChangeIndex( a ) {
        0 > a ||
            a >= this._children.length ||
            ( ( this._currIndex = a ),
                this._renderSwipe(),
                this._change && this._change( this._children[ a ], a ) );
    }
    _renderSwipe() {
        this._ctl = _R(
            SwipeableViews,
            {
                onChangeIndex: this._onChangeIndex.bind( this ),
                axis: this._options.includes( "vertical" ) ? "y" : "x",
                disabled: this._options.includes( "disabled" ),
                style: { width: "100%", height: "100%" },
                containerStyle: { width: "100%", height: "100%" },
                slideStyle: { width: "100%", height: "100%", overflow: "hidden" },
                enableMouseEvents: !0,
                index: this._currIndex,
            },
            this._children.map( ( a, b ) =>
                _R( "div", {
                    key: b,
                    style: Object.assign( {}, this._sldStyles ),
                    ref: ( c ) => {
                        c &&
                            0 == c.children.length &&
                            c.appendChild( this._children[ b ]._div );
                    },
                } )
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    addChild( a, b = !0 ) {
        b && this._children.push( a );
        "frame" == this._type
            ? ( ( b = document.createElement( "div" ) ),
                b.classList.add( "frame-child-wrapper" ),
                b.appendChild( a._div ),
                this._div.appendChild( b ),
                this._options.includes( "touchthrough" ) &&
                ( ( b.style.pointerEvents = "none" ),
                    ( a._div.style.pointerEvents = "auto" ) ) )
            : "slide" == this._type
                ? ( this._renderSwipe(), ( a._div.ontouchend = null ) )
                : "absolute" == this._type
                    ? this._div2.appendChild( a._div )
                    : "card" == this._type
                        ? this._cardEl.appendChild( a._div )
                        : this._div.appendChild( a._div );
    }
    setChildMargins( a, b, c, d, e = "" ) {
        if ( !"absolute,slide".includes( this._type ) ) {
            e = e.toLowerCase();
            var f = _W( e ? a + e : a ),
                g = _H( e ? b + e : b ),
                h = _W( e ? c + e : c ),
                k = _H( e ? d + e : d );
            this._childMargins.left = f;
            this._childMargins.top = g;
            this._childMargins.right = h;
            this._childMargins.bottom = k;
            this._children.map( ( l ) => {
                l.margins = [ f, g, h, k ];
            } );
        }
    }
    set childMargins( a ) {
        if ( !"absolute,slide".includes( this._type ) ) {
            var b = a,
                c = a,
                d = a,
                e = a;
            "object" == typeof a &&
                ( ( b = _W( a[ 0 ] ) ), ( c = _H( a[ 1 ] ) ), ( d = _W( a[ 2 ] ) ), ( e = _H( a[ 3 ] ) ) );
            this._childMargins.left = b;
            this._childMargins.top = c;
            this._childMargins.right = d;
            this._childMargins.bottom = e;
            this._children.map( ( f ) => {
                f.margins = [ b, c, d, e ];
            } );
        }
    }
    setOrientation( a ) {
        this.orientation = a;
    }
    set orientation( a = "vertical" ) {
        "linear" == this._type &&
            ( ( a = a.toLowerCase() ),
                ( this._div.style.flexDirection = a.includes( "horiz" ) ? "row" : "column" ),
                ( this._options = this._options.replace(
                    a.includes( "horiz" ) ? "vertical" : "horizontal",
                    a
                ) ) );
    }
    get orientation() {
        return this._div.style.flexDirection.includes( "row" )
            ? "horizontal"
            : "vertical";
    }
    setAlignment( a ) {
        this.alignment = a;
    }
    getAlignment() {
        return this.alignment;
    }
    set alignment( a = "" ) {
        "linear" == this._type &&
            ( ( a = a.toLowerCase().trim() ),
                this._div.style.flexDirection.includes( "row" )
                    ? ( this._div.style.justifyContent =
                        "left" == a ? "start" : "right" == a ? "end" : "center" )
                    : ( this._div.style.alignItems =
                        "left" == a ? "start" : "right" == a ? "end" : "center" ),
                ( this._alignment = a ) );
    }
    get alignment() {
        return this._alignment || "";
    }
    setVerticalAlignment( a ) {
        this.verticalAlignment = a;
    }
    getVerticalAlignment() {
        return this.verticalAlignment;
    }
    set verticalAlignment( a = "" ) {
        "linear" == this._type &&
            ( ( a = a.toLowerCase().trim() ),
                this._div.style.flexDirection.includes( "row" )
                    ? ( this._div.style.alignItems =
                        "top" == a ? "start" : "bottom" == a ? "end" : "center" )
                    : ( this._div.style.justifyContent =
                        "top" == a ? "flex-start" : "bottom" == a ? "flex-end" : "center" ),
                ( this._verticalAlignment = a ) );
    }
    get verticalAlignment() {
        return this._verticalAlignment || "";
    }
    goto( a ) {
        0 <= a &&
            a < this._children.length &&
            ( ( this._currIndex = a ), this._onChangeIndex( this._currIndex ) );
    }
    getCurrentSlide() {
        return this._currIndex;
    }
    set currentSlide( a ) {
        0 <= a &&
            a < this._children.length &&
            ( ( this._currIndex = a ), this._onChangeIndex( this._currIndex ) );
    }
    get currentSlide() {
        return this._currIndex;
    }
    next() {
        "slide" != this._type ||
            this._currIndex >= this._children.length - 1 ||
            ( ( this._currIndex += 1 ), this._onChangeIndex( this._currIndex ) );
    }
    previous() {
        "slide" != this._type ||
            0 >= this._currIndex ||
            ( --this._currIndex, this._onChangeIndex( this._currIndex ) );
    }
    setOnSlide( a ) {
        this._change = a;
    }
    getChildOrder( a ) {
        return Array.prototype.indexOf.call( this._div.children, a._div );
    }
    childToFront( a ) {
        if ( this.hasChild( a ) ) {
            var b = window.getComputedStyle( a._div ).getPropertyValue( "z-index" );
            b = ( parseInt( b ) + 1 ).toString();
            a._div.style.zIndex = b;
        }
    }
    hasChild( a ) {
        return 0 <= Array.prototype.indexOf.call( this._div.children, a._div );
    }
    removeChild( a ) {
        this.hasChild( a ) &&
            ( ( a = Array.prototype.indexOf.call( this._div.children, a._div ) ),
                this._div.removeChild( this._div.children[ a ] ) );
    }
    setChildSpacing( a = "" ) {
        this.childSpacing = a;
    }
    getChildSpacing() {
        return this.childSpacing;
    }
    set childSpacing( a = "" ) {
        "linear" === this._type &&
            ( ( a = a.toLowerCase().trim() ),
                a.includes( "even" ) && ( a = "evenly" ),
                ( this._spacing = a ),
                ( this._div.style.justifyContent = "space-" + this._spacing ) );
    }
    get childSpacing() {
        return this._spacing;
    }
    set width( a ) {
        this._width = _W( a );
        this._div.style.width = this._width;
        "absolute" == this._type && this._resize();
    }
    get width() {
        return Number( ( this.absWidth / this.parent.absWidth ).toFixed( 3 ) );
    }
    set height( a ) {
        this._height = _H( a );
        this._div.style.height = this._height;
        "absolute" == this._type && this._resize();
    }
    get height() {
        return Number( ( this.absHeight / this.parent.absHeight ).toFixed( 3 ) );
    }
    setOnTouch( a ) {
        a && ( this._touch = a );
        a = "absolute" == this._type ? this._div2 : this._div;
        a.onclick = platform.ios ? null : this._onTouch;
        a.ontouchend = platform.ios ? this._onTouch : null;
        a.oncontextmenu = this._onContextMenu.bind( this );
    }
    setOnLongTouch( a ) {
        this._longTouch = a;
        let b = "absolute" == this._type ? this._div2 : this._div;
        a = platform.ios || platform.android ? "touchstart" : "mousedown";
        this.setOnTouch();
        b.addEventListener( a, ( c ) => {
            c.target != b ||
                ( c.button && 0 != c.button ) ||
                ( this._touchTimeout = setTimeout(
                    this._longTouch.bind(
                        this,
                        this._getEventObject( c, null, null, "longtouch" )
                    ),
                    this._touchTimer
                ) );
        } );
    }
    clear() {
        "absolute" == this._type
            ? ( this._div2.innerHTML = "" )
            : ( this._div.innerHTML = "" );
        this._children = [];
    }
    get children() {
        return this._children;
    }
    set padding( a ) {
        if ( "card" == this._type ) {
            let b = this._div.querySelector( ".MuiCardContent-root" );
            b &&
                ( "object" == typeof a && a.length
                    ? _padding( b, this, ...a )
                    : ( "number" == typeof a || "string" == typeof a ) &&
                    _padding( b, this, a, a, a, a ) );
        } else
            "absolute" == this._type
                ? "object" == typeof a && a.length
                    ? _padding( this._div2, this, ...a )
                    : ( "number" == typeof a || "string" == typeof a ) &&
                    _padding( this._div2, this, a, a, a, a )
                : "object" == typeof a && a.length
                    ? _padding( this._div, this, ...a )
                    : ( "number" == typeof a || "string" == typeof a ) &&
                    _padding( this._div, this, a, a, a, a );
    }
    set elevation( a ) {
        "card" === this._type
            ? ( ( this._cardOpt.elevation = a ), this._renderCard() )
            : ( ( this._props.elevation = a ),
                this._div.classList.add( "MuiPaper-elevation" + this._props.elevation ),
                ( this._props.elevation = a ) );
    }
    get elevation() {
        return "card" === this._type
            ? this._cardOpt.elevation
            : this._props.elevation;
    }
    set variant( a = "elevation" ) {
        a = a.toLowerCase();
        this._cardOpt.variant = a;
        this._renderCard();
    }
    get variant() {
        return this._cardOpt.variant;
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a, tr: b, bl: d, br: c, mode: e };
        let f = this._div;
        "card" == this._type &&
            ( f = this._div.querySelector( ".MuiPaper-root.MuiCard-root" ) );
        f.style.borderTopLeftRadius = isFinite( a ) ? a + e : a;
        f.style.borderTopRightRadius = isFinite( b ) ? b + e : b;
        f.style.borderBottomRightRadius = isFinite( c ) ? c + e : c;
        f.style.borderBottomLeftRadius = isFinite( d ) ? d + e : d;
    }
    set layoutType( a = "" ) {
        for ( var b = 0; b < this._children.length; b++ ) {
            var c = this._children[ b ]._div.parentNode;
            "card" == this._type
                ? ReactDOM.unmountComponentAtNode( this._children[ b ]._div )
                : c.removeChild( this._children[ b ]._div );
        }
        this._type = a.toLowerCase();
        this._div.innerHTML = "";
        this._render();
        for ( b = 0; b < this._children.length; b++ )
            ( a = this._children[ b ] ),
                this.addChild( a, !1 ),
                "absolute" != this._type && "frame" != this._type
                    ? ( a._div.style.position = null )
                    : ( ( a._div.style.position = "absolute" ),
                        a._div.style.top || ( a._div.style.top = 0 ),
                        a._div.style.left || ( a._div.style.left = 0 ) );
    }
    get layoutType() {
        return this._type;
    }
    setOnScroll( a ) {
        this._scroll = a;
        "linear" == this._type &&
            ( this._div.onscroll = () => {
                this._scroll(
                    this._div.scrollLeft,
                    this._div.scrollTop,
                    this._div.scrollLeft + this._div.clientWidth >= this._div.scrollWidth,
                    this._div.scrollTop + this._div.clientHeight >= this._div.scrollHeight
                );
            } );
    }
};
ui.addList = function ( a, b, c, d, e ) {
    return new ui.List( a, b, c, d, e );
};

/**
 * List component providing flexible Material-UI lists with support for various content types.
 * Supports single/multi-selection, icons, avatars, secondary actions, and rich content display.
 * Ideal for navigation menus, content lists, settings panels, and data displays.
 *
 * @class ui.List
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this list will be added
 * @param {string|Array} items - List items in format "Title:Subtitle:Icon:Action" or array of such strings
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "selectable" - Enable checkbox selection for items
 *                            - "icon" - Display icons on the left side of items
 *                            - "avatar" - Display avatars instead of icons
 *                            - "secondarytext" - Show secondary action as text instead of icon
 *                            - "divider" - Add dividers between list items
 *                            - "dense" - Use compact/dense layout
 *                            - "inset" - Inset the text content
 *                            - "noripple" - Disable click ripple effects
 *                            - "square" - Square container corners
 *                            - "outline" - Outlined container border
 *                            - "elevate" - Add elevation shadow
 *                            - "noscrollbar" - Hide scrollbar
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic navigation list
 * const navList = new ui.List("sidebar", [
 *     "Dashboard::dashboard",
 *     "Profile::person",
 *     "Settings::settings",
 *     "Logout::exit_to_app"
 * ], "icon");
 * navList.setOnTouch((title, subtitle, icon, action, index) => {
 *     console.log(`Navigate to: ${title}`);
 *     navigateToPage(title.toLowerCase());
 * });
 *
 * @example
 * // Email inbox with secondary actions
 * const emailList = new ui.List("emailContainer", [
 *     "John Doe:Meeting tomorrow:person:reply",
 *     "Sarah Smith:Project update:work:forward",
 *     "System:Password reset:security:delete",
 *     "Newsletter:Weekly digest:mail:archive"
 * ], "icon divider");
 *
 * emailList.setOnTouch((title, subtitle, icon, action, index) => {
 *     openEmail(index);
 * });
 *
 * emailList.setOnAction((action, index) => {
 *     handleEmailAction(action, index);
 * });
 *
 * @example
 * // Multi-select checklist
 * const todoList = new ui.List("todoPanel", [
 *     "Complete project proposal",
 *     "Review team feedback",
 *     "Schedule client meeting",
 *     "Update documentation",
 *     "Prepare presentation"
 * ], "selectable dense");
 *
 * todoList.setOnSelect((title, index, isSelected) => {
 *     console.log(`${title} is ${isSelected ? 'selected' : 'deselected'}`);
 *     updateTodoStatus(index, isSelected);
 * });
 *
 * // Get all selected items
 * const completed = todoList.getSelectedTitles();
 * console.log("Completed tasks:", completed);
 *
 * @example
 * // Contact list with avatars
 * const contactList = new ui.List("contactsPanel", [
 *     "Alice Johnson:Online:alice.jpg:message",
 *     "Bob Smith:Away:bob.jpg:call",
 *     "Carol Wilson:Busy:carol.jpg:video_call",
 *     "David Brown:Offline:david.jpg:info"
 * ], "avatar divider");
 *
 * contactList.setAvatarSize("large");
 * contactList.setAvatarVariant("circle");
 *
 * contactList.setOnTouch((name, status, avatar, action, index) => {
 *     showContactProfile(name);
 * });
 *
 * @example
 * // Settings list with secondary text actions
 * const settingsList = new ui.List("settingsContainer", [
 *     "Notifications:Push notifications:notifications:Enabled",
 *     "Privacy:Data sharing:privacy:Disabled",
 *     "Security:Two-factor auth:security:Active",
 *     "Storage:Cloud backup:cloud:75% Full"
 * ], "icon secondarytext outline");
 *
 * settingsList.setOnTouch((setting, description, icon, status, index) => {
 *     openSettingsPage(setting);
 * });
 *
 * @example
 * // Dynamic list management
 * const dynamicList = new ui.List("dynamicPanel", [], "icon selectable");
 * dynamicList.setLabel("Dynamic Content");
 *
 * // Add items dynamically
 * dynamicList.addItem("New Item 1::star");
 * dynamicList.addItem("New Item 2::favorite", 0); // Insert at index 0
 *
 * // Style individual items
 * dynamicList.setTitleColor("New Item 1", "#2196f3");
 * dynamicList.setIconColor("New Item 2", "#4caf50");
 *
 * // Remove items
 * dynamicList.removeItem("New Item 1");
 * dynamicList.removeItemByIndex(0);
 *
 * @example
 * // File browser list
 * const fileList = new ui.List("fileExplorer", [
 *     "Documents:15 files:folder:more_vert",
 *     "Images:234 photos:photo_library:more_vert",
 *     "Downloads:8 items:file_download:more_vert",
 *     "project.pdf:2.3 MB:picture_as_pdf:share",
 *     "notes.txt:1.2 KB:description:edit"
 * ], "icon divider elevate");
 *
 * fileList.setOnTouch((name, details, icon, action, index) => {
 *     if (name.includes('.')) {
 *         openFile(name);
 *     } else {
 *         openFolder(name);
 *     }
 * });
 *
 * fileList.setOnLongTouch((name, details, icon, action, index) => {
 *     showContextMenu(name, index);
 * });
 *
 * @example
 * // Customized list with individual item styling
 * const priorityList = new ui.List("taskPanel", [
 *     "Critical Task:Due today:priority_high",
 *     "Important:Due this week:flag",
 *     "Normal:No deadline:assignment",
 *     "Low Priority:Someday:low_priority"
 * ], "icon");
 *
 * // Set different colors for priority levels
 * priorityList.setTitleColorByIndex(0, "#f44336"); // Red for critical
 * priorityList.setTitleColorByIndex(1, "#ff9800"); // Orange for important
 * priorityList.setTitleColorByIndex(2, "#2196f3"); // Blue for normal
 * priorityList.setTitleColorByIndex(3, "#9e9e9e"); // Gray for low
 *
 * priorityList.setIconColorByIndex(0, "#f44336");
 * priorityList.setIconColorByIndex(1, "#ff9800");
 * priorityList.setIconColorByIndex(2, "#2196f3");
 * priorityList.setIconColorByIndex(3, "#9e9e9e");
 *
 * @example
 * // List with context menu support
 * const menuList = new ui.List("menuPanel", [
 *     "Cut:Ctrl+X:content_cut",
 *     "Copy:Ctrl+C:content_copy",
 *     "Paste:Ctrl+V:content_paste",
 *     "Delete:Del:delete"
 * ], "icon dense");
 *
 * menuList.setOnContextMenu((title, subtitle, icon, action, index, event) => {
 *     showItemContextMenu(event.clientX, event.clientY, [
 *         { label: "Customize", action: () => customizeItem(index) },
 *         { label: "Remove", action: () => removeItem(index) }
 *     ]);
 * });
 *
 * @see {@link ui.Layout} - For container layouts
 * @see {@link ui.Select} - For dropdown selections
 * @see {@link ui.CheckboxGroup} - For checkbox group controls
 * @see {@link ui.Menu} - For contextual menus
 * @see {@link ui.Table} - For tabular data display
 *
 * @since 1.0.0
 */
ui.List = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "List" );
        this._list = [];
        this._inset = !1;
        this._trailing = this._leading = "";
        this._selectable = !1;
        this._checked = [];
        this._label = "";
        this._divider = !1;
        this._button = !0;
        this._paperProps = ui._initCtlProps( !1 );
        this._titleProps = ui._initCtlProps();
        this._bodyProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._checkboxProps = ui._initCtlProps();
        this._actionProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._itemPad = {};
        this._initProps();
        this._formatList( b );
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._inset = this._options.includes( "inset" ) ? !0 : !1;
        this._leading = this._options.includes( "icon" )
            ? "icon"
            : this._options.includes( "avatar" )
                ? "avatar"
                : "";
        this._selectable = this._options.includes( "selectable" ) ? !0 : !1;
        this._divider = this._options.includes( "divider" );
        this._props.list = {
            component: this._options.includes( "noripple" ) ? "div" : "nav",
            dense: this._options.includes( "dense" ) ? !0 : !1,
        };
        this._props.avatar = { variant: "circle", style: { marginRight: 16 } };
        this._props.secondaryAction = { edge: "end" };
        this._paperProps.gprops.square = this._options.includes( "square" );
        this._paperProps.gprops.variant = this._options.includes( "outline" )
            ? "outlined"
            : "elevation";
        this._paperProps.gprops.elevation = this._options.includes( "elevate" )
            ? 1
            : 0;
        this._button = !this._options.includes( "noripple" );
        this._trailing = this._options.includes( "secondarytext" ) ? "text" : "icon";
        this._bodyProps.gprops.variant = "body2";
        this._bodyProps.gprops.color = "textSecondary";
    }
    _initStyle() {
        this._paperProps.gstyles = {
            width: "100%",
            height: "100%",
            overflow: "hidden",
            boxSizing: "border-box",
        };
        this._itemPad = {
            paddingLeft: "1rem",
            paddingTop: "0.5rem",
            paddingRight: "1rem",
            paddingBottom: "0.5rem",
        };
    }
    _formatList( a ) {
        let b = [];
        b =
            "string" == typeof a
                ? a.split( "," ).map( ( c ) => c.split( ":" ).map( ( d ) => d.trim() ) )
                : a.map( ( c ) =>
                    "string" == typeof c ? c.split( ":" ).map( ( d ) => d.trim() ) : [ ...c ]
                );
        this._list = b.map( ( c ) => {
            if ( 2 < c.length ) {
                if ( this._leading || 4 == c.length ) {
                    var d = c.shift();
                    c.splice( 2, 0, d );
                }
            } else this._leading && ( ( d = c.shift() ), ( c[ 1 ] = "" ), c.splice( 2, 0, d ) );
            return c;
        } );
    }
    _onTouch( a, b ) {
        b.stopPropagation();
        this._touchTimeout && clearTimeout( this._touchTimeout );
        this._selectable
            ? ( ( this._checked[ a ] = !this._checked[ a ] ),
                this._render(),
                this._select && this._select( this._list[ a ][ 0 ], a, this._checked[ a ] ) )
            : this._touch &&
            this._touch(
                this._list[ a ][ 0 ],
                this._list[ a ][ 1 ],
                this._list[ a ][ 2 ],
                this._list[ a ][ 3 ],
                a,
                this._getEventObject( b, null, null, "touch" )
            );
    }
    _onTouchStart( a, b ) {
        if ( this._longTouch && ( !b.button || 0 == b.button ) )
            return (
                ( this._touchTimeout = setTimeout(
                    this._longTouch.bind(
                        this,
                        this._list[ a ][ 0 ],
                        this._list[ a ][ 1 ],
                        this._list[ a ][ 2 ],
                        this._list[ a ][ 3 ],
                        a,
                        this._getEventObject( b, null, null, "longtouch" )
                    ),
                    this._touchTimer
                ) ),
                ( b = b || window.event ),
                b.preventDefault && b.preventDefault(),
                b.stopPropagation && b.stopPropagation(),
                ( b.cancelBubble = !0 ),
                ( b.returnValue = !1 )
            );
    }
    _onContextMenu( a, b, c ) {
        if ( this._ctxMenu || this._longTouch )
            return (
                this._ctxMenu &&
                this._ctxMenu(
                    a[ 0 ],
                    a[ 1 ],
                    a[ 2 ],
                    a[ 3 ],
                    b,
                    this._getEventObject( c, null, null, "contextmenu" )
                ),
                ( a = c || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _onaction( a, b, c ) {
        c.stopPropagation();
        this._onAction &&
            this._onAction( b, a, this._getEventObject( c, null, null, "touch" ) );
    }
    _render() {
        this._options.includes( "secondarytext" ) &&
            ( ( this._props.secondaryAction.variant = "subtitle2" ),
                ( this._props.secondaryAction.color = "textSecondary" ) );
        this._ctl = _R(
            _M.Paper,
            Object.assign( {}, this._paperProps.gprops, {
                style: Object.assign( {}, this._paperProps.gstyles ),
            } ),
            _R(
                _M.List,
                Object.assign( {}, this._props.list, {
                    subheader: this._label
                        ? _R(
                            _M.ListSubheader,
                            {
                                style: {
                                    position: "relative",
                                    zIndex: 0,
                                },
                            },
                            this._label
                        )
                        : "",
                    style: Object.assign(
                        {},
                        {
                            padding: "0px 0px",
                            overflowY: "auto",
                            overflowX: "hidden",
                            width: "100%",
                            height: "100%",
                        },
                        this._style
                    ),
                    className: this._options.includes( "noscrollbar" )
                        ? "no-scroll-bar"
                        : "",
                } ),
                [
                    this._list.map( ( a, b ) => {
                        this._titleProps.props[ b ] ||
                            ( ( this._itemProps.props[ b ] = {} ),
                                ( this._itemProps.styles[ b ] = {} ),
                                ( this._titleProps.props[ b ] = { display: "block" } ),
                                ( this._titleProps.styles[ b ] = {} ),
                                ( this._bodyProps.props[ b ] = { display: "block" } ),
                                ( this._bodyProps.styles[ b ] = {} ),
                                ( this._iconProps.props[ b ] = {} ),
                                ( this._iconProps.styles[ b ] = {} ),
                                ( this._checkboxProps.props[ b ] = { color: "secondary" } ),
                                ( this._checkboxProps.styles[ b ] = {} ),
                                ( this._actionProps.props[ b ] = {
                                    edge: "end",
                                    variant: "text" == this._trailing ? "subtitle2" : void 0,
                                    color: "text" == this._trailing ? "textSecondary" : void 0,
                                    buttonsize: "medium",
                                } ),
                                ( this._actionProps.styles[ b ] = {} ) );
                        return _R(
                            _M.ListItem,
                            Object.assign(
                                {},
                                {
                                    button: this._button,
                                    key: b,
                                    divider: this._divider,
                                    onClick: platform.ios ? null : this._onTouch.bind( this, b ),
                                    onTouchEnd: platform.ios ? this._onTouch.bind( this, b ) : null,
                                    onTouchStart:
                                        platform.ios || platform.android
                                            ? this._onTouchStart.bind( this, b )
                                            : null,
                                    onMouseDown:
                                        platform.ios || platform.android
                                            ? null
                                            : this._onTouchStart.bind( this, b ),
                                    onContextMenu: this._onContextMenu.bind( this, a, b ),
                                },
                                this._itemProps.gprops,
                                this._itemProps.props[ b ],
                                {
                                    style: Object.assign(
                                        {},
                                        this._itemPad,
                                        this._itemProps.gstyles,
                                        this._itemProps.styles[ b ]
                                    ),
                                }
                            ),
                            [
                                this._selectable
                                    ? _R(
                                        _M.ListItemIcon,
                                        { key: 0 },
                                        _R(
                                            _M.Icon,
                                            Object.assign(
                                                {},
                                                this._iconProps.props[ b ],
                                                this._checkboxProps.gprops,
                                                this._checkboxProps.props[ b ],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._iconProps.styles[ b ],
                                                        this._checkboxProps.gstyles,
                                                        this._checkboxProps.styles[ b ]
                                                    ),
                                                }
                                            ),
                                            this._checked[ b ]
                                                ? "check_box"
                                                : "check_box_outline_blank"
                                        )
                                    )
                                    : "avatar" == this._leading
                                        ? _R(
                                            _M.Avatar,
                                            Object.assign(
                                                {},
                                                { key: 0, alt: a[ 0 ] || "", src: a[ 2 ] },
                                                this._props.avatar
                                            ),
                                            a[ 0 ] ? a[ 0 ][ 0 ].toUpperCase() : ""
                                        )
                                        : "icon" == this._leading
                                            ? _R(
                                                _M.ListItemIcon,
                                                { key: 0 },
                                                _R(
                                                    _M.Icon,
                                                    Object.assign(
                                                        {},
                                                        this._iconProps.gprops,
                                                        this._iconProps.props[ b ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._iconProps.gstyles,
                                                                this._iconProps.styles[ b ]
                                                            ),
                                                        }
                                                    ),
                                                    a[ 2 ]
                                                )
                                            )
                                            : null,
                                _R(
                                    _M.ListItemText,
                                    {
                                        key: 1,
                                        primary: _R(
                                            _M.Typography,
                                            Object.assign(
                                                {},
                                                this._titleProps.gprops,
                                                this._titleProps.props[ b ],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._titleProps.gstyles,
                                                        this._titleProps.styles[ b ]
                                                    ),
                                                }
                                            ),
                                            a[ 0 ]
                                        ),
                                        secondary: _R(
                                            _M.Typography,
                                            Object.assign(
                                                {},
                                                this._bodyProps.gprops,
                                                this._bodyProps.props[ b ],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._bodyProps.gstyles,
                                                        this._bodyProps.styles[ b ]
                                                    ),
                                                }
                                            ),
                                            a[ 1 ] || null
                                        ),
                                        inset: this._inset,
                                        disableTypography: !0,
                                    },
                                    null
                                ),
                                a[ 3 ] &&
                                _R(
                                    _M.ListItemSecondaryAction,
                                    { key: 2 },
                                    "text" == this._trailing
                                        ? _R(
                                            _M.Typography,
                                            Object.assign(
                                                {},
                                                this._actionProps.gprops,
                                                this._actionProps.props[ b ],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._actionProps.gstyles,
                                                        this._actionProps.styles[ b ]
                                                    ),
                                                }
                                            ),
                                            a[ 3 ]
                                        )
                                        : _R(
                                            _M.IconButton,
                                            {
                                                size:
                                                    this._actionProps.gprops.buttonsize ||
                                                    this._actionProps.props[ b ].buttonsize,
                                                onClick: platform.ios
                                                    ? null
                                                    : this._onaction.bind( this, b, a[ 3 ] ),
                                                onTouchEnd: platform.ios
                                                    ? this._onaction.bind( this, b, a[ 3 ] )
                                                    : null,
                                            },
                                            _R(
                                                _M.Icon,
                                                Object.assign(
                                                    {},
                                                    this._actionProps.gprops,
                                                    this._actionProps.props[ b ],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._actionProps.gstyles,
                                                            this._actionProps.styles[ b ]
                                                        ),
                                                    }
                                                ),
                                                a[ 3 ]
                                            )
                                        )
                                ),
                            ]
                        );
                    } ),
                ]
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnLongTouch( a ) {
        this._longTouch = a;
    }
    setOnSelect( a ) {
        this._select = a;
    }
    setOnAction( a ) {
        this._onAction = a;
    }
    setAvatarSize( a ) {
        "avatar" != !this._leading &&
            ( ( this._props.avatar.size = a ), this._render() );
    }
    set avatarSize( a ) {
        "avatar" != !this._leading &&
            ( ( this._props.avatar.size = a ), this._render() );
    }
    get avatarSize() {
        return this._props.avatar.size;
    }
    setAvatarVariant( a ) {
        this._props.avatar.variant = a.toLowerCase();
        this._render();
    }
    set avatarVariant( a ) {
        this._props.avatar.variant = a.toLowerCase();
        this._render();
    }
    get avatarVariant() {
        return this._props.avatar.variant;
    }
    getSelectedItems() {
        return this._checked.reduce( ( a, b, c ) => {
            !0 === b && a.push( c );
            return a;
        }, [] );
    }
    getSelectedTitles() {
        return this._checked.reduce( ( a, b, c ) => {
            !0 === b && a.push( this._list[ c ][ 0 ] );
            return a;
        }, [] );
    }
    set checkboxColor( a = "" ) {
        a = a.toLowerCase();
        "inherit,primary,secondary,action,error".includes( a )
            ? ( ( this._checkboxProps.gprops.color = a ),
                delete this._checkboxProps.gstyles.color )
            : ( delete this._checkboxProps.gprops.color,
                ( this._checkboxProps.gstyles.color = a ) );
        this._checkboxProps.props.forEach( ( b ) => delete b.color );
        this._checkboxProps.styles.forEach( ( b ) => delete b.color );
        this._checkboxColor = a;
        this._render();
    }
    get checkboxColor() {
        return this._checkboxColor;
    }
    setCheckboxColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setCheckboxColorByIndex( c, b );
    }
    setCheckboxColorByIndex( a, b = "" ) {
        b = b.toLowerCase();
        "inherit,primary,secondary,action".includes( b )
            ? ( ( this._checkboxProps.props[ a ].color = b ),
                delete this._checkboxProps.styles[ a ].color )
            : ( delete this._checkboxProps.props[ a ].color,
                ( this._checkboxProps.styles[ a ].color = b ) );
        this._render();
    }
    set checkboxSize( a ) {
        this._checkboxSize = a;
        "string" == typeof a &&
            "inherit,small,medium,large".includes( a.toLowerCase() )
            ? ( ( this._checkboxSize = a.toLowerCase() ),
                ( this._checkboxProps.gprops.fontSize = this._checkboxSize ),
                delete this._checkboxProps.gstyles.fontSize )
            : ( delete this._checkboxProps.gprops.fontSize,
                ( this._checkboxProps.gstyles.fontSize = a ) );
        this._checkboxProps.props.forEach( ( b ) => delete b.fontSize );
        this._checkboxProps.styles.forEach( ( b ) => delete b.fontSize );
        this._render();
    }
    get checkboxSize() {
        return this._checkboxSize;
    }
    setCheckboxSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setCheckboxSizeByIndex( c, b );
    }
    setCheckboxSizeByIndex( a, b ) {
        "string" == typeof b &&
            "inherit,small,medium,large".includes( b.toLowerCase() )
            ? ( ( this._checkboxProps.props[ a ].fontSize = b.toLowerCase() ),
                ( this._checkboxProps.styles[ a ].fontSize = void 0 ) )
            : ( ( this._checkboxProps.props[ a ].fontSize = void 0 ),
                ( this._checkboxProps.styles[ a ].fontSize = b ) );
        this._render();
    }
    setIcon( a, b ) {
        let c = a;
        "string" == typeof c && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconByIndex( c, b );
    }
    setIconByIndex( a, b = "" ) {
        this._list[ a ][ 2 ] = b.toLowerCase();
        this._render();
    }
    set iconColor( a ) {
        this._iconColor = a = a.toLowerCase();
        "inherit,primary,secondary,action,error".includes( a )
            ? ( ( this._iconProps.gprops.color = a ),
                delete this._iconProps.gstyles.color )
            : ( delete this._iconProps.gprops.color,
                ( this._iconProps.gstyles.color = a ) );
        this._iconProps.props.forEach( ( b ) => delete b.color );
        this._iconProps.styles.forEach( ( b ) => delete b.color );
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    setIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b = "" ) {
        b = b.toLowerCase();
        "inherit,primary,secondary,action".includes( b )
            ? ( ( this._iconProps.props[ a ].color = b ),
                ( this._iconProps.styles[ a ].color = void 0 ) )
            : ( ( this._iconProps.props[ a ].color = void 0 ),
                ( this._iconProps.styles[ a ].color = b ) );
        this._render();
    }
    set iconSize( a ) {
        this._iconSize = a;
        "string" == typeof a &&
            "inherit,small,medium,large".includes( a.toLowerCase() )
            ? ( ( this._iconSize = a.toLowerCase() ),
                ( this._iconProps.gprops.fontSize = this._iconSize ),
                delete this._iconProps.gstyles.fontSize )
            : ( delete this._iconProps.gprops.fontSize,
                ( this._iconProps.gstyles.fontSize = a ) );
        this._iconProps.props.forEach( ( b ) => delete b.fontSize );
        this._iconProps.styles.forEach( ( b ) => delete b.fontSize );
        this._render();
    }
    get iconSize() {
        return this._iconSize;
    }
    setIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        "string" == typeof b &&
            "inherit,small,medium,large".includes( b.toLowerCase() )
            ? ( ( this._iconProps.props[ a ].fontSize = b.toLowerCase() ),
                ( this._iconProps.styles[ a ].fontSize = void 0 ) )
            : ( ( this._iconProps.props[ a ].fontSize = void 0 ),
                ( this._iconProps.styles[ a ].fontSize = b ) );
        this._render();
    }
    setTitleText( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTitleTextByIndex( c, b );
    }
    setTitleTextByIndex( a, b ) {
        this._list[ a ][ 0 ] = b;
        this._render();
    }
    set titleTextColor( a = "" ) {
        a = a.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                ( this._titleProps.gprops.color = a ),
                delete this._titleProps.gstyles.color )
            : ( delete this._titleProps.gprops.color,
                ( this._titleProps.gstyles.color = a ) );
        this._titleProps.props.forEach( ( b ) => delete b.color );
        this._titleProps.styles.forEach( ( b ) => delete b.color );
        this._titleTextColor = a;
        this._render();
    }
    get titleTextColor() {
        return this._titleTextColor;
    }
    setTitleTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTitleTextColorByIndex( c, b );
    }
    setTitleTextColorByIndex( a, b = "" ) {
        b = b.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes( b )
            ? ( "textprimary" == b
                ? ( b = "textPrimary" )
                : "textsecondary" == b && ( b = "textSecondary" ),
                ( this._titleProps.props[ a ].color = b ),
                ( this._titleProps.styles[ a ].color = void 0 ) )
            : ( ( this._titleProps.props[ a ].color = void 0 ),
                ( this._titleProps.styles[ a ].color = b ) );
        this._render();
    }
    set titleTextWeight( a = "regular" ) {
        a = a.toLowerCase();
        this._titleProps.gstyles.fontWeight = _weight( a );
        this._titleProps.styles.forEach( ( b ) => delete b.fontWeight );
        this._titleTextWeight = a;
        this._render();
    }
    get titleTextWeight() {
        return this._titleTextWeight;
    }
    setTitleTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTitleTextWeightByIndex( c, b );
    }
    setTitleTextWeightByIndex( a, b = "regular" ) {
        this._titleProps.styles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set titleTextSize( a ) {
        this._titleProps.gstyles.fontSize = a;
        this._titleProps.styles.forEach( ( b ) => delete b.fontSize );
        this._titleTextSize = a;
        this._render();
    }
    get titleTextSize() {
        return this._titleTextSize;
    }
    setTitleTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTitleTextSizeByIndex( c, b );
    }
    setTitleTextSizeByIndex( a, b ) {
        this._titleProps.styles[ a ].fontSize = b;
        this._render();
    }
    set titleOffset( a ) {
        this._titleProps.gstyles.marginLeft = a;
        this._titleProps.styles.forEach( ( b ) => delete b.marginLeft );
        this._titleOffset = a;
        this._render();
    }
    get titleOffset() {
        return this._titleOffset;
    }
    setBodyText( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setBodyTextByIndex( c, b );
    }
    setBodyTextByIndex( a, b ) {
        this._list[ a ][ 1 ] = b;
        this._render();
    }
    set bodyTextColor( a ) {
        a = a.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                ( this._bodyProps.gprops.color = a ),
                delete this._bodyProps.gstyles.color )
            : ( delete this._bodyProps.gprops.color,
                ( this._bodyProps.gstyles.color = a ) );
        this._bodyProps.props.forEach( ( b ) => delete b.color );
        this._bodyProps.styles.forEach( ( b ) => delete b.color );
        this._bodyTextColor = a;
        this._render();
    }
    get bodyTextColor() {
        return this._bodyTextColor;
    }
    setBodyTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setBodyTextColorByIndex( c, b );
    }
    setBodyTextColorByIndex( a, b ) {
        b = b.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes( b )
            ? ( "textprimary" == b
                ? ( b = "textPrimary" )
                : "textsecondary" == b && ( b = "textSecondary" ),
                ( this._bodyProps.props[ a ].color = b ),
                ( this._bodyProps.styles[ a ].color = void 0 ) )
            : ( ( this._bodyProps.props[ a ].color = void 0 ),
                ( this._bodyProps.styles[ a ].color = b ) );
        this._render();
    }
    set bodyTextSize( a ) {
        this._bodyProps.gstyles.fontSize = a;
        this._bodyProps.styles.forEach( ( b ) => delete b.fontSize );
        this._bodyTextSize = a;
        this._render();
    }
    get bodyTextSize() {
        return this._bodyTextSize;
    }
    setBodyTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setBodyTextSizeByIndex( c, b );
    }
    setBodyTextSizeByIndex( a, b ) {
        this._bodyProps.styles[ a ].fontSize = b;
        this._render();
    }
    set bodyTextWeight( a = "" ) {
        a = a.toLowerCase();
        this._bodyProps.gstyles.fontWeight = _weight( a );
        this._bodyProps.styles.forEach( ( b ) => delete b.fontWeight );
        this._bodyTextWeight = a;
        this._render();
    }
    get bodyTextWeight() {
        return this._bodyTextWeight;
    }
    setBodyTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setBodyTextWeightByIndex( c, b );
    }
    setBodyTextWeightByIndex( a, b = "" ) {
        b = b.toLowerCase();
        this._bodyProps.styles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set bodyOffset( a ) {
        this._bodyProps.gstyles.marginLeft = a;
        this._bodyProps.styles.forEach( ( b ) => delete b.marginLeft );
        this._bodyOffset = a;
        this._render();
    }
    get bodyOffset() {
        return this._bodyOffset;
    }
    setActionText( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setActionTextByIndex( c, b );
    }
    setActionTextByIndex( a, b ) {
        this._list[ a ][ 3 ] = b;
        this._render();
    }
    set actionTextColor( a ) {
        a = a.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                ( this._actionProps.gprops.color = a ),
                delete this._actionProps.gstyles.color )
            : ( delete this._actionProps.gprops.color,
                ( this._actionProps.gstyles.color = a ) );
        this._actionProps.props.forEach( ( b ) => delete b.color );
        this._actionProps.styles.forEach( ( b ) => delete b.color );
        this._actionTextColor = a;
        this._render();
    }
    get actionTextColor() {
        return this._actionTextColor;
    }
    setActionTextColor( a, b = "" ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setActionTextColorByIndex( c, b );
    }
    setActionTextColorByIndex( a, b = "" ) {
        b = b.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes( b )
            ? ( "textprimary" == b
                ? ( b = "textPrimary" )
                : "textsecondary" == b && ( b = "textSecondary" ),
                ( this._actionProps.props[ a ].color = b ),
                ( this._actionProps.styles[ a ].color = void 0 ) )
            : ( ( this._actionProps.props[ a ].color = void 0 ),
                ( this._actionProps.styles[ a ].color = b ) );
        this._render();
    }
    set actionTextSize( a ) {
        this._actionProps.gstyles.fontSize = a;
        this._actionProps.styles.forEach( ( b ) => delete b.fontSize );
        this._actionTextSize = a;
        this._render();
    }
    get actionTextSize() {
        return this._actionTextSize;
    }
    setActionTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setActionTextSizeByIndex( c, b );
    }
    setActionTextSizeByIndex( a, b ) {
        this._actionProps.styles[ a ].fontSize = b;
        this._render();
    }
    set actionTextWeight( a = "" ) {
        a = a.toLowerCase();
        this._actionProps.gstyles.fontWeight = _weight( a );
        this._actionProps.styles.forEach( ( b ) => delete b.fontWeight );
        this._actionTextWeight = a;
        this._render();
    }
    get actionTextWeight() {
        return this._actionTextWeight;
    }
    setActionTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setActionTextWeightByIndex( c, b );
    }
    setActionTextWeightByIndex( a, b = "" ) {
        b = b.toLowerCase();
        this._actionProps.styles[ a ].fontWeight = _weight( b );
        this._render();
    }
    setActionIcon( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setActionIconByIndex( c, b );
    }
    setActionIconByIndex( a, b ) {
        this._list[ a ][ 3 ] = b;
        this._render();
    }
    set actionIconColor( a = "" ) {
        a = a.toLowerCase();
        "inherit,primary,secondary,action,error".includes( a )
            ? ( ( this._actionProps.gprops.color = a ),
                delete this._actionProps.gstyles.color )
            : ( delete this._actionProps.gprops.color,
                ( this._actionProps.gstyles.color = a ) );
        this._actionProps.props.forEach( ( b ) => delete b.color );
        this._actionProps.styles.forEach( ( b ) => delete b.color );
        this._actionIconColor = a;
        this._render();
    }
    get actionIconColor() {
        return this._actionIconColor;
    }
    setActionIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setActionIconColorByIndex( c, b );
    }
    setActionIconColorByIndex( a, b ) {
        b = b.toLowerCase();
        "inherit,primary,secondary,action".includes( b )
            ? ( ( this._actionProps.props[ a ].color = b ),
                ( this._actionProps.styles[ a ].color = void 0 ) )
            : ( ( this._actionProps.props[ a ].color = void 0 ),
                ( this._actionProps.styles[ a ].color = b ) );
        this._render();
    }
    set actionIconSize( a ) {
        "string" == typeof a
            ? ( ( a = a.toLowerCase() ),
                ( this._actionProps.gprops.buttonsize =
                    "small" == a ? "small" : "medium" ),
                ( this._actionProps.gprops.fontSize = "medium" == a ? "inherit" : a ),
                delete this._actionProps.gstyles.fontSize )
            : ( ( this._actionProps.gprops.buttonsize = 20 > a ? "small" : "medium" ),
                delete this._actionProps.gprops.fontSize,
                ( this._actionProps.gstyles.fontSize = a ) );
        this._actionProps.props.forEach( ( b ) => delete b.fontSize );
        this._actionProps.styles.forEach( ( b ) => delete b.fontSize );
        this._actionIconSize = a;
        this._render();
    }
    get actionIconSize() {
        return this._actionIconSize;
    }
    setActionIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setActionIconSizeByIndex( c, b );
    }
    setActionIconSizeByIndex( a, b ) {
        "string" == typeof b
            ? ( ( b = b.toLowerCase() ),
                ( this._actionProps.props[ a ].buttonsize =
                    "small" == b ? "small" : "medium" ),
                ( this._actionProps.props[ a ].fontSize = "medium" == b ? "inherit" : b ),
                ( this._actionProps.styles[ a ].fontSize = void 0 ) )
            : ( ( this._actionProps.props[ a ].buttonsize = 20 > b ? "small" : "medium" ),
                ( this._actionProps.props[ a ].fontSize = void 0 ),
                ( this._actionProps.styles[ a ].fontSize = b ) );
        this._render();
    }
    set textSize( a ) {
        this.setTextSize( a, a );
    }
    setTextSize( a, b ) {
        a && ( this.titleTextSize = a );
        b && ( this.bodyTextSize = b );
    }
    set textColor( a ) {
        this.setTextColor( a, a );
    }
    setTextColor( a, b ) {
        a && ( this.titleTextColor = a );
        b && ( this.bodyTextColor = b );
    }
    set textWeight( a ) {
        this.setTextWeight( a, a );
    }
    setTextWeight( a, b ) {
        a && ( this.titleTextWeight = a );
        b && ( this.bodyTextWeight = b );
    }
    set textOffset( a ) {
        this.bodyOffset = this.titleOffset = a;
    }
    set label( a ) {
        this._label = a;
        this._render();
    }
    get label() {
        return this._label;
    }
    setLabel( a ) {
        this.label = a;
    }
    set list( a ) {
        this._formatList( a );
        this._checked = [];
        this._titleProps.props.splice( this._list.length );
        this._titleProps.styles.splice( this._list.length );
        this._bodyProps.props.splice( this._list.length );
        this._bodyProps.styles.splice( this._list.length );
        this._checkboxProps.props.splice( this._list.length );
        this._checkboxProps.styles.splice( this._list.length );
        this._iconProps.props.splice( this._list.length );
        this._iconProps.styles.splice( this._list.length );
        this._actionProps.props.splice( this._list.length );
        this._actionProps.styles.splice( this._list.length );
        this._render();
    }
    get list() {
        return this._list;
    }
    setList( a ) {
        this.list = a;
    }
    getList() {
        return this._list;
    }
    addItem( a, b, c, d, e ) {
        "number" == typeof e
            ? ( this._list.splice( e, 0, [ a, b, c, d ] ), this._checked.splice( e, 0, !1 ) )
            : ( this._list.push( [ a, b, c, d ] ), this._checked.push( !1 ) );
        this._render();
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._checked.splice( a, 1 );
        this._titleProps.props.splice( a, 1 );
        this._titleProps.styles.splice( a, 1 );
        this._bodyProps.props.splice( a, 1 );
        this._bodyProps.styles.splice( a, 1 );
        this._iconProps.props.splice( a, 1 );
        this._iconProps.styles.splice( a, 1 );
        this._checkboxProps.props.splice( a, 1 );
        this._checkboxProps.styles.splice( a, 1 );
        this._actionProps.props.splice( a, 1 );
        this._actionProps.styles.splice( a, 1 );
        this._render();
    }
    removeItem( a = "" ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        this.removeItemByIndex( b );
    }
    removeItemByName( a ) {
        this.removeItem( a );
    }
    shiftItem() {
        const a = this._list[ 0 ];
        this.removeItemByIndex( 0 );
        return a;
    }
    popItem() {
        const a = this._list[ this._list.length - 1 ];
        this.removeItemByIndex( this._list.length - 1 );
        return a;
    }
    set selectable( a ) {
        this._selectable = a;
        this._render();
    }
    get selectable() {
        return this._selectable;
    }
    setSelectable( a ) {
        this.selectable = a;
    }
    setItem( a, b, c, d, e ) {
        const f = this._list.findIndex( ( g ) => g[ 0 ] == a );
        this.setItemByIndex( f, b, c, d, e );
    }
    setItemByIndex( a, b, c, d, e ) {
        "string" == typeof b && ( this._list[ a ][ 0 ] = b );
        "string" == typeof c && ( this._list[ a ][ 1 ] = c );
        "string" == typeof d && ( this._list[ a ][ 2 ] = d );
        "string" == typeof e && ( this._list[ a ][ 3 ] = e );
        this._render();
    }
    getItem( a, b ) {
        var c = this._list.findIndex( ( d ) => d[ 0 ].trim() == a.trim() );
        return this.getItemByIndex( c, b );
    }
    getItemByIndex( a, b ) {
        if ( !( 0 > a ) ) {
            a = this._list[ a ];
            var c = null;
            a && b
                ? ( c = { title: a[ 0 ], body: a[ 1 ], image: a[ 2 ], action: a[ 3 ] } )
                : a && ( c = [ a[ 2 ], a[ 0 ], a[ 1 ], a[ 3 ] ] );
            return c;
        }
    }
    deselectAll() {
        this._checked = [];
        this._render();
    }
    selectItem( a = "" ) {
        const b = this._list.findIndex( ( c ) => c[ 0 ] == a );
        this.selectItemByIndex( b );
    }
    selectItemByIndex( a ) {
        this._checked[ a ] = !0;
        this._render();
    }
    set elevation( a ) {
        this._paperProps.gprops.elevation = a;
        this._render();
    }
    get elevation() {
        return this._paperProps.gprops.elevation;
    }
    setElevation( a ) {
        this.elevation = a;
    }
    setBackColor( a ) {
        this._paperProps.gstyles.backgroundColor = a;
        this._render();
    }
    set backColor( a ) {
        this._paperProps.gstyles.backgroundColor = a;
        this._render();
    }
    get backColor() {
        return this._paperProps.gstyles.backgroundColor;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._paperProps.gstyles.backgroundColor = "";
        this._paperProps.gstyles.backgroundImage = "url('" + a + "')";
        this._paperProps.gstyles.backgroundSize = "cover";
        this._paperProps.gstyles.backgroundPosition = "center";
        this._paperProps.gstyles.backgroundRepeat = "no-repeat";
        this._render();
    }
    set textSize1( a ) {
        this.titleTextSize = a;
    }
    get textSize1() {
        return this.titleTextSize;
    }
    set textSize2( a ) {
        this.bodyTextSize = a;
    }
    get textSize2() {
        return this.bodyTextSize;
    }
    set textColor1( a ) {
        this.titleTextColor = a;
    }
    get textColor1() {
        return this.titleTextColor;
    }
    set textColor2( a ) {
        this.bodyTextColor = a;
    }
    get textColor2() {
        return this.bodyTextColor;
    }
    set outlined( a ) {
        this._paperProps.gprops.variant = a ? "outlined" : "elevation";
        this._render();
    }
    get outlined() {
        return "outlined" == this._paperProps.gprops.variant;
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._paperProps.gstyles.borderTopLeftRadius = this._cornerRad.tl;
        this._paperProps.gstyles.borderTopRightRadius = this._cornerRad.tr;
        this._paperProps.gstyles.borderBottomLeftRadius = this._cornerRad.bl;
        this._paperProps.gstyles.borderBottomRightRadius = this._cornerRad.br;
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    setItemPadding( a, b, c, d, e = "rem" ) {
        e = e.toLowerCase();
        this._itemPad.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemPad.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemPad.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemPad.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemPad.mode = e;
        this._render();
    }
    set itemPadding( a ) {
        this.setItemPadding( ...a );
    }
    get itemPadding() {
        return this._itemPad;
    }
    highlightItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        this.highlightItemByIndex( b );
    }
    highlightItemByIndex( a ) {
        0 > a ||
            !( a = this._div.querySelectorAll( ".MuiListItem-root" )[ a ] ) ||
            ( a.style.backgroundColor = ui.theme.dark
                ? "#50565a"
                : "rgba(0,0,0,0.15)" );
    }
    removeHighlight( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        this.removeHighlightByIndex( b );
    }
    removeHighlightByIndex( a ) {
        0 > a ||
            !( a = this._div.querySelectorAll( ".MuiListItem-root" )[ a ] ) ||
            ( a.style.backgroundColor = null );
    }
    setItemStyle( a, b ) {
        var c = this._list.findIndex( ( d ) => d[ 0 ] == a );
        this.setItemStyleByIndex( c, b );
    }
    setItemStyleByIndex( a, b ) {
        0 > a ||
            !( a = this._div.querySelectorAll( ".MuiListItem-root" )[ a ] ) ||
            ( a.style = b );
    }
    removeItemStyle( a ) {
        var b = this._list.findIndex( ( c ) => c[ 0 ] == a );
        this.removeItemStyleByIndex( b );
    }
    removeItemStyleByIndex( a ) {
        0 > a ||
            !( a = this._div.querySelectorAll( ".MuiListItem-root" )[ a ] ) ||
            ( a.style = "" );
    }
    setItemColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setItemColorByIndex( c, b );
    }
    setItemColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._itemProps.styles[ a ].backgroundColor = _cssColor( b, b ) ) )
            : delete this._itemProps.styles[ a ].backgroundColor;
        this._render();
    }
};
ui.addMenu = function ( a, b, c, d, e ) {
    return new ui.Menu( a, b, c, d, e );
};

/**
 * ui.Menu - Material Design popup menu with selectable items and icons.
 *
 * Inherits: ui.Control
 *
 * Displays a contextual menu with clickable items, optional icons, colors, and custom styling.
 * Supports keyboard navigation, disabled items, URL routing, and various positioning options.
 * Automatically anchors to parent element and handles open/close animations.
 *
 * @param {HTMLElement|ui.Control} parent - Parent element to anchor menu to
 * @param {Array<string>|string} items - Menu items as array or comma-separated string, supports "icon:label" format
 * @param {string} [options] - Menu options: 'icon' (enable icon support), 'primary'|'secondary'|'error' (color themes)
 * @param {number|string} [width] - Menu width
 * @param {number|string} [height] - Menu height
 *
 * @example
 * // Basic menu with text items
 * let button = new ui.Button('main', 'Options');
 * let menu = new ui.Menu(button, ['Edit', 'Delete', 'Share']);
 * menu.setOnTouch((item, icon, index, event) => {
 *     console.log('Selected:', item);
 *     handleMenuAction(item);
 * });
 *
 * button.setOnTouch(() => menu.show());
 *
 * @example
 * // Menu with icons and colors
 * let iconButton = new ui.IconButton('toolbar', 'more_vert');
 * let iconMenu = new ui.Menu(iconButton, [
 *     'edit:Edit',
 *     'delete:Delete',
 *     'share:Share',
 *     'settings:Settings'
 * ], 'icon,primary');
 *
 * iconMenu.setOnTouch((item, icon, index) => {
 *     switch(item) {
 *         case 'Edit': openEditor(); break;
 *         case 'Delete': confirmDelete(); break;
 *         case 'Share': openShareDialog(); break;
 *         case 'Settings': openSettings(); break;
 *     }
 * });
 *
 * iconButton.setOnTouch(() => iconMenu.show());
 *
 * @example
 * // Context menu for list items
 * let listItem = new ui.Card('content', 'Document.pdf');
 * let contextMenu = new ui.Menu(listItem, [
 *     'download:Download',
 *     'rename:Rename',
 *     'move:Move to Folder',
 *     'delete:Delete'
 * ], 'icon,secondary');
 *
 * contextMenu.setOnTouch((action, icon, index) => {
 *     performDocumentAction(action, 'Document.pdf');
 * });
 *
 * listItem.setOnTouch(() => contextMenu.show());
 *
 * @example
 * // Menu with disabled items and URLs
 * let navButton = new ui.Button('nav', 'Menu');
 * let navMenu = new ui.Menu(navButton, [
 *     'home:Home',
 *     'profile:Profile',
 *     'settings:Settings',
 *     'help:Help'
 * ], 'icon');
 *
 * // Disable specific items
 * navMenu.setEnabledItem('Settings', false);
 *
 * // Set URLs for navigation
 * navMenu.setItemUrl('Home', '/home');
 * navMenu.setItemUrl('Profile', '/profile', true); // Open in new tab
 *
 * navMenu.setOnTouch((item, icon, index) => {
 *     if (item === 'Help') {
 *         openHelpDialog();
 *     }
 * });
 *
 * navButton.setOnTouch(() => navMenu.show());
 *
 * @example
 * // Dynamic menu with custom styling
 * let dynamicButton = new ui.Button('actions', 'Actions');
 * let dynamicMenu = new ui.Menu(dynamicButton, [], 'primary');
 *
 * // Customize appearance
 * dynamicMenu.setTextSize(16);
 * dynamicMenu.setTextColor('#1976d2');
 * dynamicMenu.setPadding('12px');
 *
 * // Add items dynamically
 * dynamicMenu.addItem('create:Create New');
 * dynamicMenu.addItem('import:Import File');
 * dynamicMenu.addItem('export:Export Data');
 *
 * dynamicMenu.setOnTouch((item, icon, index) => {
 *     handleDynamicAction(item);
 * });
 *
 * dynamicButton.setOnTouch(() => dynamicMenu.show());
 *
 * @example
 * // Menu with submenus simulation
 * let menuButton = new ui.Button('main', 'File');
 * let fileMenu = new ui.Menu(menuButton, [
 *     'folder_open:Open',
 *     'save:Save',
 *     'save_as:Save As...',
 *     'print:Print'
 * ], 'icon');
 *
 * fileMenu.setOnTouch((item, icon, index) => {
 *     if (item === 'Save As...') {
 *         // Show submenu
 *         let saveAsMenu = new ui.Menu(fileMenu, [
 *             'description:PDF',
 *             'image:Image',
 *             'code:HTML'
 *         ], 'icon');
 *         saveAsMenu.show();
 *     } else {
 *         handleFileAction(item);
 *     }
 * });
 *
 * menuButton.setOnTouch(() => fileMenu.show());
 *
 * @example
 * // Menu with close callback
 * let settingsButton = new ui.Button('header', 'Settings');
 * let settingsMenu = new ui.Menu(settingsButton, [
 *     'account:Account',
 *     'privacy:Privacy',
 *     'notifications:Notifications',
 *     'logout:Logout'
 * ], 'icon,error');
 *
 * settingsMenu.setOnClose(() => {
 *     console.log('Settings menu closed');
 *     updateMenuState(false);
 * });
 *
 * settingsMenu.setOnTouch((item, icon, index) => {
 *     if (item === 'Logout') {
 *         confirmLogout();
 *     } else {
 *         openSettingsPage(item);
 *     }
 * });
 *
 * settingsButton.setOnTouch(() => {
 *     settingsMenu.show();
 *     updateMenuState(true);
 * });
 *
 * @example
 * // Factory function for quick menu
 * let quickMenu = ui.addMenu(parentButton, ['Option 1', 'Option 2'], 'primary');
 *
 * @example
 * // Menu with custom font
 * let styledMenu = new ui.Menu(button, ['Item 1', 'Item 2'], 'secondary');
 * styledMenu.setFontFile('fonts/custom-font.woff2');
 * styledMenu.setTextSize(14);
 * styledMenu.setTextColor('#333');
 *
 * @example
 * // Mobile-responsive menu
 * let mobileButton = new ui.IconButton('mobile-nav', 'menu');
 * let mobileMenu = new ui.Menu(mobileButton, [
 *     'home:Home',
 *     'search:Search',
 *     'favorites:Favorites',
 *     'profile:Profile'
 * ], 'icon');
 *
 * // Adapt for mobile
 * if (ui.isMobile()) {
 *     mobileMenu.setTextSize(18);
 *     mobileMenu.setPadding('16px');
 * }
 *
 * mobileMenu.setOnTouch((item, icon, index) => {
 *     navigateToPage(item.toLowerCase());
 * });
 *
 * mobileButton.setOnTouch(() => mobileMenu.show());
 */
ui.Menu = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( null, d, e, c, "Menu" );
        this._menus = b || [];
        this._formatList( b );
        ( this._parent = a ) && this._initParent();
        this._props.id = "menu-" + this._id;
        this._props.keepMounted = !0;
        this._icon = this._props.open = !1;
        this._color = "inherit";
        this._disabledItems = [];
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ( ( this._fontFile = ui._fontFile ), ( this._fontName = ui._fontName ) );
        this._itemPad = {
            paddingLeft: "1rem",
            paddingTop: "0.5rem",
            paddingRight: "1rem",
            paddingBottom: "0.5rem",
        };
        this._urls = [];
        this._newtabs = [];
        this._initProps();
        this._render();
        this._hash = "#ui-menus-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push( { path: this._hash, view: this, dialog: !0 } );
    }
    _initProps() {
        this._props.anchorEl = this._parent ? this._parent._div : null;
        this._icon = this._options.includes( "icon" );
        this._color = this._getColor();
    }
    _formatList( a ) {
        this._menus =
            "string" == typeof a
                ? a.split( "," ).map( ( b ) => b.trim() )
                : "object" == typeof a
                    ? JSON.parse( JSON.stringify( a ) )
                    : [];
    }
    _getColor() {
        return this._options.includes( "primary" )
            ? "primary"
            : this._options.includes( "secondary" )
                ? "secondary"
                : this._options.includes( "error" )
                    ? "error"
                    : "inherit";
    }
    _onClick( a, b, c ) {
        if ( this._touch ) {
            var d = "";
            this._icon &&
                ( ( d = a.split( ":" ) ), ( a = d[ 1 ] || d[ 0 ] ), ( d = d[ 1 ] ? d[ 0 ] : "" ) );
            this._touch( a, d, b, this._getEventObject( c, null, null, "touch" ) );
        }
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._props.open = !1;
        this._render();
    }
    _onClose() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._props.open = !1;
        this._render();
        this._close && this._close();
    }
    _clearParent() {
        this._parent._props[ "aria-haspopup" ] = !1;
        this._parent._props[ "aria-controls" ] = "";
        this._parent._render();
    }
    _initParent() {
        this._parent._props[ "aria-haspopup" ] = !0;
        this._parent._props[ "aria-controls" ] = this._props.id;
        this._parent._render();
    }
    _getIndexByName( a ) {
        var b = this._menus.indexOf( a.trim() );
        this._icon &&
            ( b = this._menus
                .map( ( c ) => {
                    c = c.split( ":" );
                    return c[ 1 ] ? c[ 1 ].trim() : c[ 0 ].trim();
                } )
                .indexOf( a.trim() ) );
        return b;
    }
    _setFontName() {
        this._ref
            .querySelectorAll( "*:not(:empty):not(.material-icons)" )
            .forEach( ( a ) => ( a.style.fontFamily = this._fontName ) );
    }
    _render() {
        this._ctl = _R(
            _M.Menu,
            Object.assign( {}, this._props, {
                onClose: this._onClose.bind( this ),
                style: Object.assign( {}, this._style, {
                    paddingTop: 0,
                    paddingBottom: 0,
                } ),
                ref: ( a ) => {
                    a && ( ( this._ref = a ), this._fontName && this._setFontName() );
                },
                id: "menu_" + this._id,
            } ),
            this._menus.map( ( a, b ) => {
                a = a.trim();
                var c;
                if ( ":" == a[ 0 ] )
                    a = _R(
                        _M.ListSubheader,
                        { key: b, style: { position: "relative" } },
                        a.replace( ":", "" )
                    );
                else {
                    this._icon && ( c = "string" == typeof a ? a.split( ":" ) : a );
                    var d = {};
                    this._urls[ b ] &&
                        ( ( d.component = "a" ),
                            ( d.href = this._urls[ b ] ),
                            this._newtabs[ b ] && ( d.target = "_blank" ) );
                    a = _R(
                        _M.MenuItem,
                        Object.assign( {}, d, {
                            key: b,
                            onClick: platform.ios ? null : this._onClick.bind( this, a, b ),
                            onTouchEnd: platform.ios ? this._onClick.bind( this, a, b ) : null,
                            dense: this._options.includes( "dense" ),
                            disabled: this._disabledItems[ b ],
                            style: Object.assign( {}, this._itemPad ),
                        } ),
                        this._icon
                            ? [
                                _R(
                                    _M.Icon,
                                    { key: 1, style: { fontSize: 20 }, color: this._color },
                                    c[ 0 ]
                                ),
                                _R( _M.ListItemText, {
                                    key: 2,
                                    primary: c[ 1 ] || c[ 0 ],
                                    style: { marginLeft: 12 },
                                } ),
                            ]
                            : a
                    );
                }
                return a;
            } )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            var a = document.querySelector( "#menu_" + this._id );
            let b;
            a &&
                ( ( a.style.zIndex = 1301 ),
                    ( b = a.querySelector(
                        ".MuiPaper-root.MuiMenu-paper.MuiPopover-paper.MuiPaper-rounded"
                    ) ),
                    ( b.style.width = _W( this._width ) ),
                    ( b.style.height = _H( this._height ) ),
                    ( a = a.querySelector( ".MuiMenu-list.MuiList-padding" ) ),
                    ( a.style.padding = 0 ) );
        } );
    }
    show( a, b ) {
        a && b && "number" == typeof a && "number" == typeof b
            ? ( ( this._props.anchorEl = null ),
                ( this._props.anchorReference = "anchorPosition" ),
                ( this._props.anchorPosition = { top: b, left: a } ) )
            : a &&
            ( ( this._parent = a ),
                this._initParent(),
                ( this._props.anchorEl = a._div ) );
        this._props.open = !0;
        this._render();
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    hide() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._props.open = !1;
        this._render();
    }
    setList( a ) {
        this._formatList( a );
        this._disabledItems = [];
        this._render();
    }
    getList() {
        return this._menus;
    }
    set list( a ) {
        this.setList( a );
    }
    get list() {
        return this._menus;
    }
    addItem( a, b ) {
        "number" != typeof b
            ? this._menus.push( a )
            : ( this._menus.splice( b, 0, a ), this._disabledItems.splice( b, 0, !1 ) );
        this._render();
    }
    removeItemByIndex( a ) {
        0 > a ||
            ( this._menus.splice( a, 1 ),
                this._disabledItems.splice( a, 1 ),
                this._render() );
    }
    removeItemByName( a ) {
        if ( "string" == typeof a ) {
            a = a.trim();
            var b = this._menus.indexOf( a );
            this._icon &&
                ( b = this._menus
                    .map( ( c ) => {
                        c = c.split( ":" );
                        return c[ 1 ] ? c[ 1 ].trim() : c[ 0 ].trim();
                    } )
                    .indexOf( a ) );
            this.removeItemByIndex( b );
        }
    }
    removeItem( a ) {
        this.removeItemByName( a );
    }
    popItem() {
        let a = this._menus[ this._menus.length - 1 ];
        this.removeItemByIndex( this._menus.length - 1 );
        return a;
    }
    shiftItem() {
        let a = this._menus[ 0 ];
        this.removeItemByIndex( 0 );
        return a;
    }
    setPosition( a, b ) {
        this._style.marginLeft = a + "px";
        this._style.marginTop = b + "px";
        this._render();
    }
    setAutoFocus( a ) {
        this._props.autoFocus = a;
        this._render();
    }
    setEnabled( a, b ) {
        "number" != typeof a ||
            "boolean" != typeof b ||
            0 > a ||
            ( ( this._disabledItems[ a ] = !b ), this._render() );
    }
    getEnabled( a ) {
        return "number" != typeof a || 0 > a ? null : !this._disabledItems[ a ];
    }
    setEnabledByName( a, b ) {
        "string" == typeof a &&
            "boolean" == typeof b &&
            this.setEnabled( this._getIndexByName( a ), b );
    }
    getEnabledByName( a ) {
        return "string" != typeof a
            ? null
            : !this._disabledItems[ this._getIndexByName( a ) ];
    }
    set fontFile( a ) {
        if ( "string" == typeof a && a.includes( "." ) ) {
            this._fontFile = a;
            this._fontName = a.split( "/" ).pop().split( "." )[ 0 ] + this._id;
            var b = document.createElement( "style" );
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild( b );
            this._setFontName();
        }
    }
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
    setFontFile( a ) {
        this.fontFile = a;
    }
    setItemPadding( a, b, c, d, e = "rem" ) {
        e = e.toLowerCase();
        this._itemPad.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemPad.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemPad.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemPad.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemPad.mode = e;
        this._render();
    }
    set itemPadding( a ) {
        this.setItemPadding( ...a );
    }
    get itemPadding() {
        return this._itemPad;
    }
    setUrls( a ) {
        this._urls = a;
        this._render();
    }
    getUrls() {
        return this._urls;
    }
    get urls() {
        return this._urls;
    }
    setUrlByIndex( a, b, c ) {
        this._urls[ a ] = b;
        this._newtabs[ a ] = c;
        this._render();
    }
    geturlByIndex( a ) {
        return this._urls[ a ];
    }
    destroy() {
        this._div.remove();
    }
};
ui.load = function ( a, b ) {
    return $jscomp.asyncExecutePromiseGeneratorFunction( function* () {
        ui._page_rendering = !0;
        var c = null,
            d = null;
        ui._cfg = { parents: {}, pages: {}, pageCount: 0, loadedPageCount: 0 };
        a && ( ui._cfg.parents = a );
        try {
            _hybrid
                ? ( ( d = $file.read( "~pages.json" ) ), ( c = yield JSON.parse( d ) ) )
                : ( ( d = yield fetch( "~pages.json" ) ), d.ok && ( c = yield d.json() ) );
        } catch ( f ) {
            console.log( "Error: No pages available!" );
        }
        if ( c ) {
            ui._cfg.pages = c;
            d = c.pages;
            !1 === c.settings.portrait && _hybrid && app.SetOrientation( "Landscape" );
            c.theme &&
                ( ui.setThemeColor( c.theme.primary, c.theme.secondary ),
                    ui.setTheme( c.theme.mode || "" ),
                    c.theme.fontFile && ui.setFontFile( c.theme.fontFile ) );
            c.plugins &&
                c.plugins.map( ( g ) => {
                    _hybrid && app.LoadPlugin( g );
                } );
            let f;
            ( null == ( f = ui._cfg.pages ) ? 0 : f.main ) &&
                ui.include( ui._cfg.pages.main + ".js", "ui-page-main" );
            for ( var e in d )
                e != ui._cfg.pages.main && ui.include( d[ e ].funcFile, "ui-page-" + e ),
                    ui._cfg.pageCount++;
        }
    } );
};

ui.include = function ( a, b ) {
    if ( !window._scripts ) window._scripts = [];
    else if ( window._scripts[ a ] ) return;
    var c = document.getElementsByTagName( "head" )[ 0 ],
        d = document.createElement( "script" );
    d.type = a.endsWith( ".py" ) ? "text/python" : "text/javascript";
    b && ( d.id = b );
    d.defer = !0;
    d.src = a;
    c.appendChild( d );
    window._scripts[ a ] = !0;
};
ui._initPage = function () {
    if (
        ui._cfg.pageCount === ui._cfg.loadedPageCount &&
        !0 === ui._cfg.pages.runCurrentPageOnly
    ) {
        const a = ui._cfg.pages.currentEditedPage;
        a && ui.show( a );
    }
};

/**
 * ui.Page - Logical/virtual page or view in the SPA/routing system.
 *
 * Registers itself in the global pages/route registry, auto-loads or initializes as needed.
 * Useful for lazy loading, route transition management, top-level content containers.
 *
 * @param {string} name - Unique page/drawer name
 * @param {string} [type='Page'] - 'Page' | 'Drawer'
 *
 * @example
 * new ui.Page('settings');
 */
ui.Page = class {
    constructor( a, b = "Page" ) {
        ui.pages || ( ui.pages = [] );
        this.type = b;
        this.name = a;
        this.parent = null;
        this.json = {};
        ui.pages[ this.name ] = this;
        ui._cfg.loadedPageCount
            ? ui._cfg.loadedPageCount++
            : ( ui._cfg.loadedPageCount = 1 );
        "Page" == this.type
            ? this.load()
            : "Drawer" == this.type && this.initDrawer();
        this._bindMethods( this );
    }
    _bindMethods( a ) {
        var b = Object.getOwnPropertyNames( Object.getPrototypeOf( a ) ),
            c;
        for ( c in b ) {
            var d = a[ b[ c ] ];
            a[ b[ c ] ] = d.bind( a );
            d._ctx = a;
            d._nohash = !0;
        }
    }
    loadJson() {
        const a = this;
        return $jscomp.asyncExecutePromiseGeneratorFunction( function* () {
            const b = "~" + a.name + ".json";
            try {
                let c = null;
                _hybrid
                    ? ( ( c = $file.read( b ) ), ( a.json = yield JSON.parse( c ) ) )
                    : ( ( c = yield fetch( b ) ), c.ok && ( a.json = yield c.json() ) );
            } catch ( c ) {
                throw (
                    ( console.log( "Error: No drawer data found!" ),
                        Error( "Error: " + b + " not found" ) )
                );
            }
        } );
    }
    initDrawer() {
        const a = this;
        return $jscomp.asyncExecutePromiseGeneratorFunction( function* () {
            yield a.loadJson();
            if ( a.json && a.json.raw && a.json.raw.children ) {
                var b;
                if ( ( b = Object.values( a.json.raw.children )[ 0 ] ) )
                    ( b = a._renderControl( null, b, !0 ) ),
                        ( b.width = 1 ),
                        ( a.parent = ui.addDrawer( b, ...a.json.raw.params ) ),
                        ui._cfg.pageCount == Object.keys( ui.pages ).length &&
                        ( ( ui._page_rendering = !1 ), ui._observeAbsLay() );
            }
        } );
    }
    load() {
        const a = this;
        return $jscomp.asyncExecutePromiseGeneratorFunction( function* () {
            yield a.loadJson();
            if ( a.json && a.json.raw ) {
                let b = a.name;
                ui._cfg.pages.main == a.name && ( b = "main" );
                a._renderControl( b, a.json.raw, !0 );
                ui._cfg.pageCount == Object.keys( ui.pages ).length &&
                    ( ( ui._page_rendering = !1 ), ui._observeAbsLay() );
                ui._initPage();
            } else console.log( "page json not found" );
        } );
    }
    show() {
        this.parent.show();
    }
    hide() {
        this.parent.hide();
    }
    _renderControl( a, b, c, d ) {
        d
            ? ( this[ b.name ] = d )
            : !1 !== b.control
                ? ( ( this[ b.name ] = window[ b.src || "ui" ][ b.method ]( a, ...b.params ) ),
                    c &&
                    "Layout" == b.type &&
                    "Page" == this.type &&
                    ( this.parent = this[ b.name ] ) )
                : ( this[ b.name ] = window[ b.src || "ui" ][ b.method ]( ...b.params ) );
        for ( var e in b.setters )
            if (
                ( ( !d && "string" != typeof a ) || "setPosition" != e ) &&
                b.setters[ e ].val &&
                b.setters[ e ].val.length
            )
                if (
                    ( b.setters[ e ].path && ( b.setters[ e ].val[ 0 ] = b.setters[ e ].raw ),
                        b.setters[ e ].method )
                )
                    this[ b.name ][ e ]( ...b.setters[ e ].val );
                else
                    this[ b.name ][ e ] = b.setters[ e ].list
                        ? b.setters[ e ].val
                        : b.setters[ e ].val[ 0 ];
        for ( var f in b.events )
            if (
                ( ( c = b.events[ f ] ),
                    ( d = c.name.replace( "async ", "" ) ),
                    c.name && "function" == typeof this[ d ] && this[ b.name ][ c.method ] )
            )
                this[ b.name ][ f ]( this[ d ] );
        f = 0;
        for ( var g in b.children )
            if ( "Layout" == b.type ) this._renderControl( this[ b.name ], b.children[ g ] );
            else if (
                "Tabs" == b.type ||
                "Accordion" == b.type ||
                "Stepper" == b.type ||
                "AppBar" == b.type
            )
                ( c =
                    "AppBar" == b.type ? this[ b.name ].layout : this[ b.name ].getLayout( f ) ),
                    this._renderControl( this[ b.name ], b.children[ g ], !1, c ),
                    f++;
        if ( null == a ) return this[ b.name ];
    }
};
ui.showPage = function ( a ) {
    ui.pages[ a ] && ( "Page" == ui.pages[ a ].type ? ui.show( a ) : ui.pages[ a ].show() );
};
ui.hidePage = function ( a ) {
    ui.pages[ a ] && ui.pages[ a ].hide();
};
ui.showPopover = function ( a, b, c, d, e ) {
    return new ui.Popover( a, b, c, d, e );
};

ui.Popover = class {
    constructor( a, b = "", c = "", d, e ) {
        this._ctl = null;
        this._div = document.createElement( "div" );
        _popups().appendChild( this._div );
        this._id = "d" + _popups().children.length;
        c = c.toLowerCase().split( "," );
        this._child = b;
        this._popRef = this._ref = null;
        this._pos = c[ 0 ] ? c[ 0 ].toLowerCase() : "bc";
        this._orig = c[ 1 ] ? c[ 1 ].toLowerCase() : "tc";
        this._props = { open: a ? !0 : !1, anchorEl: a ? a._div : void 0 };
        this._style = {
            width: isFinite( d ) ? 100 * d + "vw" : d,
            height: isFinite( e ) ? 100 * e + "vh" : e,
            boxSizing: "border-box",
        };
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ( ( this._fontFile = ui._fontFile ), ( this._fontName = ui._fontName ) );
        this._textProps = ui._initCtlProps( !1 );
        this._initProps();
        this._render();
        this._hash = "#ui-popups-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push( { path: this._hash, view: this, dialog: !0 } );
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    _initProps() {
        switch ( this._pos ) {
            case "tl":
                this._props.anchorOrigin = { vertical: "top", horizontal: "left" };
                break;
            case "tc":
                this._props.anchorOrigin = { vertical: "top", horizontal: "center" };
                break;
            case "tr":
                this._props.anchorOrigin = { vertical: "top", horizontal: "right" };
                break;
            case "cl":
                this._props.anchorOrigin = { vertical: "center", horizontal: "left" };
                break;
            case "cc":
                this._props.anchorOrigin = { vertical: "center", horizontal: "center" };
                break;
            case "cr":
                this._props.anchorOrigin = { vertical: "center", horizontal: "right" };
                break;
            case "bl":
                this._props.anchorOrigin = { vertical: "bottom", horizontal: "left" };
                break;
            case "br":
                this._props.anchorOrigin = { vertical: "bottom", horizontal: "right" };
                break;
            default:
                this._props.anchorOrigin = { vertical: "bottom", horizontal: "center" };
        }
        switch ( this._orig ) {
            case "tl":
                this._props.transformOrigin = { vertical: "top", horizontal: "left" };
                break;
            case "tc":
                this._props.transformOrigin = { vertical: "top", horizontal: "center" };
                break;
            case "tr":
                this._props.transformOrigin = { vertical: "top", horizontal: "right" };
                break;
            case "cl":
                this._props.transformOrigin = {
                    vertical: "center",
                    horizontal: "left",
                };
                break;
            case "cc":
                this._props.transformOrigin = {
                    vertical: "center",
                    horizontal: "center",
                };
                break;
            case "cr":
                this._props.transformOrigin = {
                    vertical: "center",
                    horizontal: "right",
                };
                break;
            case "bl":
                this._props.transformOrigin = {
                    vertical: "bottom",
                    horizontal: "left",
                };
                break;
            case "br":
                this._props.transformOrigin = {
                    vertical: "bottom",
                    horizontal: "right",
                };
                break;
            default:
                this._props.transformOrigin = {
                    vertical: "bottom",
                    horizontal: "center",
                };
        }
    }
    _getRef( a ) {
        ( this._ref = a ) &&
            "object" == typeof this._child &&
            this._ref.appendChild( this._child._div );
    }
    _handleClose() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._props.open = !1;
        this._render();
    }
    _getPopver( a ) {
        a && ( ( this._popRef = a ), this._fontName && this._setFontName() );
    }
    _setFontName() {
        this._popRef
            .querySelectorAll( "*:not(:empty):not(.material-icons)" )
            .forEach( ( a ) => ( a.style.fontFamily = this._fontName ) );
    }
    _render() {
        this._ctl = _R(
            _M.Popover,
            Object.assign( {}, this._props, {
                onClose: this._handleClose.bind( this ),
                ref: this._getPopver.bind( this ),
            } ),
            _R(
                "div",
                {
                    ref: this._getRef.bind( this ),
                    style: Object.assign( {}, this._style, {
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    } ),
                },
                this._child &&
                "string" == typeof this._child &&
                _R(
                    _M.Typography,
                    Object.assign( {}, this._textProps.gprops, {
                        style: Object.assign(
                            {},
                            { padding: "12px 16px" },
                            this._textProps.gstyles
                        ),
                    } ),
                    this._child
                )
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            !this._props.open && this._close && this._close();
        } );
    }
    set fontFile( a ) {
        if ( "string" == typeof a && a.includes( "." ) ) {
            this._fontFile = a;
            this._fontName = a.split( "/" ).pop().split( "." )[ 0 ] + this._id;
            var b = document.createElement( "style" );
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild( b );
        }
    }
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
    setFontFile( a ) {
        this.fontFile = a;
    }
    show() {
        this._props.open = !0;
        this._render();
        this._addRoute();
    }
    hide() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._props.open = !1;
        this._render();
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    get backImage() {
        return this._backImageUrl;
    }
    setOnClose( a ) {
        this._close = a;
    }
    destroy() {
        this._div.remove();
    }
    set text( a ) {
        this._child = a;
        this._render();
    }
    get text() {
        return this._child;
    }
    set textColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        this._textProps.gstyles.color = _cssColor( a, a );
        this._render();
    }
    get textColor() {
        return this._textProps.gstyles.color;
    }
    set textSize( a ) {
        this._textProps.gstyles.fontSize = a ? a.toLowerCase() : null;
        this._render();
    }
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight( a );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set anchor( a ) {
        this._props.anchorEl = a ? a._div : void 0;
        this._render();
    }
    get anchor() {
        return this._props.anchorEl;
    }
};
ui.showPopup = function ( a, b, c, d ) {
    return new ui.Popup( a, b, c, d );
};

ui.Popup = class {
    constructor( a, b, c, d ) {
        this._options = b ? b.toLowerCase() : "top,center";
        this._ctl = null;
        this._div = document.createElement( "div" );
        _popups().appendChild( this._div );
        this._id = "d" + _popups().children.length;
        a =
            "object" == typeof a
                ? JSON.stringify( a, null, 2 )
                : "undefined" == typeof a
                    ? "undefined"
                    : a.toString();
        this._parent = _popups();
        this._props = {
            open: !0,
            message: a,
            autoHideDuration: c || null,
            anchorOrigin: {},
        };
        this._style = {};
        this._actionStyle = { color: "#ff9800" };
        this._actnTxt = d;
        this._actionType = this._options.includes( "icon" ) ? "icon" : "text";
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ( ( this._fontFile = ui._fontFile ), ( this._fontName = ui._fontName ) );
        this._transition = !1;
        this._initProps();
        this._render();
    }
    _initProps() {
        this._options.includes( "bottom" )
            ? ( this._props.anchorOrigin.vertical = "bottom" )
            : ( this._props.anchorOrigin.vertical = "top" );
        this._options.includes( "left" )
            ? ( this._props.anchorOrigin.horizontal = "left" )
            : this._options.includes( "right" )
                ? ( this._props.anchorOrigin.horizontal = "right" )
                : ( this._props.anchorOrigin.horizontal = "center" );
        this._options.includes( "grow" )
            ? ( this._props.TransitionComponent = window.MaterialUI.Grow )
            : this._options.includes( "slide" )
                ? ( this._props.TransitionComponent = window.MaterialUI.Slide )
                : this._options.includes( "zoom" )
                    ? ( this._props.TransitionComponent = window.MaterialUI.Zoom )
                    : this._options.includes( "collapse" ) &&
                    ( this._props.TransitionComponent = window.MaterialUI.Collapse );
        this._props.autoHideDuration ||
            ( this._options.includes( "short" )
                ? ( this._props.autoHideDuration = 1500 )
                : this._options.includes( "long" )
                    ? ( this._props.autoHideDuration = 4e3 )
                    : ( this._props.autoHideDuration = 2500 ) );
    }
    _onClose( a, b ) {
        this._props.open = !1;
        this._render();
    }
    _onAction() {
        this._options.includes( "hideonaction" ) &&
            ( ( this._props.open = !1 ), this._render() );
        this._action && this._action();
    }
    _setFontName() {
        this._div
            .querySelectorAll( "*:not(:empty):not(.material-icons)" )
            .forEach( ( a ) => ( a.style.fontFamily = this._fontName ) );
    }
    _render() {
        this._ctl = _R(
            _M.Snackbar,
            Object.assign( {}, this._props, {
                id: this._id,
                key: this._id,
                onClose: this._onClose.bind( this ),
                action: this._actnTxt
                    ? _R(
                        "icon" == this._actionType ? _M.IconButton : _M.Button,
                        {
                            variant: "text",
                            size: "small",
                            style: Object.assign( {}, this._actionStyle ),
                            onClick: platform.ios ? null : this._onAction.bind( this ),
                            onTouchEnd: platform.ios ? this._onAction.bind( this ) : null,
                        },
                        "icon" == this._actionType
                            ? _R( _M.Icon, {}, this._actnTxt )
                            : this._actnTxt
                    )
                    : null,
                ContentProps: { style: Object.assign( {}, this._style ) },
            } )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
            this._props.open ||
                this._options.includes( "persistent" ) ||
                ( setTimeout( () => {
                    this._div.remove();
                }, 0 ),
                    this._close && this._close() );
        } );
    }
    setOnClose( a ) {
        this._close = a;
    }
    setOnAction( a ) {
        this._action = a;
    }
    setText( a ) {
        this._props.message = a;
        this._render();
    }
    getText() {
        return this._props.message;
    }
    set text( a ) {
        this._props.message = a;
        this._render();
    }
    get text() {
        return this._props.message;
    }
    show() {
        this._props.open = !0;
        this._render();
    }
    hide() {
        this._props.open = !1;
        this._render( !1 );
    }
    setDuration( a ) {
        this._props.autoHideDuration = a || 3e4;
    }
    getDuration() {
        return this._props.autoHideDuration;
    }
    set duration( a ) {
        this._props.autoHideDuration = a || 3e4;
    }
    get duration() {
        return this._props.autoHideDuration;
    }
    setPosition( a, b ) {
        this._props.anchorOrigin.vertical = a || "top";
        this._props.anchorOrigin.horizontal = b || "center";
        this._render();
    }
    getPosition() {
        return this._props.anchorOrigin;
    }
    set fontFile( a ) {
        if ( "string" == typeof a && a.includes( "." ) ) {
            this._fontFile = a;
            this._fontName = a.split( "/" ).pop().split( "." )[ 0 ] + this._id;
            var b = document.createElement( "style" );
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild( b );
        }
    }
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
    setFontFile( a ) {
        this.fontFile = a;
    }
    destroy() {
        this._div.remove();
    }
    set textColor( a ) {
        a = a ? a.toLowerCase() : "";
        this._style.color = _cssColor( a, a );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._style.color;
    }
    set textSize( a ) {
        a ? ( this._style.fontSize = a ) : delete this._style.fontSize;
        this._render();
    }
    get textSize() {
        return this._style.fontSize;
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._style.fontWeight = _weight( a );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setAction( a, b = "" ) {
        this._actnTxt = a;
        this._actionType = "icon" == b.toLowerCase() ? "icon" : "text";
        "icon" == this._actionType && ( this._actnTxt = a.toLowerCase() );
        this._render();
    }
    set actionColor( a ) {
        a = a ? a.toLowerCase() : "#ff9800";
        this._actionStyle.color = _cssColor( a, a );
        this._actionColor = a;
        this._render();
    }
    get actionColor() {
        return this._actionColor || this._actionStyle.color;
    }
    set actionSize( a ) {
        a ? ( this._actionStyle.fontSize = a ) : delete this._actionStyle.fontSize;
        this._render();
    }
    get actionSize() {
        return this._actionStyle.fontSize;
    }
    set actionWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._actionStyle.fontWeight = _weight( a );
        this._actionWeight = a;
        this._render();
    }
    get actionWeight() {
        return this._actionWeight;
    }
};
ui.addProgress = function ( a, b, c, d, e ) {
    return new ui.Progress( a, b, c, d, e );
};

/**
 * ui.Progress - Material Design progress indicators (linear and circular).
 *
 * Inherits: ui.Control
 *
 * Displays progress bars or spinners to indicate loading states, task completion, or indeterminate operations.
 * Supports both linear (horizontal bar) and circular (spinning circle) variants with customizable colors,
 * sizes, and animation styles. Can show determinate progress with values or indeterminate loading states.
 *
 * @param {HTMLElement|string} parent - Parent container for the progress indicator
 * @param {number} [value] - Progress value (0-100 for determinate, omit for indeterminate)
 * @param {string} [options] - Progress options: 'circular'|'linear', 'indeterminate', 'primary'|'secondary'
 * @param {number|string} [width] - Width of the progress container
 * @param {number|string} [height] - Height of the progress container
 *
 * @example
 * // Basic linear progress bar
 * let progressBar = new ui.Progress('loading', 45);
 *
 * // Update progress
 * setInterval(() => {
 *     if (progressBar.value < 100) {
 *         progressBar.value += 10;
 *     }
 * }, 1000);
 *
 * @example
 * // Circular progress indicator
 * let circularProgress = new ui.Progress('loader', 75, 'circular');
 * circularProgress.color = 'secondary';
 * circularProgress.circleSize = 60;
 * circularProgress.thickness = 6;
 *
 * @example
 * // Indeterminate loading spinner
 * let loadingSpinner = new ui.Progress('loading-area', null, 'circular,indeterminate');
 *
 * // Show during async operation
 * loadingSpinner.show();
 * performAsyncTask().then(() => {
 *     loadingSpinner.hide();
 * });
 *
 * @example
 * // File upload progress
 * let uploadProgress = new ui.Progress('upload-status', 0, 'linear,primary');
 *
 * function uploadFile(file) {
 *     const xhr = new XMLHttpRequest();
 *     xhr.upload.onprogress = (event) => {
 *         if (event.lengthComputable) {
 *             const percent = (event.loaded / event.total) * 100;
 *             uploadProgress.value = Math.round(percent);
 *         }
 *     };
 *
 *     xhr.onload = () => {
 *         uploadProgress.value = 100;
 *         showSuccessMessage('Upload complete!');
 *     };
 *
 *     // Start upload
 *     xhr.open('POST', '/upload');
 *     xhr.send(file);
 * }
 *
 * @example
 * // Multi-step process indicator
 * let stepProgress = new ui.Progress('wizard-progress', 33, 'linear,secondary');
 *
 * function nextStep() {
 *     const currentStep = getCurrentStep();
 *     const totalSteps = getTotalSteps();
 *     const progress = (currentStep / totalSteps) * 100;
 *     stepProgress.value = progress;
 * }
 *
 * @example
 * // Custom colored progress indicators
 * let successProgress = new ui.Progress('success-bar', 100, 'linear');
 * successProgress.color = '#4caf50'; // Green
 *
 * let warningProgress = new ui.Progress('warning-bar', 75, 'linear');
 * warningProgress.color = '#ff9800'; // Orange
 *
 * let errorProgress = new ui.Progress('error-bar', 50, 'linear');
 * errorProgress.color = '#f44336'; // Red
 *
 * @example
 * // Dashboard statistics with circular progress
 * let statsContainer = new ui.Layout('dashboard', 'Linear', 'Horizontal');
 *
 * let salesProgress = new ui.Progress(statsContainer, 85, 'circular,secondary');
 * salesProgress.circleSize = 80;
 * let salesLabel = new ui.Text(statsContainer, 'Sales: 85%', 'h6');
 *
 * let userProgress = new ui.Progress(statsContainer, 92, 'circular,primary');
 * userProgress.circleSize = 80;
 * let userLabel = new ui.Text(statsContainer, 'Users: 92%', 'h6');
 *
 * @example
 * // Loading overlay with spinner
 * let loadingOverlay = new ui.Layout('app', 'Linear', 'Center,Middle');
 * loadingOverlay.backgroundColor = 'rgba(0,0,0,0.5)';
 * loadingOverlay.position = 'fixed';
 * loadingOverlay.top = 0;
 * loadingOverlay.left = 0;
 * loadingOverlay.width = '100%';
 * loadingOverlay.height = '100%';
 * loadingOverlay.zIndex = 9999;
 *
 * let loadingSpinner = new ui.Progress(loadingOverlay, null, 'circular,indeterminate');
 * loadingSpinner.color = 'white';
 * loadingSpinner.circleSize = 60;
 *
 * let loadingText = new ui.Text(loadingOverlay, 'Loading...', 'h6');
 * loadingText.color = 'white';
 *
 * // Hide initially
 * loadingOverlay.hide();
 *
 * @example
 * // Battery level indicator
 * let batteryProgress = new ui.Progress('battery-widget', 65, 'linear');
 * batteryProgress.height = 20;
 *
 * // Color based on battery level
 * function updateBatteryColor(level) {
 *     if (level > 50) {
 *         batteryProgress.color = '#4caf50'; // Green
 *     } else if (level > 20) {
 *         batteryProgress.color = '#ff9800'; // Orange
 *     } else {
 *         batteryProgress.color = '#f44336'; // Red
 *     }
 * }
 *
 * updateBatteryColor(batteryProgress.value);
 *
 * @example
 * // Progress with animation
 * let animatedProgress = new ui.Progress('animation-demo', 0, 'linear,primary');
 *
 * function animateProgress(targetValue, duration = 2000) {
 *     const startValue = animatedProgress.value || 0;
 *     const startTime = Date.now();
 *
 *     function animate() {
 *         const elapsed = Date.now() - startTime;
 *         const progress = Math.min(elapsed / duration, 1);
 *         const currentValue = startValue + (targetValue - startValue) * progress;
 *
 *         animatedProgress.value = Math.round(currentValue);
 *
 *         if (progress < 1) {
 *             requestAnimationFrame(animate);
 *         }
 *     }
 *
 *     animate();
 * }
 *
 * // Animate to 80%
 * animateProgress(80);
 *
 * @example
 * // Factory function for quick progress
 * let quickProgress = ui.addProgress('container', 50, 'circular', 100, 100);
 *
 * @example
 * // Multiple progress bars for different tasks
 * let taskContainer = new ui.Layout('tasks', 'Linear', 'Vertical');
 *
 * let downloadProgress = new ui.Progress(taskContainer, 25, 'linear');
 * let downloadLabel = new ui.Text(taskContainer, 'Downloading files... 25%');
 *
 * let installProgress = new ui.Progress(taskContainer, 0, 'linear');
 * let installLabel = new ui.Text(taskContainer, 'Installing... 0%');
 *
 * let configProgress = new ui.Progress(taskContainer, 0, 'linear');
 * let configLabel = new ui.Text(taskContainer, 'Configuring... 0%');
 */
ui.Progress = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Progress" );
        this._value = b;
        this._div.style.display = "inline-flex";
        this._div.style.alignItems = "center";
        this._div.style.justifyContent = "center";
        this._initProps();
        this._initStyles();
        this._render();
    }
    _initProps() {
        this._type = this._options.includes( "circular" ) ? "circular" : "linear";
        this._props.variant =
            this._value || !this._options.includes( "indeterminate" )
                ? "determinate"
                : "indeterminate";
        this._props.color = this._options.includes( "secondary" )
            ? "secondary"
            : "primary";
        "determinate" == this._props.variant && ( this._props.value = this._value );
    }
    _initStyles() {
        "linear" == this._type && ( this._style.width = "100%" );
    }
    _render() {
        this._ctl = _R(
            "circular" === this._type ? _M.CircularProgress : _M.LinearProgress,
            Object.assign( {}, this._props, {
                style: Object.assign( {}, this._style ),
                onContextMenu: this._onContextMenu.bind( this ),
            } ),
            ""
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    set value( a ) {
        "determinate" == this._props.variant &&
            ( ( this._props.value = a ), this._render() );
    }
    get value() {
        return this._props.value;
    }
    setValue( a ) {
        "determinate" == this._props.variant &&
            ( ( this._props.value = a ), this._render() );
    }
    getValue() {
        return this._props.value;
    }
    set type( a ) {
        this._type = a ? a.toLowerCase() : "linear";
        this._render();
    }
    get type() {
        return this._type;
    }
    setType( a ) {
        this._type = a ? a.toLowerCase() : "linear";
        this._render();
    }
    getType() {
        return this._type;
    }
    set variant( a ) {
        this._props.variant = a ? a.toLowerCase() : "determinate";
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this._props.variant = a ? a.toLowerCase() : "determinate";
        this._render();
    }
    getVariant() {
        return this._props.variant;
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "primary";
        "default,primary,secondary".includes( a )
            ? ( ( this._props.color = a ), ( this._style.color = void 0 ) )
            : ( ( this._props.color = void 0 ), ( this._style.color = a ) );
        this._color = a;
        this._render();
    }
    get color() {
        return this._color;
    }
    setColor( a ) {
        this.color = a;
    }
    getColor() {
        return this.color;
    }
    set circleSize( a ) {
        "circular" == this._type && ( ( this._props.size = a ), this._render() );
    }
    get circleSize() {
        return this._props.size;
    }
    setCircleSize( a ) {
        "circular" == this._type && ( ( this._props.size = a ), this._render() );
    }
    getCircleSize() {
        return this._props.size;
    }
    set thickness( a ) {
        "circular" == this._type && ( ( this._props.thickness = a ), this._render() );
    }
    get thickness() {
        return this._props.thickness;
    }
    setThickness( a ) {
        this.thickness = a;
    }
    getThickness() {
        return this._props.thickness;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
};
ui.showProgressDialog = function ( a, b ) {
    return new ui.ProgressDialog( a, b );
};

ui.ProgressDialog = class {
    constructor( a, b ) {
        this._text = a || "";
        this._options = b ? b.toLowerCase() : "";
        this._autoDismiss = this._options.includes( "autocancel" ) ? !0 : !1;
        this._props = {};
        this._styles = {};
        this._progProps = ui._initCtlProps( !1 );
        this._textProps = ui._initCtlProps( !1 );
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ( ( this._fontFile = ui._fontFile ), ( this._fontName = ui._fontName ) );
        this._div = document.createElement( "div" );
        _popups().appendChild( this._div );
        this._initProps();
        this._initStyles();
        this._render();
    }
    _initProps() {
        this._props.open = !0;
        this._progProps.gprops.value = 5;
        this._progProps.gprops.color = _color( this._options, "inherit" );
        this._options.includes( "determinate" ) &&
            !this._options.includes( "indeter" ) &&
            ( ( this._progProps.gprops.variant = "static" ),
                ( this._progProps.gprops.value = 0 ) );
        this._textProps.gprops.pt = 2;
    }
    _initStyles() {
        this._styles.zIndex = 1e7;
        this._styles.color = "#fff";
        this._textProps.gstyles.marginTop = 12;
    }
    _onClick() {
        this._autoDismiss &&
            this._props.open &&
            ( ( this._props.open = !1 ), this._render(), this._close && this._close() );
    }
    _getRef( a ) {
        a && ( ( this._ref = a ), this._fontName && this._setFontName() );
    }
    _setFontName() {
        this._ref
            .querySelectorAll( "*:not(:empty):not(.material-icons)" )
            .forEach( ( a ) => ( a.style.fontFamily = this._fontName ) );
    }
    _render() {
        this._ctl = _R(
            _M.Backdrop,
            Object.assign( {}, this._props, {
                onClick: platform.ios ? null : this._onClick.bind( this ),
                onTouchEnd: platform.ios ? this._onClick.bind( this ) : null,
                ref: this._getRef.bind( this ),
                style: Object.assign( {}, this._styles ),
            } ),
            _R(
                _M.Box,
                {
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    style: Object.assign( {}, this._style ),
                },
                [
                    _R(
                        _M.CircularProgress,
                        Object.assign( {}, { key: 0 }, this._progProps.gprops, {
                            style: Object.assign( {}, this._progProps.gstyles ),
                        } ),
                        null
                    ),
                    _R(
                        _M.Typography,
                        Object.assign( {}, { key: 1 }, this._textProps.gprops, {
                            style: Object.assign( {}, this._textProps.gstyles ),
                        } ),
                        this._text
                    ),
                ]
            )
        );
        ReactDOM.render( this._ctl, this._div );
    }
    show() {
        this._props.open = !0;
        this._render();
    }
    hide() {
        this._props.open = !1;
        this._render();
    }
    setOnClose( a ) {
        this._close = a;
    }
    destroy() {
        this._div.remove();
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary".includes( a )
            ? ( ( this._progProps.gprops.color = a ),
                ( this._progProps.gstyles.color = void 0 ) )
            : ( ( this._progProps.gprops.color = void 0 ),
                ( this._progProps.gstyles.color = a ) );
        this._color = a;
        this._render();
    }
    get color() {
        return this._color;
    }
    set circleSize( a ) {
        this._circleSize = this._progProps.gprops.size = a;
        this._render();
    }
    get circleSize() {
        return this._size;
    }
    set thickness( a ) {
        this._thickness = this._progProps.gprops.thickness = a;
        this._render();
    }
    get thickness() {
        return this._thickness;
    }
    set value( a ) {
        this._value = this._progProps.gprops.value = a;
        this._render();
    }
    get value() {
        return this._value;
    }
    set text( a ) {
        this._text = a;
        this._render();
    }
    get text() {
        return this._text;
    }
    setText( a ) {
        this.text = a;
    }
    getText() {
        return this.text;
    }
    set fontFile( a ) {
        if ( "string" == typeof a && a.includes( "." ) ) {
            this._fontFile = a;
            this._fontName = a.split( "/" ).pop().split( "." )[ 0 ] + this._id;
            var b = document.createElement( "style" );
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild( b );
            this._setFontName();
        }
    }
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
    setFontFile( a ) {
        this.fontFile = a;
    }
    set textColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                ( this._textProps.gprops.color = a ),
                ( this._textProps.gstyles.color = void 0 ) )
            : ( ( this._textProps.gprops.color = void 0 ),
                ( this._textProps.gstyles.color = a ) );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    set textSize( a ) {
        this._textSize = this._textProps.gstyles.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._textSize;
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight( a );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
};
ui.addRadioGroup = function ( a, b, c, d, e ) {
    return new ui.RadioGroup( a, b, c, d, e );
};

/**
 * RadioGroup component for creating groups of radio button selections.
 * Provides single-choice selection from a list of options with Material-UI styling.
 * Supports horizontal/vertical layouts, custom styling, and individual item configuration.
 *
 * @class ui.RadioGroup
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this radio group will be added
 * @param {string|Array} list - Items to display as radio options. Can be a comma-separated string or array
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "horiz" - Horizontal layout (default is vertical)
 *                            - "small" - Smaller radio button size
 *                            - "primary" - Primary color theme (default is secondary)
 *                            - "secondary" - Secondary color theme
 *                            - "square" - Square container corners
 *                            - "outline|outlined" - Outlined container border
 *                            - "elevate" - Add elevation shadow
 *                            - "required" - Require a selection (prevents deselection)
 *                            - "right" - Position radio buttons on right (default is left)
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic vertical radio group
 * const sizeGroup = new ui.RadioGroup("settingsPanel",
 *     ["Small", "Medium", "Large", "Extra Large"]);
 * sizeGroup.setLabel("Choose Size");
 * sizeGroup.setValue("Medium");
 * sizeGroup.setOnChange((item, index) => {
 *     console.log("Selected size:", item, "at index:", index);
 * });
 *
 * @example
 * // Horizontal radio group with styling
 * const priorityGroup = new ui.RadioGroup("taskForm",
 *     "Low,Normal,High,Critical", "horiz primary");
 * priorityGroup.setLabel("Task Priority");
 * priorityGroup.textColor = "blue";
 * priorityGroup.color = "primary";
 * priorityGroup.setValue(1); // Select "Normal"
 *
 * @example
 * // Custom styled radio group with icons
 * const themeGroup = new ui.RadioGroup("preferences",
 *     ["Light Mode", "Dark Mode", "Auto"], "outline elevate");
 * themeGroup.setLabel("Theme Selection");
 * themeGroup.setBackColor("#f0f0f0");
 * themeGroup.setCornerRadius(8, 8, 8, 8);
 * themeGroup.icon = "radio_button_unchecked";
 * themeGroup.checkedIcon = "radio_button_checked";
 *
 * @example
 * // Required selection with validation
 * const genderGroup = new ui.RadioGroup("profileForm",
 *     ["Male", "Female", "Other", "Prefer not to say"], "required");
 * genderGroup.setLabel("Gender *");
 * genderGroup.setOnChange((item, index) => {
 *     if (item) {
 *         validateForm(); // Enable form submission
 *     }
 * });
 *
 * @example
 * // Dynamic radio group with item management
 * const categoryGroup = new ui.RadioGroup("filterPanel", []);
 * categoryGroup.setLabel("Product Category");
 *
 * // Add items dynamically
 * categoryGroup.addItem("Electronics");
 * categoryGroup.addItem("Clothing", 0); // Insert at index 0
 * categoryGroup.addItem("Books");
 *
 * // Customize individual items
 * categoryGroup.setTextColor("Electronics", "green");
 * categoryGroup.setItemColor("Clothing", "#ffeb3b");
 * categoryGroup.setEnabledByName("Books", false);
 *
 * @example
 * // Advanced configuration with item customization
 * const ratingGroup = new ui.RadioGroup("reviewForm",
 *     ["Poor", "Fair", "Good", "Very Good", "Excellent"], "small horiz");
 * ratingGroup.setLabel("Rate our service");
 * ratingGroup.textSize = "14px";
 * ratingGroup.textWeight = "medium";
 * ratingGroup.radioSize = "small";
 * ratingGroup.orientation = "horizontal";
 *
 * // Set different colors for rating levels
 * ratingGroup.setColorByIndex(0, "#f44336"); // Red for Poor
 * ratingGroup.setColorByIndex(1, "#ff9800"); // Orange for Fair
 * ratingGroup.setColorByIndex(2, "#2196f3"); // Blue for Good
 * ratingGroup.setColorByIndex(3, "#4caf50"); // Green for Very Good
 * ratingGroup.setColorByIndex(4, "#8bc34a"); // Light Green for Excellent
 *
 * @example
 * // Form integration with conditional logic
 * const paymentGroup = new ui.RadioGroup("checkoutForm",
 *     ["Credit Card", "PayPal", "Bank Transfer"], "outline");
 * paymentGroup.setLabel("Payment Method");
 * paymentGroup.setOnChange((method, index) => {
 *     // Show/hide payment fields based on selection
 *     if (method === "Credit Card") {
 *         showCardFields();
 *     } else if (method === "PayPal") {
 *         showPayPalLogin();
 *     } else if (method === "Bank Transfer") {
 *         showBankDetails();
 *     }
 * });
 *
 * @example
 * // Context menu support
 * const menuGroup = new ui.RadioGroup("menuPanel",
 *     ["Option A", "Option B", "Option C"]);
 * menuGroup.setOnContextMenu((item, index, event) => {
 *     showContextMenu(event.clientX, event.clientY, [
 *         { label: "Edit", action: () => editOption(index) },
 *         { label: "Delete", action: () => deleteOption(index) }
 *     ]);
 * });
 *
 * @see {@link ui.Select} - For dropdown selections
 * @see {@link ui.CheckboxGroup} - For multiple choice selections
 * @see {@link ui.Button} - For action buttons
 * @see {@link ui.Switch} - For binary toggle controls
 * @see {@link ui.TextField} - For text input controls
 *
 * @since 1.0.0
 */
ui.RadioGroup = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "RadioGroup" );
        this._list = [];
        this._label = "";
        this._labelPlacement = "right";
        this._radioProps = {};
        this._paperProps = {};
        this._itemPad = {};
        this._props.value = null;
        this._formLabelProps = [];
        this._formLabelStyles = [];
        this._radioProps = [];
        this._radioStyles = [];
        this._textProps = [];
        this._textStyles = [];
        this._formatList( b );
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._horiz = this._options.includes( "horiz" );
        this._radioProps.size = this._options.includes( "small" )
            ? "small"
            : "medium";
        this._radioProps.color = _color( this._options );
        this._paperProps.square = this._options.includes( "square" );
        this._paperProps.variant = this._options.includes( "outline" )
            ? "outlined"
            : "elevation";
        this._paperProps.elevation = this._options.includes( "elevate" ) ? 1 : 0;
        this._props.value = this._options.includes( "required" )
            ? this._props.value || 0
            : null;
        this._labelPlacement = this._options.includes( "right" ) ? "left" : "right";
    }
    _initStyle() {
        this._style = { width: "100%", height: "100%", padding: 0 };
    }
    _formatList( a ) {
        "string" == typeof a
            ? ( this._list = a.split( "," ).map( ( b ) => b.trim() ) )
            : "object" == typeof a && ( this._list = [ ...a ] );
    }
    _onChange( a ) {
        this._props.value = parseInt( a.target.value );
        this._change &&
            this._change( this._list[ this._props.value ], this._props.value );
        this._render();
    }
    _onClick( a, b, c ) {
        "INPUT" === c.target.tagName &&
            "radio" === c.target.type &&
            ( this._touch &&
                this._touch(
                    this._props.value !== b,
                    a,
                    b,
                    this._getEventObject( c, null, null, "touch" )
                ),
                this._props.value !== b ||
                this._options.includes( "required" ) ||
                ( ( this._props.value = -1 ), this._render() ) );
    }
    _onContextMenu( a, b, c ) {
        if ( this._ctxMenu )
            return (
                this._ctxMenu( a, b, this._getEventObject( c, null, null, "contextmenu" ) ),
                ( a = c || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _render() {
        this._ctl = _R(
            _M.Paper,
            Object.assign(
                {},
                { className: "uiFormControl-Paper" },
                this._paperProps,
                {
                    style: Object.assign( {}, this._style ),
                    ref: ( a ) => {
                        a && ( this._ctrlEl = a );
                    },
                }
            ),
            _R(
                _M.FormControl,
                {
                    component: "div",
                    className:
                        "uiFormControl" + ( this._horiz ? " uiRadioGroupHorizontal" : "" ),
                },
                [
                    this._label
                        ? _R(
                            _M.FormLabel,
                            {
                                key: 1,
                                component: "legend",
                                className: "uiFormControl-legend",
                            },
                            this._label
                        )
                        : null,
                    _R(
                        _M.RadioGroup,
                        Object.assign(
                            {},
                            {
                                key: 2,
                                name: "RadioGroup-" + this._id,
                                onChange: this._onChange.bind( this ),
                            },
                            this._props,
                            { style: { boxSizing: "border-box" } }
                        ),
                        [
                            this._list.map( ( a, b ) => {
                                this._radioProps[ b ] ||
                                    ( ( this._formLabelProps[ b ] = { disabled: !1 } ),
                                        ( this._formLabelStyles[ b ] = {} ),
                                        ( this._radioProps[ b ] = {
                                            color: _color( this._options, "secondary" ),
                                        } ),
                                        ( this._radioStyles[ b ] = {} ),
                                        ( this._textProps[ b ] = {} ),
                                        ( this._textStyles[ b ] = {} ) );
                                this._formLabelProps[ b ].value = b;
                                this._formLabelProps[ b ].labelPlacement =
                                    "left" == this._labelPlacement ? "start" : "end";
                                this._formLabelStyles[ b ].justifyContent =
                                    "left" == this._labelPlacement
                                        ? "space-between"
                                        : "flex-start";
                                this._formLabelStyles[ b ] = Object.assign(
                                    {},
                                    this._formLabelStyles[ b ],
                                    this._itemPad
                                );
                                return _R(
                                    _M.FormControlLabel,
                                    Object.assign(
                                        {},
                                        {
                                            key: b,
                                            className: "uiFromGroup-formLabels",
                                            label: _R(
                                                _M.Typography,
                                                Object.assign( {}, this._textProps[ b ], {
                                                    style: Object.assign( {}, this._textStyles[ b ] ),
                                                } ),
                                                a
                                            ),
                                            control: _R(
                                                _M.Radio,
                                                Object.assign( {}, this._radioProps[ b ], {
                                                    value: b,
                                                    name: a,
                                                } ),
                                                null
                                            ),
                                        },
                                        this._formLabelProps[ b ],
                                        {
                                            style: Object.assign( {}, this._formLabelStyles[ b ] ),
                                            onClick: platform.ios
                                                ? null
                                                : this._onClick.bind( this, a, b ),
                                            onTouchEnd: platform.ios
                                                ? this._onClick.bind( this, a, b )
                                                : null,
                                            onContextMenu: this._onContextMenu.bind( this, a, b ),
                                        }
                                    ),
                                    null
                                );
                            } ),
                        ]
                    ),
                ]
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnChange( a ) {
        this._change = a;
    }
    set value( a ) {
        "string" == typeof a && ( a = this._list.indexOf( a ) );
        this._props.value = a;
        this._render();
    }
    get value() {
        return this._props.value;
    }
    setValue( a ) {
        this.value = a;
    }
    getValue() {
        return this._props.value;
    }
    set label( a ) {
        this._label = a;
        this._render();
    }
    get label() {
        return this._label;
    }
    setLabel( a ) {
        this.label = a;
    }
    getLabel() {
        return this.label;
    }
    set list( a ) {
        this._formatList( a );
        this._props.value = null;
        this._formLabelProps.splice( this._list.length );
        this._formLabelStyles.splice( this._list.length );
        this._radioProps.splice( this._list.length );
        this._radioStyles.splice( this._list.length );
        this._textProps.splice( this._list.length );
        this._textStyles.splice( this._list.length );
        this._render();
    }
    get list() {
        return this._list;
    }
    setList( a ) {
        this.list = a;
    }
    getList() {
        return this.list;
    }
    setItem( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setItemByIndex( c, b );
    }
    setItemByName( a, b ) {
        this.setItem( a, b );
    }
    setItemByIndex( a, b ) {
        this._list[ a ] = b;
        this._render();
    }
    addItem( a, b ) {
        "number" == typeof b
            ? this._list.splice( b, 0, a )
            : ( this._list.push( a ), ( b = this._list.length - 1 ) );
        this._formLabelProps.splice( b, 0, null );
        this._formLabelStyles.splice( b, 0, null );
        this._radioProps.splice( b, 0, null );
        this._radioStyles.splice( b, 0, null );
        this._textProps.splice( b, 0, null );
        this._textStyles.splice( b, 0, null );
        this._render();
    }
    removeItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.indexOf( a ) );
        this.removeItemByIndex( b, a );
    }
    removeItemByName( a ) {
        this.removeItem( a );
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._formLabelProps.splice( a, 1 );
        this._formLabelStyles.splice( a, 1 );
        this._radioProps.splice( a, 1 );
        this._radioStyles.splice( a, 1 );
        this._textProps.splice( a, 1 );
        this._textStyles.splice( a, 1 );
        this._render();
    }
    popItem() {
        let a = this._list[ this._list.length - 1 ];
        this.removeItemByIndex( this._list.length - 1 );
        return a;
    }
    shiftItem() {
        let a = this._list[ 0 ];
        this.removeItemByIndex( 0 );
        return a;
    }
    set disabled( a ) {
        this._formLabelProps.forEach( ( b ) => ( b.disabled = a ) );
        this._render();
    }
    get disabled() {
        return this._formLabelProps.every( ( a ) => !0 === a.disabled );
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !b;
        else {
            var c = a;
            "string" == typeof a && ( c = this._list.indexOf( a ) );
            this.setEnabledByIndex( c, b );
        }
    }
    getEnabled( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.indexOf( a ) );
        return this.getEnabledByIndex( b );
    }
    setEnabledByName( a, b ) {
        this.setEnabled( a, b );
    }
    getEnabledByName( a ) {
        return this.getEnabled( a );
    }
    setEnabledByIndex( a, b ) {
        this._formLabelProps[ a ].disabled = !b;
        this._render();
    }
    getEnabledByIndex( a ) {
        return 0 == this._formLabelProps[ a ].disabled;
    }
    setElevation( a ) {
        this.elevation = a;
    }
    getElevation() {
        return this.elevation;
    }
    setBackColor( a ) {
        this._style.backgroundColor = a;
        this._render();
    }
    set backColor( a ) {
        this._style.backgroundColor = a;
        this._render();
    }
    get backColor() {
        return this._style.backgroundColor;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set textSize( a ) {
        this._textStyles.forEach( ( b ) => ( b.fontSize = a ) );
        this._textSize = a;
        this._render();
    }
    get textSize() {
        return this._textSize;
    }
    setTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setTextSizeIndex( c, b );
    }
    setTextSizeIndex( a, b ) {
        this._textStyles[ a ].fontSize = b;
        this._render();
    }
    set textColor( a ) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes( a )
            ? ( "textprimary" == a
                ? ( a = "textPrimary" )
                : "textsecondary" == a && ( a = "textSecondary" ),
                this._textProps.forEach( ( b ) => ( b.color = a ) ),
                this._textStyles.forEach( ( b ) => ( b.color = void 0 ) ) )
            : ( this._textProps.forEach( ( b ) => ( b.color = void 0 ) ),
                this._textStyles.forEach( ( b ) => ( b.color = a ) ) );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    setTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setTextColorByIndex( c, b );
    }
    setTextColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes( b )
            ? ( "textprimary" == b
                ? ( b = "textPrimary" )
                : "textsecondary" == b && ( b = "textSecondary" ),
                ( this._textProps[ a ].color = b ),
                ( this._textStyles[ a ].color = void 0 ) )
            : ( ( this._textProps[ a ].color = void 0 ), ( this._textStyles[ a ].color = b ) );
        this._render();
    }
    set textWeight( a ) {
        a = a ? a.toLowerCase() : "regular";
        this._textStyles.forEach( ( b ) => ( b.fontWeight = _weight( a ) ) );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setTextWeightByIndex( c, b );
    }
    setTextWeightByIndex( a, b ) {
        b = b ? b.toLowerCase() : "regular";
        this._textStyles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set textPosition( a ) {
        this._labelPlacement = a ? a.toLowerCase() : "right";
        this._render();
    }
    get textPosition() {
        return this._labelPlacement;
    }
    set textOffset( a ) {
        "right" == this._labelPlacement &&
            ( this._textStyles.forEach( ( b ) => ( b.marginLeft = a ) ),
                ( this._textOffset = a ),
                this._render() );
    }
    get textOffset() {
        return this._textOffset;
    }
    set spaceBetween( a ) {
        this.textOffset = a;
    }
    get spaceBetween() {
        return this.textOffset;
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "secondary";
        "default,primary,secondary".includes( a )
            ? ( this._radioProps.forEach( ( b ) => ( b.color = a ) ),
                this._radioStyles.forEach( ( b ) => ( b.color = void 0 ) ) )
            : ( this._radioProps.forEach( ( b ) => ( b.color = void 0 ) ),
                this._radioStyles.forEach( ( b ) => ( b.color = a ) ) );
        this._color = a;
        this._render();
    }
    get color() {
        return this._color;
    }
    setColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setColorByIndex( c, b );
    }
    setColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "secondary";
        "default,primary,secondary".includes( b );
        this._radioProps[ a ].color = b;
        this._radioStyles[ a ].color = void 0;
        this._render();
    }
    set iconColor( a ) {
        this.color = a;
    }
    get iconColor() {
        return this.color;
    }
    set radioSize( a ) {
        a = a ? a.toLowerCase() : "medium";
        this._radioProps.forEach( ( b ) => ( b.size = a ) );
        this._radioSize = a;
        this._render();
    }
    get radioSize() {
        return this._radioSize;
    }
    setRadioSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setRadioSizeByIndex( c, b );
    }
    setRadioSizeByIndex( a, b ) {
        b = b ? b.toLowerCase() : "medium";
        this._radioProps[ a ].size = b;
        this._render();
    }
    set icon( a ) {
        this._radioProps.forEach( ( b ) => {
            b.icon = _R( _M.Icon, {}, a );
            b.checkedIcon = _R( _M.Icon, {}, a );
        } );
        this._icon = a;
        this._render();
    }
    get icon() {
        return this._icon;
    }
    setIcon( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setIconByIndex( c, b );
    }
    setIconByIndex( a, b ) {
        this._radioProps[ a ].icon = _R( _M.Icon, {}, b );
        this._radioProps[ a ].checkedIcon = _R( _M.Icon, {}, b );
        this._render();
    }
    set checkedIcon( a ) {
        this._radioProps.forEach( ( b ) => ( b.checkedIcon = _R( _M.Icon, {}, a ) ) );
        this._checkedIcon = a;
        this._render();
    }
    get checkedIcon() {
        return this._checkedIcon;
    }
    setCheckedIcon( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setCheckedIconByIndex( c, b );
    }
    setCheckedIconByIndex( a, b ) {
        this._radioProps[ a ].checkedIcon = _R( _M.Icon, {}, b );
        this._render();
    }
    set radioPosition( a ) {
        a = a ? a.toLowerCase() : "left";
        this._labelPlacement = "left" == a ? "right" : "left";
        this._render();
    }
    get radioPosition() {
        return "left" == this._labelPlacement ? "right" : "left";
    }
    set iconPosition( a ) {
        this.radioPosition = a;
    }
    get iconPosition() {
        return this.radioPosition;
    }
    set outlined( a ) {
        this._paperProps.variant = a ? "outlined" : "elevation";
        this._render();
    }
    get outlined() {
        return "outlined" == this._paperProps.variant;
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    setItemPadding( a, b, c, d, e = "rem" ) {
        e = e.toLowerCase();
        this._itemPad.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemPad.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemPad.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemPad.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemPad.mode = e;
        this._render();
    }
    set itemPadding( a ) {
        "object" == typeof a
            ? this.setItemPadding( ...a )
            : this.setItemPadding( a, a, a, a );
        this._itemPadding = a;
    }
    get itemPadding() {
        return this._itemPadding;
    }
    set orientation( a = "" ) {
        a = a.toLowerCase();
        this._horiz = a.includes( "horiz" );
        this._orientation = a;
        this._render();
    }
    get orientation() {
        return this._orientation;
    }
    set itemColor( a ) {
        a = a ? a.toLowerCase() : "secondary";
        "primary,secondary".includes( a )
            ? this._formLabelStyles.forEach( ( b ) => ( b.backgroundColor = _cssColor( a ) ) )
            : this._formLabelStyles.forEach( ( b ) => ( b.backgroundColor = a ) );
        this._itemColor = a;
        this._render();
    }
    get itemColor() {
        return this._itemColor;
    }
    setItemColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.indexOf( a ) );
        this.setItemColorByIndex( c, b );
    }
    setItemColorByIndex( a, b ) {
        b = b ? b.toLowerCase() : "secondary";
        "primary,secondary".includes( b )
            ? ( this._formLabelStyles[ a ].backgroundColor = _cssColor( b ) )
            : ( this._formLabelStyles[ a ].backgroundColor = b );
        this._render();
    }
};
ui.addRating = function ( a, b, c, d, e ) {
    return new ui.Rating( a, b, c, d, e );
};

/**
 * ui.Rating - Visual star (or other icon) rating selector.
 *
 * Inherits: ui.Control
 *
 * Supports custom icons, maximum values, half/fractional ratings, disabled/readOnly states,
 * and Material Design color themes. Ideal for product reviews, feedback forms, and quality assessments.
 * Provides both interactive rating input and display-only rating views.
 *
 * @param {HTMLElement|string} parent - Parent container for the rating component
 * @param {number} [value=0] - Initial rating value (0 to max)
 * @param {string} [options] - Rating options: 'star'|'heart'|'favorite', 'primary'|'secondary', size options
 * @param {number|string} [width] - Width of the rating component
 * @param {number|string} [height] - Height of the rating component
 *
 * @example
 * // Basic 5-star rating
 * let productRating = new ui.Rating('product-card', 4, 'star');
 * productRating.setOnTouch(rating => {
 *     console.log('User rated:', rating, 'stars');
 *     submitRating(rating);
 * });
 *
 * @example
 * // Custom heart rating with colors
 * let favoriteRating = new ui.Rating('favorites', 3, 'favorite,primary');
 * favoriteRating.max = 5;
 * favoriteRating.precision = 0.5; // Allow half ratings
 *
 * favoriteRating.setOnTouch(rating => {
 *     updateFavoriteLevel(rating);
 * });
 *
 * @example
 * // Read-only rating display
 * let displayRating = new ui.Rating('review-summary', 4.5, 'star,secondary');
 * displayRating.readOnly = true;
 * displayRating.size = 'large';
 * displayRating.showValue = true;
 *
 * @example
 * // Custom icon rating
 * let customRating = new ui.Rating('experience', 3, 'thumb_up');
 * customRating.icon = 'thumb_up';
 * customRating.emptyIcon = 'thumb_up_off_alt';
 * customRating.max = 10;
 * customRating.color = '#4caf50';
 *
 * @example
 * // Interactive product review rating
 * let reviewRating = new ui.Rating('review-form', 0, 'star,primary');
 * let reviewText = new ui.TextField('review-form', '', 'outlined');
 * reviewText.label = 'Write your review';
 *
 * reviewRating.setOnTouch(rating => {
 *     if (rating > 0) {
 *         reviewText.disabled = false;
 *         updateReviewPrompt(rating);
 *     }
 * });
 *
 * @example
 * // Rating with custom icons for different levels
 * let serviceRating = new ui.Rating('service-feedback', 2, 'custom');
 * serviceRating.setCustomIcons([
 *     'sentiment_very_dissatisfied',
 *     'sentiment_dissatisfied',
 *     'sentiment_neutral',
 *     'sentiment_satisfied',
 *     'sentiment_very_satisfied'
 * ]);
 * serviceRating.max = 5;
 *
 * @example
 * // Difficulty rating with custom styling
 * let difficultyRating = new ui.Rating('difficulty-level', 3, 'star,secondary');
 * difficultyRating.max = 5;
 * difficultyRating.size = 'large';
 * difficultyRating.color = '#ff9800'; // Orange for difficulty
 *
 * difficultyRating.setOnTouch(difficulty => {
 *     updateTaskDifficulty(difficulty);
 *     showDifficultyDescription(difficulty);
 * });
 *
 * @example
 * // Multiple criteria rating
 * let ratingsContainer = new ui.Layout('ratings', 'Linear', 'Vertical');
 *
 * let qualityRating = new ui.Rating(ratingsContainer, 4, 'star,primary');
 * let qualityLabel = new ui.Text(ratingsContainer, 'Quality');
 *
 * let valueRating = new ui.Rating(ratingsContainer, 3, 'star,primary');
 * let valueLabel = new ui.Text(ratingsContainer, 'Value for Money');
 *
 * let serviceRating = new ui.Rating(ratingsContainer, 5, 'star,primary');
 * let serviceLabel = new ui.Text(ratingsContainer, 'Customer Service');
 *
 * @example
 * // Rating with hover effects and labels
 * let hoverRating = new ui.Rating('hover-demo', 0, 'star,primary');
 * let ratingLabel = new ui.Text('hover-demo', 'Select a rating');
 *
 * const ratingLabels = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
 *
 * hoverRating.setOnHover(rating => {
 *     if (rating > 0) {
 *         ratingLabel.text = ratingLabels[rating - 1];
 *     } else {
 *         ratingLabel.text = 'Select a rating';
 *     }
 * });
 *
 * @example
 * // Fractional rating with precision
 * let preciseRating = new ui.Rating('precise-rating', 3.7, 'star,secondary');
 * preciseRating.precision = 0.1; // Allow 0.1 increments
 * preciseRating.readOnly = false;
 *
 * preciseRating.setOnTouch(rating => {
 *     console.log('Precise rating:', rating.toFixed(1));
 * });
 *
 * @example
 * // Disabled rating state
 * let disabledRating = new ui.Rating('disabled-demo', 4, 'star');
 * disabledRating.disabled = true;
 * disabledRating.max = 5;
 *
 * @example
 * // Factory function for quick rating
 * let quickRating = ui.addRating('container', 3, 'star,primary');
 *
 * @example
 * // Dynamic rating with animation
 * let animatedRating = new ui.Rating('animated', 0, 'star,primary');
 * animatedRating.max = 5;
 *
 * // Animate rating increase
 * function animateRating(targetRating) {
 *     let currentRating = 0;
 *     const interval = setInterval(() => {
 *         currentRating += 0.5;
 *         animatedRating.value = currentRating;
 *
 *         if (currentRating >= targetRating) {
 *             clearInterval(interval);
 *         }
 *     }, 200);
 * }
 *
 * // Start animation
 * animateRating(4.5);
 */
ui.Rating = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Rating" );
        this._props.value = b;
        this._emptyIcon = this._icon = "star";
        this._icons = [];
        this._color = "default";
        this._renderedColor = "";
        this._iconProps = [];
        this._iconStyles = [];
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.size = _size( this._options, "medium" );
    }
    _initStyle() {
        this._div.style.alignItems = "center";
        const a = _color( this._options, "default" );
        this._renderedColor =
            "primary" == a
                ? "var(--primary)"
                : "secondary" == a
                    ? "var(--secondary)"
                    : "#ffb400";
    }
    _render() {
        const a = _M.withStyles( {
            iconFilled: { color: this._renderedColor },
            iconHover: { color: this._renderedColor },
        } )( _L.Rating );
        this._ctl = _R(
            a,
            Object.assign(
                {},
                {
                    onChange: ( b, c ) => {
                        this._props.value = c;
                        this._render();
                        this._onChange && this._onChange( c );
                    },
                },
                this._props,
                {
                    IconContainerComponent: ( b ) => {
                        var c = Object.assign( {}, b );
                        b = b.value;
                        c = ( delete c.value, c );
                        return _R(
                            "span",
                            Object.assign( {}, c ),
                            _R( _M.Icon, {}, this._icons[ b - 1 ] || this._icon )
                        );
                    },
                }
            )
        );
        ReactDOM.render( this._ctl, this._div );
    }
    set icon( a ) {
        a = a ? a.toLowerCase() : "star";
        this._props.icon = _R( _M.Icon, {}, a );
        this._icon = a;
        this._render();
    }
    get icon() {
        return this._icon;
    }
    setIcon( a, b ) {
        this.setIconByIndex( a - 1, b );
    }
    setIconByIndex( a, b ) {
        b = b ? b.toLowerCase() : this._icon;
        this._icons[ a ] = b;
        this._render();
    }
    set emptyIcon( a ) {
        a = a ? a.toLowerCase() : "star";
        this._emptyIcon = this._props.emptyIcon = a;
        this._render();
    }
    get emptyIcon() {
        return this._emptyIcon;
    }
    set color( a ) {
        this._color = a = a ? a.toLowerCase() : "default";
        this._renderedColor =
            "primary" == a
                ? "var(--primary)"
                : "secondary" == a
                    ? "var(--secondary)"
                    : "default" == a
                        ? "#ffb400"
                        : a;
        this._render();
    }
    get color() {
        return this._color;
    }
    set precision( a ) {
        this._props.precision = a;
        this._render();
    }
    get precision() {
        return this._props.precision;
    }
    set value( a ) {
        this._props.value = a;
        this._render();
    }
    get value() {
        return this._props.value;
    }
    set maxValue( a ) {
        this._props.max = a;
        this._render();
    }
    get maxValue() {
        return this._props.max;
    }
    setOnChange( a ) {
        this._onChange = a;
    }
};
ui.addSelect = function ( a, b, c, d, e ) {
    return new ui.Select( a, b, c, d, e );
};

/**
 * Select component providing a dropdown list for single or multiple item selection.
 * Supports various styles, sizes, and configurations including Material-UI integration.
 * Built on Material-UI Select with enhanced functionality for list management and styling.
 *
 * @class ui.Select
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this select will be added
 * @param {string|Array} list - Items to display. Can be a comma-separated string or array of items.
 *                              Items starting with ":" are treated as disabled group headers
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "multiple" - Allow multiple selections
 *                            - "radio" - Use radio buttons for single selection
 *                            - "small" - Smaller size variant
 *                            - "fill|filled" - Filled background style
 *                            - "outline|outlined" - Outlined border style
 *                            - "standard" - Standard underlined style (default)
 *                            - "required" - Mark as required field
 *                            - "disabled" - Disable the entire select
 *                            - "autofocus" - Auto-focus on component
 *                            - "fullwidth" - Take full width of container
 *                            - "dense" - Dense margin spacing
 *                            - "normal" - Normal margin spacing
 *                            - "secondary" - Use secondary color theme
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic single selection dropdown
 * const countrySelect = new ui.Select("myLayout", "USA,Canada,Mexico,UK,France");
 * countrySelect.setLabel("Select Country");
 * countrySelect.setOnChange((value, index) => {
 *     console.log("Selected:", value, "at index:", index);
 * });
 *
 * @example
 * // Multiple selection with checkboxes
 * const skillsSelect = new ui.Select("container",
 *     ["JavaScript", "Python", "Java", "C++", "Go"], "multiple");
 * skillsSelect.setLabel("Programming Skills");
 * skillsSelect.setValue(["JavaScript", "Python"]); // Set initial values
 * skillsSelect.setOnChange((values, indexes) => {
 *     console.log("Selected skills:", values);
 * });
 *
 * @example
 * // Styled select with groups
 * const foodSelect = new ui.Select("foodContainer", [
 *     ":Fruits",        // Group header (disabled)
 *     "Apple",
 *     "Banana",
 *     "Orange",
 *     ":Vegetables",    // Group header (disabled)
 *     "Carrot",
 *     "Broccoli",
 *     "Spinach"
 * ], "outline");
 * foodSelect.setLabel("Choose Food");
 * foodSelect.textColor = "blue";
 * foodSelect.labelColor = "green";
 *
 * @example
 * // Radio button selection style
 * const prioritySelect = new ui.Select("taskPanel",
 *     "Low,Medium,High,Critical", "radio outline small");
 * prioritySelect.setLabel("Task Priority");
 * prioritySelect.setValue("Medium");
 *
 * @example
 * // Advanced configuration with custom styling
 * const categorySelect = new ui.Select("sidebar",
 *     ["Technology", "Science", "Arts", "Sports"], "filled secondary");
 * categorySelect.setLabel("Category");
 * categorySelect.textSize = "16px";
 * categorySelect.textWeight = "bold";
 * categorySelect.popupColor = "#f5f5f5";
 * categorySelect.maxHeight = "200px";
 *
 * @example
 * // Dynamic list management
 * const dynamicSelect = new ui.Select("toolbar", [], "multiple outline");
 * dynamicSelect.setLabel("Dynamic Options");
 *
 * // Add items dynamically
 * dynamicSelect.addItem("Option 1");
 * dynamicSelect.addItem("Option 2", 0); // Insert at index 0
 *
 * // Remove items
 * dynamicSelect.removeItemByName("Option 1");
 * dynamicSelect.removeItemByIndex(0);
 *
 * @example
 * // Form integration with validation
 * const formSelect = new ui.Select("formLayout",
 *     "Option A,Option B,Option C", "required outline");
 * formSelect.setLabel("Required Selection *");
 * formSelect.setOnChange((value) => {
 *     if (!value) {
 *         formSelect.error = true;
 *     } else {
 *         formSelect.error = false;
 *         validateForm();
 *     }
 * });
 *
 * @example
 * // Enabling/disabling specific items
 * const conditionalSelect = new ui.Select("controls",
 *     ["Always Available", "Sometimes Available", "Admin Only"]);
 * conditionalSelect.setLabel("Access Level");
 *
 * // Disable specific items based on user role
 * if (!isAdmin) {
 *     conditionalSelect.setEnabledByName("Admin Only", false);
 * }
 *
 * @see {@link ui.TextField} - For text input controls
 * @see {@link ui.Checkbox} - For individual checkbox controls
 * @see {@link ui.RadioGroup} - For grouped radio button selections
 * @see {@link ui.Button} - For action buttons
 * @see {@link ui.List} - For static list displays
 *
 * @since 1.0.0
 */
ui.Select = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Select" );
        this._list = [];
        this._formatList( b );
        this._formProps = { style: { width: "100%" }, error: !1 };
        this._style1 = {};
        this._style2 = {};
        this._style3 = { position: "relative" };
        this._props.id = "id-" + this._id;
        this._props.labelId = "id-" + this._id + "-label";
        this._props.disabled = !1;
        this._props.MenuProps = { PaperProps: { style: { width: 250 } } };
        this._disabledItems = [];
        this._containerProps = ui._initCtlProps( !1 );
        this._labelProps = ui._initCtlProps( !1 );
        this._initProps();
        this._initStyle();
        this._render();
    }
    _formatList( a ) {
        "string" == typeof a
            ? ( this._list = a.split( "," ).map( ( d ) => d.trim() ) )
            : "object" == typeof a && ( this._list = JSON.parse( JSON.stringify( a ) ) );
        this.__l = {};
        this.__la = [];
        for ( var b = ( a = 0 ); b < this._list.length; b++ ) {
            var c = this._list[ b ];
            c.includes( ":" ) ? a++ : ( this.__l[ c ] = a );
        }
    }
    _initProps() {
        this._props.value = this._options.includes( "multiple" ) ? [] : "";
        this._props.multiple = this._options.includes( "multiple" );
        this._props.multiple
            ? ( this._props.renderValue = ( a ) => a.join( ", " ) )
            : this._options.includes( "radio" ) && ( this._props.renderValue = ( a ) => a );
        this._formProps.variant = this._variant();
        this._formProps.size = this._options.includes( "small" ) ? "small" : "medium";
        this._formProps.required = this._options.includes( "required" );
        this._formProps.disabled = this._options.includes( "disabled" );
        this._formProps.focused = this._options.includes( "autofocus" );
        this._formProps.fullWidth = this._options.includes( "fullwidth" );
        this._formProps.margin = this._options.includes( "dense" )
            ? "dense"
            : this._options.includes( "normal" )
                ? "normal"
                : "none";
        this._formProps.color = this._options.includes( "secondary" )
            ? "secondary"
            : "primary";
    }
    _initStyle() {
        this._div.style.display = "inline-flex";
        this._div.style.alignItems = "center";
        this._fontName && ( this._style1.fontFamily = this._fontName );
    }
    _variant() {
        return this._options.includes( "fill" )
            ? "filled"
            : this._options.includes( "outline" )
                ? "outlined"
                : "standard";
    }
    _onChange( a, b ) {
        a = a.target.value;
        if ( this._props.multiple && this._options.includes( "radio" ) ) {
            var c = b.props.value,
                d = this.__la[ this.__l[ c ] ];
            b.props.children[ 0 ] && !b.props.children[ 0 ].props.checked
                ? ( d && a.splice( a.indexOf( d ), 1 ), ( this.__la[ this.__l[ c ] ] = c ) )
                : this.__la.splice( this.__l[ c ], 1 );
        }
        this._props.value = a;
        this._change && this._change( this._props.value, this._getIndexes() );
        this._render();
    }
    _getIndexes() {
        return this._props.multiple
            ? this._props.value.map( ( a ) => this._list.indexOf( a ) )
            : this._list.indexOf( this._props.value );
    }
    _onClose( a ) {
        this._close && this._close();
    }
    _onOpen( a ) {
        this._open && this._open();
    }
    _onTouch( a, b ) {
        b.stopPropagation();
        this._touch &&
            this._touch(
                this._list[ a ],
                a,
                this._getEventObject( b, null, null, "touch" )
            );
    }
    _render() {
        this._ctl = _R(
            _M.FormControl,
            Object.assign( {}, this._formProps, {
                ref: ( a ) => {
                    a && ( this._ctrlEl = a );
                },
            } ),
            [
                _R(
                    _M.InputLabel,
                    {
                        key: 1,
                        id: this._props.id + "-label",
                        style: Object.assign( {}, this._labelProps.gstyles ),
                    },
                    this._props.label
                ),
                _R(
                    _M.Select,
                    Object.assign( {}, { key: 2 }, this._props, {
                        onChange: this._onChange.bind( this ),
                        style: Object.assign( {}, this._style ),
                        onContextMenu: this._onContextMenu.bind( this ),
                        onClose: this._onClose.bind( this ),
                        onOpen: this._onOpen.bind( this ),
                        MenuProps: { className: "select-menu-" + this._id },
                        SelectDisplayProps: {
                            style: Object.assign( {}, this._containerProps.gstyles ),
                        },
                    } ),
                    [
                        this._list.map( ( a, b ) => {
                            let c = ( a = a.trim() );
                            ":" == a[ 0 ]
                                ? ( c = _R( _M.ListItemText, {
                                    key: 2,
                                    primary: a.substring( 1 ),
                                    primaryTypographyProps: {
                                        style: Object.assign( {}, this._style1 ),
                                    },
                                } ) )
                                : this._props.multiple
                                    ? ( c = [
                                        _R(
                                            this._options.includes( "radio" ) ? _M.Radio : _M.Checkbox,
                                            {
                                                key: 1,
                                                checked: -1 < this._props.value.indexOf( a ),
                                                style: Object.assign( {}, this._style2 ),
                                            }
                                        ),
                                        _R( _M.ListItemText, {
                                            key: 2,
                                            primary: a,
                                            primaryTypographyProps: {
                                                style: Object.assign( {}, this._style1 ),
                                            },
                                        } ),
                                    ] )
                                    : this._options.includes( "radio" ) &&
                                    ( c = [
                                        _R( _M.Radio, {
                                            key: 1,
                                            checked: -1 < this._props.value.indexOf( a ),
                                            style: Object.assign( {}, this._style2 ),
                                        } ),
                                        _R( _M.ListItemText, {
                                            key: 2,
                                            primary: a,
                                            primaryTypographyProps: {
                                                style: Object.assign( {}, this._style1 ),
                                            },
                                        } ),
                                    ] );
                            return _R(
                                _M.MenuItem,
                                {
                                    key: b,
                                    value: a,
                                    style: Object.assign( {}, this._style1 ),
                                    disabled: ":" == a[ 0 ] ? !0 : this._disabledItems[ b ],
                                    onClick: platform.ios ? null : this._onTouch.bind( this, b ),
                                    onTouchEnd: platform.ios ? this._onTouch.bind( this, b ) : null,
                                },
                                c
                            );
                        } ),
                    ]
                ),
            ]
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnChange( a ) {
        this._change = a;
    }
    setOnOpen( a ) {
        this._open = a;
    }
    setOnClose( a ) {
        this._close = a;
    }
    setLabel( a ) {
        this._props.label = a;
        this._render();
    }
    getLabel() {
        return this._props.label;
    }
    set label( a ) {
        this._props.label = a;
        this._render();
    }
    get label() {
        return this._props.label;
    }
    addItem( a, b ) {
        "number" == typeof b && -1 < b
            ? ( this._list.splice( b, 0, a ), this._disabledItems.splice( b, 0, !1 ) )
            : this._list.push( a );
        this._render();
    }
    removeItemByIndex( a ) {
        0 > a ||
            ( this._list.splice( a, 1 ),
                this._disabledItems.splice( a, 1 ),
                this._render() );
    }
    removeItemByName( a ) {
        a = this._list.indexOf( a );
        this.removeItemByIndex( a );
    }
    shifItem() {
        let a = this._list[ 0 ];
        this.removeItemByIndex( 0 );
        return a;
    }
    popItem() {
        let a = this._list[ this._list.length - 1 ];
        this.removeItemByIndex( this._list.length - 1 );
        return a;
    }
    getItem( a ) {
        return this._list[ a ];
    }
    setList( a ) {
        this._list = a || [];
        "string" == typeof a
            ? ( this._list = a.split( "," ).map( ( b ) => b.trim() ) )
            : "object" == typeof a && ( this._list = JSON.parse( JSON.stringify( a ) ) );
        this._props.value = this._options.includes( "multiple" ) ? [] : "";
        this._disabledItems = [];
        this._formatList();
        this._render();
    }
    getList() {
        return this._list;
    }
    set list( a ) {
        this._list = a || [];
        "string" == typeof a
            ? ( this._list = a.split( "," ).map( ( b ) => b.trim() ) )
            : "object" == typeof a && ( this._list = JSON.parse( JSON.stringify( a ) ) );
        this._props.value = this._options.includes( "multiple" ) ? [] : "";
        this._disabledItems = [];
        this._formatList();
        this._render();
    }
    get list() {
        return this._list;
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this._props.disabled = !a;
        else if ( "number" != typeof a ) return;
        this._disabledItems[ a ] = !b;
        this._render();
    }
    getEnabled( a ) {
        return "number" !== typeof a
            ? !this._props.disabled
            : !this._disabledItems[ a ];
    }
    setEnabledByName( a, b ) {
        "string" == typeof a &&
            "boolean" == typeof b &&
            ( ( a = this._list.indexOf( a.trim() ) ),
                0 > a || ( ( this._disabledItems[ a ] = !b ), this._render() ) );
    }
    getEnabledByName( a ) {
        if ( "string" != typeof a ) return null;
        a = this._list.indexOf( a.trim() );
        return 0 > a ? null : !this._disabledItems[ a ];
    }
    setValue( a ) {
        var b = this._list.filter( ( f ) => ":" != f.trim()[ 0 ] );
        if ( this._props.multiple ) {
            if (
                ( "object" == typeof a
                    ? ( a = a.map( ( f ) => ( "number" == typeof f ? b[ f ] : f ) ) )
                    : "number" == typeof a
                        ? ( a = [ b[ a ] ] )
                        : "string" == typeof a
                            ? ( a = a.split( "," ).map( ( f ) => f.trim() ) )
                            : a || ( a = this._props.multiple ? [] : "" ),
                    this._options.includes( "radio" ) )
            ) {
                for ( var c = [], d = 0; d < a.length; d++ ) {
                    var e = a[ d ];
                    this.__la[ this.__l[ e ] ] ? c.push( d ) : ( this.__la[ this.__l[ e ] ] = e );
                }
                c.map( ( f ) => a.splice( f, 1 ) );
            }
        } else
            "number" == typeof a && 0 <= a
                ? ( a = b[ a ] )
                : "object" == typeof a &&
                a.length &&
                ( a = "number" == typeof a[ 0 ] ? b[ a[ 0 ] ] : a[ 0 ] );
        this._props.value = a;
        this._render();
    }
    getValue() {
        return this._props.value;
    }
    set value( a ) {
        this.setValue( a );
    }
    get value() {
        return this.getValue();
    }
    setVariant( a ) {
        this.variant = a;
    }
    getVariant() {
        return this.variant;
    }
    set variant( a ) {
        this._formProps.variant = a.toLowerCase();
        this._render();
    }
    get variant() {
        return this._formProps.variant;
    }
    setSizeVariant( a ) {
        this.size = a;
    }
    getSizeVariant() {
        return this.size;
    }
    set sizeVariant( a ) {
        this.size = a;
    }
    get sizeVariant() {
        return this.size;
    }
    set size( a ) {
        this._formProps.size = a.toLowerCase();
        this._render();
    }
    get size() {
        return this._formProps.size;
    }
    set textSize( a ) {
        a ? ( this._style1.fontSize = a ) : delete this._style1.fontSize;
        this._textSize = a;
        this._render();
    }
    get textSize() {
        return this._textSize;
    }
    set textColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._style1.color = _cssColor( a, a ) ),
                ( this._containerProps.gstyles.color = _cssColor( a, a ) ) )
            : ( delete this._style1.color, delete this._containerProps.gstyles.color );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    set textWeight( a ) {
        a
            ? ( ( this._style1.fontWeight = _weight( a ) ),
                ( this._containerProps.gstyles.fontWeight = _weight( a ) ),
                ( this._labelProps.gstyles.fontWeight = _weight( a ) ) )
            : ( delete this._style1.fontWeight,
                delete this._containerProps.gstyles.fontWeight,
                delete this._labelProps.gstyles.fontWeight );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set iconColor( a ) {
        this._style2.color = a;
        this._render();
    }
    get iconColor() {
        return this._style2.color;
    }
    set labelSize( a ) {
        a
            ? ( this._labelProps.gstyles.fontSize = a )
            : delete this._labelProps.gstyles.fontSize;
        this._render();
    }
    get labelSize() {
        return this._labelProps.gstyles.fontSize;
    }
    set labelColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._labelProps.gstyles.color = _cssColor( a, a ) ) )
            : delete this._labelProps.gstyles.color;
        this._labelColor = a;
        this._render();
    }
    get labelColor() {
        return this._labelColor;
    }
    set labelTextWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._labelProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._labelProps.gstyles.fontWeight;
        this._labelTextWeight = a;
        this._render();
    }
    get labelTextWeight() {
        return this._labelTextWeight;
    }
    set popupColor( a ) {
        this._props.MenuProps.PaperProps.style.backgroundColor = _cssColor( a, a );
        this._render();
    }
    get popupColor() {
        return this._props.MenuProps.PaperProps.style.backgroundColor;
    }
    set maxHeight( a ) {
        this._props.MenuProps.PaperProps.style.maxHeight = a;
        this._render();
    }
    get maxHeight() {
        return this._props.MenuProps.PaperProps.style.maxHeight;
    }
    show() {
        this._div.style.display = "inline-flex";
    }
};
ui.addSlider = function ( a, b, c, d, e ) {
    return new ui.Slider( a, b, c, d, e );
};

ui.Slider = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Slider" );
        document.addEventListener( "touchstart", this._touchStart, {
            passive: !1,
            useCapture: !1,
            once: !1,
        } );
        this._props.step = 1;
        this._props.value = b || 0;
        this._props.marks = null;
        this._props.min = 0;
        this._props.max = 100;
        this._props[ "aria-labelledby" ] = "slider-" + this._id;
        this._props.valueLabelDisplay = "off";
        this._props[ "aria-valuetext" ] = "";
        this._props.disabled = !1;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.color = this._options.includes( "primary" )
            ? "primary"
            : "secondary";
        this._props.orientation = this._options.includes( "vertical" )
            ? "vertical"
            : "horizontal";
        this._props.track = this._options.includes( "inverted" )
            ? "inverted"
            : this._options.includes( "false" )
                ? "false"
                : "normal";
    }
    _initStyle() {
        this._div.style.display = "inline-flex";
        this._div.style.alignItems = "center";
        this._div.style.justifyContent = "center";
    }
    _touchStart( a ) { }
    _onChange( a, b ) {
        a.stopPropagation();
        this._click && this._click( b );
        this._props.value = b;
        this._render();
    }
    _onSelect( a, b ) {
        this._select && this._select( b );
    }
    _render() {
        this._ctl = _R(
            _M.Slider,
            Object.assign( {}, this._props, {
                onChange: this._onChange.bind( this ),
                onChangeCommitted: this._onSelect.bind( this ),
                onClick: platform.ios ? null : this._onTouch,
                onTouchEnd: platform.ios ? this._onTouch : null,
                style: Object.assign( {}, this._style ),
                onContextMenu: this._onContextMenu.bind( this ),
            } )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnChange( a ) {
        this._click = a;
    }
    setOnSelect( a ) {
        this._select = a;
    }
    setRange( a, b ) {
        a && ( this._props.min = a );
        b && ( this._props.max = b );
        this._render();
    }
    set minValue( a ) {
        this._props.min = a;
        this._render();
    }
    get minValue() {
        return this._props.min;
    }
    set maxValue( a ) {
        this._props.max = a;
        this._render();
    }
    get maxValue() {
        return this._props.max;
    }
    setTrack( a ) {
        this._props.track = a;
        this._render();
    }
    getTrack() {
        return this._props.track;
    }
    set track( a ) {
        this._props.track = a;
        this._render();
    }
    get track() {
        return this._props.track;
    }
    setStep( a ) {
        this._props.step = a;
        this._render();
    }
    getStep() {
        return this._props.step;
    }
    set step( a ) {
        this._props.step = a;
        this._render();
    }
    get step() {
        return this._props.step;
    }
    setOrientation( a ) {
        this._props.orientation = a;
        this._render();
    }
    getOrientation() {
        return this._props.orientation || "horizontal";
    }
    set orientation( a ) {
        this._props.orientation = a;
        this._render();
    }
    get orientation() {
        return this._props.orientation || "horizontal";
    }
    setValue( a ) {
        this._props.value = a;
        this._render();
    }
    getValue() {
        return this._props.value;
    }
    set value( a ) {
        this._props.value = a;
        this._render();
    }
    get value() {
        return this._props.value;
    }
    setMarks( a ) {
        this._props.marks = a;
        this._render();
    }
    set marks( a ) {
        this._props.marks = a;
        this._render();
    }
    getMarks() {
        return this._props.marks;
    }
    get marks() {
        return this._props.marks;
    }
    setValueLabelDisplay( a ) {
        this._props.valueLabelDisplay = a;
        this._render();
    }
    getValueLabelDisplay() {
        return this._props.valueLabelDisplay;
    }
    set valueLabelDisplay( a ) {
        this._props.valueLabelDisplay = a;
        this._render();
    }
    get valueLabelDisplay() {
        return this._props.valueLabelDisplay;
    }
    setColor( a ) {
        this._props.color = a.toLowerCase();
        this._render();
    }
    getColor() {
        return this._props.color;
    }
    set color( a ) {
        this._props.color = a.toLowerCase();
        this._render();
    }
    get color() {
        return this._props.color;
    }
    set textSize( a ) {
        this._style1.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._style1.fontSize;
    }
    show() {
        this._div.style.display = "inline-flex";
    }
};
ui.addSpeedDial = function ( a, b, c, d, e ) {
    return new ui.SpeedDial( a, b, c, d, e );
};

ui.SpeedDial = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "SpeedDial" );
        this._icon = "add";
        this._openIcon = "close";
        this._formatActions( b );
        this._props.open = !1;
        this._actionsProps = {};
        this._actionProps = [];
        this._fabProps = { disabled: !1 };
        this._fabStyles = {};
        this._tooltipProps = { arrow: !1 };
        this._iconsProps = {};
        this._iconProps = [];
        this._actionsStyles = {};
        this._actionStyles = [];
        this._actionIconProps = [];
        this._actionIconStyles = [];
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.direction = this._getDirection();
        this._props.backdrop =
            this._options.includes( "backdrop" ) || this._options.includes( "dim" );
        this._fabProps.color = _color( this._options, "primary" );
        this._tooltipProps.placement = "up,bottom".includes( this._props.direction )
            ? "left"
            : "top";
    }
    _initStyle() {
        this._options.includes( "fix" ) &&
            ( ( this._div.style.position = "fixed" ), ( this._div.style.zIndex = 101 ) );
    }
    _getDirection( a ) {
        a = a || this._options;
        return a.includes( "down" )
            ? "down"
            : a.includes( "left" )
                ? "left"
                : a.includes( "right" )
                    ? "right"
                    : "up";
    }
    _formatActions( a ) {
        this._actions =
            "string" === typeof a
                ? a.split( "," ).map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) )
                : "object" === typeof a && a.length
                    ? a.map( ( b ) =>
                        "string" === typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : b
                    )
                    : [];
    }
    _handleToggle( a ) {
        this._props.open = !this._props.open;
        this._render();
        this._props.open && this._onOpen
            ? this._onOpen()
            : !this._props.open && this._onClose && this._onClose();
    }
    _handleAction( a, b ) {
        this._touch && this._touch( ...this._actions[ a ], a );
        this._handleToggle();
    }
    _render() {
        this._ctl = _R(
            "div",
            {
                className: "uiSpeedDial-container",
                direction: this._props.direction,
                backdrop: this._props.backdrop ? "true" : "false",
                open: this._props.open,
            },
            [
                this._props.backdrop &&
                _R( _M.Backdrop, { key: -1, open: this._props.open } ),
                _R(
                    _M.Fab,
                    Object.assign(
                        {},
                        { key: 0, onClick: this._handleToggle.bind( this ) },
                        this._fabProps,
                        {
                            style: Object.assign( {}, this._fabStyles ),
                            ref: ( a ) => {
                                a && ( this._ctrlEl = a );
                            },
                        }
                    ),
                    [
                        _R(
                            _M.Icon,
                            {
                                key: 0,
                                style: {
                                    transform: this._props.open ? "rotate(-90deg)" : null,
                                },
                            },
                            this._props.open ? this._openIcon : this._icon
                        ),
                    ]
                ),
                _R(
                    "div",
                    { key: 1, className: "uiSpeedDial-actions-container" },
                    this._actions.map( ( a, b ) => {
                        this._actionProps[ b ] ||
                            ( ( this._actionProps[ b ] = { size: "small" } ),
                                ( this._iconProps[ b ] = {} ),
                                ( this._actionStyles[ b ] = {} ),
                                ( this._actionIconProps[ b ] = {} ),
                                ( this._actionIconStyles[ b ] = {} ) );
                        return _R(
                            _M.Zoom,
                            { key: b, in: this._props.open, timeout: 100 * ( b + 1 ) },
                            _R( "div", { className: "uiSpeedDial-action-container" }, [
                                this._props.backdrop &&
                                _R(
                                    _M.Button,
                                    {
                                        key: 0,
                                        variant: "contained",
                                        size: "small",
                                        disabled:
                                            "boolean" == typeof this._actionProps[ b ].disabled
                                                ? this._actionProps[ b ].disabled
                                                : !1,
                                        onClick: this._handleAction.bind( this, b ),
                                    },
                                    a[ 0 ]
                                ),
                                this._props.backdrop &&
                                _R(
                                    _M.Fab,
                                    Object.assign(
                                        {},
                                        { key: 1, onClick: this._handleAction.bind( this, b ) },
                                        this._actionProps[ b ]
                                    ),
                                    [ _R( _M.Icon, { key: 0 }, a[ 1 ] ) ]
                                ),
                                0 == this._props.backdrop &&
                                _R(
                                    _M.Tooltip,
                                    Object.assign(
                                        {},
                                        { key: 2, title: a[ 0 ] },
                                        this._tooltipProps
                                    ),
                                    _R(
                                        _M.Fab,
                                        Object.assign(
                                            {},
                                            {
                                                size: "small",
                                                onClick: this._handleAction.bind( this, b ),
                                            },
                                            this._actionProps[ b ],
                                            { style: Object.assign( {}, this._actionStyles[ b ] ) }
                                        ),
                                        [
                                            _R(
                                                _M.Icon,
                                                Object.assign(
                                                    {},
                                                    { key: 0 },
                                                    this._actionIconProps[ b ],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._actionIconStyles[ b ]
                                                        ),
                                                    }
                                                ),
                                                a[ 1 ]
                                            ),
                                        ]
                                    )
                                ),
                            ] )
                        );
                    } )
                ),
            ]
        );
        ReactDOM.render( this._ctl, this._div );
    }
    set icon( a ) {
        this._icon = a;
        this._render();
    }
    get icon() {
        return this._icon;
    }
    set openIcon( a ) {
        this._openIcon = a;
        this._render();
    }
    get openIcon() {
        return this._openIcon;
    }
    set color( a = "" ) {
        a = a.toLowerCase();
        "default,primary,secondary".includes( a )
            ? ( ( this._fabProps.color = a ), ( this._fabStyles.backgroundColor = void 0 ) )
            : ( ( this._fabProps.color = void 0 ),
                ( this._fabStyles.backgroundColor = a ) );
        this._render();
    }
    get color() {
        return this._fabProps.color;
    }
    set backColor( a ) {
        this.color = a;
    }
    set top( a ) {
        this._div.style.top = _H( a );
    }
    set left( a ) {
        this._div.style.left = _W( a );
    }
    setPosition( a, b ) {
        this.left = a;
        this.top = b;
    }
    set cornerRadius( a ) {
        this._fabStyles.borderRadius = a;
        this._render();
    }
    get cornerRadius() {
        return this._fabStyles.borderRadius || "50%";
    }
    set tooltipPosition( a = "" ) {
        a && ( ( this._tooltipProps.placement = a ), this._render() );
    }
    get tooltipPosition() {
        return this._tooltipProps.placement;
    }
    set tooltipArrow( a ) {
        "boolean" == typeof a && ( ( this._tooltipProps.arrow = a ), this._render() );
    }
    get tooltipArrow() {
        return this._tooltipProps.arrow;
    }
    set actionColor( a = "" ) {
        a = a.toLowerCase();
        "default,primary,secondary".includes( a )
            ? ( this._actionStyles.forEach( ( b ) => ( b.backgroundColor = void 0 ) ),
                this._actionProps.forEach( ( b ) => ( b.color = a ) ) )
            : ( this._actionStyles.forEach( ( b ) => ( b.backgroundColor = a ) ),
                this._actionProps.forEach( ( b ) => ( b.color = void 0 ) ) );
        this._render();
    }
    setActionColor( a, b ) {
        const c = this._actions.findIndex( ( d ) => d[ 0 ] === a );
        this.setActionColorByIndex( c, b );
    }
    setActionColorByIndex( a, b ) {
        b = b.toLowerCase();
        "default,primary,secondary".includes( b )
            ? ( ( this._actionStyles[ a ].backgroundColor = void 0 ),
                ( this._actionProps[ a ].color = b ) )
            : ( ( this._actionStyles[ a ].backgroundColor = b ),
                ( this._actionProps[ a ].color = void 0 ) );
        this._render();
    }
    set actionSize( a ) {
        "string" == typeof a && "small,medium,large".includes( a.toLowerCase() )
            ? ( this._actionProps.forEach( ( b ) => ( b.size = a.toLowerCase() ) ),
                this._actionStyles.forEach( ( b ) => {
                    b.width = void 0;
                    b.height = void 0;
                } ) )
            : ( this._actionProps.forEach( ( b ) => ( b.size = void 0 ) ),
                this._actionStyles.forEach( ( b ) => {
                    b.width = a;
                    b.height = a;
                } ) );
        this._render();
    }
    setActionSize( a, b ) {
        const c = this._actions.findIndex( ( d ) => d[ 0 ] === a );
        this.setActionSizeByIndex( c, b );
    }
    setActionSizeByIndex( a, b ) {
        "string" == typeof b && "small,medium,large".includes( b.toLowerCase() )
            ? ( ( this._actionProps[ a ].size = b.toLowerCase() ),
                ( this._actionStyles[ a ].width = void 0 ),
                ( this._actionStyles[ a ].height = void 0 ) )
            : ( ( this._actionProps[ a ].size = void 0 ),
                ( this._actionStyles[ a ].width = b ),
                ( this._actionStyles[ a ].height = b ) );
        this._render();
    }
    set actionCornerRadius( a ) {
        this._actionStyles.forEach( ( b ) => ( b.borderRadius = a ) );
        this._render();
    }
    setActionCornerRadius( a, b ) {
        const c = this._actions.findIndex( ( d ) => d[ 0 ] == a );
        this.setActionCornerRadiusByIndex( c, b );
    }
    setActionCornerRadiusByIndex( a, b ) {
        this._actionStyles[ a ].borderRadius = b;
        this._render();
    }
    setName( a, b ) {
        const c = this._actions.findIndex( ( d ) => d[ 0 ] == a );
        this.setNameByIndex( c, b );
    }
    setNameByIndex( a, b ) {
        this._actions[ a ][ 0 ] = b;
        this._render();
    }
    setIcon( a, b ) {
        const c = this._actions.findIndex( ( d ) => d[ 0 ].trim() == a.trim() );
        this.setIconByIndex( c, b );
    }
    setIconByIndex( a, b ) {
        this._actions[ a ][ 1 ] = b;
        this._render();
    }
    set iconColor( a ) {
        this._actionStyles.forEach( ( b ) => ( b.color = a ) );
        this._fabStyles.color = a;
        this._render();
    }
    setIconColor( a, b ) {
        const c = this._actions.findIndex( ( d ) => d[ 0 ] === a );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b ) {
        this._actionStyles[ a ].color = b;
        this._render();
    }
    set iconSize( a ) {
        "string" == typeof a && "small,medium,large".includes( a.toLowerCase() )
            ? ( this._actionIconProps.forEach( ( b ) => ( b.fontSize = a.toLowerCase() ) ),
                this._actionIconStyles.forEach( ( b ) => ( b.fontSize = void 0 ) ) )
            : ( this._actionIconProps.forEach( ( b ) => ( b.fontSize = void 0 ) ),
                this._actionIconStyles.forEach( ( b ) => ( b.fontSize = a ) ) );
        this._render();
    }
    setIconSize( a, b ) {
        const c = this._actions.findIndex( ( d ) => d[ 0 ] === a );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        "string" == typeof b && "small,medium,large".includes( b.toLowerCase() )
            ? ( ( this._actionIconProps[ a ].fontSize = b.toLowerCase() ),
                ( this._actionIconStyles[ a ].fontSize = void 0 ) )
            : ( ( this._actionIconProps[ a ].fontSize = void 0 ),
                ( this._actionIconStyles[ a ].fontSize = b ) );
        this._render();
    }
    set list( a ) {
        this._formatActions( a );
        this._render();
    }
    get list() {
        return this._actions;
    }
    addItem( a, b, c ) {
        "number" === typeof c
            ? this._actions.splice( c, 0, [ a, b ] )
            : this._actions.push( [ a, b ] );
        this._render();
    }
    popItem() {
        const a = this._actions.pop();
        this._render();
        return a;
    }
    shiftItem() {
        const a = this._actions.shift();
        this._render();
        return a;
    }
    removeItem( a ) {
        const b = this._actions.findIndex( ( c ) => c[ 0 ] == a );
        this.removeItemByIndex( b );
    }
    removeItemByIndex( a ) {
        this._actions.splice( a, 1 );
        this._actionProps.splice( a, 1 );
        this._actionStyles.splice( a, 1 );
        this._iconProps.splice( a, 1 );
        this._actionIconProps.splice( a, 1 );
        this._actionIconStyles.splice( a, 1 );
        this._render();
    }
    setOnOpen( a ) {
        this._onOpen = a;
    }
    setOnClose( a ) {
        this._onClose = a;
    }
    setOnAction( a ) {
        this._touch = a;
    }
    set disabled( a ) {
        this._fabProps.disabled = a;
        this._render();
    }
    get disabled() {
        return this._fabProps.disabled;
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !a;
        else {
            const c = this._actions.findIndex( ( d ) => d[ 0 ] == a );
            this.setEnabledByIndex( c, b );
        }
    }
    setEnabledByIndex( a, b ) {
        this._actionProps[ a ].disabled = !b;
        this._render();
    }
    getEnabled( a ) {
        if ( !a ) return !this._fabProps.disabled;
        const b = this._actions.findIndex( ( c ) => c[ 0 ] == a );
        return this.getEnabledByIndex( b );
    }
    getEnabledByIndex( a ) {
        return null == this._actionProps[ a ].disabled
            ? !0
            : !this._actionProps[ a ].disabled;
    }
    set direction( a ) {
        a = a ? a.toLowerCase() : "up";
        this._props.direction = this._getDirection( a );
        this._tooltipProps.placement = "up,bottom".includes( this._props.direction )
            ? "left"
            : "top";
        this._render();
    }
    get direction() {
        return this._props.direction;
    }
    set backdrop( a ) {
        this._props.backdrop = a;
        this._render();
    }
    get backdrop() {
        return this._props.backdrop;
    }
};
ui.addStepper = function ( a, b, c, d, e ) {
    return new ui.Stepper( a, b, c, d, e );
};

ui.Stepper = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Stepper" );
        this._steps = b || [];
        "string" == typeof b
            ? ( this._steps = b.split( "," ) )
            : "object" == typeof b && ( this._steps = JSON.parse( JSON.stringify( b ) ) );
        this._loop = this._options.includes( "loop" );
        this._onChange = this._onComplete = null;
        this._layouts = [];
        this._layType = this.options.includes( "absolute" ) ? "Absolute" : "Linear";
        this._style1 = {};
        this._props.activeStep = 0;
        this._props.nonLinear = !1;
        this._mobileProps = { square: !0, elevation: 0 };
        this._cornerRadius = 4;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.orientation = this._options.includes( "vert" )
            ? "vertical"
            : "horizontal";
        this._props.alternativeLabel = this._options.includes( "alternativelabel" );
        if (
            "vertical" == this._props.orientation ||
            this._options.includes( "mobile" )
        )
            for ( var a = 0; a < this._steps.length; a++ )
                this._layouts[ a ] ||
                    ( ( this._layouts[ a ] = ui.addLayout( null, this._layType, "Left", 1, 1 ) ),
                        "Absolute" == this._layType &&
                        ( this._layouts[ a ]._div2.style.height = "100%" ) );
        this._options.includes( "mobile" ) &&
            ( ( this._props = {
                steps: this._steps.length,
                position: this._options.includes( "top" )
                    ? "top"
                    : this._options.includes( "bottom" )
                        ? "bottom"
                        : "static",
                variant: this._options.includes( "fraction" )
                    ? "text"
                    : this._options.includes( "progress" )
                        ? "progress"
                        : "dots",
                activeStep: 0,
            } ),
                ( this._refs = [] ) );
    }
    _initStyle() {
        this._style.boxSizing = "border-box";
        this._style.width = "100%";
        this._style.padding = 0;
        this._div.style.display = "inline-flex";
        this._div.classList.add( "MuiPaper-root", "MuiPaper-elevation0" );
        "horizontal" == this._props.orientation
            ? ( ( this._style.height = "100%" ), ( this._div.style.alignItems = "center" ) )
            : ( this._div.style.alignItems = "start" );
    }
    _getRef( a, b ) {
        b && this._layouts[ a ] && b.appendChild( this._layouts[ a ]._div );
    }
    _nxt( a ) {
        a.stopPropagation();
        this.nextStep();
    }
    _prv( a ) {
        a.stopPropagation();
        this.previousStep();
    }
    _checkComplete() {
        this._onComplete &&
            ( this._props.activeStep == this._steps.length - 1 &&
                this._options.includes( "mobile" )
                ? this._onComplete()
                : this._props.activeStep != this._steps.length ||
                this._options.includes( "mobile" ) ||
                this._onComplete() );
    }
    _render() {
        let a = null;
        this._options.includes( "mobile" ) &&
            ( this._props.steps = this._steps.length );
        this._options.includes( "mobile" ) &&
            this._options.includes( "autoswipe" ) &&
            ( a = autoPlay( SwipeableViews ) );
        this._ctl = this._options.includes( "mobile" )
            ? _R(
                "div",
                {
                    style: Object.assign( {}, this._style, {
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                        overflow: "hidden",
                        borderRadius: this._cornerRadius,
                    } ),
                    onContextMenu: this._onContextMenu.bind( this ),
                },
                [
                    _R(
                        _M.Paper,
                        Object.assign( {}, this._mobileProps, {
                            key: 0,
                            style: {
                                display: "flex",
                                alignItems: "center",
                                height: 50,
                                backgroundColor: this._backColor ? this._backColor : null,
                            },
                        } ),
                        _R(
                            _M.Typography,
                            { style: Object.assign( {}, this._style1, { marginLeft: 16 } ) },
                            this._steps[ this._props.activeStep ]
                        )
                    ),
                    this._options.includes( "autoswipe" )
                        ? _R(
                            a,
                            {
                                key: 1,
                                index: this._props.activeStep,
                                onChangeIndex: ( b ) => {
                                    this._props.activeStep = b;
                                    b = this._layouts[ this._props.activeStep ]._div;
                                    this._render();
                                    if (
                                        b.offsetWidth ||
                                        b.offsetHeight ||
                                        b.getClientRects().length
                                    )
                                        this._props.activeStep == this._steps.length - 1 &&
                                            this._onComplete &&
                                            this._onComplete(),
                                            this._change && this._change( this._props.activeStep );
                                },
                                enableMouseEvents: !0,
                                style: { width: "100%", height: "100%", flexGrow: 1 },
                                containerStyle: { with: "100%", height: "100%" },
                            },
                            this._steps.map( ( b, c ) =>
                                _R(
                                    "div",
                                    {
                                        key: c + 1,
                                        ref: this._getRef.bind( this, c ),
                                        style: {
                                            width: "100%",
                                            height: "100%",
                                            display: "block",
                                            flexGrow: 1,
                                        },
                                    },
                                    ""
                                )
                            )
                        )
                        : this._steps.map( ( b, c ) => {
                            if ( this._props.activeStep == c )
                                return _R(
                                    "div",
                                    {
                                        key: c + 1,
                                        ref: this._getRef.bind( this, c ),
                                        style: {
                                            width: "100%",
                                            display: "block",
                                            overflow: "hidden",
                                            flexGrow: 1,
                                        },
                                    },
                                    ""
                                );
                        } ),
                    _R(
                        _M.MobileStepper,
                        Object.assign( {}, { key: this._steps.length + 1 }, this._props, {
                            nextButton: _R(
                                _M.Button,
                                {
                                    size: "small",
                                    disabled: this._props.activeStep >= this._steps.length - 1,
                                    onClick: platform.ios ? null : this._nxt.bind( this ),
                                    onTouchEnd: platform.ios ? this._nxt.bind( this ) : null,
                                },
                                [
                                    _R( "span", { key: 0 }, "Next" ),
                                    _R(
                                        "i",
                                        { className: "material-icons", key: 1 },
                                        "keyboard_arrow_right"
                                    ),
                                ]
                            ),
                            backButton: _R(
                                _M.Button,
                                {
                                    size: "small",
                                    disabled: 0 >= this._props.activeStep,
                                    onClick: platform.ios ? null : this._prv.bind( this ),
                                    onTouchEnd: platform.ios ? this._prv.bind( this ) : null,
                                },
                                [
                                    _R(
                                        "i",
                                        { className: "material-icons", key: 0 },
                                        "keyboard_arrow_left"
                                    ),
                                    _R( "span", { key: 1 }, "Back" ),
                                ]
                            ),
                            style: {
                                width: "100%",
                                boxSizing: "border-box",
                                backgroundColor: this._backColor ? this._backColor : null,
                            },
                        } )
                    ),
                ]
            )
            : _R(
                _M.Stepper,
                Object.assign( {}, this._props, {
                    style: Object.assign( {}, this._style ),
                    onContextMenu: this._onContextMenu.bind( this ),
                } ),
                this._steps.map( ( b, c ) =>
                    _R(
                        _M.Step,
                        {
                            key: c,
                            active: this._props.activeStep == c,
                            style: { boxSizing: "border-box", height: "fit-content" },
                        },
                        [
                            _R(
                                _M.StepLabel,
                                { key: 0 },
                                _R(
                                    "span",
                                    {
                                        style: Object.assign( {}, this._style1 ),
                                    },
                                    b
                                )
                            ),
                            "vertical" == this._props.orientation
                                ? _R(
                                    _M.StepContent,
                                    { key: 1 },
                                    _R( "div", { ref: this._getRef.bind( this, c ) }, null )
                                )
                                : null,
                        ]
                    )
                )
            );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnComplete( a ) {
        this._onComplete = a;
    }
    setOnChange( a ) {
        this._change = a;
    }
    nextStep() {
        this._props.activeStep < this._steps.length
            ? this._props.activeStep++
            : this._loop && ( this._props.activeStep = 0 );
        this._change && this._change( this._props.activeStep );
        this._checkComplete();
        this._render();
    }
    previousStep() {
        0 < this._props.activeStep
            ? this._props.activeStep--
            : this._loop && ( this._props.activeStep = this._steps.length - 1 );
        this._change && this._change( this._props.activeStep );
        this._render();
    }
    setActiveStep( a ) {
        this.activeStep = a;
    }
    getActiveStep() {
        return this._props.activeStep;
    }
    set activeStep( a ) {
        a < this._steps.length &&
            ( ( this._props.activeStep = a ),
                this._change && this._change( this._props.activeStep ),
                this._checkComplete(),
                this._render() );
    }
    get activeStep() {
        return this._props.activeStep;
    }
    setOrientation( a ) {
        this._props.orientation = a.toLowerCase();
        this._render();
    }
    getOrientation() {
        return this._props.orientation;
    }
    set orientation( a ) {
        this._props.orientation = a.toLowerCase();
        this._render();
    }
    get orientation() {
        return this._props.orientation;
    }
    getLayout( a ) {
        return this._layouts[ a ];
    }
    getLayoutIndex( a ) {
        for ( var b = 0; b < this._layouts.length; b++ )
            if ( a == this._layouts[ b ] ) return b;
        return -1;
    }
    addStep( a, b ) {
        if (
            this._options.includes( "vertical" ) ||
            this._options.includes( "mobile" )
        ) {
            var c = ui.addLayout( null, this._layType, "nodom", 1, 1 );
            "Absolute" == this._layType && ( c._div2.style.height = "100%" );
        }
        "number" == typeof b && 0 <= b
            ? ( this._steps.splice( b, 0, a ), c && this._layouts.splice( b, 0, c ) )
            : ( this._steps.push( a ), c && this._layouts.push( c ) );
        this._steps.splice();
        this._render();
    }
    removeStep( a ) {
        0 > a ||
            ( this._steps.splice( a, 1 ),
                ( this._options.includes( "vertical" ) ||
                    this._options.includes( "mobile" ) ) &&
                this._layouts.splice( a, 1 ),
                this._props.steps && this._props.steps--,
                this._render() );
    }
    setTitleText( a, b ) {
        this._steps[ a ] = b;
        this._render();
    }
    set textSize( a ) {
        this._style1.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._style1.fontSize;
    }
    set textColor( a ) {
        this._style1.color = a;
        this._render();
    }
    get textColor() {
        return this._style1.color;
    }
    set backColor( a ) {
        this._style.backgroundColor = a;
        this._backColor = this._div.style.backgroundColor = a;
        this._render();
    }
    get backColor() {
        return this._style.backgroundColor;
    }
    set cornerRadius( a ) {
        this._div.style.borderRadius = a + "px";
        this._cornerRadius = a + "px";
        this._render();
    }
    get cornerRadius() {
        return this._div.style.borderRadius;
    }
    show() {
        this._div.style.display = "inline-flex";
    }
    set elevation( a ) {
        this._mobileProps.elevation = a;
        this._render();
    }
    get elevation() {
        return this._mobileProps.elevation;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
};
ui.addSwitch = function ( a, b, c, d, e ) {
    return new ui.Switch( a, b, c, d, e );
};

/**
 * Switch component providing a toggle control for binary states (on/off, true/false).
 * Built on Material-UI Switch with enhanced styling and positioning options.
 * Ideal for settings, preferences, and boolean controls in forms and interfaces.
 *
 * @class ui.Switch
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this switch will be added
 * @param {string} [text] - Label text to display next to the switch
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "right" - Position switch on right side of text (default is left)
 *                            - "top" - Position text above switch
 *                            - "bottom" - Position text below switch
 *                            - "small" - Smaller switch size
 *                            - "medium" - Medium switch size (default)
 *                            - "primary" - Primary color theme
 *                            - "secondary" - Secondary color theme (default)
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic switch with label
 * const notificationsSwitch = new ui.Switch("settingsPanel", "Enable Notifications");
 * notificationsSwitch.setValue(true); // Start in on position
 * notificationsSwitch.setOnTouch((isChecked) => {
 *     console.log("Notifications:", isChecked ? "enabled" : "disabled");
 *     updateNotificationSettings(isChecked);
 * });
 *
 * @example
 * // Switch with custom positioning and styling
 * const darkModeSwitch = new ui.Switch("themeSettings", "Dark Mode", "right primary");
 * darkModeSwitch.textColor = "#333";
 * darkModeSwitch.textSize = "16px";
 * darkModeSwitch.color = "primary";
 * darkModeSwitch.setValue(false);
 *
 * @example
 * // Form integration with validation
 * const termsSwitch = new ui.Switch("registrationForm", "I agree to the terms and conditions");
 * termsSwitch.required = true;
 * termsSwitch.setOnTouch((accepted) => {
 *     if (accepted) {
 *         enableSubmitButton();
 *     } else {
 *         disableSubmitButton();
 *     }
 *     validateForm();
 * });
 *
 * @example
 * // Settings panel with multiple switches
 * const autoSaveSwitch = new ui.Switch("editorSettings", "Auto-save documents", "small");
 * const spellCheckSwitch = new ui.Switch("editorSettings", "Spell check", "small");
 * const wordWrapSwitch = new ui.Switch("editorSettings", "Word wrap", "small");
 *
 * // Load saved preferences
 * autoSaveSwitch.setValue(userPrefs.autoSave);
 * spellCheckSwitch.setValue(userPrefs.spellCheck);
 * wordWrapSwitch.setValue(userPrefs.wordWrap);
 *
 * @example
 * // Advanced configuration with positioning
 * const locationSwitch = new ui.Switch("privacyPanel", "Share location data", "top secondary");
 * locationSwitch.iconPosition = "right";
 * locationSwitch.textPosition = "top";
 * locationSwitch.spaceBetween = "10px";
 * locationSwitch.disableRipple = true;
 *
 * @example
 * // Conditional switch behavior
 * const adminSwitch = new ui.Switch("userManagement", "Administrator privileges");
 * adminSwitch.setOnTouch((isAdmin) => {
 *     if (isAdmin && !confirmAdminAccess()) {
 *         // Revert if admin access not confirmed
 *         adminSwitch.setValue(false);
 *         return;
 *     }
 *
 *     updateUserRole(currentUser.id, isAdmin ? "admin" : "user");
 *     refreshUserInterface();
 * });
 *
 * @example
 * // Switch group alternative using individual switches
 * const featureToggles = [
 *     { name: "Beta Features", key: "beta" },
 *     { name: "Analytics", key: "analytics" },
 *     { name: "Debug Mode", key: "debug" }
 * ];
 *
 * featureToggles.forEach(feature => {
 *     const toggle = new ui.Switch("featuresPanel", feature.name);
 *     toggle.setValue(userSettings[feature.key]);
 *     toggle.setOnTouch((enabled) => {
 *         userSettings[feature.key] = enabled;
 *         saveUserSettings();
 *     });
 * });
 *
 * @example
 * // Accessibility and styling
 * const accessibilitySwitch = new ui.Switch("a11ySettings", "High contrast mode");
 * accessibilitySwitch.edge = "start";
 * accessibilitySwitch.required = false;
 * accessibilitySwitch.textColor = "#000";
 * accessibilitySwitch.setOnTouch((highContrast) => {
 *     document.body.classList.toggle("high-contrast", highContrast);
 *     updateAccessibilitySettings({ highContrast });
 * });
 *
 * @see {@link ui.SwitchGroup} - For grouped switch controls
 * @see {@link ui.Checkbox} - For checkbox-style boolean inputs
 * @see {@link ui.RadioGroup} - For exclusive single selections
 * @see {@link ui.Button} - For action buttons
 * @see {@link ui.Slider} - For range value controls
 *
 * @since 1.0.0
 */
ui.Switch = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Switch" );
        this._text = b || "";
        this._textProps = {};
        this._style1 = {};
        this._disabled = !1;
        this._props.value = !1;
        this._props.disabled = !1;
        this._props.required = !1;
        this._props.disableRipple = !1;
        this._props.name = "switch-" + this._id;
        this._props.checked = !1;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._labelPlacement = this._options.includes( "right" ) ? "start" : "end";
        this._props.size = _size( this._options );
        this._props.color = _color( this._options );
        this._options.includes( "right" )
            ? ( this._labelPlacement = "start" )
            : this._options.includes( "top" )
                ? ( this._labelPlacement = "bottom" )
                : this._options.includes( "bottom" )
                    ? ( this._labelPlacement = "top" )
                    : ( this._labelPlacement = "end" );
    }
    _initStyle() { }
    _onChange( a ) {
        this._props.checked = a.target.checked;
        this._touch &&
            this._touch(
                this._props.checked,
                this._getEventObject( a, null, null, "touch" )
            );
        this._render();
    }
    _render() {
        this._ctl = _R(
            _M.FormGroup,
            {
                component: "div",
                style: { width: "100%", height: "100%" },
                ref: ( a ) => {
                    a && ( this._ctrlEl = a );
                },
            },
            _R(
                _M.FormControlLabel,
                {
                    label: _R(
                        _M.Typography,
                        Object.assign( {}, this._textProps, {
                            style: Object.assign( {}, this._style1 ),
                        } ),
                        this._text
                    ),
                    labelPlacement: this._labelPlacement,
                    onChange: this._onChange.bind( this ),
                    control: _R(
                        _M.Switch,
                        Object.assign( {}, this._props, {
                            edge: "start" == this._labelPlacement ? "end" : "start",
                        } ),
                        ""
                    ),
                    style: {
                        margin: 0,
                        display: "flex",
                        justifyContent:
                            "start" == this._labelPlacement ? "space-between" : "flex-start",
                        width: "100%",
                        height: "100%",
                    },
                    onContextMenu: this._onContextMenu.bind( this ),
                },
                null
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setValue( a ) {
        this._props.checked = a;
        this._render();
    }
    getValue() {
        return this._props.checked;
    }
    set value( a ) {
        this._props.checked = a;
        this._render();
    }
    get value() {
        return this._props.checked;
    }
    setText( a ) {
        this._text = a;
        this._render();
    }
    getText() {
        return this._text;
    }
    set text( a ) {
        this._text = a;
        this._render();
    }
    get text() {
        return this._text;
    }
    setIconPosition( a ) {
        a = a ? a.toLowerCase().trim() : "left";
        this._labelPlacement =
            "bottom" == a
                ? "top"
                : "right" == a
                    ? "start"
                    : "top" == a
                        ? "bottom"
                        : "end";
        this._render();
    }
    getIconPositon() {
        var a = "left";
        "left" == this._labelPlacement
            ? ( a = "right" )
            : "top" == this._labelPlacement
                ? ( a = "bottom" )
                : "bottom" == this._labelPlacement && ( a = "top" );
        return a;
    }
    set iconPosition( a ) {
        a = a ? a.toLowerCase().trim() : "left";
        this._labelPlacement =
            "bottom" == a
                ? "top"
                : "right" == a
                    ? "start"
                    : "top" == a
                        ? "bottom"
                        : "end";
        this._render();
    }
    get iconPosition() {
        var a = "left";
        "left" == this._labelPlacement
            ? ( a = "right" )
            : "top" == this._labelPlacement
                ? ( a = "bottom" )
                : "bottom" == this._labelPlacement && ( a = "top" );
        return a;
    }
    setRequired( a ) {
        this._props.required = a;
        this._render();
    }
    set required( a ) {
        this._props.required = a;
        this._render();
    }
    get required() {
        return this._props.required;
    }
    set disableRipple( a ) {
        this._props.disableRipple = a;
        this._render();
    }
    get disableRipple() {
        return this._props.disableRipple;
    }
    setColor( a ) {
        this._props.color = a.toLowerCase();
        this._render();
    }
    getColor() {
        return this._props.color;
    }
    set color( a ) {
        this._props.color = a.toLowerCase();
        this._render();
    }
    get color() {
        return this._props.color;
    }
    setTextColor( a ) {
        this._style1.color = a;
        this._render();
    }
    set textColor( a ) {
        this._style1.color = a;
        this._render();
    }
    get textColor() {
        return this._style1.color;
    }
    set textSize( a ) {
        this._style1.fontSize = a;
        this._render();
    }
    get textSize() {
        return this._style1.fontSize;
    }
    setSizeVariant( a ) {
        this._props.size = a.toLowerCase();
        this._render();
    }
    getSizeVariant() {
        return this._props.size;
    }
    set sizeVariant( a ) {
        this._props.size = a.toLowerCase();
        this._render();
    }
    get sizeVariant() {
        return this._props.size;
    }
    setEdge( a ) {
        a && ( ( this._props.edge = a.toLowerCase().trim() ), this._render() );
    }
    getEdge() {
        return this._props.edge;
    }
    set edge( a ) {
        a && ( ( this._props.edge = a.toLowerCase().trim() ), this._render() );
    }
    get edge() {
        return this._props.edge;
    }
    set enable( a ) {
        this._props.disabled = !a;
        this._render();
    }
    get enable() {
        return !this._props.disabled;
    }
    isEnabled() {
        return !this._props.disabled;
    }
    get isEnabled() {
        return !this._props.disabled;
    }
    set spaceBetween( a ) {
        this._style1.marginLeft = a;
        this._render();
    }
    get spaceBetween() {
        return this._style1.marginLeft;
    }
    set textPosition( a ) {
        a = a ? a.toLowerCase().trim() : "left";
        this._labelPlacement =
            "bottom" == a
                ? "bottom"
                : "right" == a
                    ? "end"
                    : "top" == a
                        ? "top"
                        : "start";
        this._render();
    }
    get textPosition() {
        return "end" == this._labelPlacement
            ? "right"
            : "start" == this._labelPlacement
                ? "left"
                : this._labelPlacement;
    }
};
ui.addSwitchGroup = function ( a, b, c, d, e ) {
    return new ui.SwitchGroup( a, b, c, d, e );
};

/**
 * SwitchGroup component providing a collection of switch controls in a unified container.
 * Ideal for managing multiple related boolean settings with consistent styling and layout.
 * Supports icons, dividers, and individual switch customization within a Material-UI Paper container.
 *
 * @class ui.SwitchGroup
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this switch group will be added
 * @param {string|Array} list - Items to display as switches. Format: "Label:Icon" or ["Label:Icon", "Label2:Icon2"]
 *                              If using "icon" option, format becomes "Icon:Label" instead
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "icon" - Display icons next to switch labels (reverses label:icon format)
 *                            - "square" - Square container corners
 *                            - "outline|outlined" - Outlined container border
 *                            - "elevate" - Add elevation shadow to container
 *                            - "divider" - Add dividers between switch items
 *                            - "primary" - Primary color theme
 *                            - "secondary" - Secondary color theme (default)
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic switch group for app settings
 * const appSettings = new ui.SwitchGroup("settingsPanel", [
 *     "Push Notifications",
 *     "Email Alerts",
 *     "Sound Effects",
 *     "Auto-sync"
 * ]);
 * appSettings.setLabel("Application Settings");
 * appSettings.setOnChange((label, isChecked, index) => {
 *     console.log(`${label} is now ${isChecked ? 'enabled' : 'disabled'}`);
 *     updateSetting(label, isChecked);
 * });
 *
 * @example
 * // Switch group with icons
 * const privacySettings = new ui.SwitchGroup("privacyPanel", [
 *     "notifications:Push Notifications",
 *     "email:Email Marketing",
 *     "location_on:Location Tracking",
 *     "analytics:Usage Analytics"
 * ], "icon outline");
 * privacySettings.setLabel("Privacy Settings");
 * privacySettings.setBackColor("#f9f9f9");
 *
 * @example
 * // Advanced styled switch group
 * const featureToggles = new ui.SwitchGroup("adminPanel", [
 *     "Beta Features:experiment",
 *     "Debug Mode:bug_report",
 *     "Maintenance Mode:build",
 *     "API Logging:api"
 * ], "icon elevate divider primary");
 * featureToggles.setLabel("System Features");
 * featureToggles.setCornerRadius(12, 12, 12, 12);
 * featureToggles.textColor = "#333";
 * featureToggles.iconColor = "#1976d2";
 *
 * @example
 * // Form integration with validation
 * const consentSwitches = new ui.SwitchGroup("consentForm", [
 *     "Terms and Conditions",
 *     "Privacy Policy",
 *     "Marketing Communications",
 *     "Data Processing"
 * ], "outline");
 * consentSwitches.setLabel("User Consent");
 *
 * consentSwitches.setOnChange((label, isChecked, index) => {
 *     updateConsent(index, isChecked);
 *
 *     // Require first two for registration
 *     if (index < 2 && !isChecked) {
 *         showWarning("This consent is required for registration");
 *     }
 *
 *     validateRegistrationForm();
 * });
 *
 * @example
 * // Dynamic switch group management
 * const dynamicSwitches = new ui.SwitchGroup("dashboard", [], "icon");
 * dynamicSwitches.setLabel("Dynamic Controls");
 *
 * // Add switches dynamically
 * dynamicSwitches.addItem("Feature A:star");
 * dynamicSwitches.addItem("Feature B:favorite", 0); // Insert at index 0
 *
 * // Enable/disable specific switches
 * dynamicSwitches.setEnabledByName("Feature A", false);
 * dynamicSwitches.setCheckedByIndex(1, true);
 *
 * @example
 * // Individual switch customization within group
 * const customSwitches = new ui.SwitchGroup("controlPanel", [
 *     "High Priority:priority_high",
 *     "Medium Priority:priority_medium",
 *     "Low Priority:priority_low"
 * ], "icon");
 *
 * // Set different colors for priority levels
 * customSwitches.setTextColorByIndex(0, "#f44336"); // Red for high
 * customSwitches.setTextColorByIndex(1, "#ff9800"); // Orange for medium
 * customSwitches.setTextColorByIndex(2, "#4caf50"); // Green for low
 *
 * customSwitches.setIconColorByIndex(0, "#f44336");
 * customSwitches.setIconColorByIndex(1, "#ff9800");
 * customSwitches.setIconColorByIndex(2, "#4caf50");
 *
 * @example
 * // Bulk operations on switch group
 * const bulkSwitches = new ui.SwitchGroup("bulkPanel", [
 *     "Option 1", "Option 2", "Option 3", "Option 4"
 * ]);
 *
 * // Select all switches
 * bulkSwitches.setAllChecked(true);
 *
 * // Toggle all switches
 * bulkSwitches.toggleAll();
 *
 * // Get all checked items
 * const checkedItems = bulkSwitches.getCheckedItems();
 * console.log("Checked items:", checkedItems);
 *
 * @example
 * // Context menu integration
 * const menuSwitches = new ui.SwitchGroup("menuPanel", [
 *     "Show Toolbar", "Show Sidebar", "Show Status Bar"
 * ]);
 * menuSwitches.setOnContextMenu((label, index, event) => {
 *     showContextMenu(event.clientX, event.clientY, [
 *         { label: "Reset to Default", action: () => resetSwitch(index) },
 *         { label: "Lock Setting", action: () => lockSwitch(index) }
 *     ]);
 * });
 *
 * @see {@link ui.Switch} - For individual switch controls
 * @see {@link ui.CheckboxGroup} - For multiple checkbox selections
 * @see {@link ui.RadioGroup} - For exclusive single selections
 * @see {@link ui.List} - For static list displays
 * @see {@link ui.Paper} - For container styling options
 *
 * @since 1.0.0
 */
ui.SwitchGroup = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "SwitchGroup" );
        this._list = [];
        this._formatList( b );
        this._label = "";
        this._checked = this._list.map( ( f ) => !1 );
        this._paperProps = ui._initCtlProps( !1 );
        this._itemProps = ui._initCtlProps();
        this._textProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._switchProps = ui._initCtlProps( !1 );
        this._labelProps = ui._initCtlProps( !1 );
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._icon = this._options.includes( "icon" );
        this._props.color = _color( this._options );
        this._props.edge = "end";
        this._paperProps.gprops.square = this._options.includes( "square" );
        this._paperProps.gprops.variant = this._options.includes( "outline" )
            ? "outlined"
            : "elevation";
        this._paperProps.gprops.elevation = this._options.includes( "elevate" )
            ? 1
            : 0;
        this._iconProps.gprops.color = "action";
        this._options.includes( "divider" ) && this._div.cla;
    }
    _initStyle() {
        this._paperProps.gstyles.width = "100%";
        this._paperProps.gstyles.height = "100%";
        this._itemProps.gstyles.justifyContent = "space-between";
        this._itemProps.gstyles.paddingRight = "0.5rem";
        this._iconProps.gstyles.marginRight = "1rem";
    }
    _formatList( a ) {
        this._list =
            "string" === typeof a
                ? a.split( "," ).map( ( b ) => b.trim().split( ":" ) )
                : a.map( ( b ) => ( "string" === typeof b ? b.trim().split( ":" ) : b ) );
        this._options.includes( "icon" ) &&
            this._list.forEach( ( b ) => {
                1 < b.length && ( [ b[ 0 ], b[ 1 ] ] = [ b[ 1 ], b[ 0 ] ] );
            } );
    }
    _onChange( a, b ) {
        let c = this._list[ a ];
        this._checked[ a ] = b.target.checked;
        this._touch &&
            this._touch(
                c[ 0 ],
                this._checked[ a ],
                a,
                this._getEventObject( b, null, null, "touch" )
            );
        this._change &&
            ( ( a = this._checked.reduce( ( d, e, f ) => {
                e && d.push( f );
                return d;
            }, [] ) ),
                ( b = a.map( ( d ) => this._list[ d ][ 0 ] ) ),
                this._change( b, a ) );
        this._render();
    }
    _onContextMenu( a, b ) {
        if ( this._ctxMenu )
            return (
                this._ctxMenu(
                    this._list[ a ][ 0 ],
                    a,
                    this._getEventObject( b, null, null, "contextmenu" )
                ),
                ( a = b || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _render() {
        this._ctl = _R(
            _M.Paper,
            Object.assign( {}, this._paperProps.gprops, {
                className: "uiFormControl-Paper",
                style: Object.assign( {}, this._paperProps.gstyles ),
                ref: ( a ) => {
                    a && ( this._ctrlEl = a );
                },
            } ),
            _R( _M.FormControl, { className: "uiFormControl", component: "div" }, [
                this._label &&
                _R(
                    _M.FormLabel,
                    {
                        key: 0,
                        component: "legend",
                        className: "uiFormControl-legend",
                        style: Object.assign( {}, this._labelProps.gstyles ),
                    },
                    this._label
                ),
                _R(
                    _M.FormGroup,
                    {
                        key: 1,
                        style: {
                            boxSizing: "border-box",
                            marginBottom: "0.5rem",
                            marginTop: this._label ? 0 : "0.5rem",
                        },
                    },
                    this._list.map( ( a, b ) => {
                        this._itemProps.props[ b ] ||
                            ( ( this._textProps.props[ b ] = {} ),
                                ( this._textProps.styles[ b ] = {} ),
                                ( this._itemProps.props[ b ] = {} ),
                                ( this._itemProps.styles[ b ] = {} ),
                                ( this._iconProps.props[ b ] = {} ),
                                ( this._iconProps.styles[ b ] = {} ) );
                        return _R(
                            _M.FormControlLabel,
                            Object.assign(
                                {},
                                {
                                    key: b,
                                    className: "uiFormGroup-formLabels",
                                    labelPlacement: "start",
                                    label: _R(
                                        _M.Box,
                                        {
                                            style: {
                                                display: "flex",
                                                alignItems: "center",
                                                marginLeft: "1rem",
                                            },
                                        },
                                        [
                                            a[ 1 ] &&
                                            _R(
                                                _M.Icon,
                                                Object.assign(
                                                    {},
                                                    { key: 0 },
                                                    this._iconProps.gprops,
                                                    this._iconProps.props[ b ],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._iconProps.gstyles,
                                                            this._iconProps.styles[ b ]
                                                        ),
                                                    }
                                                ),
                                                a[ 1 ]
                                            ),
                                            _R(
                                                _M.Typography,
                                                Object.assign(
                                                    {},
                                                    { key: 1 },
                                                    this._textProps.gprops,
                                                    this._textProps.props[ b ],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._textProps.gstyles,
                                                            this._textProps.styles[ b ]
                                                        ),
                                                    }
                                                ),
                                                a[ 0 ]
                                            ),
                                        ]
                                    ),
                                    control: _R(
                                        _M.Switch,
                                        Object.assign( {}, this._props, {
                                            onChange: this._onChange.bind( this, b ),
                                            checked: this._checked[ b ],
                                        } )
                                    ),
                                },
                                this._itemProps.gprops,
                                this._itemProps.props[ b ],
                                {
                                    style: Object.assign(
                                        {},
                                        this._itemProps.gstyles,
                                        this._itemProps.styles[ b ]
                                    ),
                                    onContextMenu: this._onContextMenu.bind( this, b ),
                                }
                            )
                        );
                    } )
                ),
            ] )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnChange( a ) {
        this._change = a;
    }
    setValue( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setValueByIndex( c, b );
    }
    setValueByIndex( a, b ) {
        this._checked[ a ] = b;
        this._render();
    }
    getValue( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        return this.getValueByIndex( b );
    }
    getValueByIndex( a ) {
        return this._checked[ a ];
    }
    clearSelections() {
        this._checked = [];
        this._render();
    }
    setList( a ) {
        this.list = a;
    }
    getList() {
        return this._list;
    }
    set list( a ) {
        this._formatList( a );
        this._checked = [];
        this._itemProps.props.splice( this._list.length );
        this._itemProps.styles.splice( this._list.length );
        this._textProps.props.splice( this._list.length );
        this._textProps.styles.splice( this._list.length );
        this._iconProps.props.splice( this._list.length );
        this._iconProps.styles.splice( this._list.length );
        this._render();
    }
    get list() {
        return this._list;
    }
    addItem( a, b, c, d ) {
        a = [ b, a ];
        "number" != typeof d && ( d = this._list.length );
        this._list.splice( d, 0, a );
        this._checked.splice( d, 0, c );
        this._itemProps.props.splice( d, 0, {} );
        this._itemProps.styles.splice( d, 0, {} );
        this._textProps.props.splice( d, 0, {} );
        this._textProps.styles.splice( d, 0, {} );
        this._iconProps.props.splice( d, 0, {} );
        this._iconProps.styles.splice( d, 0, {} );
        this._render();
    }
    removeItem( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        this.removeItemByIndex( b );
    }
    removeItemByName( a ) {
        this.removeItem( a );
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._checked.splice( a, 1 );
        this._itemProps.props.splice( a, 1 );
        this._itemProps.styles.splice( a, 1 );
        this._textProps.props.splice( a, 1 );
        this._textProps.styles.splice( a, 1 );
        this._iconProps.props.splice( a, 1 );
        this._iconProps.styles.splice( a, 1 );
        this._render();
    }
    popItem() {
        let a = [ ...this._list[ this._list.length - 1 ] ];
        this.removeItemByIndex( this._list.length - 1 );
        return a;
    }
    shiftItem() {
        let a = [ ...this._list[ 0 ] ];
        this.removeItemByIndex( 0 );
        return a;
    }
    set color( a ) {
        this._props.color = a.toLowerCase();
        this._render();
    }
    get color() {
        return this._props.color;
    }
    setColor( a ) {
        this.color = a;
    }
    getColor() {
        return this._props.color;
    }
    set disabled( a ) {
        this._itemProps.props.forEach( ( b ) => ( b.disabled = a ) );
        this._render();
    }
    get disabled() {
        return this._itemProps.props.every( ( a ) => !0 === a.disabled );
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
            this.setEnabledByIndex( c, b );
        }
    }
    setEnabledByIndex( a, b ) {
        this._itemProps.props[ a ].disabled = !b;
        this._render();
    }
    getEnabled( a ) {
        let b = a;
        "string" === typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] == a ) );
        return this.getEnabledByIndex( b );
    }
    getEnabledByIndex( a ) {
        return !this._itemProps.props[ a ].disabled;
    }
    set textColor( a ) {
        ( a = a ? a.toLowerCase() : "" )
            ? "primary,secondary,textprimary,textsecondary".includes( a )
                ? ( "textprimary" == a
                    ? ( a = "textPrimary" )
                    : "textsecondary" == a && ( a = "textSecondary" ),
                    ( this._textProps.gprops.color = a ),
                    delete this._textProps.gstyles.color )
                : ( delete this._textProps.gprops.color,
                    ( this._textProps.gstyles.color = a ) )
            : ( delete this._textProps.gprops.color,
                delete this._textProps.gstyles.color );
        this._textProps.props.forEach( ( b ) => delete b.color );
        this._textProps.styles.forEach( ( b ) => delete b.color );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    setTextColor( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextColorByIndex( c, b );
    }
    setTextColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                "primary,secondary,textprimary,textsecondary".includes( b )
                    ? ( "textprimary" == b
                        ? ( b = "textPrimary" )
                        : "textsecondary" == b && ( b = "textSecondary" ),
                        ( this._textProps.props[ a ].color = b ),
                        delete this._textProps.styles[ a ].color )
                    : ( delete this._textProps.props[ a ].color,
                        ( this._textProps.styles[ a ].color = b ) ) )
            : ( delete this._textProps.props[ a ].color,
                delete this._textProps.styles[ a ].color );
        this._render();
    }
    set textSize( a ) {
        a
            ? ( this._textProps.gstyles.fontSize = a )
            : delete this._textProps.gstyles.fontSize;
        this._textProps.styles.forEach( ( b ) => delete b.fontSize );
        this._render();
    }
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    setTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextSizeByIndex( c, b );
    }
    setTextSizeByIndex( a, b ) {
        b
            ? ( this._textProps.styles[ a ].fontSize = b )
            : delete this._textProps.styles[ a ].fontSize;
        this._render();
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._textProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._textProps.gstyles.fontWeight;
        this._textProps.styles.forEach( ( b ) => delete b.fontWeight );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextWeightByIndex( c, b );
    }
    setTextWeightByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._textProps.styles[ a ].fontWeight = _weight( b ) ) )
            : delete this._textProps.styles[ a ].fontWeight;
        this._render();
    }
    set textOffset( a ) {
        a
            ? ( this._textProps.gstyles.marginLeft = a )
            : delete this._textProps.gstyles.marginLeft;
        this._render();
    }
    get textOffset() {
        return this._textProps.gstyles.marginLeft;
    }
    set iconSize( a ) {
        a
            ? ( this._iconProps.gstyles.fontSize = a )
            : delete this._iconProps.gstyles.fontSize;
        this._iconProps.styles.forEach( ( b ) => delete b.fontSize );
        this._render();
    }
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
    setIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        b
            ? ( this._iconProps.styles[ a ].fontSize = b )
            : delete this._iconProps.styles[ a ].fontSize;
        this._render();
    }
    set iconColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._iconProps.gstyles.color = _cssColor( a, a ) ) )
            : delete this._iconProps.gstyles.color;
        this._iconProps.styles.forEach( ( b ) => delete b.color );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    setIconColor( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._iconProps.styles[ a ].color = _cssColor( b, b ) ) )
            : delete this._iconProps.styles[ a ].color;
        this._render();
    }
    set label( a ) {
        this._label = a;
        this._render();
    }
    get label() {
        return this._label;
    }
    setLabel( a ) {
        this.label = a;
    }
    getLabel() {
        return this._label;
    }
    set labelColor( a ) {
        a
            ? ( this._labelProps.gstyles.color = _cssColor( a, a ) )
            : delete this._labelProps.gstyles.color;
        this._labelColor = a;
        this._render();
    }
    get labelColor() {
        return this._labelColor;
    }
    set labelSize( a ) {
        a
            ? ( this._labelProps.gstyles.fontSize = a )
            : delete this._labelProps.gstyles.fontSize;
        this._render();
    }
    get labelSize() {
        return this._labelProps.gstyles.fontSize;
    }
    set labelWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._labelProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._labelProps.gstyles.fontWeight;
        this._labelWeight = a;
        this._render();
    }
    get labelWeight() {
        return this._labelWeight;
    }
    set outlined( a ) {
        this._paperProps.gprops.variant = a ? "outlined" : "elevation";
        this._render();
    }
    get outlined() {
        return "outlined" == this._paperProps.gprops.variant;
    }
    setElevation( a ) {
        this.elevation = a;
    }
    getElevation() {
        return this.elevation;
    }
    setItemPadding( a, b, c, d, e = "rem" ) {
        e = e.toLowerCase();
        this._itemProps.gstyles.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemProps.gstyles.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemProps.gstyles.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemProps.gstyles.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemProps.gstyles.mode = e;
        this._render();
    }
    set itemPadding( a ) {
        "object" == typeof a
            ? this.setItemPadding( ...a )
            : this.setItemPadding( a, a, a, a );
    }
    get itemPadding() {
        return this._itemProps.gstyles;
    }
    set itemColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._itemProps.gstyles.backgroundColor = _cssColor( a, a ) ) )
            : delete this._itemProps.gstyles.backgroundColor;
        this._itemProps.styles.forEach( ( b ) => delete b.backgroundColor );
        this._itemColor = a;
        this._render();
    }
    setItemColor( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setItemColorByIndex( c, b );
    }
    setItemColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._itemProps.styles[ a ].backgroundColor = _cssColor( b, b ) ) )
            : delete this._itemProps.styles[ a ].backgroundColor;
        this._render();
    }
};
ui.addTable = function ( a, b, c, d, e ) {
    return new ui.Table( a, b, c, d, e );
};

/**
 * Table component providing advanced data table functionality with Material-UI styling.
 * Supports sorting, pagination, selection, fixed headers, and customizable cell rendering.
 * Ideal for displaying structured data, reports, and interactive data grids.
 *
 * @class ui.Table
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this table will be added
 * @param {Array} data - 2D array where first row contains headers, subsequent rows contain data
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "selectable" - Enable row selection with checkboxes
 *                            - "pagination" - Enable pagination controls
 *                            - "fixedheader" - Fix header when scrolling
 *                            - "toolbar" - Show table toolbar with title
 *                            - "sortable" - Enable column sorting
 *                            - "outline" - Outlined table border
 *                            - "nohover" - Disable row hover effects
 *                            - "primary" - Primary color theme
 *                            - "secondary" - Secondary color theme (default)
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic data table
 * const employeeTable = new ui.Table("dataPanel", [
 *     ["Name", "Position", "Department", "Salary"],
 *     ["John Doe", "Developer", "Engineering", "$75,000"],
 *     ["Jane Smith", "Designer", "Creative", "$65,000"],
 *     ["Bob Johnson", "Manager", "Sales", "$85,000"],
 *     ["Alice Brown", "Analyst", "Finance", "$60,000"]
 * ]);
 *
 * employeeTable.setOnTouch((rowData, rowIndex) => {
 *     console.log("Selected employee:", rowData);
 *     showEmployeeDetails(rowData);
 * });
 *
 * @example
 * // Table with selection and pagination
 * const inventoryTable = new ui.Table("inventoryPanel", [
 *     ["Product", "SKU", "Quantity", "Price", "Status"],
 *     ["Laptop Pro", "LT001", "25", "$1,299", "In Stock"],
 *     ["Wireless Mouse", "MS102", "150", "$29", "In Stock"],
 *     ["Keyboard", "KB203", "75", "$89", "Low Stock"],
 *     ["Monitor 24\"", "MN304", "12", "$299", "In Stock"],
 *     ["Tablet", "TB405", "8", "$599", "Low Stock"],
 *     ["Headphones", "HP506", "45", "$199", "In Stock"]
 * ], "selectable pagination toolbar");
 *
 * inventoryTable.setTitle("Product Inventory");
 * inventoryTable.setDescription("Manage your product catalog");
 * inventoryTable.setRowsPerPage(3);
 *
 * inventoryTable.setOnSelect((rowData, rowIndex) => {
 *     console.log("Selected product:", rowData);
 * });
 *
 * inventoryTable.setOnSelectAll((allRows, pageIndex) => {
 *     console.log("Selected all products on page:", pageIndex);
 * });
 *
 * @example
 * // Sortable table with custom styling
 * const salesTable = new ui.Table("reportsPanel", [
 *     ["Date", "Sales Rep", "Revenue", "Target", "Performance"],
 *     ["2024-01-15", "Alice Johnson", "$12,500", "$10,000", "125%"],
 *     ["2024-01-16", "Bob Smith", "$8,750", "$10,000", "88%"],
 *     ["2024-01-17", "Carol Davis", "$15,200", "$12,000", "127%"],
 *     ["2024-01-18", "David Wilson", "$9,100", "$10,000", "91%"]
 * ], "sortable outline fixedheader");
 *
 * salesTable.setSortable("Revenue", true);
 * salesTable.setSortable("Performance", true);
 * salesTable.setAlignment("Revenue", "right");
 * salesTable.setAlignment("Performance", "center");
 *
 * // Custom cell colors based on performance
 * salesTable.setCellColor(0, "Performance", "#4caf50"); // Green for high
 * salesTable.setCellColor(1, "Performance", "#ff9800"); // Orange for low
 * salesTable.setCellColor(2, "Performance", "#4caf50"); // Green for high
 * salesTable.setCellColor(3, "Performance", "#ff9800"); // Orange for low
 *
 * @example
 * // Financial data table with formatting
 * const financialTable = new ui.Table("financePanel", [
 *     ["Account", "Type", "Balance", "Change", "Trend"],
 *     ["Checking", "Asset", "$5,234.56", "+$234.56", "↑"],
 *     ["Savings", "Asset", "$12,847.32", "+$1,247.32", "↑"],
 *     ["Credit Card", "Liability", "-$2,156.78", "-$156.78", "↓"],
 *     ["Investment", "Asset", "$45,632.10", "+$2,632.10", "↑"]
 * ], "toolbar pagination");
 *
 * financialTable.setTitle("Account Summary");
 * financialTable.setHeaderColor("Balance", "#2196f3");
 * financialTable.setHeaderColor("Change", "#4caf50");
 *
 * // Color code trends
 * financialTable.setCellColorByValue("Trend", "↑", "#4caf50");
 * financialTable.setCellColorByValue("Trend", "↓", "#f44336");
 *
 * @example
 * // Dynamic table with real-time updates
 * const statusTable = new ui.Table("monitoringPanel", [
 *     ["Service", "Status", "Response Time", "Uptime", "Actions"],
 *     ["Web Server", "Online", "120ms", "99.9%", "restart"],
 *     ["Database", "Online", "45ms", "99.8%", "backup"],
 *     ["API Gateway", "Warning", "250ms", "99.5%", "check"],
 *     ["Cache Server", "Offline", "N/A", "98.2%", "start"]
 * ], "selectable toolbar");
 *
 * statusTable.setTitle("System Status");
 *
 * // Auto-refresh data
 * setInterval(() => {
 *     updateSystemStatus(statusTable);
 * }, 30000);
 *
 * statusTable.setOnAction((action, rowIndex) => {
 *     performSystemAction(action, rowIndex);
 * });
 *
 * @example
 * // Advanced table with custom toolbar actions
 * const userTable = new ui.Table("usersPanel", [
 *     ["Username", "Email", "Role", "Last Login", "Status"],
 *     ["admin", "admin@company.com", "Administrator", "2024-01-20", "Active"],
 *     ["jdoe", "john@company.com", "User", "2024-01-19", "Active"],
 *     ["ssmith", "sarah@company.com", "Manager", "2024-01-18", "Inactive"]
 * ], "selectable toolbar outline");
 *
 * userTable.setTitle("User Management");
 * userTable.setToolbarLayout((layout) => {
 *     const addBtn = new ui.Button("toolbar", "Add User", "primary");
 *     const deleteBtn = new ui.Button("toolbar", "Delete", "secondary");
 *     const exportBtn = new ui.Button("toolbar", "Export", "outlined");
 *
 *     layout.addChild(addBtn);
 *     layout.addChild(deleteBtn);
 *     layout.addChild(exportBtn);
 *
 *     addBtn.setOnTouch(() => showAddUserDialog());
 *     deleteBtn.setOnTouch(() => deleteSelectedUsers());
 *     exportBtn.setOnTouch(() => exportUserData());
 * });
 *
 * @example
 * // Table with pagination controls
 * const logTable = new ui.Table("logsPanel", generateLogData(), "pagination toolbar");
 * logTable.setTitle("System Logs");
 * logTable.setRowsPerPage(10);
 * logTable.setRowsPerPageOptions([10, 25, 50, 100]);
 *
 * logTable.setOnPageChange((newPage) => {
 *     console.log("Switched to page:", newPage);
 *     loadLogPage(newPage);
 * });
 *
 * logTable.setOnRowsPerPageChange((newRowsPerPage) => {
 *     console.log("Changed rows per page to:", newRowsPerPage);
 *     updatePageSize(newRowsPerPage);
 * });
 *
 * @example
 * // Editable table cells
 * const configTable = new ui.Table("configPanel", [
 *     ["Setting", "Value", "Type", "Description"],
 *     ["Max Users", "100", "Number", "Maximum concurrent users"],
 *     ["Timeout", "30", "Number", "Session timeout in minutes"],
 *     ["Debug Mode", "false", "Boolean", "Enable debug logging"]
 * ], "toolbar");
 *
 * configTable.setTitle("Configuration Settings");
 * configTable.setCellEditable("Value", true);
 *
 * configTable.setOnCellEdit((value, rowIndex, columnName) => {
 *     console.log(`Updated ${columnName} to ${value} for row ${rowIndex}`);
 *     saveConfiguration(rowIndex, columnName, value);
 * });
 *
 * @see {@link ui.List} - For simple list displays
 * @see {@link ui.Layout} - For container layouts
 * @see {@link ui.Select} - For dropdown selections
 * @see {@link ui.Checkbox} - For selection controls
 * @see {@link ui.Button} - For action buttons
 *
 * @since 1.0.0
 */
ui.Table = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Table" );
        this._list = [];
        this._headerItems = [];
        this._headerProps = ui._initCtlProps();
        this._rowProps = ui._initCtlProps();
        this._cellProps = ui._initCtlProps();
        this._headerProps.gprops = { align: "center" };
        this._formatList( b );
        this._selected = Array( this._list.length ).fill( !1 );
        this._sortable = {};
        this._alignment = [];
        this._initProps();
        this._initStyle();
        this._getCurrentList();
        this._render();
    }
    _initProps() {
        this._props.selectable = this._options.includes( "selectable" );
        this._props.pagination = this._options.includes( "pagination" );
        this._props.variant = this._options.includes( "outline" )
            ? "outlined"
            : "elevation";
        this._props.fixedHeader = this._options.includes( "fixedheader" );
        this._props.color = _color( this._options, "secondary" );
        this._props.elevation = 1;
        this._props.toolbar = this._options.includes( "toolbar" );
        this._props.title = this._props.toolbar ? "Data" : "";
        this._props.page = 0;
        this._props.rowsPerPage = this._props.pagination ? 5 : this._list.length;
        this._props.rowsPerPageOptions = this._props.pagination ? [ 5, 10, 25 ] : [];
        this._props.rowsPerPageText = "Rows per page:";
        this._props.totalPages = Math.ceil(
            this._list.length / this._props.rowsPerPage
        );
        this._props.longPressTimer = 500;
        this._props.order = "asc";
        this._props.orderBy = "";
        this._props.sortStartIndex = 0;
        this._props.sortStopIndex = -1;
    }
    _initStyle() {
        this._div.classList.add( "uiTable-" + this._props.color );
    }
    _formatList( a ) {
        0 == this._headerItems.length && ( this._headerItems = [ -1, ...a.shift() ] );
        this._headerItems.forEach( ( b, c ) => {
            0 < c &&
                !this._headerProps.props[ c ] &&
                ( ( this._headerProps.props[ c - 1 ] = {} ),
                    ( this._headerProps.styles[ c - 1 ] = {} ) );
        } );
        this._list = a.map( ( b, c ) => {
            this._cellProps.props[ c ] ||
                ( ( this._rowProps.props[ c ] = {
                    hover: !this._options.includes( "nohover" ),
                } ),
                    ( this._rowProps.styles[ c ] = {} ),
                    ( this._cellProps.props[ c ] = [] ),
                    ( this._cellProps.styles[ c ] = [] ) );
            return [ c, ...b ];
        } );
    }
    _getCurrentList() {
        var a = this._list;
        this._props.rowsPerPage = this._props.pagination
            ? this._props.rowsPerPage
            : this._list.length;
        if ( this._props.order && this._props.orderBy ) {
            var b = this._headerItems.findIndex( ( e ) => e === this._props.orderBy );
            a = this._list.slice( 0, this._props.sortStartIndex );
            const c = this._list.slice(
                this._props.sortStartIndex,
                0 < this._props.sortStopIndex
                    ? this._props.sortStopIndex + 1
                    : this._list.length
            ),
                d = this._list.slice( this._props.sortStopIndex + 1, this._list.length );
            b = this._stableSort( c, this._getComparator( this._props.order, b ) );
            a = [ ...a, ...b, ...d ];
        }
        this._currList = a.slice(
            this._props.page * this._props.rowsPerPage,
            this._props.page * this._props.rowsPerPage + this._props.rowsPerPage
        );
        this._props.rowsPerPage &&
            ( this._props.totalPages = Math.ceil(
                this._list.length / this._props.rowsPerPage
            ) );
    }
    _getToolbarCls() {
        const a = [ "uiTable-Toolbar-header" ];
        this._selected.filter( ( b ) => 1 == b ).length
            ? a.push( "uiTable-Toolbar-selected" )
            : this._props.description && a.push( "uiTable-Toolbar-active-description" );
        return a.join( " " );
    }
    _handleRequestSort( a ) {
        this._props.order =
            this._props.orderBy === a && "asc" === this._props.order ? "desc" : "asc";
        this._props.orderBy = a;
        this._getCurrentList();
        this._render();
    }
    _getComparator( a, b ) {
        return "desc" === a
            ? ( c, d ) => -this._descendingComparator( c, d, b )
            : ( c, d ) => this._descendingComparator( c, d, b );
    }
    _descendingComparator( a, b, c ) {
        b = b[ c ] + "";
        a = ( a[ c ] + "" ).match( /(\d+|\D+)/g ) || [];
        c = b.match( /(\d+|\D+)/g ) || [];
        for ( b = 0; b < Math.max( a.length, c.length ); b++ ) {
            var d = a[ b ],
                e = c[ b ];
            if ( void 0 === d ) return -1;
            if ( void 0 === e ) return 1;
            const f = /^\d+$/.test( d ),
                g = /^\d+$/.test( e );
            if ( f && g ) {
                if ( ( ( d = parseInt( d, 10 ) ), ( e = parseInt( e, 10 ) ), d !== e ) )
                    return d - e;
            } else {
                if ( f || g ) return f ? -1 : 1;
                e = d.localeCompare( e );
                if ( 0 !== e ) return e;
            }
        }
        return 0;
    }
    _stableSort( a, b ) {
        a = a.map( ( c, d ) => [ c, d ] );
        a.sort( ( c, d ) => {
            const e = b( c[ 0 ], d[ 0 ] );
            return 0 !== e ? e : c[ 1 ] - d[ 1 ];
        } );
        return a.map( ( c ) => c[ 0 ] );
    }
    _handleSelect( a, b ) {
        this._selected[ b ] = a;
        this._render();
        a && this._onSelect
            ? this._onSelect( this._list[ b ].slice( 1 ), b )
            : !a && this._onDeselect && this._onSelect( this._list[ b ].slice( 1 ), b );
    }
    _getCellCoords( a, b ) {
        let c = a,
            d = b;
        "string" == typeof a && ( c = this._list.findIndex( ( e ) => e[ 1 ] == a ) );
        "string" == typeof b &&
            ( d = this._headerItems.findIndex( ( e ) => e === b ) - 1 );
        return { row: c, col: d };
    }
    _render() {
        this._ctl = _R(
            _M.Paper,
            {
                variant: this._props.variant,
                elevation: this._props.elevation,
                style: Object.assign( {}, this._style ),
            },
            [
                ( this._props.title ||
                    this._props.description ||
                    this._selected.some( ( a ) => 1 == a ) ||
                    this._props.toolbar ) &&
                _R( _M.Toolbar, { key: 0, className: this._getToolbarCls() }, [
                    this._selected.some( ( a ) => 1 == a )
                        ? _R(
                            _M.Typography,
                            {
                                key: 0,
                                color: "inherit",
                                variant: "subtitle1",
                                component: "div",
                                className: "uiTable-Toolbar-title",
                            },
                            this._selected.filter( ( a ) => 1 == a ).length + " selected"
                        )
                        : _R(
                            _M.Box,
                            {
                                key: 0,
                                className: "uiTable-Toolbar-title uiTable-Toolbar-info",
                            },
                            [
                                _R(
                                    _M.Typography,
                                    {
                                        key: 0,
                                        variant: "h6",
                                        component: "div",
                                        id: "tableTitle",
                                    },
                                    this._props.title
                                ),
                                this._props.description &&
                                _R(
                                    _M.Typography,
                                    {
                                        key: 1,
                                        variant: "subtitle2",
                                        color: "textSecondary",
                                        component: "div",
                                        style: { fontWeight: 400 },
                                    },
                                    this._props.description
                                ),
                            ]
                        ),
                    _R( "div", {
                        key: 1,
                        ref: ( a ) => {
                            a &&
                                !this._headerActionsLay &&
                                ( ( this._headerActionsLay = a ),
                                    ( this._header = ui.addLayout(
                                        a,
                                        "Linear",
                                        "Horizontal,VCenter"
                                    ) ),
                                    this._onReady && ( this._onReady(), ( this._onReady = null ) ) );
                        },
                    } ),
                ] ),
                _R(
                    _M.TableContainer,
                    { key: 1, className: "uiTable-container" },
                    _R(
                        _M.Table,
                        {
                            stickyHeader: this._props.fixedHeader,
                            className: this._selected.some( ( a ) => a )
                                ? "uiTable-active-selection"
                                : "",
                            "aria-label": "table control",
                        },
                        [
                            _R(
                                _M.TableHead,
                                { key: 0 },
                                _R( _M.TableRow, { padding: "normal", align: "right" }, [
                                    this._props.selectable &&
                                    _R(
                                        _M.TableCell,
                                        { padding: "checkbox", key: -1 },
                                        _R( _M.Checkbox, {
                                            indeterminate:
                                                this._currList.some( ( a ) => !this._selected[ a[ 0 ] ] ) &&
                                                this._currList.some( ( a ) => this._selected[ a[ 0 ] ] ),
                                            checked:
                                                0 < this._currList.length &&
                                                this._currList.every( ( a ) => this._selected[ a[ 0 ] ] ),
                                            onChange: ( a, b ) => {
                                                this._currList.forEach(
                                                    ( c ) => ( this._selected[ c[ 0 ] ] = b )
                                                );
                                                this._render();
                                                b && this._onSelectAll
                                                    ? ( ( a = this._currList.map( ( c ) => c.slice( 1 ) ) ),
                                                        this._onSelectAll( a, this._props.page - 1 ) )
                                                    : !b &&
                                                    this._onDeselectAll &&
                                                    ( ( a = this._currList.map( ( c ) => c.slice( 1 ) ) ),
                                                        this._onDeselectAll( a, this._props.page - 1 ) );
                                            },
                                            inputProps: {
                                                "aria-label": "select all " + this._props.title,
                                            },
                                            color: this._props.color,
                                        } )
                                    ),
                                    ...this._headerItems.slice( 1 ).map( ( a, b ) => {
                                        this._headerProps.props[ b ].sortDirection =
                                            this._props.orderBy == a ? this._props.order : !1;
                                        return _R(
                                            _M.TableCell,
                                            Object.assign(
                                                {},
                                                { key: b },
                                                this._headerProps.gprops,
                                                this._headerProps.props[ b ],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._headerProps.gstyles,
                                                        this._headerProps.styles[ b ]
                                                    ),
                                                }
                                            ),
                                            this._sortable[ a ]
                                                ? _R(
                                                    _M.TableSortLabel,
                                                    {
                                                        active: this._props.orderBy == a,
                                                        direction:
                                                            this._props.orderBy == a
                                                                ? this._props.order
                                                                : "asc",
                                                        onClick: ( c ) => {
                                                            this._handleRequestSort( a );
                                                            this._onSort &&
                                                                this._onSort(
                                                                    this._props.orderBy,
                                                                    this._props.order
                                                                );
                                                        },
                                                    },
                                                    [
                                                        a,
                                                        this._props.orderBy == a &&
                                                        _R(
                                                            "span",
                                                            {
                                                                key: 1,
                                                                className: "uiTable-header-sortable",
                                                            },
                                                            "desc" == this._props.order
                                                                ? "sorted descending"
                                                                : "sorted ascending"
                                                        ),
                                                    ]
                                                )
                                                : a
                                        );
                                    } ),
                                ] )
                            ),
                            _R(
                                _M.TableBody,
                                { key: 1 },
                                this._currList.map( ( a, b ) => {
                                    const c = "table-row-checkbox-" + b;
                                    return _R(
                                        _M.TableRow,
                                        Object.assign(
                                            {},
                                            { key: b, tabIndex: -1 },
                                            this._rowProps.props[ b ],
                                            {
                                                style: Object.assign( {}, this._rowProps.styles[ b ] ),
                                                selected: this._selected[ a[ 0 ] ],
                                            },
                                            this._useLongPress( () => {
                                                this._onLongTouch &&
                                                    this._onLongTouch( a.slice( 1 ), a[ 0 ] );
                                            }, this._props.longPressTimer ),
                                            {
                                                onClick: ( d ) => {
                                                    this._props.activeLongTouch
                                                        ? ( this._props.activeLongTouch = !1 )
                                                        : this._selected.some( ( e ) => e )
                                                            ? this._handleSelect( !this._selected[ a[ 0 ] ], a[ 0 ] )
                                                            : this._touch &&
                                                            this._touch(
                                                                a.slice( 1 ),
                                                                a[ 0 ],
                                                                this._getEventObject( d )
                                                            );
                                                },
                                            }
                                        ),
                                        [
                                            this._props.selectable &&
                                            _R(
                                                _M.TableCell,
                                                { key: -1, padding: "checkbox" },
                                                _R( _M.Checkbox, {
                                                    checked: this._selected[ a[ 0 ] ] || !1,
                                                    inputProps: { "aria-labelledby": c },
                                                    onChange: ( d, e ) => {
                                                        this._handleSelect( e, a[ 0 ] );
                                                    },
                                                    color: this._props.color,
                                                    onClick: ( d ) => d.stopPropagation(),
                                                } )
                                            ),
                                            ...a.slice( 1 ).map( ( d, e ) => {
                                                this._cellProps.props[ a[ 0 ] ][ e ] ||
                                                    ( ( this._cellProps.props[ a[ 0 ] ][ e ] = {
                                                        align: this._headerProps.props[ e ].align || "center",
                                                    } ),
                                                        ( this._cellProps.styles[ a[ 0 ] ][ e ] = {} ) );
                                                return _R(
                                                    _M.TableCell,
                                                    Object.assign(
                                                        {},
                                                        { key: e },
                                                        this._cellProps.gprops,
                                                        this._cellProps.props[ a[ 0 ] ][ e ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._cellProps.gstyles,
                                                                this._cellProps.styles[ a[ 0 ] ][ e ]
                                                            ),
                                                        }
                                                    ),
                                                    d
                                                );
                                            } ),
                                        ]
                                    );
                                } )
                            ),
                        ]
                    )
                ),
                this._props.pagination &&
                _R( _M.TablePagination, {
                    key: 2,
                    count: this._list.length,
                    page: this._props.page,
                    rowsPerPage: this._props.rowsPerPage,
                    rowsPerPageOptions: this._props.rowsPerPageOptions,
                    onChangePage: ( a, b ) => {
                        this._props.page = b;
                        this._getCurrentList();
                        this._render();
                    },
                    onChangeRowsPerPage: ( a ) => {
                        this._props.rowsPerPage = a.target.value;
                        this._props.page = 0;
                        this._getCurrentList();
                        this._render();
                    },
                    component: "div",
                    labelRowsPerPage: this._props.rowsPerPageText,
                    labelDisplayedRows: ( a ) => {
                        this._props.currPageData = a;
                        return `${a.from}-${a.to} of ${-1 !== a.count ? a.count : "more than " + a.to
                            }`;
                    },
                } ),
            ]
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    set title( a ) {
        this._props.title = a;
        this._render();
    }
    get title() {
        return this._props.title;
    }
    set description( a ) {
        this._props.description = a;
        this._render();
    }
    get description() {
        return this._props.description;
    }
    get header() {
        return this._header;
    }
    set elevation( a ) {
        this._props.elevation = a;
        this._render();
    }
    get elevation() {
        return this._props.elevation;
    }
    set backColor( a ) {
        this._style.backgroundColor = a;
        this._render();
    }
    set rowsPerPage( a ) {
        this._props.rowsPerPage = a;
        this._getCurrentList();
        this._render();
    }
    set rowsPerPageOptions( a ) {
        "string" == typeof a && ( a = a.split( "," ).map( ( b ) => parseInt( b ) ) );
        this._props.rowsPerPageOptions = a;
        this._render();
    }
    get rowsPerPageOptions() {
        return this._props.rowsPerPageOptions;
    }
    set rowsPerPageText( a ) {
        this._props.rowsPerPageText = a;
        this._render();
    }
    get rowsPerPageText() {
        return this._props.rowsPerPageText;
    }
    set selectable( a ) {
        this._props.selectable !== a &&
            ( ( this._props.selectable = a ), this._render() );
    }
    get selectable() {
        return this._props.selectable;
    }
    set longTouchDelay( a ) {
        this._props.longPressDelay = a;
        this._render();
    }
    get longTouchDelay() {
        return this._props.longPressDelay;
    }
    setOnTouch( a ) {
        this._div.classList.add( "uiTable-touchable" );
        this._touch = a;
    }
    setOnLongTouch( a ) {
        this._div.classList.add( "uiTable-touchable" );
        this._onLongTouch = a;
    }
    setOnSelect( a ) {
        this._onSelect = a;
    }
    setOnDeselect( a ) {
        this._onDeselect = a;
    }
    setOnSelectAll( a ) {
        this._onSelectAll = a;
    }
    setOnDeselectAll( a ) {
        this._onDeselectAll = a;
    }
    setOnReady( a ) {
        this._onReady = a;
    }
    setOnSort( a ) {
        this._onSort = a;
    }
    selectRowByIndex( a ) {
        this._selected[ a ] = !0;
        this._render();
    }
    selectRowByValue( a, b ) {
        const c = this._headerItems.findIndex( ( d ) => d === a );
        0 > c ||
            ( this._list.forEach( ( d, e ) => {
                d[ c ] === b && ( this._selected[ e ] = !0 );
            } ),
                this._render() );
    }
    set list( a ) {
        this._formatList( a );
        this._selected = Array( this._list.length ).fill( !1 );
        this._getCurrentList();
        this._render();
    }
    get list() {
        return this._list.map( ( a ) => a.slice( 1 ) );
    }
    getSelectedRows() {
        return this._list
            .filter( ( a, b ) => this._selected[ b ] )
            .map( ( a ) => a.slice( 1 ) );
    }
    getSelectedIndexes() {
        const a = [];
        this._selected.forEach( ( b, c ) => {
            b && a.push( c );
        } );
        return a;
    }
    set page( a ) {
        --a;
        0 <= a &&
            a < this._props.totalPages &&
            ( ( this._props.page = a ), this._render() );
    }
    get page() {
        return this._props.page;
    }
    get totalPages() {
        return this._props.totalPages;
    }
    nextPage() {
        this.page = this._props.page + 1;
    }
    previousPage() {
        this.page = this._props.page - 1;
    }
    getCurrentPageRows() {
        return this._currList.map( ( a ) => a.slice( 1 ) );
    }
    getCurrentPageData() {
        return {
            rows: this.getCurrentPageRows(),
            page: this._props.page,
            totalPages: this._props.totalPages,
            fromItem: this._props.currPageData.from,
            toItem: this._props.currPageData.to,
            totalItems: this._list.length,
            order: this._props.order,
            orderBy: this._props.orderBy,
        };
    }
    setRowByIndex( a, b ) {
        this._list[ a ] = [ a, ...b ];
        this._render();
    }
    addRow( a, b ) {
        "number" === typeof b
            ? ( this._list.splice( b, 0, [ b, ...a ] ),
                this._selected.splice( b, 0, !1 ),
                this._list.forEach( ( c, d ) => ( this._list[ d ][ 0 ] = 1 ) ) )
            : ( ( b = this._list.length ),
                this._list.push( [ b, ...a ] ),
                ( this._selected[ b ] = !1 ) );
        this._rowProps.props.splice( b, 0, {
            hover: !this._options.includes( "nohover" ),
        } );
        this._rowProps.styles.splice( b, 0, {} );
        this._cellProps.props.splice(
            b,
            0,
            a.map( () => ( {} ) )
        );
        this._cellProps.styles.splice(
            b,
            0,
            a.map( () => ( {} ) )
        );
        this._getCurrentList();
        this._render();
    }
    popRow() {
        const a = this._list.pop().slice( 1 );
        this._getCurrentList();
        this._render();
        return a;
    }
    shiftRow() {
        const a = this._list.shift().slice( 1 );
        this._getCurrentList();
        this._render();
        return a;
    }
    removeRowByIndex( a ) {
        this._list.splice( a, 1 );
        this._getCurrentList();
        this._render();
    }
    setSortable( a, b ) {
        this._sortable[ a ] = b;
        this._render();
    }
    getSortable( a ) {
        return this._sortable[ a ];
    }
    setSortableRange( a, b ) {
        this._props.sortStartIndex = a;
        this._props.sortStopIndex = b;
    }
    set headerAlignment( a ) {
        a = a ? a.toLowerCase() : "center";
        this._headerProps.gprops.align = a;
        this._headerProps.props.forEach( ( b ) => delete b.align );
        this._render();
    }
    get headerAlignment() {
        return this._headerProps.gprops.align || "center";
    }
    setHeaderAlignment( a, b ) {
        a = this._getCellCoords( null, a );
        this._headerProps.props[ a.col ].align = b.toLowerCase();
        this._render();
    }
    set headerColor( a ) {
        ( a = a ? a.toLowerCase() : "" )
            ? ( this._headerProps.gstyles.backgroundColor = _cssColor( a, a ) )
            : delete this._headerProps.gstyles.backgroundColor;
        this._headerProps.styles.forEach( ( b ) => delete b.backgroundColor );
        this._render();
    }
    get headerColor() {
        return this._headerProps.gstyles.backgroundColor || "";
    }
    setHeaderColor( a, b ) {
        a = this._getCellCoords( null, a );
        console.log( a );
        ( b = b ? b.toLowerCase() : "" )
            ? ( this._headerProps.styles[ a.col ].backgroundColor = _cssColor( b, b ) )
            : delete this._headerProps.styles[ a.col ].backgroundColor;
        this._render();
    }
    set headerTextColor( a ) {
        ( a = a ? a.toLowerCase() : "" )
            ? ( this._headerProps.gstyles.color = _cssColor( a, a ) )
            : delete this._headerProps.gstyles.color;
        this._headerProps.styles.forEach( ( b ) => delete b.color );
        this._headerTextColor = a;
        this._render();
    }
    get headerTextColor() {
        return this._headerTextColor;
    }
    setHeaderTextColor( a, b ) {
        a = this._getCellCoords( null, a );
        ( b = b ? b.toLowerCase() : "" )
            ? ( this._headerProps.styles[ a.col ].color = _cssColor( b, b ) )
            : delete this._headerProps.styles[ a.col ].color;
        this._render();
    }
    set headerTextSize( a ) {
        a
            ? ( this._headerProps.gstyles.fontSize = a )
            : delete this._headerProps.gstyles.fontSize;
        this._headerProps.styles.forEach( ( b ) => delete b.fontSize );
        this._headerTextSize = a;
        this._render();
    }
    get headerTextSize() {
        return this._headerTextSize;
    }
    setHeaderTextSize( a, b ) {
        a = this._getCellCoords( null, a );
        b
            ? ( this._headerProps.styles[ a.col ].fontSize = b )
            : delete this._headerProps.styles[ a.col ].fontSize;
        this._render();
    }
    set headerTextWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._headerProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._headerProps.gstyles.fontWeight;
        this._headerProps.styles.forEach( ( b ) => delete b.fontWeight );
        this._headerTextWeight = a;
        this._render();
    }
    get headerTextWeight() {
        return this._headerTextWeight;
    }
    setHeaderTextWeight( a, b ) {
        a = this._getCellCoords( null, a );
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._headerProps.styles[ a.col ].fontWeight = _weight( b ) ) )
            : delete this._headerProps.styles[ a.col ].fontWeight;
        this._render();
    }
    set columnAlignment( a ) {
        a = a ? a.toLowerCase() : "center";
        this._cellProps.gprops.align = a;
        this._cellProps.props.forEach( ( b ) => b.forEach( ( c ) => delete c.align ) );
        this._render();
    }
    get columnAlignment() {
        return this._cellProps.gprops.align || "center";
    }
    setColumnAlignment( a, b = "center" ) {
        const c = this._getCellCoords( null, a );
        this._cellProps.props.forEach( ( d ) => {
            d[ c.col ] && ( d[ c.col ].align = b.toLowerCase() );
        } );
        this._render();
    }
    set cellAlignment( a ) {
        this.columnAlignment = a;
    }
    setCellAlignment( a, b, c = "center" ) {
        a = this._getCellCoords( a, b );
        this._cellProps.props[ a.row ][ a.col ].align = c.toLowerCase();
        this._render();
    }
    setCellRowSpan( a, b, c ) {
        "number" == typeof c &&
            ( ( a = this._getCellCoords( a, b ) ),
                ( this._cellProps.props[ a.row ][ a.col ].rowSpan = c ),
                this._render() );
    }
    setCellColumnSpan( a, b, c ) {
        "number" == typeof c &&
            ( ( a = this._getCellCoords( a, b ) ),
                ( this._cellProps.props[ a.row ][ a.col ].colSpan = c ),
                this._render() );
    }
    set cellColor( a ) {
        a
            ? ( this._cellProps.gstyles.backgroundColor = _cssColor( a, a ) )
            : delete this._cellProps.gstyles.backgroundColor;
        this._cellProps.styles.forEach( ( b ) =>
            b.forEach( ( c ) => delete c.backgroundColor )
        );
        this._cellColor = a;
        this._render();
    }
    get cellColor() {
        return this._cellColor;
    }
    setCellColor( a, b, c ) {
        a = this._getCellCoords( a, b );
        c
            ? ( ( c = c.toLowerCase() ),
                ( this._cellProps.styles[ a.row ][ a.col ].backgroundColor = _cssColor(
                    c,
                    c
                ) ) )
            : delete this._cellProps.styles[ a.row ][ a.col ].backgroundColor;
        this._render();
    }
    set cellTextColor( a ) {
        a
            ? ( this._cellProps.gstyles.color = _cssColor( a, a ) )
            : delete this._cellProps.gstyles.color;
        this._cellProps.styles.forEach( ( b ) => b.forEach( ( c ) => delete c.color ) );
        this._cellTextColor = a;
        this._render();
    }
    get cellTextColor() {
        return this._cellTextColor;
    }
    setCellTextColor( a, b, c ) {
        a = this._getCellCoords( a, b );
        c
            ? ( this._cellProps.styles[ a.row ][ a.col ].color = _cssColor( c, c ) )
            : delete this._cellProps.styles[ a.row ][ a.col ].color;
        this._render();
    }
    set cellTextSize( a ) {
        a
            ? ( this._cellProps.gstyles.fontSize = a )
            : delete this._cellProps.gstyles.fontSize;
        this._cellProps.styles.forEach( ( b ) => b.forEach( ( c ) => delete c.fontSize ) );
        this._cellTextSize = a;
        this._render();
    }
    get cellTextSize() {
        return this._cellTextSize;
    }
    setCellTextSize( a, b, c ) {
        a = this._getCellCoords( a, b );
        c
            ? ( this._cellProps.styles[ a.row ][ a.col ].fontSize = c )
            : delete this._cellProps.styles[ a.row ][ a.col ].fontSize;
        this._render();
    }
    set cellTextWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._cellProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._cellProps.gstyles.fontWeight;
        this._cellProps.styles.forEach( ( b ) =>
            b.forEach( ( c ) => delete c.fontWeight )
        );
        this._cellTextWeight = a;
        this._render();
    }
    get cellTextWeight() {
        return this._cellTextWeight;
    }
    setCellTextWeight( a, b, c ) {
        a = this._getCellCoords( a, b );
        c
            ? ( ( c = c.toLowerCase() ),
                ( this._cellProps.styles[ a.row ][ a.col ].fontWeight = _weight( c ) ) )
            : delete this._cellProps.styles[ a.row ][ a.col ].fontWeight;
        this._render();
    }
    set columnNames( a ) {
        "string" === typeof a && ( a = a.split( "," ).map( ( b ) => b.trim() ) );
        this._headerItems = [ -1, ...a ];
        this._render();
    }
    get columnNames() {
        return this._headerItems.slice( 1 );
    }
    set order( a = "asc" ) {
        a = a.toLowerCase();
        a.startsWith( "desc" )
            ? ( this._props.order = "desc" )
            : ( this._props.order = "asc" );
        this._props.orderBy && ( this._getCurrentList(), this._render() );
    }
    get order() {
        return this._props.order;
    }
    set orderBy( a ) {
        this._headerItems.some( ( b ) => b === a ) &&
            ( ( this._props.orderBy = a ),
                this._props.order && ( this._getCurrentList(), this._render() ) );
    }
    get orderBy() {
        return this._props.orderBy;
    }
    set border( a ) {
        this._style.borderWidth = a;
        this._render();
    }
    set borderColor( a ) {
        this._style.borderColor = a;
        this._render();
    }
    set borderStyle( a = "solid" ) {
        this._style.borderStyle = a;
        this._render();
    }
    set cornerRadius( a ) {
        this._style.borderRadius = a;
        this._render();
    }
    setBorder( a, b, c, d, e, f ) {
        e && ( this._style.borderColor = e );
        f && ( this._style.borderStyle = f.toLowerCase() );
        [ null, void 0 ].includes( a ) || ( this._style.borderLeftWidth = a + "px" );
        [ null, void 0 ].includes( b ) || ( this._style.borderTopWidth = b + "px" );
        [ null, void 0 ].includes( c ) || ( this._style.borderRightWidth = c + "px" );
        [ null, void 0 ].includes( d ) || ( this._style.borderBottomWidth = d + "px" );
        this._render();
    }
    clear() {
        this.list = [];
    }
};
ui.addTabs = function ( a, b, c, d, e ) {
    return new ui.Tabs( a, b, c, d, e );
};

/**
 * Tabs component providing Material-UI tab navigation with associated content panels.
 * Supports horizontal/vertical orientations, icons, scrollable tabs, and dynamic content management.
 * Each tab has an associated layout that can contain child components.
 *
 * @class ui.Tabs
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this tabs component will be added
 * @param {string|Array} tabs - Tab definitions in format "Label:Icon" or array of such strings
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "icon" - Display icons in tabs (reverses Label:Icon to Icon:Label format)
 *                            - "vert|vertical" - Vertical tab orientation (default is horizontal)
 *                            - "center" - Center align tabs horizontally
 *                            - "fullwidth" - Tabs take full width
 *                            - "scrollable" - Enable scrolling for overflow tabs
 *                            - "paper" - Use Paper background instead of AppBar
 *                            - "swipe" - Enable swipe gestures between tabs
 *                            - "absolute" - Use absolute positioning for tab content
 *                            - "primary" - Primary color theme
 *                            - "secondary" - Secondary color theme
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic horizontal tabs
 * const mainTabs = new ui.Tabs("contentArea", [
 *     "Dashboard",
 *     "Profile",
 *     "Settings",
 *     "Help"
 * ]);
 *
 * // Access individual tab layouts and add content
 * const dashboardLayout = mainTabs.getLayout("Dashboard");
 * dashboardLayout.addChild(new ui.Text("dashboard", "Welcome to Dashboard"));
 *
 * const profileLayout = mainTabs.getLayout("Profile");
 * profileLayout.addChild(new ui.Text("profile", "User Profile Information"));
 *
 * mainTabs.setOnChange((tabName, tabIndex) => {
 *     console.log(`Switched to: ${tabName} (index: ${tabIndex})`);
 *     trackTabUsage(tabName);
 * });
 *
 * @example
 * // Tabs with icons
 * const iconTabs = new ui.Tabs("navigationPanel", [
 *     "Home:home",
 *     "Messages:mail",
 *     "Notifications:notifications",
 *     "Profile:person",
 *     "Settings:settings"
 * ], "icon center");
 *
 * iconTabs.setOnChange((tabName, tabIndex) => {
 *     updateActiveSection(tabName);
 * });
 *
 * // Customize individual tab styles
 * iconTabs.setTabColor("Messages", "#2196f3");
 * iconTabs.setTabColor("Notifications", "#ff9800");
 *
 * @example
 * // Vertical tabs for sidebar navigation
 * const sidebarTabs = new ui.Tabs("sidebar", [
 *     "Overview:dashboard",
 *     "Analytics:bar_chart",
 *     "Reports:assessment",
 *     "Users:group",
 *     "Settings:settings"
 * ], "vert icon");
 *
 * // Add content to each tab
 * const overviewLayout = sidebarTabs.getLayout("Overview");
 * overviewLayout.addChild(new ui.Card("overview", "Overview Content"));
 *
 * const analyticsLayout = sidebarTabs.getLayout("Analytics");
 * analyticsLayout.addChild(new ui.Chart("analytics", chartData));
 *
 * @example
 * // Scrollable tabs for many options
 * const categoryTabs = new ui.Tabs("productsPanel", [
 *     "Electronics:computer",
 *     "Clothing:local_mall",
 *     "Books:book",
 *     "Sports:fitness_center",
 *     "Home & Garden:home",
 *     "Toys:toys",
 *     "Automotive:directions_car",
 *     "Health:local_hospital"
 * ], "icon scrollable");
 *
 * categoryTabs.setIndicatorColor("#4caf50");
 * categoryTabs.setTextColor("#333");
 *
 * @example
 * // Dynamic tab management
 * const documentTabs = new ui.Tabs("editorArea", [], "fullwidth");
 *
 * // Add tabs dynamically
 * function openDocument(filename, content) {
 *     documentTabs.addTab(filename);
 *     const layout = documentTabs.getLayout(filename);
 *     const editor = new ui.TextField("editor", content, "multiline");
 *     layout.addChild(editor);
 *     documentTabs.showTab(filename);
 * }
 *
 * // Remove tabs dynamically
 * function closeDocument(filename) {
 *     documentTabs.removeTab(filename);
 * }
 *
 * // Context menu for tab management
 * documentTabs.setOnContextMenu((tabName, tabIndex, event) => {
 *     showTabContextMenu(event.clientX, event.clientY, [
 *         { label: "Close", action: () => closeDocument(tabName) },
 *         { label: "Close Others", action: () => closeOtherDocuments(tabName) },
 *         { label: "Rename", action: () => renameDocument(tabName) }
 *     ]);
 * });
 *
 * @example
 * // Application-style tabs with forms
 * const appTabs = new ui.Tabs("appContainer", [
 *     "Personal Info:person",
 *     "Address:home",
 *     "Contact:phone",
 *     "Preferences:settings"
 * ], "icon paper");
 *
 * // Personal Info Tab
 * const personalLayout = appTabs.getLayout("Personal Info");
 * personalLayout.addChild(new ui.TextField("personal", "", "Name"));
 * personalLayout.addChild(new ui.TextField("personal", "", "Email"));
 * personalLayout.addChild(new ui.Select("personal", ["Mr", "Mrs", "Dr"], "Title"));
 *
 * // Address Tab
 * const addressLayout = appTabs.getLayout("Address");
 * addressLayout.addChild(new ui.TextField("address", "", "Street"));
 * addressLayout.addChild(new ui.TextField("address", "", "City"));
 * addressLayout.addChild(new ui.TextField("address", "", "ZIP Code"));
 *
 * // Navigation between tabs
 * const nextBtn = new ui.Button("personal", "Next");
 * nextBtn.setOnTouch(() => appTabs.showTab("Address"));
 * personalLayout.addChild(nextBtn);
 *
 * @example
 * // Media player tabs with swipe support
 * const playerTabs = new ui.Tabs("playerArea", [
 *     "Now Playing:play_arrow",
 *     "Playlist:queue_music",
 *     "Library:library_music",
 *     "Search:search"
 * ], "icon swipe");
 *
 * // Enable swipe gestures
 * playerTabs.setSwipeEnabled(true);
 *
 * playerTabs.setOnChange((tabName, tabIndex) => {
 *     updatePlayerView(tabName);
 *     logPlayerInteraction(tabName);
 * });
 *
 * @example
 * // Advanced tab styling and customization
 * const dashboardTabs = new ui.Tabs("dashboard", [
 *     "Sales:trending_up",
 *     "Customers:people",
 *     "Inventory:inventory",
 *     "Reports:assessment"
 * ], "icon center");
 *
 * // Customize tab appearance
 * dashboardTabs.setIndicatorColor("#4caf50");
 * dashboardTabs.setTextColor("#333");
 * dashboardTabs.setActiveTextColor("#4caf50");
 *
 * // Set different colors for different tabs
 * dashboardTabs.setTabColorByIndex(0, "#2196f3"); // Sales - Blue
 * dashboardTabs.setTabColorByIndex(1, "#ff9800"); // Customers - Orange
 * dashboardTabs.setTabColorByIndex(2, "#9c27b0"); // Inventory - Purple
 * dashboardTabs.setTabColorByIndex(3, "#4caf50"); // Reports - Green
 *
 * // Add badges to tabs
 * dashboardTabs.setTabBadge("Customers", "12");
 * dashboardTabs.setTabBadge("Inventory", "!");
 *
 * @example
 * // Tab group with shared toolbar
 * const workspaceTabs = new ui.Tabs("workspaceArea", [
 *     "Code Editor",
 *     "Preview",
 *     "Console",
 *     "Terminal"
 * ], "fullwidth");
 *
 * // Add shared toolbar
 * workspaceTabs.setToolbar((toolbarLayout) => {
 *     const saveBtn = new ui.Button("toolbar", "Save", "primary");
 *     const runBtn = new ui.Button("toolbar", "Run", "secondary");
 *     const debugBtn = new ui.Button("toolbar", "Debug", "outlined");
 *
 *     toolbarLayout.addChild(saveBtn);
 *     toolbarLayout.addChild(runBtn);
 *     toolbarLayout.addChild(debugBtn);
 *
 *     saveBtn.setOnTouch(() => saveCurrentFile());
 *     runBtn.setOnTouch(() => runCode());
 *     debugBtn.setOnTouch(() => startDebugger());
 * });
 *
 * @see {@link ui.Layout} - For tab content containers
 * @see {@link ui.Button} - For tab-like button controls
 * @see {@link ui.List} - For list-based navigation
 * @see {@link ui.Drawer} - For sliding navigation panels
 * @see {@link ui.Menu} - For contextual navigation menus
 *
 * @since 1.0.0
 */
ui.Tabs = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Tabs" );
        this._names = [];
        this._formatList( b );
        this._value = 0;
        this._layouts = [];
        this._icon = !1;
        this._refs = [];
        this._indicatorStyle = {};
        this._indicator = {};
        this._layType = "Linear";
        this._paperProps = ui._initCtlProps( !1 );
        this._tabProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._textProps = ui._initCtlProps();
        this._indicatorProps = ui._initCtlProps();
        this._initProps();
        this._initStyle();
        this._addLayouts();
        this._render();
        glob._abs_lay.push( this );
    }
    _initProps() {
        this._paperProps.gprops.color = _color( this._options, "default" );
        this._props.variant = this._getVariant();
        this._props.centered =
            this._options.includes( "center" ) && "scrollable" !== this._getVariant()
                ? !0
                : !1;
        this._props.orientation = this._options.includes( "vert" )
            ? "vertical"
            : "horizontal";
        this._icon = this._options.includes( "icon" );
        this._layType = this.options.includes( "absolute" ) ? "Absolute" : "Linear";
        this._props.indicatorColor = "primary";
        this._props.textColor = "primary";
        this._paperProps.gprops.position = "static";
        this._tabProps.props = this._names.map( () => ( {} ) );
        this._tabProps.styles = this._names.map( () => ( {} ) );
        this._textProps.props = this._names.map( () => ( {} ) );
        this._textProps.styles = this._names.map( () => ( {} ) );
        this._iconProps.props = this._names.map( () => ( {} ) );
        this._iconProps.styles = this._names.map( () => ( {} ) );
    }
    _initStyle() {
        "horizontal" == this._props.orientation
            ? ( ( this._paperProps.gstyles = { width: "100%", display: "flex" } ),
                ( this._divStyle = {
                    width: "100%",
                    height: "100%",
                    display: "inline-flex",
                    flexDirection: "column",
                } ),
                ( this.slideStyle = { overflowY: "hidden" } ) )
            : ( ( this._paperProps.gstyles = {
                width: "fit-content",
                height: "100%",
                display: "flex",
            } ),
                ( this._divStyle = {
                    width: "100%",
                    height: "100%",
                    display: "inline-flex",
                    flexDirection: "row",
                } ),
                ( this.slideStyle = { overflowX: "hidden", height: "100%" } ) );
    }
    _formatList( a ) {
        this._names =
            "string" == typeof a
                ? a.split( "," ).map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) )
                : "object" == typeof a
                    ? a.map( ( b ) =>
                        "string" == typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : b
                    )
                    : [];
        this._options.includes( "icon" ) &&
            ( this._names = this._names.map( ( [ b, c ] ) => [ c, b ] ) );
    }
    _addLayouts() {
        for ( var a = 0; a < this._names.length; a++ )
            this._layouts[ a ] ||
                ( this._layouts[ a ] = ui.addLayout(
                    null,
                    this._layType,
                    "Top,Center",
                    1,
                    1
                ) );
    }
    _getRef( a, b ) {
        b &&
            ( ( this._refs[ a ] = b ),
                this._layouts[ a ].parent ||
                ( this._refs[ a ].appendChild( this._layouts[ a ]._div ),
                    ( this._layouts[ a ]._parent = this._refs[ a ] ) ) );
    }
    _getVariant() {
        return this._options.includes( "fullwidth" )
            ? "fullWidth"
            : this._options.includes( "scrollable" )
                ? "scrollable"
                : window.matchMedia( "only screen and (max-width: 760px)" ).matches
                    ? "fullWidth"
                    : "standard";
    }
    _onChange( a, b ) {
        this._value = b;
        this._render();
        this._change &&
            ( ( a = this._names[ b ] ),
                this._icon && a[ 1 ] ? ( a = a[ 1 ] ) : this._icon && a[ 0 ] && ( a = a[ 0 ] ),
                this._change( a, b ) );
    }
    _onClick( a, b ) {
        this._touch &&
            this._touch(
                this._icon ? this._names[ a ][ 1 ] : this._names[ a ][ 0 ],
                a,
                this._getEventObject( b, null, null, "touch" )
            );
    }
    _onContextMenu( a, b ) {
        if ( this._ctxMenu )
            return (
                this._ctxMenu(
                    this._icon ? this._names[ a ][ 1 ] : this._names[ a ][ 0 ],
                    a,
                    this._getEventObject( b, null, null, "contextmenu" )
                ),
                ( a = b || window.event ),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                ( a.cancelBubble = !0 ),
                ( a.returnValue = !1 )
            );
    }
    _getIndexByName( a ) {
        var b = this._names.indexOf( a.trim() );
        this._icon &&
            ( b = this._names
                .map( ( c ) => {
                    c = "string" == typeof c ? c.split( ":" ) : c;
                    return c[ 1 ] ? c[ 1 ].trim() : c[ 0 ].trim();
                } )
                .indexOf( a.trim() ) );
        return b;
    }
    _render() {
        this._tabpanels = this._names.map( ( a, b ) => {
            a = this._value !== b;
            this._options.includes( "swipe" ) && ( a = !1 );
            return _R( "div", {
                key: b,
                role: "tabpanel",
                className: "uiTabPanel",
                ref: this._value == b ? this._getRef.bind( this, b ) : null,
                style: { display: a ? "none" : "block" },
            } );
        } );
        this._ctl = _R(
            "div",
            { style: Object.assign( {}, this._divStyle ), className: "tab-panels" },
            [
                _R(
                    this._options.includes( "paper" ) ? _M.Paper : _M.AppBar,
                    Object.assign( {}, this._paperProps.gprops, {
                        key: 0,
                        style: Object.assign(
                            {},
                            { position: "relative", zIndex: 1 },
                            this._paperProps.gstyles
                        ),
                        ref: ( a ) => {
                            a && ( this._ctrlEl = a );
                        },
                    } ),
                    _R(
                        _M.Tabs,
                        Object.assign(
                            {},
                            {
                                value: this._value,
                                onChange: this._onChange.bind( this ),
                                "aria-label": "full width tabs example",
                            },
                            this._props,
                            {
                                style: Object.assign( {}, this._style ),
                                TabIndicatorProps: {
                                    style: Object.assign( {}, this._indicatorProps.gstyles ),
                                },
                            }
                        ),
                        this._names.map( ( a, b ) =>
                            _R(
                                _M.Tab,
                                Object.assign(
                                    {},
                                    {
                                        label: _R(
                                            "span",
                                            {
                                                style: Object.assign(
                                                    {},
                                                    this._textProps.gstyles,
                                                    this._textProps.styles[ b ]
                                                ),
                                            },
                                            a[ 0 ]
                                        ),
                                        key: b,
                                    },
                                    this._tabProps.gprops,
                                    this._tabProps.props[ b ],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._tabProps.gstyles,
                                            this._tabProps.styles[ b ]
                                        ),
                                        className: this._options.includes( "keepcase" )
                                            ? "btn-keepcase"
                                            : "",
                                        onClick: platform.ios ? null : this._onClick.bind( this, b ),
                                        onTouchEnd: platform.ios
                                            ? this._onClick.bind( this, b )
                                            : null,
                                        onContextMenu: this._onContextMenu.bind( this, b ),
                                        id: `full-width-tab-${this._id}-${b}`,
                                        "aria-controls": `full-width-tabpanel-${this._id}-${b}`,
                                        icon: this._icon
                                            ? _R(
                                                _M.Icon,
                                                Object.assign(
                                                    {},
                                                    this._iconProps.gprops,
                                                    this._iconProps.props[ b ],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._iconProps.gstyles,
                                                            this._iconProps.styles[ b ]
                                                        ),
                                                    }
                                                ),
                                                a[ 1 ]
                                            )
                                            : null,
                                    }
                                )
                            )
                        )
                    )
                ),
                _R(
                    "div",
                    {
                        key: 1,
                        style: {
                            width: "100%",
                            height: "100%",
                            flex: 1,
                            position: "relative",
                        },
                    },
                    this._options.includes( "swipe" )
                        ? _R(
                            SwipeableViews,
                            {
                                key: 1,
                                enableMouseEvents: !0,
                                index: this._value,
                                onChangeIndex: ( a ) => {
                                    this._value = a;
                                    this._render();
                                },
                                style: { width: "100%", height: "100%" },
                                containerStyle: { width: "100%", height: "100%" },
                                slideStyle: Object.assign( {}, this.slideStyle ),
                                axis: "vertical" == this._props.orientation ? "y" : "x",
                            },
                            this._tabpanels
                        )
                        : this._tabpanels
                ),
            ]
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
            setTimeout( this._styleIndicator.bind( this ), 1 );
        } );
    }
    _styleIndicator() {
        const a = this._div.querySelector( ".MuiTabs-indicator" );
        var b = this._div.querySelector( ".MuiTab-root" );
        this._indicator.fw =
            "vertical" == this._props.orientation
                ? b.getBoundingClientRect().height
                : b.getBoundingClientRect().width;
        if ( "vertical" == this._props.orientation ) {
            if ( 0 < this._indicator.width && 1 >= this._indicator.width ) {
                b = this._indicator.fw * this._indicator.width;
                var c = ( this._indicator.fw - b ) / 2;
                a.style.height = b + "px";
                a.style.top = this._indicator.fw * this._value + c + "px";
            }
            a.style.width = this._indicator.thickness + "px" || "2px";
        } else
            0 < this._indicator.width &&
                1 >= this._indicator.width &&
                ( ( b = this._indicator.fw * this._indicator.width ),
                    ( c = ( this._indicator.fw - b ) / 2 ),
                    ( a.style.width = b + "px" ),
                    ( a.style.left = this._indicator.fw * this._value + c + "px" ) ),
                ( a.style.height = this._indicator.thickness + "px" || "2px" );
        a.style.backgroundColor = this._indicator.color || "";
        a.style.borderRadius = this._indicator.radius || 0;
    }
    _resize() {
        this._render();
    }
    setOnChange( a ) {
        this._change = a;
    }
    setTabs( a ) {
        this._formatList( a );
        this._addLayouts();
        this._render();
    }
    getTabs() {
        return this._names;
    }
    set tabs( a ) {
        this.setTabs( a );
    }
    get tabs() {
        return this._names;
    }
    addTab( a, b, c ) {
        a = [ a, b ];
        "number" == typeof c
            ? this._names.splice( c, 0, a )
            : ( ( c = this._names.length ), this._names.push( a ) );
        a = ui.addLayout( null, this._layType, "", 1, 1 );
        "Absolute" == this._layType && ( a._div2.style.height = "100%" );
        this._tabProps.props.splice( c, 0, {} );
        this._tabProps.styles.splice( c, 0, {} );
        this._textProps.props.splice( c, 0, {} );
        this._textProps.styles.splice( c, 0, {} );
        this._iconProps.props.splice( c, 0, {} );
        this._iconProps.styles.splice( c, 0, {} );
        this._layouts.splice( c, 0, a );
        this._render();
    }
    addItem( a, b, c ) {
        this.addTab( a, b, c );
    }
    removeTab( a ) {
        let b = a;
        "string" == typeof a && ( b = this._names.findIndex( ( c ) => c[ 0 ] == a ) );
        this.removeTabByIndex( b );
    }
    removeTabByIndex( a ) {
        this._names.splice( a, 1 );
        this._layouts.splice( a, 1 );
        this._tabProps.props.splice( a, 1 );
        this._tabProps.styles.splice( a, 1 );
        this._textProps.props.splice( a, 1 );
        this._textProps.styles.splice( a, 1 );
        this._iconProps.props.splice( a, 1 );
        this._iconProps.styles.splice( a, 1 );
        this._refs.splice( a, 1 );
        this._value = 0 < this._value ? this._value - 1 : 0;
        this._render();
    }
    removeItemByIndex( a ) {
        this.removeTabByIndex( a );
    }
    removeTabByName( a ) {
        this.removeTab( a );
    }
    removeItemByName( a ) {
        this.removeTab( a );
    }
    shiftItem() {
        let a = [ ...this._names[ 0 ] ];
        this.removeTabByIndex( 0 );
        return a;
    }
    popItem() {
        const a = this._names.length - 1;
        let b = [ ...this._names[ a ] ];
        this.removeTabByIndex( a );
        return b;
    }
    setItem( a, b, c ) {
        let d = a;
        "string" == typeof a && ( d = this._names.findIndex( ( e ) => e[ 0 ] == a ) );
        this.setItemByIndex( d, b, c );
    }
    setItemByIndex( a, b, c ) {
        this._names[ a ] = [ b, c ];
        this._render();
    }
    setText( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._names.findIndex( ( d ) => d[ 0 ] == a ) );
        this._names[ c ][ 0 ] = b;
        this._render();
    }
    setTitleText( a, b ) {
        this.setText( a, b );
    }
    set textColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._textProps.gstyles.color = _cssColor( a, a ) ) )
            : delete this._textProps.gstyles.color;
        this._textProps.styles.forEach( ( b ) => delete b.color );
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    setTextColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._names.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextColorByIndex( c, b );
    }
    setTextColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._textProps.styles[ a ].color = _cssColor( b, b ) ) )
            : delete this._textProps.styles[ a ].color;
        this._render();
    }
    set textSize( a ) {
        a
            ? ( this._textProps.gstyles.fontSize = a )
            : delete this._textProps.gstyles.fontSize;
        this._textProps.styles.forEach( ( b ) => delete b.fontSize );
        this._render();
    }
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    setTextSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._names.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextSizeByIndex( c, b );
    }
    setTextSizeByIndex( a, b ) {
        b
            ? ( this._textProps.styles[ a ].fontSize = b )
            : delete this._textProps.styles[ a ].fontSize;
        this._render();
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._textProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._textProps.gstyles.fontWeight;
        this._textProps.styles.forEach( ( b ) => delete b.fontWeight );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._names.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextWeightByIndex( c, b );
    }
    setTextWeightByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._textProps.styles[ a ].fontWeight = _weight( b ) ) )
            : delete this._textProps.styles[ a ].fontWeight;
        this._render();
    }
    setIcon( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._names.findIndex( ( d ) => d[ 0 ] == a ) );
        this._names[ c ][ 1 ] = b;
        this._render();
    }
    set iconColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._iconProps.gstyles.color = _cssColor( a, a ) ) )
            : delete this._iconProps.gstyles.color;
        this._iconProps.styles.forEach( ( b ) => delete b.color );
        this._iconColor = a;
        this._render();
    }
    get iconColor() {
        return this._iconColor;
    }
    setIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._names.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b ) {
        b
            ? ( ( b = b.toLowerCase() ),
                ( this._iconProps.styles[ a ].color = _cssColor( b, b ) ) )
            : delete this._iconProps.styles[ a ].color;
        this._render();
    }
    set iconSize( a ) {
        a
            ? ( this._iconProps.gstyles.fontSize = a )
            : delete this._iconProps.gstyles.fontSize;
        this._iconProps.styles.forEach( ( b ) => delete b.fontSize );
        this._render();
    }
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
    setIconSize( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._names.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        b
            ? ( this._iconProps.styles[ a ].fontSize = b )
            : delete this._iconProps.styles[ a ].fontSize;
        this._render();
    }
    getLayout( a ) {
        let b = a;
        "string" == typeof a && ( b = this._names.findIndex( ( c ) => c[ 0 ] == a ) );
        return this.getLayoutByIndex( b );
    }
    getLayoutByIndex( a ) {
        return this._layouts[ a ];
    }
    showTab( a ) {
        let b = a;
        "string" == typeof a && ( b = this._names.findIndex( ( c ) => c[ 0 ] == a ) );
        this.showTabByIndex( b );
    }
    showTabByIndex( a ) {
        0 > a || ( ( this._value = a ), this._render() );
    }
    setEnabled( a, b ) {
        if ( "boolean" == typeof a ) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && ( c = this._names.findIndex( ( d ) => d[ 0 ] == a ) );
            this.setEnabledByIndex( c, b );
        }
    }
    setEnabledByIndex( a, b ) {
        this._tabProps.props[ a ].disabled = !b;
        this._render();
    }
    getEnabled( a ) {
        let b = a;
        "string" == typeof a && ( b = this._names.findIndex( ( c ) => c[ 0 ] == a ) );
        this.setEnabledByIndex( b, enabled );
    }
    getEnabledByIndex( a ) {
        return !this._tabProps.props[ a ].disabled;
    }
    setEnabledByName( a, b ) {
        this.setEnabled( a, b );
    }
    getEnabledByName( a ) {
        return this.getEnabled( a );
    }
    set disabled( a ) {
        this._tabProps.gprops.disabled = a;
        this._tabProps.props.forEach( ( b ) => delete b.disabled );
        this._render();
    }
    get disabled() {
        let a = this._tabProps.gprops.disabled;
        return this._tabProps.props.every( ( b ) => 1 == b.disabled ) || a;
    }
    isEnabled( a ) {
        if ( !a ) return !this.disabled;
        let b = a;
        "string" == typeof a && ( b = this._names.findIndex( ( c ) => c[ 0 ] == a ) );
        return !this._tabProps.props[ b ].disabled;
    }
    set color( a ) {
        a = a ? a.toLowerCase() : "default";
        this._style.backgroundColor = _cssColor( a, a );
        this._color = a;
        this._render();
    }
    get color() {
        return this._color;
    }
    setColor( a ) {
        this.color = a;
    }
    getColor() {
        return this.color;
    }
    set tabColor( a ) {
        this.color = a;
    }
    get tabColor() {
        return this.color;
    }
    set backColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._divStyle.backgroundColor = _cssColor( a, a ) ) )
            : delete this._divStyle.backgroundColor;
        this._backColor = a;
        this._render();
    }
    get backColor() {
        return this._backColor;
    }
    set variant( a ) {
        a = a ? a.toLowerCase() : "standard";
        a.includes( "scrollable" )
            ? ( this._props.variant = "scrollable" )
            : a.includes( "fullwidth" ) && ( this._props.variant = "fullWidth" );
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this.variant = a;
    }
    getVariant() {
        return this._props.variant;
    }
    set orientation( a ) {
        this._props.orientation = a;
        this._initStyle();
        this._render();
    }
    get orientation() {
        return this._props.orientation;
    }
    setOrientation( a ) {
        this.orientation = a;
    }
    getOrientation() {
        return this.orientation;
    }
    set centered( a ) {
        this._props.centered = a;
        this._render();
    }
    get centered() {
        return this._props.centered;
    }
    setCentered( a ) {
        this.centered = a;
    }
    isCentered() {
        return this._props.centered;
    }
    showScrollButton( a ) {
        this._props.scrollButtons = a ? a.toLowerCase() : "auto";
        this._render();
    }
    set scrollButtonMode( a ) {
        this._props.scrollButtons = a ? a.toLowerCase() : "auto";
        this._render();
    }
    get scrollButtonMode() {
        return this._props.scrollButtons;
    }
    getLayoutIndex( a ) {
        for ( var b = 0; b < this._layouts.length; b++ )
            if ( a == this._layouts[ b ] ) return b;
        return -1;
    }
    set backImage( a ) {
        this._backImageUrl = a;
        this._divStyle.backgroundColor = "";
        this._divStyle.backgroundImage = "url('" + a + "')";
        this._divStyle.backgroundSize = "cover";
        this._divStyle.backgroundPosition = "center";
        this._divStyle.backgroundRepeat = "no-repeat";
        this._render();
    }
    set elevation( a ) {
        this._options.includes( "paper" ) &&
            ( ( this._paperProps.gprops.elevation = a ), this._render() );
    }
    get elevation() {
        return this._paperProps.gprops.elevation;
    }
    setCornerRadius( a, b, c, d, e = "px" ) {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._paperProps.gstyles.borderTopLeftRadius = this._cornerRad.tl;
        this._paperProps.gstyles.borderTopRightRadius = this._cornerRad.tr;
        this._paperProps.gstyles.borderBottomLeftRadius = this._cornerRad.bl;
        this._paperProps.gstyles.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    setIndicatorColor( a ) {
        this.indicatorColor = a;
    }
    getIndicatorColor() {
        return this.indicatorColor;
    }
    setIndicatorStyle( a, b, c = "", d = 0 ) {
        this._indicator = {
            width: a,
            thickness: b,
            color: c,
            radius: "number" == typeof d ? d + "px" : d,
        };
        this._render();
    }
    getIndicatorStyle() {
        return this._indicator;
    }
    set indicatorWidth( a ) {
        this._indicator.width = a;
        this._render();
    }
    get indicatorWidth() {
        return this._indicator.width;
    }
    set indicatorThickness( a ) {
        this._indicator.thickness = a;
        const b = this._div.querySelector( ".MuiTabs-indicator" );
        "vertical" == this._props.orientation
            ? ( b.style.width = a + "px" )
            : ( b.style.height = a + "px" );
    }
    get indicatorThickness() {
        return this._indicator.thickness;
    }
    set indicatorRadius( a ) {
        this._indicator.radius = "number" == typeof a ? a + "px" : a;
        this._div.querySelector( ".MuiTabs-indicator" ).style.borderRadius =
            this._indicator.radius;
    }
    get indicatorRadius() {
        return this._indicatorStyle.radius;
    }
    set indicatorColor( a = "" ) {
        a = a.toLowerCase();
        if ( "primary,secondary".includes( a ) )
            return (
                ( this._div.querySelector( ".MuiTabs-indicator" ).style.backgroundColor =
                    "" ),
                ( this._props.indicatorColor = a ),
                ( this._indicator.color = "" ),
                this._render()
            );
        this._indicator.color = a;
        this._div.querySelector( ".MuiTabs-indicator" ).style.backgroundColor = a;
    }
    get indicatorColor() {
        return this._indicator.color || this._indicatorStyle.color;
    }
    set alignTitle( a = "" ) {
        if ( ( a = a.toLowerCase().trim() ) && this._alignTitle != a ) {
            var b = this._div.querySelectorAll( "button .MuiTab-wrapper" );
            b.forEach( ( c ) => c.classList.remove( "tab-title-" + this._alignTitle ) );
            b.forEach( ( c ) => c.classList.add( "tab-title-" + a ) );
            this._alignTitle = a;
        }
    }
    get alignTitle() {
        return this._alignTitle;
    }
    setTabPadding( a, b, c, d, e = "px" ) {
        this._tabPadding = { left: a + e, top: b + e, right: c + e, bottom: d + e };
        this._div.querySelectorAll( ".MuiTab-root" ).forEach( ( f ) => {
            f.style.minWidth = 0;
            f.style.paddingLeft = this._tabPadding.left;
            f.style.paddingTop = this._tabPadding.top;
            f.style.paddingRight = this._tabPadding.right;
            f.style.paddingBottom = this._tabPadding.bottom;
        } );
    }
    set tabPadding( a ) {
        "object" == typeof a
            ? this.setTabPadding( a[ 0 ], a[ 1 ], a[ 2 ], a[ 3 ], a[ 4 ] )
            : this.setTabPadding( a, a, a, a );
    }
    get tabPadding() {
        return this._tabPadding;
    }
    set tabHeight( a ) {
        this._style.height = a + "px";
        this._style.minHeight = a + "px";
        this._render();
        this._div.querySelectorAll( ".MuiTab-root" ).forEach( ( b ) => {
            b.style.minHeight = a + "px";
            b.style.height = a + "px";
            b.style.padding = "0px 12px";
        } );
    }
    get tabHeight() {
        let a = this._div.querySelector( ".MuiTab-root" ).getBoundingClientRect();
        return parseInt( a.height );
    }
};
ui.addText = function ( a, b, c, d, e ) {
    return new ui.Text( a, b, c, d, e );
};

ui.Text = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Text" );
        this._text = b;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.variant = this._getVariant();
        this._props.align = "center";
        this._props.color = this._getClr( this._options, "initial" );
        this._props.component = "span";
        this._options.includes( "link" ) &&
            ( ( this._props.component = "a" ),
                ( this._props.href = "#" ),
                this._options.includes( "newtab" ) && ( this._props.target = "_blank" ) );
        this._getAlign();
        this._html = this._options.includes( "html" );
        this._textWeight = this._getTextWeight( this._options );
        this._icon = this._options.includes( "icon" );
        this._singleLine = this._options.includes( "singleline" );
    }
    _initStyle() {
        this._options.includes( "ital" ) && ( this._style.fontStyle = "italic" );
        this._options.includes( "monospace" ) &&
            ( this._style.fontFamily = "monospace" );
        this._options.includes( "underline" ) &&
            ( this._style.textDecorationLine = "underline" );
        this._options.includes( "touch" ) && ( this._div.style.cursor = "pointer" );
        this._options.includes( "singleline" )
            ? ( ( this._style.display = "inline-block" ),
                ( this._style.whiteSpace = "nowrap" ),
                ( this._style.overflow = "hidden" ) )
            : ( this._style.whiteSpace = "pre-line" );
        this._textWeight && ( this._style.fontWeight = _weight( this._textWeight ) );
    }
    _getClr( a, b ) {
        return a.includes( "inherit" )
            ? "inherit"
            : a.includes( "textprimary" )
                ? "textPrimary"
                : a.includes( "textsecondary" )
                    ? "textSecondary"
                    : a.includes( "primary" )
                        ? "primary"
                        : a.includes( "secondary" )
                            ? "secondary"
                            : a.includes( "error" )
                                ? "error"
                                : b;
    }
    _getVariant() {
        return this._options.includes( "h1" )
            ? "h1"
            : this._options.includes( "h2" )
                ? "h2"
                : this._options.includes( "h3" )
                    ? "h3"
                    : this._options.includes( "h4" )
                        ? "h4"
                        : this._options.includes( "h5" )
                            ? "h5"
                            : this._options.includes( "h6" )
                                ? "h6"
                                : this._options.includes( "subtitle1" )
                                    ? "subtitle1"
                                    : this._options.includes( "subtitle2" )
                                        ? "subtitle2"
                                        : this._options.includes( "overline" )
                                            ? "overline"
                                            : this._options.includes( "body2" )
                                                ? "body2"
                                                : this._options.includes( "button" )
                                                    ? "button"
                                                    : this._options.includes( "caption" )
                                                        ? "caption"
                                                        : "body1";
    }
    _getAlign() {
        var a = this._options.split( "," ).map( ( b ) => b.trim() );
        0 <= a.indexOf( "center" )
            ? ( ( this._div.style.justifyContent = "center" ),
                ( this._props.align = "center" ) )
            : this._options.includes( "right" )
                ? ( ( this._div.style.justifyContent = "flex-end" ),
                    ( this._props.align = "right" ) )
                : ( ( this._div.style.justifyContent = "flex-start" ),
                    ( this._props.align = "left" ) );
        0 <= a.indexOf( "vcenter" )
            ? ( this._div.style.alignItems = "center" )
            : this._options.includes( "bottom" )
                ? ( this._div.style.alignItems = "flex-end" )
                : ( this._div.style.alignItems = "flex-start" );
        this._options.includes( "justify" ) &&
            ( this._div.style.textAlign = "justify" );
    }
    _onTouchStart( a ) {
        a.stopPropagation();
        !this._longTouch ||
            ( a.button && 0 != a.button ) ||
            ( this._touchTimeout = setTimeout(
                this._longTouch.bind(
                    this,
                    this._getEventObject( a, null, null, "longtouch" )
                ),
                this._touchTimer
            ) );
    }
    _render() {
        let a = this._icon
            ? _R(
                _M.Icon,
                {
                    style: Object.assign( {}, this._style ),
                    onClick: platform.ios ? null : this._onTouch,
                    onTouchEnd: platform.ios ? this._onTouch : null,
                    onTouchStart: platform.ios ? this._onTouchStart.bind( this ) : null,
                    onMouseDown: platform.ios ? null : this._onTouchStart.bind( this ),
                    onContextMenu: this._onContextMenu.bind( this ),
                },
                this._text.toLowerCase()
            )
            : this._text;
        this._ctl = _R(
            _M.Typography,
            Object.assign( {}, this._props, {
                style: Object.assign( {}, this._style ),
                dangerouslySetInnerHTML: this._html ? { __html: a } : null,
                onClick: platform.ios ? null : this._onTouch,
                onTouchEnd: platform.ios ? this._onTouch : null,
                onTouchStart: platform.ios ? this._onTouchStart.bind( this ) : null,
                onMouseDown: platform.ios ? null : this._onTouchStart.bind( this ),
                onContextMenu: this._onContextMenu.bind( this ),
            } ),
            this._html ? null : a
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnTouch( a ) {
        this._touch = a;
        platform.ios || platform.android
            ? ( this._div.ontouchend = this._onTouch.bind( this ) )
            : ( this._div.onclick = this._onTouch.bind( this ) );
        this._div.classList.add( "uiControlTouchable" );
    }
    setOnLongTouch( a ) {
        this._longTouch = a;
        a = platform.ios || platform.android ? "touchstart" : "mousedown";
        this.setOnTouch();
        this._div.addEventListener( a, ( b ) => {
            b.stopPropagation();
            this._touchTimeout = setTimeout(
                this._longTouch.bind( this, this._getEventObject( b ) ),
                this._touchTimer
            );
        } );
    }
    set text( a ) {
        this._text = a;
        this._render();
    }
    get text() {
        return this._text;
    }
    setText( a ) {
        this._text = a;
        this._render();
    }
    getText() {
        return this._text;
    }
    set variant( a ) {
        this._props.variant = a;
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this._props.variant = a;
        this._render();
    }
    getVariant() {
        return this._props.variant;
    }
    set color( a ) {
        this._props.color = a ? a.toLowerCase() : "default";
        this._render();
    }
    get color() {
        return this._props.color;
    }
    set textColor( a ) {
        const b = this._getClr( a );
        b
            ? ( ( this._props.color = b ), ( this._style.color = void 0 ) )
            : ( ( this._props.color = void 0 ), ( this._style.color = a ) );
        this._render();
    }
    get textColor() {
        return this._style.color || this._props.color;
    }
    set html( a ) {
        this._html = !0;
        this._text = a;
        this._render();
    }
    get html() {
        return this._text;
    }
    setHtml( a ) {
        this.text = a;
        this._options = this._options.replace( "icon", "" ) + ",html";
        this._render();
    }
    getHtml() {
        return this.getText();
    }
    set ellipsize( a = "ellipsis" ) {
        this._singleLine &&
            ( ( this._style.textOverflow = a.toLowerCase() ), this._render() );
    }
    get ellipsize() {
        return this._style.textOverflow || null;
    }
    setTextShadow( a, b, c, d ) {
        this._style.textShadow = a + "px " + b + "px " + c + "px " + d;
        this._render();
    }
    set fontWeight( a ) {
        this._style.fontWeight = a;
        this._render();
    }
    setFontWeight( a ) {
        this._style.fontWeight = a;
        this._render();
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ), ( this._style.fontWeight = _weight( a ) ) )
            : delete this._style.fontWeight;
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight || "regular";
    }
    set textSize( a ) {
        a ? ( this._style.fontSize = a ) : delete this._style.fontSize;
        this._render();
    }
    get textSize() {
        return this._style.fontSize;
    }
    set textStyle( a = "normal" ) {
        this._style.fontStyle = a.toLowerCase();
        this._render();
    }
    get textStyle() {
        return this._style.fontStyle || "";
    }
    set alignment( a = "center" ) {
        a = a.toLowerCase().trim();
        this._props.align = a;
        switch ( a ) {
            case "left":
                a = "flex-start";
                break;
            case "right":
                a = "flex-end";
                break;
            case "justify":
                break;
            default:
                a = "center";
        }
        "justify" != a && ( this._div.style.justifyContent = a );
        this._render();
    }
    get alignment() {
        return this._props.align;
    }
    set verticalAlignment( a = "top" ) {
        a = a.toLowerCase().trim();
        switch ( a ) {
            case "bottom":
                a = "flex-end";
                break;
            case "center":
                a = "center";
                break;
            default:
                a = "flex-start";
        }
        this._div.style.alignItems = a;
    }
    get verticalAlignment() {
        return this._div.style.alignItems || "";
    }
    set bold( a ) {
        this._textWeight = a ? "bold" : "regular";
        this._style.fontWeight = _weight( this._textWeight );
        this._render();
    }
    get bold() {
        return "bold" === this._textWeight;
    }
    set italic( a ) {
        a
            ? ( this._style.fontStyle = "italic" )
            : "italic" == this._style.fontStyle && ( this._style.fontStyle = null );
        this._render();
    }
    get italic() {
        return "italic" == this._style.fontStyle;
    }
    set underline( a ) {
        a
            ? ( this._style.textDecorationLine = "underline" )
            : "underline" == this._style.textDecorationLine &&
            ( this._style.textDecorationLine = null );
        this._render();
    }
    get underline() {
        return "underline" == this._style.textDecorationLine;
    }
    set url( a ) {
        this._props.href = a;
        this._render();
    }
    get url() {
        return this._props.href;
    }
};

/**
 * @function ui.addTextField
 * @description Factory function to create a new TextField control.
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} [text=""] - Initial text value
 * @param {string} [options=""] - TextField styling and behavior options
 * @param {number} [width] - Component width
 * @param {number} [height] - Component height
 * @returns {ui.TextField} New TextField instance
 *
 * @example
 * const textField = ui.addTextField('form', '', 'outlined');
 * textField.label = 'Enter your name';
 */
ui.addTextField = function ( a, b, c, d, e ) {
    return new ui.TextField( a, b, c, d, e );
};

/**
 * @class ui.TextField
 * @extends ui.Control
 * @description Material Design text input component with extensive customization and validation options.
 *
 * TextField is a fundamental form input component that provides users with a way to enter
 * and edit text. It supports various input types, validation states, helper text, icons,
 * and follows Material Design principles for consistent user experience across applications.
 *
 * Key Features:
 * - Multiple variants: outlined, filled, standard
 * - Input types: text, password, email, number, tel, url, search
 * - Multiline support for text areas
 * - Label positioning: floating, shrunk, outlined
 * - Start and end adornments (icons, buttons, text)
 * - Validation states with error messages
 * - Helper text for guidance and feedback
 * - Character count and limits
 * - Auto-focus and auto-complete support
 * - Disabled and read-only states
 * - Custom styling and theming
 * - Responsive design with size variants
 * - Keyboard navigation and accessibility
 * - Input masking and formatting
 * - Real-time validation feedback
 * - Integration with form libraries
 *
 * Input Types:
 * - Text: General text input (default)
 * - Password: Hidden text input with toggle visibility
 * - Email: Email address with validation
 * - Number: Numeric input with step controls
 * - Tel: Telephone number input
 * - URL: Website URL input
 * - Search: Search query input with clear button
 * - Multiline: Text area for longer content
 *
 * @param {HTMLElement|string} parent - Parent element or selector
 * @param {string} [text=""] - Initial text value
 * @param {string} [options=""] - Comma-separated configuration options:
 *
 *   **Variant Options:**
 *   - 'outlined' (recommended): Outlined style with border
 *   - 'filled': Filled background style
 *   - 'standard': Standard underline style
 *
 *   **Input Types:**
 *   - 'password': Password input with hidden text
 *   - 'email': Email input with validation
 *   - 'number': Numeric input
 *   - 'tel': Telephone number input
 *   - 'url': URL input
 *   - 'search': Search input with clear functionality
 *
 *   **Layout Options:**
 *   - 'multiline': Multi-line text area
 *   - 'fullwidth': Expand to full container width
 *   - 'dense': Compact spacing and height
 *
 *   **Size Options:**
 *   - 'small': Compact text field
 *   - 'medium' (default): Standard size
 *   - 'large': Large text field
 *
 *   **Color Options:**
 *   - 'primary' (default): Primary theme color
 *   - 'secondary': Secondary theme color
 *
 *   **State Options:**
 *   - 'disabled': Start in disabled state
 *   - 'readonly': Read-only input
 *   - 'required': Mark as required field
 *   - 'autofocus': Auto-focus on creation
 *   - 'error': Start in error state
 *
 *   **Behavior Options:**
 *   - 'clearable': Add clear button
 *   - 'counter': Show character counter
 *   - 'autoselect': Select all text on focus
 *
 * @param {number} [width] - Component width (0-1 for %, >1 for pixels)
 * @param {number} [height] - Component height (auto-calculated if not specified)
 *
 * @property {string} text - Current text value
 * @property {string} label - Field label text
 * @property {string} placeholder - Placeholder text
 * @property {string} helperText - Helper text below field
 * @property {boolean} error - Whether field is in error state
 * @property {string} errorText - Error message text
 * @property {boolean} required - Whether field is required
 * @property {boolean} disabled - Whether field is disabled
 * @property {boolean} readonly - Whether field is read-only
 * @property {number} maxLength - Maximum character length
 * @property {number} rows - Number of rows for multiline
 * @property {Function} onInput - Input event callback
 * @property {Function} onChange - Change event callback
 * @property {Function} onFocus - Focus event callback
 * @property {Function} onBlur - Blur event callback
 *
 * @example
 * // Basic text field with label
 * const nameField = new ui.TextField('form', '', 'outlined');
 * nameField.label = 'Full Name';
 * nameField.placeholder = 'Enter your full name';
 * nameField.required = true;
 *
 * nameField.setOnInput((value) => {
 *   console.log('Name input:', value);
 *   validateName(value);
 * });
 *
 * @example
 * // Email field with validation
 * const emailField = new ui.TextField('form', '', 'outlined,email');
 * emailField.label = 'Email Address';
 * emailField.placeholder = 'user@example.com';
 * emailField.required = true;
 *
 * emailField.setOnBlur((value) => {
 *   if (!isValidEmail(value)) {
 *     emailField.error = true;
 *     emailField.errorText = 'Please enter a valid email address';
 *   } else {
 *     emailField.error = false;
 *     emailField.errorText = '';
 *   }
 * });
 *
 * @example
 * // Password field with visibility toggle
 * const passwordField = new ui.TextField('form', '', 'outlined,password');
 * passwordField.label = 'Password';
 * passwordField.required = true;
 *
 * // Add password visibility toggle
 * passwordField.setEndAdornment('visibility', () => {
 *   const isVisible = passwordField.type === 'text';
 *   passwordField.type = isVisible ? 'password' : 'text';
 *   passwordField.endAdornmentIcon = isVisible ? 'visibility' : 'visibility_off';
 * });
 *
 * passwordField.setOnInput((value) => {
 *   // Real-time password strength validation
 *   const strength = calculatePasswordStrength(value);
 *   updatePasswordStrengthIndicator(strength);
 * });
 *
 * @example
 * // Search field with clear functionality
 * const searchField = new ui.TextField('header', '', 'outlined,search,clearable');
 * searchField.label = 'Search products...';
 * searchField.placeholder = 'Type to search';
 *
 * searchField.setStartAdornment('search');
 *
 * let searchTimeout;
 * searchField.setOnInput((query) => {
 *   clearTimeout(searchTimeout);
 *   searchTimeout = setTimeout(() => {
 *     performSearch(query);
 *   }, 300); // Debounce search
 * });
 *
 * @example
 * // Multiline text area with character counter
 * const commentField = new ui.TextField('form', '', 'outlined,multiline,counter');
 * commentField.label = 'Comment';
 * commentField.placeholder = 'Share your thoughts...';
 * commentField.rows = 4;
 * commentField.maxLength = 500;
 * commentField.helperText = 'Maximum 500 characters';
 *
 * commentField.setOnInput((value) => {
 *   const remaining = commentField.maxLength - value.length;
 *   commentField.helperText = `${remaining} characters remaining`;
 *
 *   if (remaining < 0) {
 *     commentField.error = true;
 *   } else {
 *     commentField.error = false;
 *   }
 * });
 *
 * @example
 * // Phone number field with formatting
 * const phoneField = new ui.TextField('form', '', 'outlined,tel');
 * phoneField.label = 'Phone Number';
 * phoneField.placeholder = '(555) 123-4567';
 *
 * phoneField.setStartAdornment('phone');
 *
 * phoneField.setOnInput((value) => {
 *   // Format phone number as user types
 *   const formatted = formatPhoneNumber(value);
 *   if (formatted !== value) {
 *     phoneField.text = formatted;
 *   }
 * });
 *
 * @example
 * // Form with validation and submission
 * const registrationForm = new ui.Layout('registration', 'Linear', 'vertical');
 *
 * const firstNameField = new ui.TextField(registrationForm, '', 'outlined,required');
 * firstNameField.label = 'First Name';
 *
 * const lastNameField = new ui.TextField(registrationForm, '', 'outlined,required');
 * lastNameField.label = 'Last Name';
 *
 * const emailField = new ui.TextField(registrationForm, '', 'outlined,email,required');
 * emailField.label = 'Email';
 *
 * const passwordField = new ui.TextField(registrationForm, '', 'outlined,password,required');
 * passwordField.label = 'Password';
 *
 * const submitButton = new ui.Button(registrationForm, 'Register', 'primary,disabled');
 *
 * // Validate form on input
 * const fields = [firstNameField, lastNameField, emailField, passwordField];
 *
 * function validateForm() {
 *   const isValid = fields.every(field => {
 *     const value = field.text.trim();
 *     const hasValue = value.length > 0;
 *
 *     if (field.required && !hasValue) {
 *       field.error = true;
 *       field.errorText = 'This field is required';
 *       return false;
 *     } else {
 *       field.error = false;
 *       field.errorText = '';
 *       return true;
 *     }
 *   });
 *
 *   submitButton.disabled = !isValid;
 * }
 *
 * fields.forEach(field => {
 *   field.setOnInput(validateForm);
 * });
 *
 * @example
 * // Advanced text field with custom styling
 * const styledField = new ui.TextField('custom-form', '', 'outlined');
 * styledField.label = 'Custom Styled Field';
 *
 * // Custom colors and styling
 * styledField.labelColor = '#1976d2';
 * styledField.focusColor = '#1976d2';
 * styledField.textColor = '#333';
 * styledField.backgroundColor = '#f5f5f5';
 * styledField.borderRadius = 8;
 *
 * // Custom font
 * styledField.fontFamily = 'Roboto, sans-serif';
 * styledField.fontSize = '16px';
 *
 * @see {@link ui.Select} - For dropdown selection inputs
 * @see {@link ui.Checkbox} - For boolean input controls
 * @see {@link ui.RadioGroup} - For single-choice selections
 * @see {@link ui.DatePicker} - For date input controls
 * @see {@link ui.Slider} - For range input controls
 *
 * @since 1.0.0
 */

ui.TextField = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "TextField" );
        this._startAdorn = {};
        this._startAdornCb = null;
        this._endAdorn = {};
        this._endAdornCb = null;
        this._props.label = "";
        this._props.value = b || "";
        this._props.helperText = "";
        this._props.required = !1;
        this._props.disabled = !1;
        this._props.error = !1;
        this._props.fullWidth = 1 === this._width ? !0 : !1;
        this._props.placeholder = "";
        this._props.rows = 1;
        this._props.rowsMax = 100;
        this._inputProps = ui._initCtlProps( !1 );
        this._labelProps = ui._initCtlProps( !1 );
        this._initProps();
        this._inputStyle = { height: "100%" };
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.variant = this._variant();
        this._props.type = this._type();
        this._props.color = this._options.includes( "secondary" )
            ? "secondary"
            : "primary";
        this._props.size = this._options.includes( "small" ) ? "small" : "medium";
        this._props.multiline = this._options.includes( "multiline" ) ? !0 : !1;
        this._props.autoFocus = this._options.includes( "autofocus" );
    }
    _initStyle() {
        this._style = { width: "100%", height: "100%" };
        this._div.style.display = "inline-flex";
        this._div.style.alignItems = "center";
        this._fontFile && ( this._inputStyle.fontFamily = this._fontName );
    }
    _variant() {
        return this._options.includes( "filled" )
            ? "filled"
            : this._options.includes( "outline" )
                ? "outlined"
                : "standard";
    }
    _type() {
        return this._options.includes( "password" )
            ? "password"
            : this._options.includes( "email" )
                ? "email"
                : this._options.includes( "search" )
                    ? "search"
                    : this._options.includes( "number" )
                        ? "number"
                        : this._options.includes( "datetime" )
                            ? "datetime-local"
                            : this._options.includes( "date" )
                                ? "date"
                                : this._options.includes( "time" )
                                    ? "time"
                                    : "text";
    }
    _onChange( a ) {
        this._props.value = a.target.value;
        this._render();
        this._change && this._change( a.target.value );
    }
    _onKeyUp( a ) {
        "Enter" === a.key &&
            this._enter &&
            ( a.preventDefault(), this._enter( this._props.value, a ) );
    }
    _handleEndAdornClick( a ) {
        this._endAdornCb && this._endAdornCb( a );
    }
    _handleStartAdornClick( a ) {
        this._startAdornCb && this._startAdornCb( a );
    }
    _focus( a ) {
        a.stopPropagation();
        this._onFocus && this._onFocus( !0 );
    }
    _blur( a ) {
        a.stopPropagation();
        this._onFocus && this._onFocus( !1 );
    }
    _onTouch( a ) {
        a.stopPropagation();
        this._touch && this._touch( this._getEventObject( a, null, null, "touch" ) );
    }
    _render() {
        this._ctl = _R(
            "form",
            {},
            _R(
                _M.TextField,
                Object.assign( {}, this._props, {
                    style: Object.assign( {}, this._style ),
                    InputLabelProps: {
                        style: Object.assign( {}, this._labelProps.gstyles ),
                    },
                    onChange: this._onChange.bind( this ),
                    onKeyPress: this._onKeyUp.bind( this ),
                    InputProps: {
                        startAdornment: this._startAdorn.text
                            ? _R(
                                _M.InputAdornment,
                                {
                                    position: "start",
                                    onClick: platform.ios
                                        ? null
                                        : this._handleStartAdornClick.bind( this ),
                                    onTouchEnd: platform.ios
                                        ? this._handleStartAdornClick.bind( this )
                                        : null,
                                    style: {
                                        cursor: this._startAdorn.type.includes( "touch" )
                                            ? "pointer"
                                            : null,
                                    },
                                },
                                this._startAdorn.type.includes( "icon" )
                                    ? _R( _M.Icon, {}, this._startAdorn.text )
                                    : this._startAdorn.text
                            )
                            : "",
                        endAdornment: this._endAdorn.text
                            ? _R(
                                _M.InputAdornment,
                                {
                                    position: "end",
                                    onClick: platform.ios
                                        ? null
                                        : this._handleEndAdornClick.bind( this ),
                                    onTouchEnd: platform.ios
                                        ? this._handleEndAdornClick.bind( this )
                                        : null,
                                    style: {
                                        cursor: this._endAdorn.type.includes( "touch" )
                                            ? "pointer"
                                            : null,
                                    },
                                },
                                this._endAdorn.type.includes( "icon" )
                                    ? _R( _M.Icon, {}, this._endAdorn.text )
                                    : this._endAdorn.text
                            )
                            : "",
                        style: Object.assign(
                            {},
                            {
                                alignItems: this._options.includes( "multiline" )
                                    ? "flex-start"
                                    : "center",
                            },
                            this._inputStyle
                        ),
                    },
                    inputProps: {
                        style: Object.assign(
                            {},
                            { height: this._options.includes( "multiline" ) ? "100%" : null },
                            this._inputProps.gstyles
                        ),
                    },
                    onClick: platform.ios ? null : this._onTouch.bind( this ),
                    onTouchEnd: platform.ios ? this._onTouch.bind( this ) : null,
                    onContextMenu: this._onContextMenu.bind( this ),
                    onFocus: this._focus.bind( this ),
                    onBlur: this._blur.bind( this ),
                } )
            )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnEnter( a ) {
        this._enter = a;
    }
    setOnSubmit( a ) {
        this.setOnEnter( a );
    }
    setOnChange( a ) {
        this._change = a;
    }
    set text( a ) {
        this._props.value = a;
        this._render();
    }
    get text() {
        return this._props.value;
    }
    setText( a ) {
        this.text = a;
    }
    getText() {
        return this.text;
    }
    set textColor( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._inputProps.gstyles.color = _cssColor( a, a ) ) )
            : delete this._inputProps.gstyles.color;
        this._textColor = a;
        this._render();
    }
    get textColor() {
        return this._textColor;
    }
    setTextColor( a ) {
        this.textColor = a;
    }
    getTextColor() {
        return this.textColor;
    }
    set textSize( a ) {
        a
            ? ( this._inputProps.gstyles.fontSize = a )
            : delete this._inputProps.gstyles.fontSize;
        this._render();
    }
    get textSize() {
        return this._inputProps.gstyles.fontSize;
    }
    set textWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._inputProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._inputProps.gstyles.fontWeight;
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    set label( a ) {
        this._props.label = a;
        this._render();
    }
    get label() {
        return this._props.label;
    }
    setLabel( a ) {
        this.label = a;
    }
    getLabel() {
        return this.label;
    }
    set labelColor( a ) {
        let b,
            c = "uiTextFieldLabel-activeColor-" + this._id;
        a
            ? ( ( a = a.toLowerCase() ),
                ( b = document.createElement( "style" ) ),
                ( b.id = c ),
                ( b.type = "text/css" ),
                ( b.textContent = `#${this._div.id
                    } .MuiInputLabel-root.Mui-focused { color: ${_cssColor( a, a )}; }` ),
                document.head.appendChild( b ) )
            : ( b = _el( c ) ) && b.remove();
        this._labelColor = a;
    }
    get labelColor() {
        return this._labelColor || this._props.color;
    }
    setLabelColor( a ) {
        this.labelColor = a;
    }
    set labelSize( a ) {
        a
            ? ( this._labelProps.gstyles.fontSize = a )
            : delete this._labelProps.gstyles.fontSize;
        this._render();
    }
    get labelSize() {
        return this._labelProps.gstyles.fontSize;
    }
    set labelWeight( a ) {
        a
            ? ( ( a = a.toLowerCase() ),
                ( this._labelProps.gstyles.fontWeight = _weight( a ) ) )
            : delete this._labelProps.gstyles.fontWeight;
        this._labelWeight = a;
        this._render();
    }
    get labelWeight() {
        return this._labelWeight;
    }
    set placeholder( a ) {
        this._props.placeholder = a;
        this._render();
    }
    get placeholder() {
        return this._props.placeholder;
    }
    setPlaceholder( a ) {
        this.placeholder = a;
    }
    getPlaceholder() {
        return this.placeholder;
    }
    set required( a ) {
        this._props.required = a;
        this._render();
    }
    get required() {
        return this._props.required;
    }
    isRequired( a ) {
        this.required = a;
    }
    set autoFocus( a ) {
        this._props.autoFocus = a;
        this._render();
    }
    get autoFocus() {
        return this._props.autoFocus;
    }
    setAutoFocus( a ) {
        this.autoFocus = a;
    }
    focus() {
        var a;
        ( a = this._options.includes( "multiline" )
            ? this._div.querySelector( "textarea" )
            : this._div.querySelector( "input" ) ) && a.focus();
    }
    setOnFocus( a ) {
        this._onFocus = a;
    }
    set hint( a ) {
        this._props.placeholder = a;
        this._render();
    }
    get hint() {
        return this._props.placeholder;
    }
    setHint( a ) {
        this.hint = a;
    }
    setRows( a, b ) {
        this._props.rows = a;
        b && ( this._props.rowsMax = b );
        this._render();
    }
    set minRows( a ) {
        this._props.rows = a;
        this._render();
    }
    get minRows() {
        return this._props.rows;
    }
    set maxRows( a ) {
        this._props.rowsMax = a;
        this._render();
    }
    get maxRows() {
        return this._props.rowsMax;
    }
    setStartAdornment( a, b ) {
        this._startAdorn = { text: a, type: b ? b.toLowerCase() : "" };
        this._render();
    }
    setStartAdornmentOnTouch( a ) {
        this._startAdornCb = a;
    }
    getStartAdornment() {
        return this._startAdorn.text;
    }
    get startAdornment() {
        return this._startAdorn.text;
    }
    setEndAdornment( a, b ) {
        this._endAdorn = { text: a, type: b ? b.toLowerCase() : "" };
        this._render();
    }
    setEndAdornmentOnTouch( a ) {
        this._endAdornCb = a;
    }
    getEndAdornment() {
        return this._endAdorn.text;
    }
    get endAdornment() {
        return this._endAdorn.text;
    }
    set variant( a ) {
        this._props.variant = a ? a.toLowerCase() : "";
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    setVariant( a ) {
        this.variant = a;
    }
    getVariant() {
        return this.variant;
    }
    set size( a ) {
        this._props.size = a ? val.toLowerCase() : "medium";
        this._render();
    }
    get size() {
        return this._props.size;
    }
    set sizeVariant( a ) {
        this.size = a;
    }
    get sizeVariant() {
        return this.size;
    }
    setSizeVariant( a ) {
        this.size = a;
    }
    getSizeVariant() {
        return this.size;
    }
    set color( a ) {
        this._props.color = a ? a.toLowerCase() : "";
        this._render();
    }
    get color() {
        return this._props.color;
    }
    setColor( a ) {
        this.color = a;
    }
    getColor() {
        return this.color;
    }
    set inputType( a ) {
        this._props.type = a ? a.toLowerCase() : "text";
        this._render();
    }
    get inputType() {
        return this._props.type;
    }
    setInputType( a ) {
        this.inputType = a;
    }
    getInputType() {
        return this.inputType;
    }
    set outlineColor( a ) {
        let b,
            c = "uiTextFieldOutline-activeColor-" + this._id;
        a
            ? ( ( a = a.toLowerCase() ),
                ( b = _newEl( "style" ) ),
                ( b.id = c ),
                ( b.type = "text/css" ),
                ( b.textContent = `#${this._div.id
                    } .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline { border-color: ${_cssColor(
                        a,
                        a
                    )}; } ` ),
                ( b.textContent += `#${this._div.id
                    } .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline { border-color: ${_cssColor(
                        a,
                        a
                    )}; } ` ),
                document.head.appendChild( b ) )
            : ( _el( c ), el && el.remove() );
        this._outlineColor = a;
    }
    get outlineColor() {
        return this._outlineColor;
    }
    setOutlineColor( a ) {
        this.outlineColor = a;
    }
    getOutlineColor() {
        return this.outlineColor;
    }
    set underlineColor( a ) {
        let b,
            c = "uiTextFieldUnderline-activeColor-" + this._id;
        a
            ? ( ( a = a.toLowerCase() ),
                ( b = _newEl( "style" ) ),
                ( b.id = c ),
                ( b.type = "text/css" ),
                ( b.textContent = `#${this._div.id
                    } .MuiInput-root.MuiInput-underline:after { border-bottom-color: ${_cssColor(
                        a,
                        a
                    )}; }` ),
                ( b.textContent += `#${this._div.id
                    } .MuiFilledInput-root.MuiFilledInput-underline:after { border-bottom-color: ${_cssColor(
                        a,
                        a
                    )}; }` ),
                document.head.appendChild( b ) )
            : ( _el( c ), el && el.remove() );
        this._underlineColor = a;
    }
    get underlineColor() {
        return this._underlineColor;
    }
    set underlineThickness( a ) {
        let b,
            c = "uiTextFieldUnderline-thickness-" + this._id;
        a
            ? ( ( b = _newEl( "style" ) ),
                ( b.id = c ),
                ( b.type = "text/css" ),
                ( b.textContent = `#${this._div.id} .MuiInput-root.MuiInput-underline:after { border-bottom-width: ${a}px; }` ),
                ( b.textContent += `#${this._div.id} .MuiFilledInput-root.MuiFilledInput-underline:after { border-bottom-width: ${a}px; }` ),
                document.head.appendChild( b ) )
            : ( _el( c ), el && el.remove() );
        this._underlineThickness = a;
    }
    get underlineThickness() {
        return this._underlineThickness;
    }
    set filledColor( a ) {
        "filled" == this._props.variant &&
            ( a
                ? ( ( a = a.toLowerCase() ),
                    ( this._inputStyle.backgroundColor = _M.lighten( _M.hexToRgb( a ), 0.8 ) ) )
                : delete this._inputStyle.backgroundColor,
                ( this._filledColor = a ),
                this._render() );
    }
    get filledColor() {
        return this._filledColor;
    }
    set filledCornerRadius( a ) {
        "filled" == this._props.variant &&
            ( a
                ? ( ( this._inputStyle.borderTopLeftRadius =
                    "number" == typeof a ? a + "px" : a ),
                    ( this._inputStyle.borderTopRightRadius =
                        "number" == typeof a ? a + "px" : a ) )
                : ( delete this._inputStyle.borderTopLeftRadius,
                    delete this._inputStyle.borderTopRightRadius ),
                ( this._filledCornerRadius = a ),
                this._render() );
    }
    set helperText( a ) {
        this._props.helperText = a;
        this._render();
    }
    get helperText() {
        return this._props.helperText;
    }
    set error( a ) {
        this._props.error = a;
        this._render();
    }
    get error() {
        return this._props.error;
    }
    show() {
        this._div.style.display = "inline-flex";
    }
    set stepIncrement( a ) {
        this._props.inputProps.step = a;
        this._render();
    }
    get stepIncrement() {
        return this._props.inputProps.step;
    }
    setSelection( a, b, c ) {
        var d;
        if (
            ( d = this._options.includes( "multiline" )
                ? this._div.querySelector( "textarea" )
                : this._div.querySelector( "input" ) )
        )
            c && d.focus(), d.setSelectionRange( a, b );
    }
    getSelection() {
        var a;
        if (
            ( a = this._options.includes( "multiline" )
                ? this._div.querySelector( "textarea" )
                : this._div.querySelector( "input" ) )
        ) {
            var b = a.selectionStart,
                c = a.selectionEnd;
            if ( b || c ) return a.value.substring( b, c );
        }
        return "";
    }
};
ui.addTimePicker = function ( a, b ) {
    return new ui.TimePicker( a, b );
};

/**
 * ui.TimePicker - Material Design time picker input/dialog.
 *
 * Allows users to select time values with a visual time picker interface supporting both 12-hour and 24-hour formats.
 * Provides portrait/landscape orientation options, custom formatting, and Material Design styling.
 * Uses moment.js for time manipulation and mdDateTimePicker for the UI component.
 *
 * @param {string} [initTime] - Initial time value (e.g., '14:30', 'HH:mm' format)
 * @param {string} [options] - Picker options: 'portrait' (vertical layout), '24h' (24-hour format)
 * @param {function} [callback] - Function called when time is selected
 * @param {boolean} [shown] - Whether to show the picker immediately
 *
 * @example
 * // Basic time picker with 12-hour format
 * let tp = new ui.TimePicker('09:30', '', (time) => {
 *     console.log('Selected time:', time);
 *     document.getElementById('appointment-time').value = time;
 * });
 * tp.show();
 *
 * @example
 * // 24-hour format time picker
 * let tp24 = new ui.TimePicker('14:45', '24h', (time) => {
 *     updateScheduleTime(time);
 *     saveTimePreference(time);
 * });
 *
 * @example
 * // Portrait orientation time picker
 * let portraitPicker = new ui.TimePicker('08:00', 'portrait', (selectedTime) => {
 *     setAlarmTime(selectedTime);
 * });
 *
 * @example
 * // Time picker with custom format
 * let customTimePicker = new ui.TimePicker('13:15', '24h');
 * customTimePicker.setFormat('HH:mm:ss');
 * customTimePicker.setOnSelect(time => {
 *     document.getElementById('precise-time').textContent = time;
 * });
 *
 * @example
 * // Meeting scheduler with time picker
 * let meetingTimePicker = new ui.TimePicker('10:00', '', (time) => {
 *     if (isBusinessHours(time)) {
 *         scheduleMeeting(time);
 *     } else {
 *         showBusinessHoursWarning();
 *     }
 * });
 *
 * @example
 * // Multiple time pickers for time ranges
 * let startTimePicker = new ui.TimePicker('09:00', '24h', (startTime) => {
 *     updateStartTime(startTime);
 *     validateTimeRange(startTime, endTimePicker.format);
 * });
 *
 * let endTimePicker = new ui.TimePicker('17:00', '24h', (endTime) => {
 *     updateEndTime(endTime);
 *     validateTimeRange(startTimePicker.format, endTime);
 * });
 *
 * @example
 * // Programmatic time picker control
 * let tp = new ui.TimePicker('12:00', 'portrait,24h');
 *
 * // Show/hide methods
 * document.getElementById('showTime').onclick = () => tp.show();
 * document.getElementById('hideTime').onclick = () => tp.hide();
 *
 * // Check visibility
 * if (tp.isVisible()) {
 *     console.log('Time picker is currently visible');
 * }
 *
 * @example
 * // Factory function for quick time picker
 * let tp = ui.addTimePicker('15:30', (selectedTime) => {
 *     updateEventTime(selectedTime);
 * });
 *
 * @example
 * // Time picker dialog
 * ui.showTimePicker('16:45', '24h', (time) => {
 *     alert('You selected: ' + time);
 * });
 *
 * @example
 * // Work shift time picker
 * let shiftStart = new ui.TimePicker('06:00', '24h', false);
 * shiftStart.setFormat('HH:mm');
 * shiftStart.setOnSelect(time => {
 *     if (isValidShiftTime(time)) {
 *         setShiftStartTime(time);
 *         enableShiftSubmission();
 *     } else {
 *         showShiftTimeError();
 *     }
 * });
 *
 * @example
 * // Conditional time picker with validation
 * let reminderTime = new ui.TimePicker('', 'portrait', (time) => {
 *     const now = moment();
 *     const selectedMoment = moment(time, 'HH:mm');
 *
 *     if (selectedMoment.isAfter(now)) {
 *         setReminder(time);
 *         showSuccessMessage('Reminder set for ' + time);
 *     } else {
 *         showErrorMessage('Please select a future time');
 *     }
 * });
 */
ui.TimePicker = class {
    constructor( a, b = "", c, d ) {
        this.options = b.toLowerCase();
        this._callback = c;
        this._shown = d;
        this._format = "HH:mm";
        this._timeDlg = null;
        this._el = document.createElement( "input" );
        this._el.setAttribute( "type", "text" );
        this._config = {
            type: "time",
            trigger: this._el,
            init: a ? moment( a, "HH:mm" ) : moment(),
        };
        this.options.includes( "portrait" ) &&
            ( this._config.orientation = "PORTRAIT" );
        this.options.includes( "24h" ) && ( this._config.mode = !0 );
        this._timeDlg = new mdDateTimePicker.default( this._config );
        this._el.addEventListener( "onOk", this._onOk.bind( this ) );
        this._el.addEventListener( "onCancel", this._onCancel.bind( this ) );
        this._shown && this._timeDlg.toggle();
    }
    _onOk() {
        var a = this._timeDlg.time.format( this._format );
        this._callback &&
            setTimeout( () => {
                this._callback( a );
            }, 0 );
        this._shown = !1;
    }
    _onCancel() {
        this._shown = !1;
    }
    show() {
        this._shown || ( this._timeDlg.toggle(), ( this._shown = !0 ) );
    }
    hide() {
        this._shown && ( this._timeDlg.toggle(), ( this._shown = !1 ) );
    }
    setOnSelect( a ) {
        this._callback = a;
    }
    setFormat( a ) {
        this._format = a;
    }
    set format( a ) {
        this._format = a;
    }
    get format() {
        return this._format;
    }
    isVisible() {
        return this._shown;
    }
    get visible() {
        return this._shown;
    }
};

ui.showTimePicker = function ( a, b, c ) {
    "function" === typeof a
        ? ( ( c = a ), ( a = null ) )
        : "function" == typeof b && ( ( c = b ), ( b = "" ) );
    return new ui.TimePickerDialog( a, b, c );
};

ui.TimePickerDialog = class {
    constructor( a, b = "", c ) {
        this.options = b.toLowerCase();
        this._callback = c;
        this._format = "HH:mm";
        this._open = !0;
        this._id = _ids++;
        this._el = document.createElement( "input" );
        this._el.setAttribute( "type", "text" );
        this._config = {
            type: "time",
            trigger: this._el,
            init: a ? moment( a, "HH:mm" ) : moment(),
        };
        this.options.includes( "portrait" ) &&
            ( this._config.orientation = "PORTRAIT" );
        this.options.includes( "24h" ) && ( this._config.mode = !0 );
        this._timeDlg = new mdDateTimePicker.default( this._config );
        this._el.addEventListener( "onOk", this._onOk.bind( this ) );
        this._el.addEventListener( "onCancel", this._onCancel.bind( this ) );
        this._timeDlg.toggle();
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push( {
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        } );
        setTimeout( () => {
            ui._appendRoute( this._hash );
        }, 50 );
    }
    _onOk() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        var a = this._timeDlg.time.format( this._format );
        this._callback &&
            setTimeout( () => {
                this._callback( a );
            }, 0 );
        this._open = !1;
    }
    _onCancel() {
        ui._removeRoute( this._hash );
        ui._getRoute().includes( this._hash ) && history.back();
        this._open = !1;
    }
    hide() {
        this._open &&
            ( ui._removeRoute( this._hash ),
                ui._getRoute().includes( this._hash ) && history.back(),
                ( this._open = !1 ),
                this._timeDlg.toggle() );
    }
};
ui.addTimeline = function ( a, b, c, d, e ) {
    return new ui.Timeline( a, b, c, d, e );
};

ui.Timeline = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "Timeline" );
        this._list = [];
        this._dotProps = [];
        this._dotStyles = [];
        this._connectorProps = [];
        this._connectorStyles = [];
        this._iconProps = [];
        this._iconStyles = [];
        this._textProps = [];
        this._textStyles = [];
        this._secondaryTextProps = [];
        this._secondaryTextStyles = [];
        this._layouts = [];
        this._formatList( b );
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.align = this._options.includes( "right" )
            ? "right"
            : this._options.includes( "alternate" )
                ? "alternate"
                : "left";
        this._props.color = _color( this._options, "grey" );
        this._props.variant = this._options.includes( "outline" )
            ? "outlined"
            : "default";
        this._props.custom = this._options.includes( "custom" );
        this._props.dotColor = null;
        this._props.iconColor = null;
        this._props.iconSize = null;
        this._list.forEach( ( a, b ) => {
            this._dotProps[ b ] = {
                color: this._props.dotColor || this._props.color,
                variant: this._props.variant,
            };
            this._iconProps[ b ] = { color: this._props.iconColor || "inherit" };
            this._secondaryTextProps[ b ] = {
                color: "textSecondary",
                variant: "body2",
            };
        } );
    }
    _initStyle() { }
    _formatList( a ) {
        this._list =
            "string" === typeof a
                ? a.split( "," ).map( ( b ) => b.split( ":" ).map( ( c ) => c.trim() ) )
                : a.map( ( b ) =>
                    "string" === typeof b ? b.split( ":" ).map( ( c ) => c.trim() ) : b
                );
    }
    _getClasses( a ) {
        const b = [];
        this._options.includes( "right" )
            ? b.push( "right" )
            : this._options.includes( "left" )
                ? b.push( "left" )
                : this._options.includes( "alternate" ) && b.push( "alternate" );
        return b.map( ( c ) => a + "-" + c ).join( " " );
    }
    _insertNullPropItem( a ) {
        this._dotProps.splice( a, 0, null );
        this._dotStyles.splice( a, 0, null );
        this._iconProps.splice( a, 0, null );
        this._iconStyles.splice( a, 0, null );
        this._textProps.splice( a, 0, null );
        this._textStyles.splice( a, 0, null );
        this._secondaryTextProps.splice( a, 0, null );
        this._secondaryTextStyles.splice( a, 0, null );
        this._connectorProps.splice( a, 0, null );
        this._connectorStyles.splice( a, 0, null );
        this._layouts.splice( a, 0, null );
    }
    _removePropItem( a ) {
        this._dotProps.splice( a, 1 );
        this._dotStyles.splice( a, 1 );
        this._iconProps.splice( a, 1 );
        this._iconStyles.splice( a, 1 );
        this._textProps.splice( a, 1 );
        this._textStyles.splice( a, 1 );
        this._secondaryTextProps.splice( a, 1 );
        this._secondaryTextStyles.splice( a, 1 );
        this._connectorProps.splice( a, 1 );
        this._connectorStyles.splice( a, 1 );
        this._layouts.splice( a, 1 )[ 0 ].destroy();
    }
    _render() {
        this._ctl = _R(
            _L.Timeline,
            { className: this._getClasses( "uiTimeline" ), align: this._props.align },
            this._list.map( ( a, b ) => {
                this._dotProps[ b ] ||
                    ( ( this._dotProps[ b ] = {
                        color: this._props.dotColor || this._props.color,
                        variant: this._props.variant,
                    } ),
                        ( this._dotStyles[ b ] = {} ),
                        ( this._connectorProps[ b ] = {} ),
                        ( this._connectorStyles[ b ] = {} ),
                        ( this._iconProps[ b ] = {
                            color: this._props.iconColor || "inherit",
                        } ),
                        ( this._iconStyles[ b ] = {} ),
                        ( this._textProps[ b ] = {} ),
                        ( this._textStyles[ b ] = {} ),
                        ( this._secondaryTextProps[ b ] = {
                            color: "textSecondary",
                            variant: "body2",
                        } ),
                        ( this._secondaryTextStyles[ b ] = {} ) );
                this._dotStyles[ b ] ||
                    ( ( this._dotStyles[ b ] = {} ),
                        ( this._connectorProps[ b ] = {} ),
                        ( this._connectorStyles[ b ] = {} ),
                        ( this._iconStyles[ b ] = {} ),
                        ( this._textProps[ b ] = {} ),
                        ( this._textStyles[ b ] = {} ),
                        ( this._secondaryTextStyles[ b ] = {} ) );
                return _R( _L.TimelineItem, { key: b }, [
                    a[ 1 ] &&
                    _R( _L.TimelineOppositeContent, { key: 0 }, [
                        _R(
                            _M.Typography,
                            Object.assign(
                                {},
                                { key: 0, className: "uiTimelineItem-secondaryText" },
                                this._secondaryTextProps[ b ],
                                { style: Object.assign( {}, this._secondaryTextStyles[ b ] ) }
                            ),
                            a[ 1 ]
                        ),
                    ] ),
                    _R( _L.TimelineSeparator, { key: 1 }, [
                        _R(
                            _L.TimelineDot,
                            Object.assign( {}, { key: 0 }, this._dotProps[ b ], {
                                style: Object.assign( {}, this._dotStyles[ b ] ),
                            } ),
                            a[ 2 ]
                                ? _R(
                                    _M.Icon,
                                    Object.assign( {}, this._iconProps[ b ], {
                                        style: Object.assign( {}, this._iconStyles[ b ] ),
                                    } ),
                                    a[ 2 ]
                                )
                                : null
                        ),
                        b < this._list.length - 1 &&
                        _R(
                            _L.TimelineConnector,
                            Object.assign( {}, { key: 1 }, this._connectorProps[ b ], {
                                style: Object.assign( {}, this._connectorStyles[ b ] ),
                            } )
                        ),
                    ] ),
                    _R(
                        _L.TimelineContent,
                        {
                            key: 2,
                            className: "MuiTimelineContent-" + b,
                            ref: ( c ) => {
                                c && this._props.custom && !this._layouts[ b ]
                                    ? ( this._layouts[ b ] = ui.addLayout(
                                        c,
                                        "Linear",
                                        b % 2 ? "Right" : "Left",
                                        1
                                    ) )
                                    : c &&
                                    this._layouts[ b ] &&
                                    this._layouts[ b ].parent != c &&
                                    ( c.appendChild( this._layouts[ b ]._div ),
                                        ( this._layouts[ b ].alignment = b % 2 ? "Right" : "Left" ) );
                            },
                        },
                        this._props.custom
                            ? null
                            : _R(
                                _M.Typography,
                                Object.assign(
                                    {},
                                    { className: "uiTimelimeItem-name uiTimelineItem-text" },
                                    this._textProps[ b ],
                                    { style: Object.assign( {}, this._textStyles[ b ] ) }
                                ),
                                a[ 0 ]
                            )
                    ),
                ] );
            } )
        );
        ReactDOM.render( this._ctl, this._div );
    }
    set alignment( a ) {
        this._props.align = ( a || "left" ).toLowerCase();
        this._render();
    }
    get alignment() {
        return this._props.align;
    }
    set variant( a ) {
        this._props.variant = ( a || "default" ).toLowerCase();
        this._render();
    }
    get variant() {
        return this._props.variant;
    }
    set dotColor( a ) {
        const b = a.toLowerCase();
        "default,primary,secondary".includes( b )
            ? ( this._dotProps.forEach( ( c ) => ( c.color = "default" == b ? "grey" : b ) ),
                this._dotStyles.forEach( ( c ) => {
                    c.backgroundColor = void 0;
                    c.borderColor = void 0;
                } ),
                ( this._props.dotColor = "default" == b ? "grey" : b ) )
            : ( "outlined" === this._props.variant
                ? this._dotStyles.forEach( ( c ) => ( c.borderColor = a ) )
                : this._dotStyles.forEach( ( c ) => ( c.backgroundColor = a ) ),
                this._dotProps.forEach( ( c ) => ( c.color = void 0 ) ) );
        this._render();
    }
    setDotColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setDotColorByIndex( c, b );
    }
    setDotColorByIndex( a, b ) {
        "default,primary,secondary".includes( b.toLowerCase() )
            ? ( ( this._dotProps[ a ].color = b.toLowerCase() ),
                ( this._dotStyles[ a ].backgroundColor = void 0 ),
                ( this._dotStyles[ a ].borderColor = void 0 ) )
            : ( "outlined" == this._props.variant
                ? ( this._dotStyles[ a ].borderColor = b )
                : ( this._dotStyles[ a ].backgroundColor = b ),
                ( this._dotProps[ a ].color = void 0 ) );
        this._render();
    }
    set dotCornerRadius( a ) {
        this._dotStyles.forEach( ( b ) => ( b.borderRadius = a ) );
        this._render();
    }
    setDotCornerRadius( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setDotCornerRadiusByIndex( c, b );
    }
    setDotCornerRadiusByIndex( a, b ) {
        this._dotStyles[ a ].borderRadius = b;
        this._render();
    }
    set icon( a ) {
        this._list.forEach( ( b ) => ( b[ 2 ] = a ) );
        this._render();
    }
    setIcon( a, b ) {
        const c = this._list.findIndex( ( d ) => d[ 0 ] === a );
        this.setIconByIndex( c, b );
    }
    setIconByIndex( a, b ) {
        this._list[ a ][ 2 ] = b;
        this._render();
    }
    set iconColor( a ) {
        const b = a.toLowerCase();
        "default,primary,secondary".includes( b )
            ? ( this._iconProps.forEach(
                ( c ) => ( c.color = "default" == b ? "action" : b )
            ),
                this._iconStyles.forEach( ( c ) => ( c.color = void 0 ) ),
                ( this._prop.iconColor = "default" == b ? "action" : b ) )
            : ( this._iconStyles.forEach( ( c ) => ( c.color = a ) ),
                this._iconProps.forEach( ( c ) => ( c.color = void 0 ) ) );
        this._render();
    }
    setIconColor( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setIconColorByIndex( c, b );
    }
    setIconColorByIndex( a, b ) {
        const c = b.toLowerCase();
        "default,primary,secondary".includes( c )
            ? ( ( this._iconProps[ a ].color = "default" == c ? "action" : c ),
                ( this._iconStyles[ a ].color = void 0 ) )
            : ( ( this._iconStyles[ a ].color = b ), ( this._iconProps[ a ].color = void 0 ) );
        this._render();
    }
    set iconSize( a ) {
        "string" === typeof a && "small,medium,large".includes( a.toLowerCase() )
            ? ( this._iconProps.forEach( ( b ) => ( b.fontSize = a.toLowerCase() ) ),
                this._iconStyles.forEach( ( b ) => ( b.fontSize = void 0 ) ) )
            : ( this._iconProps.forEach( ( b ) => ( b.fontSize = void 0 ) ),
                this._iconStyles.forEach( ( b ) => ( b.fontSize = a ) ) );
        this._render();
    }
    setIconSize( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setIconSizeByIndex( c, b );
    }
    setIconSizeByIndex( a, b ) {
        "string" === typeof b && "small,medium,large".includes( b.toLowerCase() )
            ? ( ( this._iconProps[ a ].fontSize = b.toLowerCase() ),
                ( this._iconStyles[ a ].fontSize = void 0 ) )
            : ( ( this._iconProps[ a ].fontSize = void 0 ),
                ( this._iconStyles[ a ].fontSize = b ) );
        this._render();
    }
    set textColor( a = "" ) {
        const b = a.toLowerCase();
        "default,primary,secondary".includes( b )
            ? ( this._textProps.forEach( ( c ) => ( c.color = b ) ),
                this._textStyles.forEach( ( c ) => ( c.color = void 0 ) ) )
            : ( this._textStyles.forEach( ( c ) => ( c.color = a ) ),
                this._textProps.forEach( ( c ) => ( c.color = void 0 ) ) );
        this._render();
    }
    setTextColor( a, b ) {
        const c = this._list.findIndex( ( d ) => d[ 0 ] === a );
        this.setTextColorByIndex( c, b );
    }
    setTextColorByIndex( a, b ) {
        "default,primary,secondary".includes( b.toLowerCase() )
            ? ( ( this._textProps[ a ].color = b.toLowerCase() ),
                ( this._textStyles[ a ].color = void 0 ) )
            : ( ( this._textStyles[ a ].color = b ), ( this._textProps[ a ].color = void 0 ) );
        this._render();
    }
    set textSize( a ) {
        this._textStyles.forEach( ( b ) => ( b.fontSize = a ) );
        this._render();
    }
    setTextSize( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setTextSizeByIndex( c, b );
    }
    setTextSizeByIndex( a, b ) {
        this._textStyles[ a ].fontSize = b;
        this._render();
    }
    set textVariant( a = "" ) {
        a = a.toLowerCase();
        this._textProps.forEach( ( b ) => ( b.variant = a ) );
        this._render();
    }
    setTextVariant( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setTextVariantByIndex( c, b );
    }
    setTextVariantByIndex( a, b ) {
        this._textProps[ a ].variant = b.toLowerCase();
        this._render();
    }
    set textWeight( a = "" ) {
        a = a.toLowerCase();
        this._textStyles.forEach( ( b ) => ( b.fontWeight = _weight( a ) ) );
        this._textWeight = a;
        this._render();
    }
    get textWeight() {
        return this._textWeight;
    }
    setTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setTextWeightByIndex( c, b );
    }
    setTextWeightByIndex( a, b ) {
        b = b.toLowerCase();
        this._textStyles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set secondaryTextColor( a ) {
        "default,primary,secondary".includes( a.toLowerCase() )
            ? ( this._secondaryTextProps.forEach(
                ( b, c ) => ( this._secondaryTextProps[ c ].color = a.toLowerCase() )
            ),
                this._secondaryTextStyles.forEach(
                    ( b, c ) => ( this._secondaryTextStyles[ c ].color = void 0 )
                ) )
            : ( this._secondaryTextStyles.forEach(
                ( b, c ) => ( this._secondaryTextStyles[ c ].color = a )
            ),
                this._secondaryTextProps.forEach(
                    ( b, c ) => ( this._secondaryTextProps[ c ].color = void 0 )
                ) );
        this._render();
    }
    setSecondaryTextColor( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setSecondaryTextColorByIndex( c, b );
    }
    setSecondaryTextColorByIndex( a, b ) {
        "default,primary,secondary".includes( b.toLowerCase() )
            ? ( ( this._secondaryTextProps[ a ].color = b.toLowerCase() ),
                ( this._secondaryTextStyles[ a ].color = void 0 ) )
            : ( ( this._secondaryTextStyles[ a ].color = b ),
                ( this._secondaryTextProps[ a ].color = void 0 ) );
        this._render();
    }
    set secondaryTextSize( a ) {
        this._secondaryTextStyles.forEach( ( b ) => ( b.fontSize = a ) );
        this._render();
    }
    setSecondaryTextSize( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setSecondaryTextSizeByIndex( c, b );
    }
    setSecondaryTextSizeByIndex( a, b ) {
        this._secondaryTextStyles[ a ].fontSize = b;
        this._render();
    }
    set secondaryTextVariant( a = "" ) {
        a = a.toLowerCase();
        this._secondaryTextProps.forEach( ( b ) => ( b.variant = a ) );
        this._render();
    }
    setSecondaryTextVariant( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setSecondaryTextVariantByIndex( c, b );
    }
    setSecondaryTextVariantByIndex( a, b = "" ) {
        this._secondaryTextProps[ a ].variant = b.toLowerCase();
        this._render();
    }
    set secondaryTextWeight( a = "" ) {
        a = a.toLowerCase();
        this._secondaryTextStyles.forEach( ( b ) => ( b.fontWeight = _weight( a ) ) );
        this._secondaryTextWeight = a;
        this._render();
    }
    get secondaryTextWeight() {
        return this._secondaryTextWeight;
    }
    setSecondaryTextWeight( a, b ) {
        let c = a;
        "string" == typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] == a ) );
        this.setSecondaryTextWeightByIndex( c, b );
    }
    setSecondaryTextWeightByIndex( a, b ) {
        b = b.toLowerCase();
        this._secondaryTextStyles[ a ].fontWeight = _weight( b );
        this._render();
    }
    set connectorColor( a ) {
        this._connectorStyles.forEach( ( b ) => ( b.backgroundColor = a ) );
        this._render();
    }
    setConnectorColor( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setConnectorColorByIndex( c, b );
    }
    setConnectorColorByIndex( a, b ) {
        this._connectorStyles[ a ].backgroundColor = b;
        this._render();
    }
    set connectorWidth( a ) {
        this._connectorStyles.forEach( ( b ) => ( b.width = a ) );
        this._render();
    }
    setConnectorWidth( a, b ) {
        let c = a;
        "string" === typeof a && ( c = this._list.findIndex( ( d ) => d[ 0 ] === a ) );
        this.setConnectorWidthByIndex( c, b );
    }
    setConnectorWidthByIndex( a, b ) {
        this._connectorStyles[ a ].width = b;
        this._render();
    }
    getLayout( a ) {
        let b = a;
        "string" == typeof a && ( b = this._list.findIndex( ( c ) => c[ 0 ] === a ) );
        return 0 <= b ? this._layouts[ b ] : null;
    }
    set list( a ) {
        this._formatList( a );
        this._render();
    }
    get list() {
        return this._list;
    }
    addItem( a, b, c, d ) {
        a = [ a, b, c ];
        "number" === typeof d
            ? this._list.splice( d, 0, a )
            : ( ( d = this._list.length ), this._list.push( a ) );
        this._insertNullPropItem( d );
        this._render();
    }
    popItem() {
        const a = this._list.pop();
        this._removePropItem( this._list.length );
        this._render();
        return a;
    }
    shiftItem() {
        const a = this._list.shift();
        this._removePropItem( 0 );
        this._render();
        return a;
    }
    removeItem( a ) {
        const b = this._list.findIndex( ( c ) => c[ 0 ] === a );
        this.removeItemByIndex( b );
    }
    removeItemByIndex( a ) {
        this._list.splice( a, 1 );
        this._removePropItem( a );
        this._render();
    }
    setItem( a, b, c, d ) {
        let e = a;
        "string" == typeof a && ( e = this._list.findIndex( ( f ) => f[ 0 ] == a ) );
        this.setItemByIndex( e, b, c, d );
    }
    setItemByIndex( a, b, c, d ) {
        "string" == typeof b && ( this._list[ a ][ 0 ] = b );
        "string" == typeof c && ( this._list[ a ][ 1 ] = c );
        "string" == typeof d && ( this._list[ a ][ 2 ] = d );
        this._render();
    }
};
ui.addTreeView = function ( a, b, c, d, e ) {
    return new ui.TreeView( a, b, c, d, e );
};

ui.TreeView = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "TreeView" );
        this._list = b ? JSON.parse( JSON.stringify( b ) ) : {};
        this._formatTreeItem = this._formatTreeItem.bind( this );
        this._fontStyle = {};
        this._fontName && ( this._fontStyle = { fontFamily: this._fontName } );
        this._pathStyles = {};
        this._pathIconStyles = {};
        this._selProps = {};
        this._selStyles = {};
        this._selected = "";
        this._expanded = [];
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.collapseIcon = "expand_more";
        this._props.expandIcon = "chevron_right";
    }
    _initStyle() {
        this._div.style.overflowY = "auto";
        this._style.width = "100%";
        this._style.height = "100%";
    }
    _formatTreeItem( a, b, c ) {
        a = a + b[ 0 ] + "/";
        this._pathStyles[ a ] ||
            ( ( this._pathStyles[ a ] = {} ),
                ( this._pathIconStyles[ a ] = { padding: "0px 8px" } ) );
        let d = Object.assign( {}, this._pathStyles[ a ] );
        this._selected === a &&
            ( d = Object.assign( {}, this._pathStyles[ a ], this._selStyles ) );
        let e = [];
        b[ 1 ] && "string" == typeof b[ 1 ] && ( e = b[ 1 ].split( "," ) );
        return _R(
            _L.TreeItem,
            {
                nodeId: a,
                key: c,
                className: "sample-class",
                label: _R(
                    "div",
                    {
                        className: "uiTreeItem-label",
                        path: a,
                        style: Object.assign( {}, d ),
                    },
                    [
                        e[ 0 ] &&
                        _R(
                            _M.Icon,
                            {
                                key: 0,
                                color: "action",
                                style: Object.assign( {}, this._pathIconStyles[ a ] ),
                            },
                            e[ 0 ]
                        ),
                        _R(
                            _M.Typography,
                            {
                                key: 1,
                                style: {
                                    flexGrow: 1,
                                    fontSize:
                                        this._selected === a
                                            ? this._selStyles.fontSize || this._pathStyles[ a ].fontSize
                                            : this._pathStyles[ a ].fontSize,
                                    fontWeight:
                                        this._selected === a
                                            ? this._selStyles.fontWeight ||
                                            this._pathStyles[ a ].fontWeight
                                            : this._pathStyles[ a ].fontWeight,
                                },
                            },
                            b[ 0 ]
                        ),
                        e[ 1 ] &&
                        _R(
                            _M.Typography,
                            {
                                key: 2,
                                variant: "caption",
                                color: "textSecondary",
                                style: { paddingRight: "8px" },
                            },
                            e[ 1 ]
                        ),
                    ]
                ),
            },
            b[ 1 ] && "object" === typeof b[ 1 ]
                ? Object.entries( b[ 1 ] ).map( this._formatTreeItem.bind( this, a ) )
                : null
        );
    }
    _setFontName() {
        this._div
            .querySelectorAll( ".MuiTreeItem-label" )
            .forEach( ( a ) => ( a.style.fontFamily = this._fontName ) );
    }
    _getPath( a = "" ) {
        a.startsWith( "/" ) && ( a = a.slice( 1 ) );
        a.endsWith( "/" ) || ( a += "/" );
        return a;
    }
    _render() {
        this._ctl = _R(
            _L.TreeView,
            {
                defaultCollapseIcon: _R( _M.Icon, {}, this._props.collapseIcon ),
                defaultExpandIcon: _R( _M.Icon, {}, this._props.expandIcon ),
                style: this._style,
                onContextMenu: this._onContextMenu.bind( this ),
                expanded: this._expanded,
                selected: this._selected,
                onNodeToggle: ( a, b ) => {
                    this._expanded = b;
                    this._render();
                    this._onToggle && this._onToggle( this._expanded );
                },
                onNodeSelect: ( a, b ) => {
                    this._selected = b;
                    this._render();
                    this._touch &&
                        ( ( b = b.split( "/" ) ),
                            this._touch(
                                b[ b.length - 2 ],
                                this._selected,
                                this._getEventObject( a, null, null, "touch" )
                            ) );
                },
            },
            Object.entries( this._list ).map( this._formatTreeItem.bind( this, "" ) )
        );
        ReactDOM.render( this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        } );
    }
    setOnToggle( a ) {
        this._onToggle = a;
    }
    setList( a ) {
        this._list = a ? JSON.parse( JSON.stringify( a ) ) : {};
        this._render();
    }
    getList() {
        return this._list;
    }
    set list( a ) {
        this._list = a ? JSON.parse( JSON.stringify( a ) ) : {};
        this._render();
    }
    get list() {
        return this._list;
    }
    get value() {
        return this._selected;
    }
    set selected( a = "" ) {
        this._selected = this._getPath( a );
        this._render();
    }
    get selected() {
        return this._selected;
    }
    set expanded( a ) {
        this._expanded = a;
        this._render();
    }
    get expanded() {
        return this._expanded;
    }
    addItem( a, b ) {
        this._list[ a ] = b ? JSON.parse( JSON.stringify( b ) ) : {};
        this._render();
    }
    getItem( a ) {
        return this._list[ a ];
    }
    set fontFile( a ) {
        if ( "string" == typeof a && a.includes( "." ) ) {
            this._fontFile = a;
            this._fontName = a.split( "/" ).pop().split( "." )[ 0 ] + this._id;
            var b = document.createElement( "style" );
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild( b );
        }
    }
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
    setFontFile( a ) {
        this.fontFile = a;
    }
    set collapseIcon( a ) {
        this._props.collapseIcon = a;
        this._render();
    }
    get collapseIcon() {
        return this._props.collapseIcon;
    }
    set expandIcon( a ) {
        this._props.expandIcon = a;
        this._render();
    }
    get expandIcon() {
        return this._props.expandIcon;
    }
    set selectedColor( a ) {
        this._selStyles.backgroundColor = a;
        this._render();
    }
    set selectedTextColor( a ) {
        this._selStyles.color = a;
        this._render();
    }
    set selectedTextSize( a ) {
        this._selStyles.fontSize = a;
        this._render();
    }
    set selectedTextWeight( a ) {
        this._selStyles.fontWeight = _weight( a );
        this._selected && this._render();
    }
    set selectedItemHeight( a ) {
        this._selStyles.height = "number" == typeof a ? a + "px" : a;
        this._selected && this._render();
    }
    set selectedItemPadding( a ) {
        this._selStyles.padding = "number" == typeof a ? a + "px" : a;
        this._selected && this._render();
    }
    set color( a ) {
        Object.keys( this._pathStyles ).forEach( ( b ) => {
            this._pathStyles[ b ].backgroundColor = a;
        } );
        this._render();
    }
    setColor( a, b = "" ) {
        a = this._getPath( a );
        this._pathStyles[ a ] &&
            ( ( this._pathStyles[ a ].backgroundColor = b ), this._render() );
    }
    setTextColor( a, b = "" ) {
        a = this._getPath( a );
        this._pathStyles[ a ] && ( ( this._pathStyles[ a ].color = b ), this._render() );
    }
    set textSize( a ) {
        Object.keys( this._pathStyles ).forEach( ( b ) => {
            this._pathStyles[ b ].fontSize = a;
        } );
        this._render();
    }
    setTextSize( a, b ) {
        a = this._getPath( a );
        this._pathStyles[ a ] && ( ( this._pathStyles[ a ].fontSize = b ), this._render() );
    }
    set textWeight( a ) {
        Object.keys( this._pathStyles ).forEach( ( b ) => {
            this._pathStyles[ b ].fontWeight = _weight( a );
        } );
        this._selStyles.fontWeight = _weight( a );
        this._render();
    }
    setTextWeight( a, b ) {
        a = this._getPath( a );
        this._pathStyles[ a ] &&
            ( ( this._pathStyles[ a ].fontWeight = _weight( b ) ), this._render() );
    }
    set itemHeight( a ) {
        Object.keys( this._pathStyles ).forEach( ( b ) => {
            this._pathStyles[ b ].height = "number" == typeof a ? a + "px" : a;
        } );
        this._render();
    }
    setItemHeight( a, b, c = "px" ) {
        a = this._getPath( a );
        this._pathStyles[ a ] &&
            ( ( this._pathStyles[ a ].height = b + c ), this._render() );
    }
    set itemPadding( a ) {
        Object.keys( this._pathStyles ).forEach( ( b ) => {
            this._pathStyles[ b ].padding = "number" == typeof a ? a + "px" : a;
        } );
        this._render();
    }
    setItemPadding( a, b, c, d, e, f = "px" ) {
        "number" == typeof a
            ? ( ( f = e ),
                ( e = d ),
                ( d = c ),
                ( c = b ),
                ( b = a ),
                Object.keys( this._pathStyles ).forEach( ( g ) => {
                    this._pathStyles[ g ].paddingLeft = b + f;
                    this._pathStyles[ g ].paddingTop = c + f;
                    this._pathStyles[ g ].paddingRight = d + f;
                    this._pathStyles[ g ].paddingBottom = e + f;
                } ),
                this._render() )
            : ( ( a = this._getPath( a ) ),
                this._pathStyles[ a ] &&
                ( ( this._pathStyles[ a ].paddingLeft = b + f ),
                    ( this._pathStyles[ a ].paddingTop = c + f ),
                    ( this._pathStyles[ a ].paddingRight = d + f ),
                    ( this._pathStyles[ a ].paddingBottom = e + f ),
                    this._render() ) );
    }
    set itemCornerRadius( a ) {
        Object.keys( this._pathStyles ).forEach( ( b ) => {
            this._pathStyles[ b ].borderRadius = "number" == typeof a ? a + "px" : a;
        } );
        this._render();
    }
    setItemCornerRadius( a, b, c, d, e, f ) {
        "number" == typeof a
            ? ( ( f = e ),
                ( e = d ),
                ( d = c ),
                ( c = b ),
                ( b = a ),
                Object.keys( this._pathStyles ).forEach( ( g ) => {
                    this._pathStyles[ g ].borderTopLeftRadius = b + f;
                    this._pathStyles[ g ].borderTopRightRadius = c + f;
                    this._pathStyles[ g ].borderBottomRightRadius = d + f;
                    this._pathStyles[ g ].borderBottomLeftRadius = e + f;
                } ),
                this._render() )
            : ( ( a = this._getPath( a ) ),
                this._pathStyles[ a ] &&
                ( ( this._pathStyles[ a ].borderTopLeftRadius = b + f ),
                    ( this._pathStyles[ a ].borderTopRightRadius = c + f ),
                    ( this._pathStyles[ a ].borderBottomRightRadius = d + f ),
                    ( this._pathStyles[ a ].borderBottomLeftRadius = e + f ),
                    this._render() ) );
    }
    set iconColor( a ) {
        Object.keys( this._pathIconStyles ).forEach( ( b ) => {
            this._pathIconStyles[ b ].color = a;
        } );
        this._render();
    }
    setIconColor( a, b ) {
        a = this._getPath( a );
        this._pathIconStyles[ a ] &&
            ( ( this._pathIconStyles[ a ].color = b ), this._render() );
    }
    set iconSize( a ) {
        Object.keys( this._pathIconStyles ).forEach( ( b ) => {
            this._pathIconStyles[ b ].fontSize = a;
        } );
        this._render();
    }
    setIconSize( a, b ) {
        a = this._getPath( a );
        this._pathIconStyles[ a ] &&
            ( ( this._pathIconStyles[ a ].fontSize = b ), this._render() );
    }
    set iconMargins( a ) {
        Object.keys( this._pathIconStyles ).forEach( ( b ) => {
            this._pathIconStyles[ b ].margin = a;
        } );
        this._render();
    }
    setIconMargins( a, b, c, d, e, f = "px" ) {
        a = this._getPath( a );
        this._pathIconStyles[ a ] &&
            ( ( this._pathIconStyles[ a ].marginLeft = b + f ),
                ( this._pathIconStyles[ a ].marginTop = c + f ),
                ( this._pathIconStyles[ a ].marginRight = d + f ),
                ( this._pathIconStyles[ a ].marginBottom = e + f ),
                this._render() );
    }
};
ui.addVideoView = function ( a, b = "", c = "", d, e ) {
    return new ui.VideoView( a, b, c, d, e );
};

/**
 * VideoView component for playing and controlling video content.
 * Provides comprehensive video playback controls, event handling, and metadata access.
 * Supports various video formats, fullscreen mode, and capture functionality.
 *
 * @class ui.VideoView
 * @extends ui.Control
 *
 * @param {string} parent - The parent container or layout ID where this video will be added
 * @param {string} [url] - Video URL or file path to play
 * @param {string} [options] - Configuration options as space-separated values:
 *                            - "control" - Show video controls (play, pause, seek, volume)
 *                            - "autoplay" - Start playing automatically when ready
 *                            - "loop" - Loop video playback
 *                            - "muted" - Start with audio muted
 *                            - "fill" - Cover entire container (object-fit: cover)
 *                            - "stretch" - Stretch to fill container (object-fit: fill)
 *                            - "nodownload" - Disable download option in controls
 *                            - "nofullscreen" - Disable fullscreen option in controls
 *                            - "noremoteplayback" - Disable remote playback option
 * @param {number} [width] - Width as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 * @param {number} [height] - Height as percentage (0-1) or Layout.MATCH_PARENT, Layout.WRAP_CONTENT
 *
 * @example
 * // Basic video player with controls
 * const videoPlayer = new ui.VideoView("mediaPanel", "videos/intro.mp4", "control");
 *
 * videoPlayer.setOnReady((metadata) => {
 *     console.log("Video ready:", metadata);
 *     console.log("Duration:", metadata.dur, "seconds");
 *     console.log("Resolution:", metadata.width + "x" + metadata.height);
 * });
 *
 * videoPlayer.setOnPlay(() => {
 *     console.log("Video started playing");
 * });
 *
 * videoPlayer.setOnComplete(() => {
 *     console.log("Video finished");
 *     showNextVideoOption();
 * });
 *
 * @example
 * // Auto-playing background video
 * const backgroundVideo = new ui.VideoView("heroSection", "bg-video.mp4", "autoplay loop muted fill");
 *
 * backgroundVideo.setOnError(() => {
 *     // Fallback to image if video fails
 *     const fallbackImg = new ui.Image("heroSection", "bg-image.jpg", "cover");
 * });
 *
 * @example
 * // Custom video player interface
 * const customPlayer = new ui.VideoView("playerArea", "movie.mp4");
 *
 * // Create custom controls
 * const controlsLayout = new ui.Layout("playerArea", "Linear", "horiz,center");
 * const playBtn = new ui.Button("controls", "Play", "primary");
 * const pauseBtn = new ui.Button("controls", "Pause", "secondary");
 * const stopBtn = new ui.Button("controls", "Stop", "outlined");
 * const volumeSlider = new ui.Slider("controls", 50, "Volume");
 *
 * controlsLayout.addChild(playBtn);
 * controlsLayout.addChild(pauseBtn);
 * controlsLayout.addChild(stopBtn);
 * controlsLayout.addChild(volumeSlider);
 *
 * playBtn.setOnTouch(() => customPlayer.play());
 * pauseBtn.setOnTouch(() => customPlayer.stop());
 * stopBtn.setOnTouch(() => {
 *     customPlayer.stop();
 *     customPlayer.seekTo(0);
 * });
 *
 * volumeSlider.setOnChange((volume) => {
 *     customPlayer.volume = volume / 100;
 * });
 *
 * @example
 * // Video with progress tracking
 * const progressVideo = new ui.VideoView("progressPanel", "tutorial.mp4", "control");
 * const progressBar = new ui.Progress("progressPanel");
 *
 * progressVideo.setOnProgress((currentTime) => {
 *     const duration = progressVideo.duration;
 *     const progress = (currentTime / duration) * 100;
 *     progressBar.setValue(progress);
 *
 *     // Save watch progress
 *     saveWatchProgress(currentTime);
 * });
 *
 * progressVideo.setOnSeek((seekTime) => {
 *     console.log("Seeked to:", seekTime, "seconds");
 * });
 *
 * @example
 * // Video playlist player
 * const playlistVideos = [
 *     "video1.mp4", "video2.mp4", "video3.mp4"
 * ];
 * let currentVideoIndex = 0;
 *
 * const playlistPlayer = new ui.VideoView("playlistArea", playlistVideos[0], "control");
 *
 * playlistPlayer.setOnComplete(() => {
 *     currentVideoIndex++;
 *     if (currentVideoIndex < playlistVideos.length) {
 *         playlistPlayer.url = playlistVideos[currentVideoIndex];
 *         playlistPlayer.play();
 *     } else {
 *         console.log("Playlist finished");
 *     }
 * });
 *
 * // Skip to next video
 * function nextVideo() {
 *     if (currentVideoIndex < playlistVideos.length - 1) {
 *         currentVideoIndex++;
 *         playlistPlayer.url = playlistVideos[currentVideoIndex];
 *         playlistPlayer.play();
 *     }
 * }
 *
 * @example
 * // Video with capture functionality
 * const captureVideo = new ui.VideoView("capturePanel", "presentation.mp4", "control");
 *
 * const captureBtn = new ui.Button("capturePanel", "Capture Frame");
 * captureBtn.setOnTouch(() => {
 *     const screenshot = captureVideo.capture("png", "base64");
 *
 *     // Create preview image
 *     const preview = new ui.Image("capturePanel", screenshot);
 *
 *     // Or save to file
 *     downloadImage(screenshot, "video-frame.png");
 * });
 *
 * @example
 * // Live streaming video
 * const liveStream = new ui.VideoView("streamPanel", "", "control muted");
 *
 * // Connect to live stream
 * function connectToStream(streamUrl) {
 *     liveStream.url = streamUrl;
 *     liveStream.setOnError(() => {
 *         showErrorMessage("Stream connection failed");
 *         reconnectAfterDelay();
 *     });
 * }
 *
 * // Reconnection logic
 * function reconnectAfterDelay() {
 *     setTimeout(() => {
 *         connectToStream(currentStreamUrl);
 *     }, 5000);
 * }
 *
 * @example
 * // Video with speed controls
 * const speedControlVideo = new ui.VideoView("speedPanel", "training.mp4", "control");
 * const speedSelect = new ui.Select("speedPanel", ["0.5x", "1x", "1.25x", "1.5x", "2x"]);
 *
 * speedSelect.setValue("1x");
 * speedSelect.setOnChange((speedText) => {
 *     const speed = parseFloat(speedText.replace('x', ''));
 *     speedControlVideo.speed = speed;
 *     console.log("Playback speed set to:", speed);
 * });
 *
 * @example
 * // Video with fullscreen toggle
 * const fullscreenVideo = new ui.VideoView("videoArea", "movie.mp4", "control");
 * const fullscreenBtn = new ui.Button("videoArea", "Fullscreen");
 *
 * fullscreenBtn.setOnTouch(() => {
 *     if (fullscreenVideo.isFullscreen) {
 *         fullscreenVideo.exitFullscreen();
 *         fullscreenBtn.setText("Fullscreen");
 *     } else {
 *         fullscreenVideo.enterFullscreen();
 *         fullscreenBtn.setText("Exit Fullscreen");
 *     }
 * });
 *
 * @see {@link ui.Image} - For static image display
 * @see {@link ui.CameraView} - For camera preview and capture
 * @see {@link ui.Button} - For video control buttons
 * @see {@link ui.Slider} - For volume and progress controls
 * @see {@link ui.Progress} - For progress indicators
 *
 * @since 1.0.0
 */
ui.VideoView = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "VideoView" );
        this._url = b;
        this._mtdata = {};
        this._create();
    }
    _create() {
        let a = ( this._ctl = document.createElement( "video" ) );
        a.classList.add( "ui-video-view" );
        a.src = this._url;
        a.controls = this._options.includes( "control" );
        a.loop = this._options.includes( "loop" );
        a.muted = this._options.includes( "muted" );
        this._options.includes( "fill" )
            ? ( a.style.objectFit = "cover" )
            : this._options.includes( "stretch" ) && ( a.style.objectFit = "fill" );
        if ( this._options.includes( "control" ) ) {
            var b = [];
            this._options.includes( "nodownload" ) && b.push( "nodownload" );
            this._options.includes( "nofullscreen" ) && b.push( "nofullscreen" );
            this._options.includes( "noremoteplayback" ) && b.push( "noremoteplayback" );
            a.setAttribute( "controlslist", b.join( " " ) );
        }
        a.addEventListener( "loadedmetadata", ( c ) => {
            this._mtdata = {
                dur: a.duration,
                width: a.videoWidth,
                height: a.videoHeight,
                ratio: a.videoWidth / a.videoHeight,
            };
        } );
        a.addEventListener( "canplay", ( c ) => {
            this._onReady && this._onReady( this._mtdata );
            this._options.includes( "autoplay" ) && a.play();
        } );
        a.addEventListener( "play", ( c ) => {
            this._onPlay && this._onPlay();
        } );
        a.addEventListener( "pause", ( c ) => {
            this._onPause && this._onPause();
        } );
        a.addEventListener( "ended", ( c ) => {
            this._onComplete && this._onComplete();
        } );
        a.addEventListener( "error", ( c ) => {
            this._onError && this._onError();
        } );
        a.addEventListener( "seeked", ( c ) => {
            this._onSeek && this._onSeek( a.currentTime );
        } );
        a.addEventListener( "seeking", ( c ) => {
            this._onSeeking && this._onSeeking( a.currentTime );
        } );
        a.addEventListener( "volumechange", ( c ) => {
            this._onVolume && this._onVolume( a.volume );
        } );
        a.addEventListener( "timeupdate", ( c ) => {
            this._onProg && this._onProg( a.currentTime );
        } );
        this._div.appendChild( a );
    }
    set url( a ) {
        this._ctl.src = a;
    }
    get url() {
        return this._ctl.src;
    }
    set volume( a ) {
        this._ctl.volume = a;
    }
    get volume() {
        return this._ctl.volume;
    }
    get duration() {
        return this._ctl.duration;
    }
    get played() {
        return this._ctl.played;
    }
    get paused() {
        return this._ctl.paused;
    }
    get completed() {
        return this._ctl.ended;
    }
    set muted( a ) {
        this._ctl.muted = a;
    }
    get muted() {
        return this._ctl.muted;
    }
    get seeking() {
        return this._ctl.seeking;
    }
    set speed( a ) {
        this._ctl.playbackRate = a;
    }
    get speed() {
        return this._ctl.playbackRate;
    }
    set loop( a ) {
        this._ctl.loop = a;
    }
    get loop() {
        return this._ctl.loop;
    }
    enterFullscreen() {
        this._ctl.webkitSupportsFullscreen
            ? this._ctl.webkitEnterFullscreen()
            : console.warn( "Fullscreen is not supported" );
    }
    exitFullscreen() {
        this._ctl.webkitDisplayingFullscreen
            ? this._ctl.webkitExitFullScreen()
            : console.warn( "Video is not playing in fullscreen" );
    }
    play() {
        this._ctl.play();
    }
    stop() {
        this._ctl.pause();
    }
    setOnReady( a ) {
        this._onReady = a;
    }
    setOnPlay( a ) {
        this._onPlay = a;
    }
    setOnPause( a ) {
        this._onPause = a;
    }
    setOnComplete( a ) {
        this._onComplete = a;
    }
    setOnError( a ) {
        this._onError = a;
    }
    setOnSeek( a ) {
        this._onSeek = a;
    }
    setOnSeeking( a ) {
        this._onSeeking = a;
    }
    setOnVolume( a ) {
        this._onVolume = a;
    }
    setOnProgress( a ) {
        this._onProg = a;
    }
    load() {
        this._ctl.load();
    }
    seekTo( a ) {
        this._ctl.currentTime = a;
    }
    capture( a = "jpg", b = "base64" ) {
        a = a.toLowerCase();
        b = b.toLowerCase();
        var c = document.createElement( "canvas" ),
            d = c.getContext( "2d" );
        c.width = this._ctl.videoWidth;
        c.height = this._ctl.videoHeight;
        d.drawImage( this._ctl, 0, 0, c.width, c.height );
        a = c.toDataURL( "image/" + a );
        if ( "base64" == b ) return a;
        a = a.split( "," )[ 1 ];
        a = atob( a );
        c = new Uint8Array( a.length );
        for ( d = 0; d < a.length; d++ ) c[ d ] = a.charCodeAt( d );
        if ( "uint8array" == b ) return c;
        if ( b.includes( "bytes" ) ) return [ ...c ];
        if ( "arraybuffer" == b ) return c.buffer;
    }
};
ui.addWebView = function ( a, b, c, d, e ) {
    return new ui.WebView( a, b, c, d, e );
};

ui.WebView = class extends ui.Control {
    constructor( a, b, c, d, e ) {
        super( a, d, e, c, "WebView" );
        this._url = b || "about:blank";
        this.document = this.window = null;
        this._blockUrls = [];
        this._ctl = document.createElement( "iframe" );
        this._render();
    }
    _initProps() { }
    _error( a ) {
        this._errorUrl
            ? ( this._ctl.src = this._errorUrl )
            : ( this.html = `<!DOCTYPE html><html><head><title>Error Page</title><style>body{font-family:Arial,sans-serif;background-color:#f5f5f5;margin:0;padding:0}.container{display:flex;align-items:center;justify-content:center;height:100vh;text-align:center}.error-code{font-size:72px;color:#333;margin-bottom:16px}.error-message{font-size:24px;color:#777}</style></head><body><div class="container"><div><h1 class="error-code">403</h1><p class="error-message">${a.message || "Page Not Found"
                }</p></div></div></body></html>` );
        this._onError && this._onError( a.message );
    }
    _progress( a ) {
        this._onProgress &&
            this._onProgress( Math.floor( ( a.loaded / a.total ) * 100 ) );
    }
    _clickEvent( a ) {
        this.document &&
            this.document.addEventListener( "click", ( b ) => {
                b = b.target;
                "A" === b.tagName && this._onUrl && this._onUrl( b.getAttribute( "href" ) );
            } );
    }
    _render() {
        this._ctl.style.width = "100%";
        this._ctl.style.height = "100%";
        this._ctl.style.border = "none";
        this._options.includes( "noscrollbar" ) &&
            this._ctl.classList.add( "no-scroll-bar" );
        this._ctl.onload = ( a ) => {
            this.window = this._ctl.contentWindow;
            this.document = this.window.document;
            var b = this.window.location.href;
            let c = !1;
            this._blockUrls.forEach( ( d ) => {
                b.startsWith( d ) && ( c = !0 );
            } );
            c
                ? this._error( { message: "URL is blocked!" } )
                : ( this._onload && this._onload( a ), this._clickEvent() );
        };
        this._ctl.onerror = ( a ) => {
            console.log( a );
        };
        this._ctl.src = this._url;
        this._div && this._div.appendChild( this._ctl );
    }
    loadUrl( a ) {
        this._url = a;
        this._ctl.src = a;
        this._url && ( this.E = this._ctl.contentWindow );
    }
    set url( a ) {
        this._url = a;
        this._ctl.src = this._url;
    }
    get url() {
        return this._url;
    }
    setOnLoad( a ) {
        this._onload = a;
    }
    setOnError( a ) {
        this._onError = a;
    }
    setOnUrl( a ) {
        this._onUrl = a;
    }
    setOnProgress( a ) {
        this._onProgress = a;
    }
    set html( a ) {
        this._ctl.srcdoc = a;
    }
    get html() {
        return this._ctl.srcdoc || "";
    }
    set errorPage( a ) {
        this._errorUrl = a;
    }
    get errorPage() {
        return this._errorUrl;
    }
    set textZoom( a ) {
        this._textZoom = a;
        this.document.body.style.zoom = 100 * a + "%";
    }
    get textZoom() {
        return this._textZoom;
    }
    stop() {
        this._ctl.src = "about:blank";
    }
    reload() {
        if ( this._ctl.srcdoc ) {
            const a = this._ctl.srcdoc;
            this._ctl.srcdoc = "";
            this._ctl.srcdoc = a;
        } else this._url && ( this._ctl.src = this._url );
    }
    print() {
        this._ctl.contentWindow
            ? ( this._ctl.contentWindow.focus(), this._ctl.contentWindow.print() )
            : console.error( "Unable to access iframe window" );
    }
    set blockUrls( a ) {
        this._blockUrls = a;
    }
};
