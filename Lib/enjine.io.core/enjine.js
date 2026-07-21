/** @format */
// @ts-nocheck

var $jscomp = $jscomp || {};
$jscomp.scope = {};
$jscomp.arrayIteratorImpl = function (a) {
    var b = 0;
    return function () {
        return b < a.length ? { done: !1, value: a[b++] } : { done: !0 };
    };
};
$jscomp.arrayIterator = function (a) {
    return { next: $jscomp.arrayIteratorImpl(a) };
};
$jscomp.makeIterator = function (a) {
    var b =
        "undefined" != typeof Symbol && Symbol.iterator && a[Symbol.iterator];
    return b ? b.call(a) : $jscomp.arrayIterator(a);
};
$jscomp.ASSUME_ES5 = !1;
$jscomp.ASSUME_NO_NATIVE_MAP = !1;
$jscomp.ASSUME_NO_NATIVE_SET = !1;
$jscomp.SIMPLE_FROUND_POLYFILL = !1;
$jscomp.ISOLATE_POLYFILLS = !1;
$jscomp.FORCE_POLYFILL_PROMISE = !1;
$jscomp.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION = !1;
$jscomp.defineProperty =
    $jscomp.ASSUME_ES5 || "function" == typeof Object.defineProperties ?
        Object.defineProperty
    :   function (a, b, c) {
            if (a == Array.prototype || a == Object.prototype) return a;
            a[b] = c.value;
            return a;
        };
$jscomp.getGlobal = function (a) {
    a = [
        "object" == typeof globalThis && globalThis,
        a,
        "object" == typeof window && window,
        "object" == typeof self && self,
        "object" == typeof global && global,
    ];
    for (var b = 0; b < a.length; ++b) {
        var c = a[b];
        if (c && c.Math == Math) return c;
    }
    throw Error("Cannot find global object");
};
$jscomp.global = $jscomp.getGlobal(this);
$jscomp.IS_SYMBOL_NATIVE =
    "function" === typeof Symbol && "symbol" === typeof Symbol("x");
$jscomp.TRUST_ES6_POLYFILLS =
    !$jscomp.ISOLATE_POLYFILLS || $jscomp.IS_SYMBOL_NATIVE;
$jscomp.polyfills = {};
$jscomp.propertyToPolyfillSymbol = {};
$jscomp.POLYFILL_PREFIX = "$jscp$";
var $jscomp$lookupPolyfilledValue = function (a, b) {
    var c = $jscomp.propertyToPolyfillSymbol[b];
    if (null == c) return a[b];
    c = a[c];
    return void 0 !== c ? c : a[b];
};
$jscomp.polyfill = function (a, b, c, d) {
    b &&
        ($jscomp.ISOLATE_POLYFILLS ?
            $jscomp.polyfillIsolated(a, b, c, d)
        :   $jscomp.polyfillUnisolated(a, b, c, d));
};
$jscomp.polyfillUnisolated = function (a, b, c, d) {
    c = $jscomp.global;
    a = a.split(".");
    for (d = 0; d < a.length - 1; d++) {
        var e = a[d];
        if (!(e in c)) return;
        c = c[e];
    }
    a = a[a.length - 1];
    d = c[a];
    b = b(d);
    b != d &&
        null != b &&
        $jscomp.defineProperty(c, a, {
            configurable: !0,
            writable: !0,
            value: b,
        });
};
$jscomp.polyfillIsolated = function (a, b, c, d) {
    var e = a.split(".");
    a = 1 === e.length;
    d = e[0];
    d = !a && d in $jscomp.polyfills ? $jscomp.polyfills : $jscomp.global;
    for (var f = 0; f < e.length - 1; f++) {
        var g = e[f];
        if (!(g in d)) return;
        d = d[g];
    }
    e = e[e.length - 1];
    c = $jscomp.IS_SYMBOL_NATIVE && "es6" === c ? d[e] : null;
    b = b(c);
    null != b &&
        (a ?
            $jscomp.defineProperty($jscomp.polyfills, e, {
                configurable: !0,
                writable: !0,
                value: b,
            })
        :   b !== c &&
            (void 0 === $jscomp.propertyToPolyfillSymbol[e] &&
                ((c = (1e9 * Math.random()) >>> 0),
                ($jscomp.propertyToPolyfillSymbol[e] =
                    $jscomp.IS_SYMBOL_NATIVE ?
                        $jscomp.global.Symbol(e)
                    :   $jscomp.POLYFILL_PREFIX + c + "$" + e)),
            $jscomp.defineProperty(d, $jscomp.propertyToPolyfillSymbol[e], {
                configurable: !0,
                writable: !0,
                value: b,
            })));
};
$jscomp.underscoreProtoCanBeSet = function () {
    var a = { a: !0 },
        b = {};
    try {
        return ((b.__proto__ = a), b.a);
    } catch (c) {}
    return !1;
};
$jscomp.setPrototypeOf =
    $jscomp.TRUST_ES6_POLYFILLS && "function" == typeof Object.setPrototypeOf ?
        Object.setPrototypeOf
    : $jscomp.underscoreProtoCanBeSet() ?
        function (a, b) {
            a.__proto__ = b;
            if (a.__proto__ !== b)
                throw new TypeError(a + " is not extensible");
            return a;
        }
    :   null;
$jscomp.generator = {};
$jscomp.generator.ensureIteratorResultIsObject_ = function (a) {
    if (!(a instanceof Object))
        throw new TypeError("Iterator result " + a + " is not an object");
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
    if (this.isRunning_) throw new TypeError("Generator is already running");
    this.isRunning_ = !0;
};
$jscomp.generator.Context.prototype.stop_ = function () {
    this.isRunning_ = !1;
};
$jscomp.generator.Context.prototype.jumpToErrorHandler_ = function () {
    this.nextAddress = this.catchAddress_ || this.finallyAddress_;
};
$jscomp.generator.Context.prototype.next_ = function (a) {
    this.yieldResult = a;
};
$jscomp.generator.Context.prototype.throw_ = function (a) {
    this.abruptCompletion_ = { exception: a, isException: !0 };
    this.jumpToErrorHandler_();
};
$jscomp.generator.Context.prototype.return = function (a) {
    this.abruptCompletion_ = { return: a };
    this.nextAddress = this.finallyAddress_;
};
$jscomp.generator.Context.prototype.jumpThroughFinallyBlocks = function (a) {
    this.abruptCompletion_ = { jumpTo: a };
    this.nextAddress = this.finallyAddress_;
};
$jscomp.generator.Context.prototype.yield = function (a, b) {
    this.nextAddress = b;
    return { value: a };
};
$jscomp.generator.Context.prototype.yieldAll = function (a, b) {
    a = $jscomp.makeIterator(a);
    var c = a.next();
    $jscomp.generator.ensureIteratorResultIsObject_(c);
    if (c.done) ((this.yieldResult = c.value), (this.nextAddress = b));
    else return ((this.yieldAllIterator_ = a), this.yield(c.value, b));
};
$jscomp.generator.Context.prototype.jumpTo = function (a) {
    this.nextAddress = a;
};
$jscomp.generator.Context.prototype.jumpToEnd = function () {
    this.nextAddress = 0;
};
$jscomp.generator.Context.prototype.setCatchFinallyBlocks = function (a, b) {
    this.catchAddress_ = a;
    void 0 != b && (this.finallyAddress_ = b);
};
$jscomp.generator.Context.prototype.setFinallyBlock = function (a) {
    this.catchAddress_ = 0;
    this.finallyAddress_ = a || 0;
};
$jscomp.generator.Context.prototype.leaveTryBlock = function (a, b) {
    this.nextAddress = a;
    this.catchAddress_ = b || 0;
};
$jscomp.generator.Context.prototype.enterCatchBlock = function (a) {
    this.catchAddress_ = a || 0;
    a = this.abruptCompletion_.exception;
    this.abruptCompletion_ = null;
    return a;
};
$jscomp.generator.Context.prototype.enterFinallyBlock = function (a, b, c) {
    c ?
        (this.finallyContexts_[c] = this.abruptCompletion_)
    :   (this.finallyContexts_ = [this.abruptCompletion_]);
    this.catchAddress_ = a || 0;
    this.finallyAddress_ = b || 0;
};
$jscomp.generator.Context.prototype.leaveFinallyBlock = function (a, b) {
    b = this.finallyContexts_.splice(b || 0)[0];
    if ((b = this.abruptCompletion_ = this.abruptCompletion_ || b)) {
        if (b.isException) return this.jumpToErrorHandler_();
        void 0 != b.jumpTo && this.finallyAddress_ < b.jumpTo ?
            ((this.nextAddress = b.jumpTo), (this.abruptCompletion_ = null))
        :   (this.nextAddress = this.finallyAddress_);
    } else this.nextAddress = a;
};
$jscomp.generator.Context.prototype.forIn = function (a) {
    return new $jscomp.generator.Context.PropertyIterator(a);
};
$jscomp.generator.Context.PropertyIterator = function (a) {
    this.object_ = a;
    this.properties_ = [];
    for (var b in a) this.properties_.push(b);
    this.properties_.reverse();
};
$jscomp.generator.Context.PropertyIterator.prototype.getNext = function () {
    for (; 0 < this.properties_.length; ) {
        var a = this.properties_.pop();
        if (a in this.object_) return a;
    }
    return null;
};
$jscomp.generator.Engine_ = function (a) {
    this.context_ = new $jscomp.generator.Context();
    this.program_ = a;
};
$jscomp.generator.Engine_.prototype.next_ = function (a) {
    this.context_.start_();
    if (this.context_.yieldAllIterator_)
        return this.yieldAllStep_(
            this.context_.yieldAllIterator_.next,
            a,
            this.context_.next_,
        );
    this.context_.next_(a);
    return this.nextStep_();
};
$jscomp.generator.Engine_.prototype.return_ = function (a) {
    this.context_.start_();
    var b = this.context_.yieldAllIterator_;
    if (b)
        return this.yieldAllStep_(
            "return" in b ?
                b["return"]
            :   function (c) {
                    return { value: c, done: !0 };
                },
            a,
            this.context_.return,
        );
    this.context_.return(a);
    return this.nextStep_();
};
$jscomp.generator.Engine_.prototype.throw_ = function (a) {
    this.context_.start_();
    if (this.context_.yieldAllIterator_)
        return this.yieldAllStep_(
            this.context_.yieldAllIterator_["throw"],
            a,
            this.context_.next_,
        );
    this.context_.throw_(a);
    return this.nextStep_();
};
$jscomp.generator.Engine_.prototype.yieldAllStep_ = function (a, b, c) {
    try {
        var d = a.call(this.context_.yieldAllIterator_, b);
        $jscomp.generator.ensureIteratorResultIsObject_(d);
        if (!d.done) return (this.context_.stop_(), d);
        var e = d.value;
    } catch (f) {
        return (
            (this.context_.yieldAllIterator_ = null),
            this.context_.throw_(f),
            this.nextStep_()
        );
    }
    this.context_.yieldAllIterator_ = null;
    c.call(this.context_, e);
    return this.nextStep_();
};
$jscomp.generator.Engine_.prototype.nextStep_ = function () {
    for (; this.context_.nextAddress; )
        try {
            var a = this.program_(this.context_);
            if (a) return (this.context_.stop_(), { value: a.value, done: !1 });
        } catch (b) {
            ((this.context_.yieldResult = void 0), this.context_.throw_(b));
        }
    this.context_.stop_();
    if (this.context_.abruptCompletion_) {
        a = this.context_.abruptCompletion_;
        this.context_.abruptCompletion_ = null;
        if (a.isException) throw a.exception;
        return { value: a.return, done: !0 };
    }
    return { value: void 0, done: !0 };
};
$jscomp.generator.Generator_ = function (a) {
    this.next = function (b) {
        return a.next_(b);
    };
    this.throw = function (b) {
        return a.throw_(b);
    };
    this.return = function (b) {
        return a.return_(b);
    };
    this[Symbol.iterator] = function () {
        return this;
    };
};
$jscomp.generator.createGenerator = function (a, b) {
    b = new $jscomp.generator.Generator_(new $jscomp.generator.Engine_(b));
    $jscomp.setPrototypeOf &&
        a.prototype &&
        $jscomp.setPrototypeOf(b, a.prototype);
    return b;
};
$jscomp.asyncExecutePromiseGenerator = function (a) {
    function b(d) {
        return a.next(d);
    }
    function c(d) {
        return a.throw(d);
    }
    return new Promise(function (d, e) {
        function f(g) {
            g.done ?
                d(g.value)
            :   Promise.resolve(g.value).then(b, c).then(f, e);
        }
        f(a.next());
    });
};
$jscomp.asyncExecutePromiseGeneratorFunction = function (a) {
    return $jscomp.asyncExecutePromiseGenerator(a());
};
$jscomp.asyncExecutePromiseGeneratorProgram = function (a) {
    return $jscomp.asyncExecutePromiseGenerator(
        new $jscomp.generator.Generator_(new $jscomp.generator.Engine_(a)),
    );
};
$jscomp.polyfill(
    "Array.prototype.includes",
    function (a) {
        return a ? a : (
                function (b, c) {
                    var d = this;
                    d instanceof String && (d = String(d));
                    var e = d.length;
                    c = c || 0;
                    for (0 > c && (c = Math.max(c + e, 0)); c < e; c++) {
                        var f = d[c];
                        if (f === b || Object.is(f, b)) return !0;
                    }
                    return !1;
                }
            );
    },
    "es7",
    "es3",
);
$jscomp.checkStringArgs = function (a, b, c) {
    if (null == a)
        throw new TypeError(
            "The 'this' value for String.prototype." +
                c +
                " must not be null or undefined",
        );
    if (b instanceof RegExp)
        throw new TypeError(
            "First argument to String.prototype." +
                c +
                " must not be a regular expression",
        );
    return a + "";
};
$jscomp.stringPadding = function (a, b) {
    a = void 0 !== a ? String(a) : " ";
    return 0 < b && a ? a.repeat(Math.ceil(b / a.length)).substring(0, b) : "";
};
$jscomp.polyfill(
    "String.prototype.padStart",
    function (a) {
        return a ? a : (
                function (b, c) {
                    var d = $jscomp.checkStringArgs(this, null, "padStart");
                    return $jscomp.stringPadding(c, b - d.length) + d;
                }
            );
    },
    "es8",
    "es3",
);
$jscomp.owns = function (a, b) {
    return Object.prototype.hasOwnProperty.call(a, b);
};
$jscomp.polyfill(
    "Object.values",
    function (a) {
        return a ? a : (
                function (b) {
                    var c = [],
                        d;
                    for (d in b) $jscomp.owns(b, d) && c.push(b[d]);
                    return c;
                }
            );
    },
    "es8",
    "es3",
);
$jscomp.polyfill(
    "Object.entries",
    function (a) {
        return a ? a : (
                function (b) {
                    var c = [],
                        d;
                    for (d in b) $jscomp.owns(b, d) && c.push([d, b[d]]);
                    return c;
                }
            );
    },
    "es8",
    "es3",
);

//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================





/**
 * `Control` control.
 * @extends ui.Control
 * @classdesc Public UI control for `Control`.
 */
ui.Control = class {
    constructor(a, b, c, d = "", e) {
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
            ((this._fontFile = this._parent._fontFile),
            (this._fontName = this._parent._fontName));
        this._div = _newEl("div");
        this._div.id = "d" + this._id;
        this._div.classList.add("ui-control", "ui" + this._objType);
        this._div.style.width = _W(b);
        this._div.style.height = _H(c);
        this._div._parent = this;
        this._options.includes("noscrollbar") &&
            this._div.classList.add("no-scroll-bar");
        var f;
        d =
            (null == a ? void 0
            : null == (f = a.options) ? void 0
            : f.includes("horiz")) || !1;
        f = "linear" == (null == a ? void 0 : a._type) || !0;
        this._options.includes("fillxy") && null == b && null == c ?
            ((this._div.style.flex = 1),
            d ?
                ((this._div.style.width = f ? null : "100%"),
                (this._div.style.height = "100%"))
            :   ((this._div.style.height = f ? null : "100%"),
                (this._div.style.width = "100%")))
        : this._options.includes("fillx") && null == b ?
            d && f ?
                ((this._div.style.flex = 1), (this._div.style.width = null))
            :   (this._div.style.width = "100%")
        :   this._options.includes("filly") &&
            null == c &&
            (!d && f ?
                ((this._div.style.flex = 1), (this._div.style.height = null))
            :   (this._div.style.height = "100%"));
        null != this._parent &&
            (("absolute" !== this._parent._type &&
                "frame" != this._parent._type) ||
                this._div.classList.add("ui-control-absolute"),
            this._parent._div ?
                this._parent.addChild(this)
            :   (this._parent == _root() &&
                    this._div.classList.add("ui-root-layout", "ui-route"),
                this._parent.appendChild(this._div)),
            a._childMargins &&
                (this.margins = [
                    a._childMargins.left,
                    a._childMargins.top,
                    a._childMargins.right,
                    a._childMargins.bottom,
                ]));
        this.setOnTouch = this.setOnTouch.bind(this);
        this.setOnTouchDown = this.setOnTouchDown.bind(this);
        this.setOnTouchUp = this.setOnTouchUp.bind(this);
        this.setOnDoubleTouch = this.setOnDoubleTouch.bind(this);
        this._onTouch = this._onTouch.bind(this);
        this._onTouchDown = this._onTouchDown.bind(this);
        this._onTouchUp = this._onTouchUp.bind(this);
        this._onDoubleTouch = this._onDoubleTouch.bind(this);
        this.setOptions = this.setOptions.bind(this);
    }
    _initProps() {}
    _initStyle() {}
    _useLongPress(a = () => {}, b = 500) {
        let c = null;
        const d = f => {
                f.preventDefault();
                c = setTimeout(() => {
                    this._props.activeLongTouch = !0;
                    a(f);
                }, b);
            },
            e = () => {
                clearTimeout(c);
            };
        return {
            onMouseDown: d,
            onTouchStart: d,
            onMouseUp: e,
            onMouseLeave: e,
            onTouchEnd: e,
        };
    }
    _onTouch(a) {
        this._touchTimeout && clearTimeout(this._touchTimeout);
        a.target == a.currentTarget &&
            (2 == a.detail && this._doubleTouch ?
                this._doubleTouch(a, null, null, "dbltouch")
            :   this._touch &&
                this._touch(this._getEventObject(a, null, null, "touch")),
            a.stopPropagation());
    }
    _onTouchDown(a) {
        a.target == a.currentTarget &&
            (this._touchDown &&
                this._touchDown(
                    this._getEventObject(a, null, null, "touchdown"),
                ),
            a.stopPropagation());
    }
    _onTouchUp(a) {
        a.target == a.currentTarget &&
            (this._touchUp &&
                this._touchUp(this._getEventObject(a, null, null, "touchup")),
            a.stopPropagation());
    }
    _onDoubleTouch(a) {
        a.target == a.currentTarget &&
            (this._doubleTouch &&
                this._doubleTouch(
                    this._getEventObject(a, null, null, "dbltouch"),
                ),
            a.stopPropagation());
    }
    _onContextMenu(a) {
        if (this._ctxMenu || this._longTouch)
            return (
                this._ctxMenu &&
                    this._ctxMenu(
                        this._getEventObject(a, null, null, "contextmenu"),
                    ),
                (a = a || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
            );
    }
    _setFontName() {
        let a = this._div.querySelectorAll(
            "*:not(:empty):not(.material-icons)",
        );
        this._fontName ?
            a.forEach(b => (b.style.fontFamily = this._fontName))
        :   a.forEach(b => b.style.removeProperty("font-family"));
    }
    _getEventObject(a, b, c, d) {
        c = c || this._div;
        let e = a;
        e.nativeEvent && (e = a.nativeEvent);
        if (!0 === b || (e.changedTouches && e.changedTouches.length))
            e = e.changedTouches[0];
        return {
            x: e.clientX - c.offsetLeft,
            y: e.clientY - c.offsetTop,
            left: e.clientX,
            top: e.clientY,
            type: d || e.type,
        };
    }
    _onAnimate(a, b) {
        b.stopPropagation();
        b.target.onanimationend = null;
        b.target.classList.remove(
            "animate__animated",
            "animate__" + (a ? this._anim.out : this._anim.in),
        );
        b.target.style.removeProperty("--animate-duration");
        a && (b.target.style.display = "none");
    }
    _getWeight(a) {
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
        return Object.keys(b).find(c => b[c] == a) || "regular";
    }
    _getTextWeight(a, b) {
        return (
            a.includes("thin") ? "thin"
            : a.includes("extralight") ? "extralight"
            : a.includes("light") ? "light"
            : a.includes("regular") ? "regular"
            : a.includes("medium") ? "medium"
            : a.includes("semibold") ? "semibold"
            : a.includes("extrabold") ? "extrabold"
            : a.includes("bold") ? "bold"
            : a.includes("black") ? "black"
            : b || ""
        );
    }
/**
 * Sets the `ontouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouch(a) {
        this._touch = a;
        this._div && this._div.classList.add("uiControlTouchable");
    }
/**
 * Sets the `ontouchdown` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouchDown(a) {
        this._touchDown = a;
    }
/**
 * Sets the `ontouchup` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouchUp(a) {
        this._touchUp = a;
    }
/**
 * Sets the `ondoubletouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnDoubleTouch(a) {
        this._doubleTouch = a;
    }
/**
 * animate
 * Context: animate(a, b, c = !1) {
 * @method animate
 * @public
 */
    animate(a, b, c = !1) {
        b &&
            (this._div.style.setProperty("--animate-duration", b / 1e3 + "s"),
            (this._anim.dur = b));
        c ?
            ((this._anim.out = a), this.hide())
        :   ((this._anim.in = a), this.show());
    }
    set animateIn(a) {
        this._anim.in = a;
    }
/**
 * animateIn
 * Context: get animateIn() {
 * @method animateIn
 * @public
 */
    get animateIn() {
        return this._anim.in;
    }
    set animateOut(a) {
        this._anim.out = a;
    }
/**
 * animateOut
 * Context: get animateOut() {
 * @method animateOut
 * @public
 */
    get animateOut() {
        return this._anim.out;
    }
    set animateDuration(a) {
        this._anim.dur = a;
    }
/**
 * animateDuration
 * Context: get animateDuration() {
 * @method animateDuration
 * @public
 */
    get animateDuration() {
        return this._anim.dur;
    }
/**
 * Sets the `size` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSize(a, b, c = "") {
        this.width = c ? a + c : a;
        this.height = c ? b + c : b;
    }
/**
 * Sets the `width` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setWidth(a, b = "") {
        this.width = b ? a + b : a;
    }
    set width(a) {
        this._width = _W(a);
        this._div.style.width = this._width;
    }
/**
 * width
 * Context: get width() {
 * @method width
 * @public
 */
    get width() {
        return Number((this.absWidth / this.parent.absWidth).toFixed(3));
    }
/**
 * Sets the `height` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setHeight(a, b) {
        this.height = b ? a + b : a;
    }
    set height(a) {
        this._height = _H(a);
        this._div.style.height = this._height;
    }
/**
 * height
 * Context: get height() {
 * @method height
 * @public
 */
    get height() {
        return Number((this.absHeight / this.parent.absHeight).toFixed(3));
    }
/**
 * Sets the `opacity` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOpacity(a) {
        this.opacity = a;
    }
    set opacity(a) {
        this._div.style.opacity = a;
    }
/**
 * opacity
 * Context: get opacity() {
 * @method opacity
 * @public
 */
    get opacity() {
        return this._div.style.opacity;
    }
    set fontFile(a) {
        if ("string" == typeof a) {
            if ((this._fontFile = a.trim())) {
                this._fontName = a.split("/").pop().split(".")[0] + this._id;
                const b = document.createElement("style");
                b.innerText =
                    "@font-face {font-family: '" +
                    this._fontName +
                    "'; src: url('" +
                    a +
                    "'); }";
                document.head.appendChild(b);
            } else this._fontName = "";
            this._setFontName();
        }
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
/**
 * Sets the `fontfile` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontFile(a) {
        this.fontFile = a;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a) {
        this._div.style.fontSize = a;
        this._render();
    }
/**
 * Returns the current value of `textsize`.
 * @returns {any} Current value of `textsize`.
 */
    getTextSize() {
        return this._div.style.fontSize;
    }
    set textSize(a) {
        this._div.style.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._div.style.fontSize;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a) {
        this._div.style.color = a;
        this._render();
    }
    set textColor(a) {
        this._div.style.color = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._div.style.color;
    }
/**
 * Sets the `rotation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setRotation(a) {
        this._div.style.transform = "rotate(" + a + "deg)";
    }
    set rotation(a) {
        this._div.style.transform = "rotate(" + a + "deg)";
    }
/**
 * rotation
 * Context: get rotation() {
 * @method rotation
 * @public
 */
    get rotation() {
        var a = this._div.style.transform
            .replace("rotate(", "")
            .replace("deg)", "");
        return parseInt(a);
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        var a = this._div;
        "frame" == this._parent._type && (a = this._div.parentElement);
        this._anim.in &&
            (a.classList.add("animate__animated", `animate__${this._anim.in}`),
            a.style.setProperty(
                "--animate-duration",
                `${this._anim.dur / 1e3}s`,
            ),
            setTimeout(() => {
                a.classList.remove(
                    "animate__animated",
                    "animate__{this._anim.in}",
                );
                a.style.removeProperty("--animate-duration");
            }, this._anim.dur));
        a.style.display = "inline-flex";
        this._visibility = "show";
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        let a = this._div,
            b;
        "frame" == (null == (b = this._parent) ? void 0 : b._type) &&
            (a = this._div.parentElement);
        this._anim.out ?
            (a.classList.add("animate__animated", `animate__${this._anim.out}`),
            a.style.setProperty(
                "--animate-duration",
                `${this._anim.dur / 1e3}s`,
            ),
            setTimeout(() => {
                a.classList.remove(
                    "animate__animated",
                    `animate__${this._anim.out}`,
                );
                a.style.removeProperty("--animate-duration");
                a.style.display = "none";
            }, this._anim.dur))
        :   (a.style.display = "none");
        this._visibility = "hide";
    }
/**
 * Hides the control without removing it from layout.
 * @returns {void}
 */
    gone() {
        let a = this._div,
            b;
        "frame" == (null == (b = this._parent) ? void 0 : b._type) &&
            (a = this._div.parentElement);
        a.style.visibility = "hidden";
        this._visibility = "gone";
    }
/**
 * Sets the visibility state by name.
 * @param {'show'|'hide'|'gone'} value - Desired visibility state.
 * @returns {void}
 */
    setVisibility(a) {
        this.visibility = a;
    }
    set visibility(a = "") {
        a = a.toLowerCase().trim();
        "show" == a ? this.show()
        : "hide" == a ? this.hide()
        : this.gone();
        this._visibility = a;
    }
/**
 * Returns the current value of `visibility`.
 * @returns {any} Current value of `visibility`.
 */
    getVisibility() {
        return this.visibility;
    }
/**
 * visibility
 * Context: get visibility() {
 * @method visibility
 * @public
 */
    get visibility() {
        return this._visibility;
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
        this._visibility = "destroy";
    }
/**
 * Sets the `scale` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setScale(a, b) {
        a = isNaN(a) ? 1 : a;
        b = isNaN(b) ? 1 : b;
        this._div.style.transform = "scale(" + a + "," + b + ")";
    }
/**
 * Returns the current value of `type`.
 * @returns {any} Current value of `type`.
 */
    getType() {
        return this._objType;
    }
/**
 * type
 * Context: get type() {
 * @method type
 * @public
 */
    get type() {
        return this._objType;
    }
/**
 * Returns the current value of `width`.
 * @returns {any} Current value of `width`.
 */
    getWidth() {
        return this._width;
    }
/**
 * Returns the current value of `height`.
 * @returns {any} Current value of `height`.
 */
    getHeight() {
        return this._height;
    }
/**
 * Returns the current value of `abswidth`.
 * @returns {any} Current value of `abswidth`.
 */
    getAbsWidth() {
        return this._div.offsetWidth;
    }
/**
 * Returns the current value of `absheight`.
 * @returns {any} Current value of `absheight`.
 */
    getAbsHeight() {
        return this._div.offsetHeight;
    }
/**
 * absWidth
 * Context: get absWidth() {
 * @method absWidth
 * @public
 */
    get absWidth() {
        return this._div.offsetWidth;
    }
/**
 * absHeight
 * Context: get absHeight() {
 * @method absHeight
 * @public
 */
    get absHeight() {
        return this._div.offsetHeight;
    }
    set backColor(a) {
        (this._ctrlEl || this._div).style.backgroundColor = _cssColor(a, a);
        this._backColor = a;
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._backColor;
    }
/**
 * Sets the `backcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBackColor(a) {
        this.backColor = a;
    }
    set backImage(a) {
        this._backImageUrl = a;
        const b = this._ctrlEl || this._div;
        b.style.backgroundImage = "url('" + a + "')";
        b.style.backgroundSize = "cover";
        b.style.backgroundPosition = "center";
        b.style.backgroundRepeat = "no-repeat";
    }
/**
 * backImage
 * Context: get backImage() {
 * @method backImage
 * @public
 */
    get backImage() {
        return this._backImageUrl || "";
    }
/**
 * Sets the `backimage` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBackImage(a) {
        this.backImage = a;
    }
/**
 * Reports whether the element is currently visible.
 * @returns {boolean}
 */
    isVisible() {
        return this._div.style.display && "none" !== this._div.style.display;
    }
/**
 * Reports whether the element is currently visible.
 * @returns {boolean}
 */
    get isVisible() {
        return this._div.style.display && "none" !== this._div.style.display;
    }
/**
 * Returns the current value of `top`.
 * @returns {any} Current value of `top`.
 */
    getTop() {
        return this._div.offsetTop / window.innerHeight;
    }
/**
 * top
 * Context: get top() {
 * @method top
 * @public
 */
    get top() {
        return this._div.offsetTop / window.innerHeight;
    }
/**
 * Returns the current value of `left`.
 * @returns {any} Current value of `left`.
 */
    getLeft() {
        return this._div.offsetLeft / window.innerWidth;
    }
/**
 * left
 * Context: get left() {
 * @method left
 * @public
 */
    get left() {
        return this._div.offsetLeft / window.innerWidth;
    }
/**
 * Returns the current value of `abstop`.
 * @returns {any} Current value of `abstop`.
 */
    getAbsTop() {
        return this._div.offsetTop;
    }
/**
 * absTop
 * Context: get absTop() {
 * @method absTop
 * @public
 */
    get absTop() {
        return this._div.offsetTop;
    }
/**
 * Returns the current value of `absleft`.
 * @returns {any} Current value of `absleft`.
 */
    getAbsLeft() {
        return this._div.offsetLeft;
    }
/**
 * absLeft
 * Context: get absLeft() {
 * @method absLeft
 * @public
 */
    get absLeft() {
        return this._div.offsetLeft;
    }
/**
 * Returns the current value of `parent`.
 * @returns {any} Current value of `parent`.
 */
    getParent() {
        return this._parent;
    }
/**
 * parent
 * Context: get parent() {
 * @method parent
 * @public
 */
    get parent() {
        return this._parent;
    }
/**
 * Returns the current value of `position`.
 * @returns {any} Current value of `position`.
 */
    getPosition(a) {
        a = a ? a.toLowerCase() : "";
        a = a.includes("px");
        var b = this._div.getBoundingClientRect();
        return {
            left: a ? b.left : b.left / window.innerWidth,
            top: a ? b.top : b.top / window.innerHeight,
            right:
                a ?
                    window.innerWidth - (b.left + b.width)
                :   (window.innerWidth - (b.left + b.width)) /
                    window.innerWidth,
            bottom:
                a ?
                    window.innerHeight - (b.top + b.height)
                :   (window.innerHeight - (b.top + b.height)) /
                    window.innerHeight,
        };
    }
/**
 * position
 * Context: get position() {
 * @method position
 * @public
 */
    get position() {
        var a = this._div.getBoundingClientRect();
        return {
            left: a.left / window.innerWidth,
            top: a.top / window.innerHeight,
            right: (window.innerWidth - (a.left + a.width)) / window.innerWidth,
            bottom:
                (window.innerHeight - (a.top + a.height)) / window.innerHeight,
        };
    }
/**
 * Sets the `margins` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMargins(a, b, c, d, e = "") {
        "absolute,slide".includes(this._parent._type) ||
            ((e = e.toLowerCase()),
            (this._margins.left = a),
            (this._margins.top = b),
            (this._margins.right = c),
            (this._margins.bottom = d),
            (this._margins.mode = e),
            (this._div.style.marginLeft = _W(a + e)),
            (this._div.style.marginTop = _H(b + e)),
            (this._div.style.marginRight = _W(c + e)),
            (this._div.style.marginBottom = _H(d + e)));
    }
    set margins(a) {
        "object" == typeof a ?
            this.setMargins(...a)
        :   this.setMargins(a, a, a, a);
    }
/**
 * margins
 * Context: get margins() {
 * @method margins
 * @public
 */
    get margins() {
        return this._margins;
    }
/**
 * Sets the `padding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPadding(a, b, c, d, e) {
        _padding(this._div, this, a, b, c, d, e);
    }
    set padding(a) {
        "object" == typeof a && a.length ?
            this.setPadding(...a)
        :   ("number" == typeof a || "string" == typeof a) &&
            this.setPadding(a, a, a, a);
    }
/**
 * padding
 * Context: get padding() {
 * @method padding
 * @public
 */
    get padding() {
        return this._padding;
    }
/**
 * Sets the `position` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPosition(a, b, c = "") {
        if ("absolute" == this._parent._type || "frame" == this._parent._type) {
            c = c.toLowerCase();
            if ("string" == typeof a || "number" == typeof a)
                this._div.style.left = _W(c ? a + c : a);
            if ("string" == typeof b || "number" == typeof b)
                this._div.style.top = _H(c ? b + c : b);
        }
    }
    set position(a) {
        if ("absolute" == this._parent._type || "frame" == this._parent._type)
            (a[0] && (this._div.style.left = _W(a[0])),
                a[1] && (this._div.style.top = _H(a[1])));
    }
    set left(a) {
        if ("absolute" == this._parent._type || "frame" == this._parent._type)
            this._div.style.left = _W(a);
    }
    set top(a) {
        if ("absolute" == this._parent._type || "frame" == this._parent._type)
            this._div.style.top = _H(a);
    }
    set right(a) {
        this._div.style.right = _W(a);
    }
/**
 * right
 * Context: get right() {
 * @method right
 * @public
 */
    get right() {
        return this._div.style.right;
    }
    set bottom(a) {
        this._div.style.bottom = _H(a);
    }
/**
 * bottom
 * Context: get bottom() {
 * @method bottom
 * @public
 */
    get bottom() {
        return this._div.style.bottom;
    }
    set options(a) {
        this._options = a ? a.toLowerCase() : "";
        this._initProps();
        this._initStyle();
        this._render();
    }
/**
 * options
 * Context: get options() {
 * @method options
 * @public
 */
    get options() {
        return this._options;
    }
/**
 * Sets the `options` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOptions(a) {
        this.options = a;
    }
/**
 * Sets the `border` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorder(a, b, c, d, e, f = "solid") {
        f = f.toLowerCase();
        e = e || this._div.style.borderColor || "#000";
        const g = this._ctrlEl || this._div;
        g.style.border = "0px " + f + " " + e;
        g.style.borderLeftWidth = a + "px";
        g.style.borderTopWidth = b + "px";
        g.style.borderRightWidth = c + "px";
        g.style.borderBottomWidth = d + "px";
    }
    set border(a) {
        this._border.width = a;
        (this._ctrlEl || this._div).style.borderWidth = a + "px";
        this._border.style || (this.borderStyle = "solid");
    }
/**
 * border
 * Context: get border() {
 * @method border
 * @public
 */
    get border() {
        return this._border.width;
    }
/**
 * Sets the `bordercolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorderColor(a) {
        this.borderColor = a;
    }
    set borderColor(a) {
        this._border.color = a;
        (this._ctrlEl || this._div).style.borderColor = a;
    }
/**
 * borderColor
 * Context: get borderColor() {
 * @method borderColor
 * @public
 */
    get borderColor() {
        return this._border.color;
    }
/**
 * Sets the `borderstyle` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorderStyle(a) {
        this.borderStyle = a;
    }
    set borderStyle(a = "solid") {
        this._border.style = a.toLowerCase();
        (this._ctrlEl || this._div).style.borderStyle = this._border.style;
    }
/**
 * borderStyle
 * Context: get borderStyle() {
 * @method borderStyle
 * @public
 */
    get borderStyle() {
        return this._border.style;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a, tr: b, bl: d, br: c, mode: e };
        const f = this._ctrlEl || this._div;
        f.style.borderTopLeftRadius = isFinite(a) ? a + e : a;
        f.style.borderTopRightRadius = isFinite(b) ? b + e : b;
        f.style.borderBottomRightRadius = isFinite(c) ? c + e : c;
        f.style.borderBottomLeftRadius = isFinite(d) ? d + e : d;
    }
    set cornerRadius(a) {
        "object" == typeof a && a.length ?
            this.setCornerRadius(...a)
        :   this.setCornerRadius(a, a, a, a);
    }
/**
 * cornerRadius
 * Context: get cornerRadius() {
 * @method cornerRadius
 * @public
 */
    get cornerRadius() {
        return this._cornerRad;
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a) {
        this._props.disabled = !a;
        this._render();
    }
    set disabled(a) {
        this._props.disabled = a;
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._props.disabled;
    }
/**
 * bringForward
 * Context: bringForward(a) {
 * @method bringForward
 * @public
 */
    bringForward(a) {
        var b = parseInt(this._div.style.zIndex || "0");
        this._div.style.zIndex = b + a;
    }
/**
 * sendBackward
 * Context: sendBackward(a) {
 * @method sendBackward
 * @public
 */
    sendBackward(a) {
        var b = parseInt(this._div.style.zIndex || "0");
        this._div.style.zIndex = b - a;
    }
/**
 * el
 * Context: get el() {
 * @method el
 * @public
 */
    get el() {
        return this._div;
    }
    set style(a = "") {
        "HTMLElement" == this.type ?
            (this._ctl.style = a)
        :   (this._div.style = a);
    }
/**
 * style
 * Context: get style() {
 * @method style
 * @public
 */
    get style() {
        return "HTMLElement" == this.type ? this._ctl.style : this._div.style;
    }
/**
 * Adds one or more CSS class names to the control element.
 * @param {string|string[]} classes - Class names separated by spaces.
 * @returns {void}
 */
    addClass(a) {
        a = a
            .split(" ")
            .map(b => b.trim())
            .filter(b => b);
        this._div.classList.add(...a);
    }
/**
 * Sets the `onmouseover` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnMouseOver(a) {
        this._onMouseOver = a;
        this._div.addEventListener("mouseover", this._onMouseOver.bind(this));
    }
/**
 * Sets the `onmouseout` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnMouseOut(a) {
        this._onMouseOut = a;
        this._div.addEventListener("mouseout", this._onMouseOut.bind(this));
    }
/**
 * Sets the `oncontextmenu` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnContextMenu(a) {
        this._ctxMenu = a;
    }
    set badge(a) {
        this.setBadge(a);
    }
/**
 * badge
 * Context: get badge() {
 * @method badge
 * @public
 */
    get badge() {
        return this._badge;
    }
    set badgeColor(a) {
        this.setBadge(null, a);
    }
/**
 * badgeColor
 * Context: get badgeColor() {
 * @method badgeColor
 * @public
 */
    get badgeColor() {
        return this._badgeColor;
    }
/**
 * Sets the `badge` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBadge(a, b, c = "topright", d, e) {
        this._badge = a || this._badge;
        c = c.toLowerCase();
        if (this._badge) {
            this._badgeColor = b = b ? b.toLowerCase() : "secondary";
            const f = ["MuiBadge-badge"];
            let g = "Rectangle";
            c.includes("circular") ? (g = "Circular")
            : c.includes("circle") ? (g = "Circle")
            : c.includes("rectangular") && (g = "Rectangular");
            (a = this._div.querySelector(".MuiBadge-badge")) ||
                (a = _newEl("span"));
            c.includes("dot") ?
                f.push("MuiBadge-dot")
            :   (a.textContent = this._badge);
            c.includes("topleft") ?
                (f.push("MuiBadge-anchorOriginTopLeft" + g),
                (c = [
                    "number" == typeof d ? 100 * d : -50,
                    "number" == typeof e ? 100 * e : -50,
                ]))
            : c.includes("bottomleft") ?
                (f.push("MuiBadge-anchorOriginBottomLeft" + g),
                (c = [
                    "number" == typeof d ? 100 * d : -50,
                    "number" == typeof e ? 100 * e : 50,
                ]))
            : c.includes("bottomright") ?
                (f.push("MuiBadge-anchorOriginBottomRight" + g),
                (c = [
                    "number" == typeof d ? 100 * d : 50,
                    "number" == typeof e ? 100 * e : 50,
                ]))
            :   (f.push("MuiBadge-anchorOriginTopRight" + g),
                (c = [
                    "number" == typeof d ? 100 * d : 50,
                    "number" == typeof e ? 100 * e : -50,
                ]));
            "primary" == b ? f.push("MuiBadge-colorPrimary")
            : "secondary" == b ? f.push("MuiBadge-colorSecondary")
            : ((a.style.backgroundColor = b), (a.style.color = "#fff"));
            a.classList = f.join(" ");
            a.style.transform =
                "scale(1) translate(" + c[0] + "%, " + c[1] + "%)";
            this._div.appendChild(a);
        } else (a = this._div.querySelector(".MuiBadge-badge")) && a.remove();
    }
    set elevation(a) {
        const b = this._ctrlEl || this._div;
        b.classList.remove(
            "MuiPaper-elevation" + (this.elevation ? this.elevation : 0),
        );
        b.classList.add("MuiPaper-elevation" + a);
    }
/**
 * elevation
 * Context: get elevation() {
 * @method elevation
 * @public
 */
    get elevation() {
        let a;
        const b =
            (
                null ==
                (a = [...(this._ctrlEl || this._div).classList].find(c =>
                    c.startsWith("MuiPaper-elevation"),
                ))
            ) ?
                void 0
            :   a.match(/\d+/);
        return b ? parseInt(b[0]) : null;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Accordion` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Accordion} The initialized control.
 */
ui.addAccordion = function (a, b, c, d, e) {
    return new ui.Accordion(a, b, c, d, e);
};
ui.Accordion = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Accordion");
        this._list = [];
        this._formatList(b);
        this._expanded = -1;
        this._layouts = [];
        this._headingWidth = "33.33%";
        this._expandIcon = "expand_more";
        this._layType =
            this.options.includes("absolute") ? "Absolute" : "Linear";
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
        this._props.square = this._options.includes("square");
        this._props.defaultExpanded = !1;
    }
    _initStyle() {
        this._style.width = "100%";
        this._style.height = "100%";
    }
    _formatList(a) {
        this._list =
            "string" == typeof a ?
                a.split(",").map(b => b.split(":").map(c => c.trim()))
            :   a.map(b =>
                    "string" == typeof b ?
                        b.split(":").map(c => c.trim())
                    :   [...b],
                );
    }
    _onChange(a, b) {
        this._expanded = b ? a : -1;
        this._render();
        this._touch && this._touch(a, b);
    }
    _getDivRef(a, b) {
        b && this._layouts[a] && b.appendChild(this._layouts[a]._div);
    }
    _onContextMenu(a, b, c) {
        if (this._ctxMenu)
            return (
                this._ctxMenu(
                    a,
                    b,
                    this._getEventObject(c, null, null, "contextmenu"),
                ),
                (a = c || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
            );
    }
    _render() {
        const a = this._options.includes("html");
        this._ctl = _R(
            "div",
            { style: Object.assign({}, this._style) },
            this._list.map((b, c) => {
                this._titleProps.props[c] ||
                    ((this._panelStyles[c] = {}),
                    (this._itemProps.props[c] = {}),
                    (this._itemProps.styles[c] = {}),
                    (this._titleProps.props[c] = {}),
                    (this._titleProps.styles[c] = {
                        flexBasis: b[1] ? "33.33%" : "wrap-content",
                        flexShrink: 0,
                    }),
                    (this._secondaryProps.props[c] = {
                        color: "textSecondary",
                    }),
                    (this._secondaryProps.styles[c] = {}),
                    (this._expandIcons[c] = "expand_more"),
                    (this._expandIconProps.props[c] = {}),
                    (this._expandIconProps.styles[c] = {}));
                b[1] &&
                    (this._titleProps.styles[c].flexBasis =
                        b[1] ? "33.33%" : "wrap-content");
                return _R(
                    _M.ExpansionPanel,
                    Object.assign(
                        {},
                        this._props,
                        {
                            key: c,
                            expanded: this._expanded == c,
                            onChange: (d, e) => {
                                this._onChange(c, e);
                            },
                            onContextMenu: this._onContextMenu.bind(
                                this,
                                b[0],
                                c,
                            ),
                        },
                        this._itemProps.gprops,
                        this._itemProps.props[c],
                        {
                            style: Object.assign(
                                {},
                                this._panelStyles[c],
                                this._itemProps.gstyles,
                                this._itemProps.styles[c],
                            ),
                        },
                    ),
                    [
                        _R(
                            _M.ExpansionPanelSummary,
                            {
                                key: 0,
                                expandIcon: _R(
                                    _M.Icon,
                                    Object.assign(
                                        {},
                                        this._expandIconProps.props[c],
                                        {
                                            style: Object.assign(
                                                {},
                                                this._expandIconProps.styles[c],
                                            ),
                                        },
                                    ),
                                    this._expandIcons[c] || this._expandIcon,
                                ),
                            },
                            [
                                _R(
                                    _M.Typography,
                                    Object.assign(
                                        {},
                                        { key: 0 },
                                        this._titleProps.props[c],
                                        {
                                            style: Object.assign(
                                                {},
                                                this._titleProps.styles[c],
                                            ),
                                            dangerouslySetInnerHTML:
                                                a ? { __html: b[0] } : null,
                                        },
                                    ),
                                    a ? null : b[0],
                                ),
                                b[1] &&
                                    _R(
                                        _M.Typography,
                                        Object.assign(
                                            {},
                                            { key: 1 },
                                            this._secondaryProps.props[c],
                                            {
                                                style: Object.assign(
                                                    {},
                                                    this._secondaryProps.styles[
                                                        c
                                                    ],
                                                ),
                                                dangerouslySetInnerHTML:
                                                    a ? { __html: b[1] } : null,
                                            },
                                        ),
                                        a ? null : b[1],
                                    ),
                            ],
                        ),
                        _R(_M.ExpansionPanelDetails, {
                            key: 1,
                            ref: d => {
                                d && !this._layouts[c] ?
                                    (this._layouts[c] = ui.addLayout(
                                        d,
                                        "Linear",
                                        "Left",
                                        1,
                                        1,
                                    ))
                                :   d &&
                                    this._layouts[c] &&
                                    this._layouts[c].parent != d &&
                                    d.appendChild(this._layouts[c]._div);
                            },
                            style: {
                                height: "100%",
                                width: "100%",
                                boxSizing: "border-box",
                            },
                        }),
                    ],
                );
            }),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `titles` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitles(a) {
        this.titles = a;
    }
    set titles(a) {
        let b = a;
        b = "string" == typeof a ? a.split(",").map(c => c.trim()) : [...a];
        this._list.forEach((c, d) => (c[0] = b[d]));
        this._render();
    }
/**
 * titles
 * Context: get titles() {
 * @method titles
 * @public
 */
    get titles() {
        return this._list.map(a => a[0]);
    }
/**
 * Returns the current value of `layout`.
 * @returns {any} Current value of `layout`.
 */
    getLayout(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        return this._layouts[b];
    }
/**
 * Sets the `titletext` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleText(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTitleByIndex(c, b);
    }
/**
 * Sets the `titlebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleByIndex(a, b) {
        this._list[a][0] = b;
        this._render();
    }
    set titleTextColor(a = "") {
        a = a.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            this._titleProps.props.forEach(b => (b.color = a)),
            this._titleProps.styles.forEach(b => (b.color = void 0)))
        :   (this._titleProps.props.forEach(b => (b.color = void 0)),
            this._titleProps.styles.forEach(b => (b.color = a)));
        this._titleTextColor = a;
        this._render();
    }
/**
 * titleTextColor
 * Context: get titleTextColor() {
 * @method titleTextColor
 * @public
 */
    get titleTextColor() {
        return this._titleTextColor;
    }
/**
 * Sets the `titletextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTitleTextColorByIndex(c, b);
    }
/**
 * Sets the `titletextcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextColorByIndex(a, b) {
        b = b.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
            ("textprimary" == b ?
                (b = "textPrimary")
            :   "textsecondary" == b && (b = "textSecondary"),
            (this._titleProps.props[a].color = b),
            (this._titleProps.styles[a].color = void 0))
        :   ((this._titleProps.props[a].color = void 0),
            (this._titleProps.styles[a].color = b));
        this._render();
    }
    set titleTextSize(a) {
        this._titleProps.styles.forEach(b => (b.fontSize = a));
        this._titleTextSize = a;
        this._render();
    }
/**
 * titleTextSize
 * Context: get titleTextSize() {
 * @method titleTextSize
 * @public
 */
    get titleTextSize() {
        return this._titleTextSize;
    }
/**
 * Sets the `titletextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTitleTextSizeByIndex(c, b);
    }
/**
 * Sets the `titletextsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextSizeByIndex(a, b) {
        this._titleProps.styles[a].fontSize = b;
        this._render();
    }
    set titleTextWeight(a = "") {
        a = a.toLowerCase();
        this._titleProps.styles.forEach(b => (b.fontWeight = _weight(a)));
        this._titleTextWeight = a;
        this._render();
    }
/**
 * titleTextWeight
 * Context: get titleTextWeight() {
 * @method titleTextWeight
 * @public
 */
    get titleTextWeight() {
        return this._titleTextWeight;
    }
/**
 * Sets the `titletextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTitleTextWeightByIndex(c, b);
    }
/**
 * Sets the `titletextweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextWeightByIndex(a, b) {
        this._titleProps.styles[a].fontWeight = _weight(b);
        this._render();
    }
    set titleWidth(a) {
        if ("number" == typeof a) {
            this._headingWidth = a;
            const b = (a / 100) * 100;
            this._titleProps.styles.forEach(c => (c.flexBasis = b + "%"));
            this._render();
        }
    }
/**
 * titleWidth
 * Context: get titleWidth() {
 * @method titleWidth
 * @public
 */
    get titleWidth() {
        return this._headingWidth;
    }
/**
 * Sets the `titlewidth` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleWidth(a) {
        this.titleWidth = a;
    }
/**
 * Sets the `secondarytext` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryText(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setSecondaryTextByIndex(c, b);
    }
/**
 * Sets the `secondarytextbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextByIndex(a, b) {
        this._list[a][1] = b;
        this._render();
    }
/**
 * Sets the `secondarytexts` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTexts(a) {
        this.secondaryTexts = a;
    }
    set secondaryTexts(a) {
        let b = a;
        b =
            "string" == typeof a ? a.split(",")
            : "object" == typeof a ? JSON.parse(JSON.stringify(a))
            : [];
        this._list.forEach((c, d) => (c[1] = b[d]));
        this._render();
    }
/**
 * secondaryTexts
 * Context: get secondaryTexts() {
 * @method secondaryTexts
 * @public
 */
    get secondaryTexts() {
        return this._list.map(a => a[1]);
    }
    set secondaryTextColor(a) {
        a = a ? a.toLowerCase() : "textsecondary";
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            this._secondaryProps.props.forEach(b => (b.color = a)),
            this._secondaryProps.styles.forEach(b => (b.color = void 0)))
        :   (this._secondaryProps.props.forEach(b => (b.color = void 0)),
            this._secondaryProps.styles.forEach(b => (b.color = a)));
        this._secondaryTextColor = a;
        this._render();
    }
/**
 * secondaryTextColor
 * Context: get secondaryTextColor() {
 * @method secondaryTextColor
 * @public
 */
    get secondaryTextColor() {
        return this._secondaryTextColor;
    }
/**
 * Sets the `secondarytextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setSecondaryTextColorByIndex(c, b);
    }
/**
 * Sets the `secondarytextcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "textsecondary";
        "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
            ("textprimary" == b ?
                (b = "textPrimary")
            :   "textsecondary" == b && (b = "textSecondary"),
            (this._secondaryProps.props[a].color = b),
            (this._secondaryProps.styles[a].color = void 0))
        :   ((this._secondaryProps.props[a].color = void 0),
            (this._secondaryProps.styles[a].color = b));
        this._render();
    }
    set secondaryTextSize(a) {
        this._secondaryProps.styles.forEach(b => (b.fontSize = a));
        this._secondaryTextSize = a;
        this._render();
    }
/**
 * secondaryTextSize
 * Context: get secondaryTextSize() {
 * @method secondaryTextSize
 * @public
 */
    get secondaryTextSize() {
        return this._secondaryTextSize;
    }
/**
 * Sets the `secondarytextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setSecondaryTextSizeByIndex(c, b);
    }
/**
 * Sets the `secondarytextsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextSizeByIndex(a, b) {
        this._secondaryProps.styles[a].fontSize = b;
        this._render();
    }
    set secondaryTextWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._secondaryProps.styles.forEach(b => (b.fontWeight = _weight(a)));
        this._secondaryTextWeight = a;
        this._render();
    }
/**
 * secondaryTextWeight
 * Context: get secondaryTextWeight() {
 * @method secondaryTextWeight
 * @public
 */
    get secondaryTextWeight() {
        return this._secondaryTextWeight;
    }
/**
 * Sets the `secondarytextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setSecondaryTextWeightByIndex(c, b);
    }
/**
 * Sets the `secondarytextweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextWeightByIndex(a, b) {
        b = b ? b.toLowerCase() : "regular";
        this._secondaryProps.styles[a].fontWeight = _weight(b);
        this._render();
    }
    set textColor(a) {
        this._textColor = this.secondaryTextColor = this.titleTextColor = a;
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set textSize(a) {
        this._textSize = this.secondaryTextSize = this.titleTextSize = a;
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
    set textWeight(a) {
        this._textWeight =
            (this.secondaryTextWeight = this.titleTextWeight = a) ?
                a.toLowerCase()
            :   "regular";
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        this.titleTextColor = a;
        this.secondaryTextColor = b;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        this.titleTextSize = a;
        this.secondaryTextSize = b;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        this.titleTextWeight = a;
        this.secondaryTextWeight = b;
    }
    set expandIcon(a) {
        a = a ? a.toLowerCase() : "expand_more";
        this._expandIcons.forEach(b => a);
        this._expandIcons.fill(a);
        this._expandIcon = a;
        this._render();
    }
/**
 * expandIcon
 * Context: get expandIcon() {
 * @method expandIcon
 * @public
 */
    get expandIcon() {
        return this._expandIcon;
    }
/**
 * Sets the `expandicon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setExpandIcon(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setExpandIconByIndex(c, b);
    }
/**
 * Sets the `expandiconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setExpandIconByIndex(a, b) {
        b = b ? b.toLowerCase() : "expand_more";
        this._expandIcons[a] = b;
        this._render();
    }
    set expandIconColor(a) {
        a = a ? a.toLowerCase() : "action";
        "inherit,primary,secondary,action".includes(a) ?
            (this._expandIconProps.props.forEach(b => (b.color = a)),
            this._expandIconProps.styles.forEach(b => (b.color = void 0)))
        :   (this._expandIconProps.props.forEach(b => (b.color = void 0)),
            this._expandIconProps.styles.forEach(b => (b.color = a)));
        this._expandIconColor = a;
        this._render();
    }
/**
 * expandIconColor
 * Context: get expandIconColor() {
 * @method expandIconColor
 * @public
 */
    get expandIconColor() {
        return this._expandIconColor;
    }
/**
 * Sets the `expandiconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setExpandIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setExpandIconColorByIndex(c, b);
    }
/**
 * Sets the `expandiconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setExpandIconColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "action";
        "inherit,primary,secondary,action".includes(b) ?
            ((this._expandIconProps.props[a].color = b),
            (this._expandIconProps.styles[a].color = void 0))
        :   ((this._expandIconProps.props[a].color = void 0),
            (this._expandIconProps.styles[a].color = b));
        this._render();
    }
    set expandIconSize(a) {
        (
            "string" == typeof a &&
            "inherit,default,small,large".includes(a.toLowerCase())
        ) ?
            ((a = a.toLowerCase()),
            this._expandIconProps.props.forEach(b => (b.fontSize = a)),
            this._expandIconProps.styles.forEach(b => (b.fontSize = void 0)))
        :   (this._expandIconProps.props.forEach(b => (b.fontSize = void 0)),
            this._expandIconProps.styles.forEach(b => (b.fontSize = a)));
        this._expandIconSize = a;
        this._render();
    }
/**
 * expandIconSize
 * Context: get expandIconSize() {
 * @method expandIconSize
 * @public
 */
    get expandIconSize() {
        return this._expandIconSize;
    }
/**
 * Sets the `expandiconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setExpandIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setExpandIconSizeByIndex(c, b);
    }
/**
 * Sets the `expandiconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setExpandIconSizeByIndex(a, b) {
        (
            "string" == typeof b &&
            "inherit,default,small,large".includes(b.toLowerCase())
        ) ?
            ((b = b.toLowerCase()),
            (this._expandIconProps.props[a].fontSize = b),
            (this._expandIconProps.styles[a].fontSize = void 0))
        :   ((this._expandIconProps.props[a].fontSize = void 0),
            (this._expandIconProps.styles[a].fontSize = b));
        this._render();
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this._formatList(a);
        this._render();
    }
/**
 * clearList
 * Context: clearList() {
 * @method clearList
 * @public
 */
    clearList() {
        this._list = [];
        this._render();
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        var d = ui.addLayout(null, this._layType, "Left", 1, 1);
        "Absolute" == this._layType && (d._div2.style.height = "100%");
        "number" == typeof c && 0 <= c ?
            (this._list.splice(c, 0, [a, b]), this._layouts.splice(c, 0, d))
        :   (this._list.push([a, b]), this._layouts.push(d));
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._panelStyles.splice(a, 1);
        this._titleProps.props.splice(a, 1);
        this._titleProps.styles.splice(a, 1);
        this._secondaryProps.props.splice(a, 1);
        this._secondaryProps.styles.splice(a, 1);
        this._expandIconProps.props.splice(a, 1);
        this._expandIconProps.styles.splice(a, 1);
        this._itemProps.props.splice(a, 1);
        this._itemProps.styles.splice(a, 1);
        this._layouts.splice(a, 1)[0].destroy();
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        this.removeItemByIndex(b);
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        let a = [...this._list[0]];
        this.removeItemByIndex(0);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._list.length - 1;
        let b = [...this._list[a]];
        this.removeItemByIndex(a);
        return b;
    }
    set disabled(a) {
        this._itemProps.props.forEach(b => (b.disabled = a));
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._itemProps.props.every(a => !0 === a.disabled);
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
            this.setEnabledByIndex(c, b);
        }
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._itemProps.props[a].disabled = !b;
        this._render();
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        if ("number" != typeof a && !a) return this.disabled;
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        return this.getEnabledByIndex(b);
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return !0 !== this._itemProps.props[a].disabled;
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        this.setEnabled(a, b);
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        return this.getEnabled(a);
    }
    set expanded(a) {
        this._expanded !== a && ((this._expanded = a), this._render());
    }
/**
 * expanded
 * Context: get expanded() {
 * @method expanded
 * @public
 */
    get expanded() {
        return this._expanded;
    }
/**
 * Sets the `expanded` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setExpanded(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setExpandedByIndex(c, b);
    }
/**
 * Sets the `expandedbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setExpandedByIndex(a, b) {
        b && this._expanded !== a ?
            ((this._expanded = a), this._render())
        :   b || this._expanded != a || ((this._expanded = -1), this._render());
    }
    set toggle(a) {
        this._expanded = this._expanded === a ? -1 : a;
        this._render();
    }
/**
 * Sets the `toggle` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setToggle(a) {
        this.toggle = a;
    }
/**
 * Returns the current value of `layoutindex`.
 * @returns {any} Current value of `layoutindex`.
 */
    getLayoutIndex(a) {
        return this._layouts.findIndex(b => b == a);
    }
    set textColor1(a) {
        this.titleTextColor = a;
    }
/**
 * textColor1
 * Context: get textColor1() {
 * @method textColor1
 * @public
 */
    get textColor1() {
        return this.titleTextColor;
    }
    set textSize1(a) {
        this.titleTextSize = a;
    }
/**
 * textSize1
 * Context: get textSize1() {
 * @method textSize1
 * @public
 */
    get textSize1() {
        return this.titleTextSize;
    }
    set textColor2(a) {
        this.secondaryTextColor = a;
    }
/**
 * textColor2
 * Context: get textColor2() {
 * @method textColor2
 * @public
 */
    get textColor2() {
        return this.secondaryTextColor;
    }
    set textSize2(a) {
        this.secondaryTextSize = a;
    }
/**
 * textSize2
 * Context: get textSize2() {
 * @method textSize2
 * @public
 */
    get textSize2() {
        return this.secondaryTextSize;
    }
    set backColor(a) {
        a ?
            (this._style.backgroundColor = _cssColor(a, a))
        :   delete this._style.backgroundColor;
        this._backColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._backColor;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set rounded(a) {
        this._props.square = !a;
        this._render();
    }
/**
 * rounded
 * Context: get rounded() {
 * @method rounded
 * @public
 */
    get rounded() {
        return !this._props.square;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e) {
        this._cornerRad = {
            tl: e ? a + e : a,
            tr: e ? b + e : b,
            br: e ? c + e : c,
            bl: e ? d + e : d,
        };
        if (a || "number" == typeof a)
            this._panelStyles[0].borderTopLeftRadius = this._cornerRad.tl;
        if (b || "number" == typeof b)
            this._panelStyles[0].borderTopRightRadius = this._cornerRad.tr;
        if (c || "number" == typeof c)
            this._panelStyles[this._list.length - 1].borderBottomRightRadius =
                this._cornerRad.br;
        if (d || "number" == typeof d)
            this._panelStyles[this._list.length - 1].borderBottomLeftRadius =
                this._cornerRad.bl;
        this._render();
    }
    set cornerRadius(a) {
        this.setCornerRadius(a, a, a, a);
    }
/**
 * Sets the `itempadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemPadding(a, b, c, d, e = "") {
        e = e.toLowerCase();
        let f = "";
        if (a || "number" == typeof a)
            ((f = a),
                e && (f += "v" == e ? "vw" : e),
                this._panelStyles.forEach(g => (g.paddingLeft = f)));
        if (b || "number" == typeof b)
            ((f = b),
                e && (f += "v" == e ? "vh" : e),
                this._panelStyles.forEach(g => (g.paddingTop = f)));
        if (c || "number" == typeof c)
            ((f = c),
                e && (f += "v" == e ? "vw" : e),
                this._panelStyles.forEach(g => (g.paddingRight = f)));
        if (d || "number" == typeof d)
            ((f = d),
                e && (f += "v" == e ? "vh" : e),
                this._panelStyles.forEach(g => (g.paddingBottom = f)));
        console.log(this._panelStyles);
        this._render();
    }
    set itemPadding(a) {
        this.setItemPadding(a, a, a, a);
        this._itemPad = a;
    }
/**
 * itemPadding
 * Context: get itemPadding() {
 * @method itemPadding
 * @public
 */
    get itemPadding() {
        return this._itemPad;
    }
/**
 * Sets the `itemcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setItemColorByIndex(c, b);
    }
/**
 * Sets the `itemcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColorByIndex(a, b) {
        b ?
            (this._itemProps.styles[a].backgroundColor = _cssColor(b, b))
        :   delete this._itemProps.styles[a].backgroundColor;
        this._render();
    }
};

//===========================================================================================================================================================================

ui.showActionSheet = function (a, b = [], c, d) {
    "function" == typeof c && ((d = c), (c = ""));
    return new ui.ActionSheet(a, b, c, d);
};
/**
 * `ActionSheet` control.
 * @extends ui.Control
 * @classdesc Public UI control for `ActionSheet`.
 */
ui.ActionSheet = class {
    constructor(a = "Actions", b = [], c = "", d = () => {}) {
        this._options = c.toLowerCase();
        this._onSelect = d;
        this._title = a || "Actions";
        this._list = [];
        this._formatList(b);
        this._ctl = null;
        this._div = document.createElement("div");
        _popups().appendChild(this._div);
        this._id = "d" + _popups().children.length;
        this._open = !this._options.includes("hidden");
        this._clrs = [];
        this._textProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._render();
        this.hide = this.hide.bind(this);
        this.show = this.show.bind(this);
        this._hash = "ui-dialogs-" + this._id;
        this._open &&
            setTimeout(() => {
                this._addRoute();
            }, 1);
    }
    _addRoute() {
        ui._routes.push({
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        });
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
    }
    _formatList(a) {
        this._list =
            "string" == typeof a ?
                a.split(",").map(b => b.split(":").map(c => c.trim()))
            :   a.map(b =>
                    "string" == typeof b ? b.split(":").map(c => c.trim()) : b,
                );
        this._options.includes("icon") ?
            this._list.push(["close", "Cancel"])
        :   this._list.push("Cancel");
    }
    _handleClose(a) {
        this._options.includes("nocancel") ||
            a.target.getAttribute("databackdropid") != this._id ||
            (ui._removeRoute(this._hash),
            ui._getRoute().includes(this._hash) && history.back(),
            (this._open = !1),
            this._render());
    }
    _handleSelect(a, b) {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._open = !1;
        this._render();
        (this._options.includes("nocancel") || a != this._list.length - 1) &&
            this._onSelect &&
            ((a = this._list[a]),
            this._options.includes("icon") ?
                this._onSelect(a[1], a[0])
            :   this._onSelect(a));
    }
    _render() {
        this._ctl = _R(
            _M.Backdrop,
            {
                open: this._open,
                onClick: this._handleClose.bind(this),
                style: { zIndex: 1300 },
                databackdropid: this._id,
                "aria-hidden": !1,
            },
            _R(
                _M.Slide,
                {
                    in: this._open,
                    direction: "up",
                    timeout: { enter: 300, exit: 100 },
                },
                _R(
                    _M.Paper,
                    {
                        className: "uiActionSheet-root",
                        ref: a => {
                            a && (this._ctrlEl = a);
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
                            this._title,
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
                                this._desc,
                            ),
                        _R(
                            _M.List,
                            { key: 2, style: { paddingTop: 0 } },
                            this._list.map((a, b) => {
                                this._textProps.props[b] ||
                                    ((this._textProps.props[b] = {}),
                                    (this._textProps.styles[b] = {}),
                                    (this._iconProps.props[b] = {}),
                                    (this._iconProps.styles[b] = {}));
                                return _R(
                                    _M.ListItem,
                                    {
                                        key: b,
                                        button: !0,
                                        onClick: this._handleSelect.bind(
                                            this,
                                            b,
                                        ),
                                    },
                                    [
                                        this._options.includes("icon") &&
                                            _R(
                                                _M.ListItemIcon,
                                                Object.assign(
                                                    {},
                                                    {
                                                        key: 0,
                                                        className:
                                                            "material-icons",
                                                    },
                                                    this._iconProps.gprops,
                                                    this._iconProps.props[b],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._iconProps
                                                                .gstyles,
                                                            this._iconProps
                                                                .styles[b],
                                                        ),
                                                    },
                                                ),
                                                a[0],
                                            ),
                                        _R(
                                            _M.ListItemText,
                                            {
                                                key: 1,
                                                primaryTypographyProps:
                                                    Object.assign(
                                                        {},
                                                        this._textProps.gprops,
                                                        this._textProps.props[
                                                            b
                                                        ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._textProps
                                                                    .gstyles,
                                                                this._textProps
                                                                    .styles[b],
                                                            ),
                                                        },
                                                    ),
                                            },
                                            this._options.includes("icon") ?
                                                a[1]
                                            :   a,
                                        ),
                                    ],
                                );
                            }),
                        ),
                    ],
                ),
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            !this._open && this._onClose ?
                this._onClose()
            :   this._open && this._onOpen && this._onOpen();
        });
    }
    set description(a) {
        this._desc = a;
        this._render();
    }
/**
 * description
 * Context: get description() {
 * @method description
 * @public
 */
    get description() {
        return this._desc;
    }
    set title(a) {
        this._title = a;
    }
/**
 * title
 * Context: get title() {
 * @method title
 * @public
 */
    get title() {
        return this._title;
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this.list = a;
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._list;
    }
    set list(a) {
        this._list = a;
        this._formatList();
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
    set color(a) {
        this._color =
            this.iconColor =
            this.textColor =
            a =
                a ? a.toLowerCase() : "inherit";
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a = "", b) {
        this.setTextColor(a, b);
        this.setIconColor(a, b);
    }
/**
 * Sets the `colorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColorByIndex(a, b) {
        this.setTextColorByIndex(a, b);
        this.setIconColorByIndex(a, b);
    }
    set textColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            (this._textProps.gprops.color = a),
            (this._textProps.gstyles.color = void 0))
        :   ((this._textProps.gprops.color = void 0),
            (this._textProps.gstyles.color = a));
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        let c = a;
        "string" == typeof a &&
            (c = this._list.findIndex(d =>
                this._options.includes("icon") ? d[1] == a : d == a,
            ));
        this.setTextColorByIndex(c, b);
    }
/**
 * Sets the `textcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
            ("textprimary" == b ?
                (b = "textPrimary")
            :   "textsecondary" == b && (b = "textSecondary"),
            (this._textProps.props[a].color = b),
            (this._textProps.styles[a].color = void 0))
        :   ((this._textProps.props[a].color = void 0),
            (this._textProps.styles[a].color = b));
        this._render();
    }
    set textSize(a) {
        this._textSize = this._textProps.gstyles.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        let c = a;
        "string" == typeof a &&
            (c = this._list.findIndex(d =>
                this._options.includes("icon") ? d[1] == a : d == a,
            ));
        this.setTextSizeByIndex(c, b);
    }
/**
 * Sets the `textsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSizeByIndex(a, b) {
        this._textProps.styles[a].fontSize = b;
        this._render();
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight(a);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        let c = a;
        "string" == typeof a &&
            (c = this._list.findIndex(d =>
                this._options.includes("icon") ? d[1] == a : d == a,
            ));
        this.setTextWeightByIndex(c, b);
    }
/**
 * Sets the `textweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeightByIndex(a, b) {
        b = b ? b.toLowerCase() : "regular";
        this._textProps.styles[a].fontWeight = _weight(b);
        this._render();
    }
    set iconColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            (this._iconProps.gprops.color = a),
            (this._iconProps.gstyles.color = void 0))
        :   ((this._iconProps.gprops.color = void 0),
            (this._iconProps.gstyles.color = a));
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        let c = a;
        "string" == typeof a &&
            (c = this._list.findIndex(d =>
                this._options.includes("icon") ? d[1] == a : d == a,
            ));
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
            ("textprimary" == b ?
                (b = "textPrimary")
            :   "textsecondary" == b && (b = "textSecondary"),
            (this._iconProps.props[a].color = b),
            (this._iconProps.styles[a].color = void 0))
        :   ((this._iconProps.props[a].color = void 0),
            (this._iconProps.styles[a].color = b));
        this._render();
    }
    set iconSize(a) {
        this._iconSize = this._iconProps.gstyles.fontSize = a;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconSize;
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        let c = a;
        "string" == typeof a &&
            (c = this._list.findIndex(d =>
                this._options.includes("icon") ? d[1] == a : d == a,
            ));
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        this._iconProps.styles[a].fontSize = b;
        this._render();
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        let a = this._list.pop();
        this._render();
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        let a = this._list.shift();
        this._render();
        return a;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        this._options.includes("icon") || (c = b);
        let d = a;
        this._options.includes("icon") && (d = [b, a]);
        "number" == typeof c ? this._list.splice(c, 0, d) : this._list.push(d);
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        a = a.trim();
        let b = -1;
        b =
            this._options.includes("icon") ?
                this._list.findIndex(c => c[1].trim() == a)
            :   this._list.findIndex(c => c.trim() == a);
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._textProps.props.splice(a, 1);
        this._textProps.styles.splice(a, 1);
        this._iconProps.props.splice(a, 1);
        this._iconProps.styles.splice(a, 1);
        this._render();
    }
/**
 * Sets the `onopen` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnOpen(a) {
        this._onOpen = a;
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._onClose = a;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._open = !0;
        this._render();
        this._addRoute();
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._open = !1;
        this._render();
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Alert` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Alert} The initialized control.
 */
ui.addAlert = function (a, b, c, d, e) {
    return new ui.Alert(a, b, c, d, e);
};
ui.Alert = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Alert");
        this._text = b;
        this._actionProps = ui._initCtlProps(!1);
        this._actionProps.gstyles = {};
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.severity = "success";
        this._options.includes("error") ? (this._props.severity = "error")
        : this._options.includes("warning") ? (this._props.severity = "warning")
        : this._options.includes("info") && (this._props.severity = "info");
        this._props.variant = "standard";
        this._options.includes("outlined") ?
            (this._props.variant = "outlined")
        :   this._options.includes("filled") &&
            (this._props.variant = "filled");
        this._actionProps.gprops.color = "inherit";
        this._actionProps.gprops.size = "small";
        this._closeOnAction = this._options.includes("closeonaction");
    }
    _initStyle() {
        this._options.includes("center") &&
            this._div.classList.add("uiAlert-center");
    }
    _handleClick() {
        this._touch && this._touch();
    }
    _handleAction(a) {
        this._closeOnAction && this.hide();
        this._onAction && this._onAction();
        a.stopPropagation();
    }
    _render() {
        let a = null;
        "icon" == this._actionProps.gprops.type ?
            (a = _R(
                _M.IconButton,
                {
                    "aria-label": "alert-action",
                    color: this._actionProps.gprops.color,
                    size: this._actionProps.gprops.size,
                    className: "material-icons",
                    style: Object.assign({}, this._actionProps.gstyles),
                    onClick: this._handleAction.bind(this),
                },
                this._actionProps.gprops.text,
            ))
        :   this._actionProps.gprops.text &&
            (a = _R(
                _M.Button,
                {
                    color: this._actionProps.gprops.color,
                    size: this._actionProps.gprops.size,
                    style: Object.assign({}, this._actionProps.gstyles),
                    onClick: this._handleAction.bind(this),
                },
                this._actionProps.gprops.text,
            ));
        this._ctl = _R(
            _L.Alert,
            Object.assign({}, this._props, {
                style: Object.assign({}, this._style),
                icon:
                    this._icon ?
                        _R(
                            _M.Icon,
                            { fontSize: "inherit", color: "inherit" },
                            this._icon,
                        )
                    :   null,
                action: a,
                onClick: this._handleClick.bind(this),
                ref: b => {
                    b && (this._ctrlEl = b);
                },
            }),
            [
                this._title && _R(_L.AlertTitle, { key: 0 }, this._title),
                this._text,
            ],
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
    set severity(a) {
        this._props.severity = (a || "success").toLowerCase();
        this._render();
    }
/**
 * severity
 * Context: get severity() {
 * @method severity
 * @public
 */
    get severity() {
        return this._props.severity;
    }
    set variant(a) {
        this._props.variant = a || "standard";
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
    set text(a) {
        this._text = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._text;
    }
    set icon(a) {
        this._icon = a;
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._icon;
    }
    set textSize(a) {
        this._style.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._style.fontSize;
    }
    set textColor(a) {
        this._style.color = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._style.color;
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._style.fontWeight = _weight(a);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set color(a) {
        this._props.color = a;
        delete this._style.backgroundColor;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color || this._style.backgroundColor;
    }
    set backColor(a) {
        this._style.backgroundColor = a;
        delete this._props.color;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._style.backgroundColor || this._props.color;
    }
/**
 * Sets the `action` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setAction(a = "", b = "icon", c) {
        this._actionProps.gprops.text = a;
        this._actionProps.gprops.type = b.toLowerCase();
        this._onAction = c;
        this._render();
    }
/**
 * Sets the `onaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnAction(a) {
        this._onAction = a;
    }
    set actionTextColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        this._actionProps.gstyles.color = _cssColor(a, a);
        this._actionTextColor = a;
        this._render();
    }
/**
 * actionTextColor
 * Context: get actionTextColor() {
 * @method actionTextColor
 * @public
 */
    get actionTextColor() {
        return this._actionTextColor;
    }
    set title(a) {
        this._title = a;
        this._render();
    }
/**
 * title
 * Context: get title() {
 * @method title
 * @public
 */
    get title() {
        return this._title;
    }
    set cornerRadius(a) {
        this._style.borderRadius = a;
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `AppBar` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {AppBar} The initialized control.
 */
ui.addAppBar = function (a, b, c, d, e) {
    return new ui.AppBar(a, b, c, d, e);
};
ui.AppBar = class extends ui.Control {
    constructor(a, b, c, d = 1, e) {
        super(a, d, e, c, "AppBar");
        this._title = b;
        this._menuIcon = "menu";
        this._apbRef = null;
        this._barProps = ui._initCtlProps(!1);
        this._textProps = ui._initCtlProps(!1);
        this._iconProps = ui._initCtlProps(!1);
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._menu = this._options.includes("menu") ? !0 : !1;
        this._barProps.gprops.position = this._getPos();
        this._barProps.gprops.color = this._getClr();
        this._textProps.gprops.variant = "h6";
        this._iconProps.gprops.color = "inherit";
    }
    _initStyle() {
        switch (this._barProps.gprops.position) {
            case "fixed":
                this._div.style.position = "fixed";
                this._div.style.top = 0;
                this._div.style.margin = 0;
                this._div.style.left = 0;
                this._barProps.gstyles.width = _W(this._width);
                this._barProps.gstyles.height = _H(this._height);
                break;
            case "absolute":
                this._div.style.position = "absolute";
                this._barProps.gstyles.width = "100%";
                this._barProps.gstyles.height = "100%";
                break;
            default:
                ((this._div.style.position = "relative"),
                    (this._barProps.gstyles.width = "100%"),
                    (this._barProps.gstyles.height = "100%"));
        }
        this._textProps.gstyles.flexGrow = 1;
    }
    _getClr() {
        return (
            this._options.includes("default") ? "default"
            : this._options.includes("inherit") ? "inherit"
            : this._options.includes("secondary") ? "secondary"
            : this._options.includes("transparent") ? "transparent"
            : "primary"
        );
    }
    _getPos() {
        return (
            this._options.includes("absolute") ? "absolute"
            : this._options.includes("fixed") ? "fixed"
            : this._options.includes("relative") ? "relative"
            : this._options.includes("sticky") ? "sticky"
            : "static"
        );
    }
    _onMenu(a) {
        a.stopPropagation();
        this._menuCb &&
            this._menuCb(this._getEventObject(a, null, null, "touch"));
    }
    _onTouch(a) {
        a.stopPropagation();
        a.target == a.currentTarget &&
            this._touch &&
            this._touch(this._getEventObject(a, null, null, "touch"));
    }
    _render() {
        this._ctl = _R(
            _M.AppBar,
            Object.assign({}, this._barProps.gprops, {
                style: Object.assign({}, this._barProps.gstyles),
                onContextMenu: this._onContextMenu.bind(this),
                ref: a => {
                    a && (this._ctrlEl = a);
                },
            }),
            _R(
                _M.Toolbar,
                {
                    variant:
                        this._options.includes("dense") ? "dense" : "regular",
                    style: { height: "100%" },
                    ref: a => {
                        this._apbRef = a;
                    },
                    onClick: platform.ios ? null : this._onTouch,
                    onTouchEnd: platform.ios ? this._onTouch : null,
                },
                [
                    this._menu ?
                        _R(
                            _M.IconButton,
                            {
                                key: 0,
                                onClick:
                                    platform.ios ? null : (
                                        this._onMenu.bind(this)
                                    ),
                                onTouchEnd:
                                    platform.ios ?
                                        this._onMenu.bind(this)
                                    :   null,
                                "aria-label": "menu",
                                edge: "start",
                                style: {
                                    marginRight: "1rem",
                                    padding: _isImg(this._menuIcon) ? 6 : 12,
                                    marginLeft:
                                        _isImg(this._menuIcon) ? 0 : null,
                                },
                            },
                            _isImg(this._menuIcon) ?
                                _R(_M.Avatar, {
                                    src: this._menuIcon,
                                    size: "small",
                                })
                            :   _R(
                                    _M.Icon,
                                    Object.assign({}, this._iconProps.gprops, {
                                        style: Object.assign(
                                            {},
                                            this._iconProps.gstyles,
                                        ),
                                    }),
                                    this._menuIcon,
                                ),
                        )
                    :   "",
                    _R(
                        _M.Typography,
                        Object.assign({}, { key: 1 }, this._textProps.gprops, {
                            style: Object.assign({}, this._textProps.gstyles),
                            onClick: platform.ios ? null : this._onTouch,
                            onTouchEnd: platform.ios ? this._onTouch : null,
                        }),
                        this._title,
                    ),
                    _R(
                        "div",
                        {
                            key: 2,
                            ref: a => {
                                a &&
                                    !this._lay &&
                                    ((this._ref = a),
                                    (this._lay = ui.addLayout(
                                        a,
                                        "Linear",
                                        "Horizontal,Right,VCenter",
                                        1,
                                        1,
                                    )),
                                    (this._lay._div.style.overflow = null));
                            },
                            style: {
                                textAlign: "right",
                                boxSizing: "border-box",
                            },
                        },
                        "",
                    ),
                ],
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `onmenu` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnMenu(a) {
        this._menuCb = a;
    }
/**
 * addLayout
 * Context: addLayout(a) {
 * @method addLayout
 * @public
 */
    addLayout(a) {
        this._lay = a;
        this._ref && this._ref.appendChild(this._lay._div);
    }
/**
 * layout
 * Context: get layout() {
 * @method layout
 * @public
 */
    get layout() {
        return this._lay;
    }
/**
 * Sets the `title` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitle(a) {
        this._title = a;
        this._render();
    }
/**
 * Returns the current value of `title`.
 * @returns {any} Current value of `title`.
 */
    getTitle() {
        return this._title;
    }
    set text(a) {
        this._title = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._title;
    }
    set color(a) {
        a = a ? a.toLowerCase() : "primary";
        "default,primary,secondary,transparent".includes(a) ?
            ((this._barProps.gprops.color = a),
            (this._barProps.gstyles.backgroundColor = void 0))
        :   ((this._barProps.gprops.color = void 0),
            (this._barProps.gstyles.backgroundColor = a));
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
/**
 * Returns the current value of `color`.
 * @returns {any} Current value of `color`.
 */
    getColor() {
        return this.color;
    }
    set textColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            (this._textProps.gprops.color = a),
            (this._textProps.gstyles.color = void 0))
        :   ((this._textProps.gprops.color = void 0),
            (this._textProps.gstyles.color = a));
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set textVariant(a) {
        this._textProps.gprops.variant = a ? a.toLowerCase() : "h2";
        this._render();
    }
/**
 * textVariant
 * Context: get textVariant() {
 * @method textVariant
 * @public
 */
    get textVariant() {
        return this._textProps.gprops.variant;
    }
    set textSize(a) {
        this._textProps.gstyles.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight(a);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set icon(a) {
        this._menu = !0;
        this._menuIcon = a ? a.toLowerCase() : "menu";
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._menuIcon;
    }
    set iconColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes(a) ?
            ((this._iconProps.gprops.color = a),
            (this._iconProps.gstyles.color = void 0))
        :   ((this._iconProps.gprops.color = void 0),
            (this._iconProps.gstyles.color = a));
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
    set iconSize(a) {
        (
            "string" == typeof a &&
            "default,small,medium,large".includes(a.toLowerCase())
        ) ?
            ((a = a.toLowerCase()),
            (this._iconProps.gprops.fontSize = a),
            (this._iconProps.gstyles.fontSize = void 0))
        :   ((this._iconProps.gprops.fontSize = void 0),
            (this._iconProps.gstyles.fontSize = a));
        this._iconSize = a;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconSize;
    }
    set backColor(a) {
        this._barProps.gstyles.backgroundColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._barProps.gstyles.backgroundColor;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._barProps.gstyles.backgroundColor = "";
        this._barProps.gstyles.backgroundImage = "url('" + a + "')";
        this._barProps.gstyles.backgroundSize = "cover";
        this._barProps.gstyles.backgroundPosition = "center";
        this._barProps.gstyles.backgroundRepeat = "no-repeat";
        this._render();
    }
    set menu(a) {
        this._menu = a;
        this._render();
    }
/**
 * menu
 * Context: get menu() {
 * @method menu
 * @public
 */
    get menu() {
        return this._menu;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._barProps.gstyles.borderTopLeftRadius = this._cornerRad.tl;
        this._barProps.gstyles.borderTopRightRadius = this._cornerRad.tr;
        this._barProps.gstyles.borderBottomLeftRadius = this._cornerRad.bl;
        this._barProps.gstyles.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `BottomNavbar` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {BottomNavbar} The initialized control.
 */
ui.addBottomNavbar = function (a, b, c, d, e) {
    return new ui.BottomNavbar(a, b, c, d, e);
};
ui.BottomNavbar = class extends ui.Control {
    constructor(a, b, c, d = 1, e) {
        super(a, d, e, c, "BottomNavbar");
        this._navs = [];
        this._formatList(b);
        this._value = 0;
        this._prevValue = -1;
        this._disabled = [];
        this._barProps = ui._initCtlProps(!1);
        this._textProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.showLabels = this._options.includes("hidelabels") ? !1 : !0;
        this._barProps.gprops.square = !0;
        this._barProps.gstyles.width = "100%";
        this._barProps.gstyles.height = "100%";
        this._activeClr = _cssColor(this._options, "var(--primary)");
    }
    _initStyle() {
        this._height && (this._style.height = "100%");
        this._div.style.justifyContent = "center";
        this._options.includes("static") ?
            (this._div.style.position = "relative")
        :   ((this._div.style.position = "fixed"),
            (this._div.style.top = null),
            (this._div.style.left = 0),
            (this._div.style.bottom = 0),
            (this._div.style.margin = 0));
        this._options.includes("left") ?
            (this._style.justifyContent = "flex-start")
        :   this._options.includes("right") &&
            (this._style.justifyContent = "flex-end");
    }
    _formatList(a) {
        this._navs =
            "string" == typeof a ?
                a.split(",").map(b => b.split(":").map(c => c.trim()))
            : "object" == typeof a ?
                a.map(b =>
                    "string" == typeof b ? b.split(":").map(c => c.trim()) : b,
                )
            :   [];
    }
    _onChange(a, b) {
        this._value !== b && this._change && this._change(this._navs[b][0], b);
        this._value = b;
        this._render();
        this._touch &&
            this._touch(
                this._navs[b][0],
                this._value,
                this._getEventObject(a, null, null, "touch"),
            );
    }
    _onContextMenu(a, b, c) {
        if (this._ctxMenu)
            return (
                this._ctxMenu(
                    a,
                    b,
                    this._getEventObject(c, null, null, "contextmenu"),
                ),
                (a = c || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
            );
    }
    _render() {
        _M.withStyles({ selected: { color: this._activeClr + " !important" } })(
            _M.BottomNavigationAction,
        );
        this._ctl = _R(
            _M.Paper,
            Object.assign({}, this._barProps.gprops, {
                style: Object.assign({}, this._barProps.gstyles),
                ref: a => {
                    a && (this._ctrlEl = a);
                },
            }),
            _R(
                _M.BottomNavigation,
                Object.assign({}, this._props, {
                    style: Object.assign({}, this._style),
                    value: this._value,
                    onChange: this._onChange.bind(this),
                }),
                this._navs.map((a, b) => {
                    this._textProps.props[b] ||
                        ((this._textProps.props[b] = {}),
                        (this._textProps.styles[b] = {}),
                        (this._iconProps.props[b] = {}),
                        (this._iconProps.styles[b] = {}),
                        (this._itemProps.props[b] = {}),
                        (this._itemProps.styles[b] = {}),
                        (this._disabled[b] = !1));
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
                                            this._textProps.styles[b],
                                        ),
                                    },
                                    a[0],
                                ),
                                key: b,
                                value: b,
                                icon: _R(
                                    _M.Icon,
                                    Object.assign(
                                        {},
                                        this._iconProps.gprops,
                                        this._iconProps.props[b],
                                        {
                                            style: Object.assign(
                                                {},
                                                this._iconProps.gstyles,
                                                this._iconProps.styles[b],
                                            ),
                                        },
                                    ),
                                    a[1],
                                ),
                                disabled: this._disabled[b],
                            },
                            this._itemProps.gprops,
                            this._itemProps.props[b],
                            {
                                style: Object.assign(
                                    {},
                                    this._itemProps.gstyles,
                                    this._itemProps.styles[b],
                                ),
                            },
                        ),
                    );
                }),
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
            if (0 <= this._value) {
                var a = this._div.querySelectorAll(
                    ".MuiBottomNavigationAction-root",
                );
                const b = a[this._prevValue];
                a = a[this._value];
                b && (b.style.color = "");
                a && (a.style.color = this._activeClr);
                this._prevValue = this._value;
            }
        });
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this.list = a;
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._navs;
    }
    set list(a) {
        this._formatList(a);
        this._value = 0;
        this._disabled = [];
        this._textProps.props.splice(this._navs.length);
        this._iconProps.props.splice(this._navs.length);
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._navs;
    }
/**
 * selectItem
 * Context: selectItem(a) {
 * @method selectItem
 * @public
 */
    selectItem(a) {
        let b = a;
        "string" == typeof a && (b = this._navs.findIndex(c => c[0] == a));
        this.selectItemByIndex(b);
    }
/**
 * selectItemByIndex
 * Context: selectItemByIndex(a) {
 * @method selectItemByIndex
 * @public
 */
    selectItemByIndex(a) {
        this._value = a;
        this._render();
    }
/**
 * clearSelection
 * Context: clearSelection() {
 * @method clearSelection
 * @public
 */
    clearSelection() {
        this._value = -1;
        this._render();
    }
/**
 * Sets the `itembyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemByIndex(a, b, c) {
        0 <= a &&
            a < this._navs.length &&
            (b && (this._navs[a][0] = b),
            c && (this._navs[a][1] = c),
            this._render());
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        "number" == typeof c ?
            this._navs.splice(c, 0, [a, b])
        :   (this._navs.push([a, b]), (c = this._navs.length - 1));
        this._disabled.splice(c, 0, !1);
        this._textProps.props[c] = {};
        this._textProps.styles[c] = {};
        this._iconProps.props[c] = {};
        this._iconProps.styles[c] = {};
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        let b = a;
        "string" == typeof a && (b = this._navs.findIndex(c => c[0] == a));
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        this.removeItem(a);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._navs.splice(a, 1);
        this._disabled.splice(a, 1);
        this._textProps.props.splice(a, 1);
        this._textProps.styles.splice(a, 1);
        this._iconProps.props.splice(a, 1);
        this._iconProps.styles.splice(a, 1);
        this._render();
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        let a = [...this._navs[0]];
        this.removeItemByIndex(0);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._navs.length - 1,
            b = [...this._navs[a]];
        this.removeItemByIndex(a);
        return b;
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && (c = this._navs.findIndex(d => d[0] == a));
            this.setEnabledByIndex(c, b);
        }
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        let b = a;
        "string" == typeof a && (b = this._navs.findIndex(c => c[0] == a));
        return this.getEnabledByIndex(b);
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._disabled[a] = !b;
        this._render();
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return !0 !== this._disabled[a];
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        this.setEnabled(a, b);
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        return this.getEnabled(a);
    }
    set disabled(a) {
        this._disabled = this._disabled.map(b => a);
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._disabled.every(a => !0 === a);
    }
    set labels(a) {
        this._props.showLabels = a;
        this._render();
    }
/**
 * labels
 * Context: get labels() {
 * @method labels
 * @public
 */
    get labels() {
        return this._props.showLabels;
    }
/**
 * showLabels
 * Context: showLabels() {
 * @method showLabels
 * @public
 */
    showLabels() {
        this.labels = !0;
    }
/**
 * hideLabels
 * Context: hideLabels() {
 * @method hideLabels
 * @public
 */
    hideLabels() {
        this.label = !1;
    }
    set textColor(a) {
        this._textColor = this._textProps.gstyles.color = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._navs.findIndex(d => d[0] == a));
        this.setTextColorByIndex(c, b);
    }
/**
 * Sets the `textcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColorByIndex(a, b) {
        this._textProps.styles[a].color = b;
        this._render();
    }
    set textSize(a) {
        this._textSize = this._textProps.gstyles.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._navs.findIndex(d => d[0] == a));
        this.setTextSizeByIndex(c, b);
    }
/**
 * Sets the `textsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSizeByIndex(a, b) {
        this._textProps.styles[a].fontSize = b;
        this._render();
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight(a);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._navs.findIndex(d => d[0] == a));
        this.setTextWeightByIndex(c, b);
    }
/**
 * Sets the `textweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeightByIndex(a, b) {
        b = b ? b.toLowerCase() : "regular";
        this._textProps.styles[a].fontWeight = _weight(b);
        this._render();
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        let c = a;
        "string" == typeof a && (c = this._navs.findIndex(d => d[0] == a));
        this.setIconByIndex(c, b);
    }
/**
 * Sets the `iconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconByIndex(a, b) {
        this._navs[a][1] = b;
        this._render();
    }
    set iconColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes(a) ?
            ((this._iconProps.gprops.color = a),
            (this._iconProps.gstyles.color = void 0))
        :   ((this._iconProps.gprops.color = void 0),
            (this._iconProps.gstyles.color = a));
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._navs.findIndex(d => d[0] == a));
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes(b) ?
            ((this._iconProps.props[a].color = b),
            (this._iconProps.styles[a].color = void 0))
        :   ((this._iconProps.props[a].color = void 0),
            (this._iconProps.styles[a].color = b));
        this._render();
    }
    set iconSize(a) {
        (
            "string" == typeof a &&
            "default,small,medium,large".includes(a.toLowerCase())
        ) ?
            ((a = a.toLowerCase()),
            (this._iconProps.gprops.fontSize = a),
            (this._iconProps.gstyles.fontSize = void 0))
        :   ((this._iconProps.gprops.fontSize = void 0),
            (this._iconProps.gstyles.fontSize = a));
        this._iconSize = a;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconSize;
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._navs.findIndex(d => d[0] == a));
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        (
            "string" == typeof b &&
            "default,small,medium,large".includes(b.toLowerCase())
        ) ?
            ((b = b.toLowerCase()),
            (this._iconProps.props[a].fontSize = b),
            (this._iconProps.styles[a].fontSize = void 0))
        :   ((this._iconProps.props[a].fontSize = void 0),
            (this._iconProps.styles[a].fontSize = b));
        this._render();
    }
    set backColor(a) {
        a = a ? a.toLowerCase() : "default";
        "default,primary,secondary".includes(a) ?
            (this._style.backgroundColor = _cssColor(a))
        :   (this._style.backgroundColor = a);
        this._backColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._backColor;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set value(a) {
        this._value = a;
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._value;
    }
    set activeColor(a) {
        a = a ? a.toLowerCase() : "primary";
        this._activeClr = _cssColor(a, a);
        this._activeColor = a;
        this._render();
    }
/**
 * activeColor
 * Context: get activeColor() {
 * @method activeColor
 * @public
 */
    get activeColor() {
        return this._activeColor;
    }
/**
 * Sets the `itemcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._navs.findIndex(d => d[0] == a));
        this.setItemColorByIndex(c, b);
    }
/**
 * Sets the `itemcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._itemProps.styles[a].backgroundColor = _cssColor(b, b)))
        :   delete this._itemProps.styles[a].backgroundColor;
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `BottomSheet` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {BottomSheet} The initialized control.
 */
ui.addBottomSheet = function (a, b) {
    return new ui.BottomSheet(a, b);
};
/**
 * `BottomSheet` control.
 * @extends ui.Control
 * @classdesc Public UI control for `BottomSheet`.
 */
ui.BottomSheet = class {
    constructor(a = "", b = "") {
        this._options = b.toLowerCase();
        this._title = a;
        this._leftCb = this._rightCb = this._ctl = null;
        this._div = document.createElement("div");
        _popups().appendChild(this._div);
        this._id = "d" + _popups().children.length;
        this._open = !1;
        this._clrs = [];
        this._action2 = this._action1 = "";
        this._titleProps = ui._initCtlProps(!1);
        this._descProps = ui._initCtlProps(!1);
        this._options.includes("closeaction") && (this._action1 = "close");
        this._options.includes("moreaction") && (this._action2 = "more_horiz");
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push({ path: this._hash, view: this, dialog: !0 });
    }
    _handleClose(a) {
        a.target.getAttribute("databackdropid") != this._id ||
            this._options.includes("nocancel") ||
            (ui._removeRoute(this._hash),
            ui._getRoute().includes(this._hash) && history.back(),
            (this._open = !1),
            this._render());
    }
    _handleAction(a) {
        this._onAction &&
            this._onAction(
                0 === a ? "leftAction" : "rightAction",
                0 === a ? this._action1 : this._action2,
            );
        if (
            0 === a ||
            this._options.includes("hideonaction") ||
            this._options.includes("closeonaction")
        )
            (ui._removeRoute(this._hash),
                ui._getRoute().includes(this._hash) && history.back(),
                (this._open = !1),
                this._render());
    }
    _render() {
        this._ctl = _R(
            _M.Backdrop,
            {
                open: this._open,
                onClick: this._handleClose.bind(this),
                style: { zIndex: 1300 },
                databackdropid: this._id,
                "aria-hidden": !1,
            },
            _R(
                _M.Slide,
                {
                    in: this._open,
                    direction: "up",
                    timeout: { enter: 300, exit: 300 },
                },
                _R(_M.Paper, { className: "uiBottomSheet-root" }, [
                    this._options.includes("notch") &&
                        _R(
                            "div",
                            { key: 0, className: "uiBottomSheet-notch" },
                            "",
                        ),
                    (this._action1 ||
                        this._title ||
                        this._action2 ||
                        this._desc) &&
                        _R(
                            "div",
                            { key: 1, className: "uiBottomSheet-header" },
                            [
                                _R(
                                    _M.IconButton,
                                    {
                                        key: 0,
                                        size: "medium",
                                        className:
                                            "material-icons uiBottomSheet-left-action",
                                        style: {
                                            visibility:
                                                this._action1 ? "visible" : (
                                                    "hidden"
                                                ),
                                        },
                                        onClick: this._handleAction.bind(
                                            this,
                                            0,
                                        ),
                                    },
                                    this._action1 || "",
                                ),
                                _R(
                                    "div",
                                    {
                                        key: 1,
                                        className:
                                            "uiBottomSheet-header-details",
                                    },
                                    [
                                        this._title &&
                                            _R(
                                                _M.Typography,
                                                Object.assign(
                                                    {},
                                                    {
                                                        key: 0,
                                                        variant: "body2",
                                                    },
                                                    this._titleProps.gprops,
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._titleProps
                                                                .gstyles,
                                                        ),
                                                    },
                                                ),
                                                this._title,
                                            ),
                                        this._desc &&
                                            _R(
                                                _M.Typography,
                                                Object.assign(
                                                    {},
                                                    {
                                                        key: 1,
                                                        variant: "caption",
                                                        color: "textSecondary",
                                                    },
                                                    this._descProps.gprops,
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._descProps
                                                                .gstyles,
                                                        ),
                                                    },
                                                ),
                                                this._desc,
                                            ),
                                    ],
                                ),
                                _R(
                                    _M.IconButton,
                                    {
                                        key: 2,
                                        size: "medium",
                                        className: "material-icons",
                                        style: {
                                            visibility:
                                                this._action2 ? "visible" : (
                                                    "hidden"
                                                ),
                                        },
                                        onClick: this._handleAction.bind(
                                            this,
                                            1,
                                        ),
                                    },
                                    this._action2 || "more_horiz",
                                ),
                            ],
                        ),
                    _R("div", {
                        key: 2,
                        ref: a => {
                            a &&
                                !this._lay &&
                                (this._lay = ui.addLayout(
                                    a,
                                    "Linear",
                                    "Top,Center",
                                    1,
                                    1,
                                ));
                        },
                        className: "uiBottomSheet-content",
                    }),
                ]),
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            !this._open && this._onclose ?
                this._onclose()
            :   this._open && this._onOpen && this._onOpen();
        });
    }
/**
 * layout
 * Context: get layout() {
 * @method layout
 * @public
 */
    get layout() {
        return this._lay;
    }
    set title(a) {
        this._title = a;
        this._render();
    }
/**
 * title
 * Context: get title() {
 * @method title
 * @public
 */
    get title() {
        return this._title;
    }
    set titleColor(a) {
        a = a ? a.toLowerCase() : "textprimary";
        "default,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a && (a = "textPrimary"),
            "textsecondary" == a && (a = "textSecondary"),
            (this._titleProps.gprops.color = a),
            (this._titleProps.gstyles.color = void 0))
        :   ((this._titleProps.gprops.color = void 0),
            (this._titleProps.gstyles.color = a));
        this._titleColor = a;
        this._render();
    }
/**
 * titleColor
 * Context: get titleColor() {
 * @method titleColor
 * @public
 */
    get titleColor() {
        return this._titleColor;
    }
    set titleSize(a) {
        this._titleSize = this._titleProps.gstyles.fontSize = a;
        this._render();
    }
/**
 * titleSize
 * Context: get titleSize() {
 * @method titleSize
 * @public
 */
    get titleSize() {
        return this._titleSize;
    }
    set titleWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._titleProps.gstyles.fontWeight = _weight(a);
        this._titleWeight = a;
        this._render();
    }
/**
 * titleWeight
 * Context: get titleWeight() {
 * @method titleWeight
 * @public
 */
    get titleWeight() {
        return this._titleWeight;
    }
    set description(a) {
        this._desc = a;
        this._render();
    }
/**
 * description
 * Context: get description() {
 * @method description
 * @public
 */
    get description() {
        return this._desc;
    }
    set descriptionColor(a) {
        a = a ? a.toLowerCase() : "textprimary";
        "default,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a && (a = "textPrimary"),
            "textsecondary" == a && (a = "textSecondary"),
            (this._descProps.gprops.color = a),
            (this._descProps.gstyles.color = void 0))
        :   ((this._descProps.gprops.color = void 0),
            (this._descProps.gstyles.color = a));
        this._descriptionColor = a;
        this._render();
    }
/**
 * descriptionColor
 * Context: get descriptionColor() {
 * @method descriptionColor
 * @public
 */
    get descriptionColor() {
        return this._descriptionColor;
    }
    set descriptionSize(a) {
        this._descriptionSize = this._descProps.gstyles.fontSize = a;
        this._render();
    }
/**
 * descriptionSize
 * Context: get descriptionSize() {
 * @method descriptionSize
 * @public
 */
    get descriptionSize() {
        return this._descriptionSize;
    }
    set descriptionWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._descProps.gstyles.fontWeight = _weight(a);
        this._descriptionWeight = a;
        this._render();
    }
/**
 * descriptionWeight
 * Context: get descriptionWeight() {
 * @method descriptionWeight
 * @public
 */
    get descriptionWeight() {
        return this._descriptionWeight;
    }
    set leftActionIcon(a) {
        this._action1 = a;
        this._render();
    }
/**
 * leftActionIcon
 * Context: get leftActionIcon() {
 * @method leftActionIcon
 * @public
 */
    get leftActionIcon() {
        return this._action1;
    }
    set rightActionIcon(a) {
        this._action2 = a;
        this._render();
    }
/**
 * rightActionIcon
 * Context: get rightActionIcon() {
 * @method rightActionIcon
 * @public
 */
    get rightActionIcon() {
        return this._action2;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._open = !0;
        this._render();
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._open = !1;
        this._render();
    }
/**
 * Sets the `onaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnAction(a) {
        this._onAction = a;
    }
/**
 * Sets the `onopen` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnOpen(a) {
        this._onOpen = a;
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._onclose = a;
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Breadcrumbs` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Breadcrumbs} The initialized control.
 */
ui.addBreadcrumbs = function (a, b, c, d, e) {
    return new ui.Breadcrumbs(a, b, c, d, e);
};
ui.Breadcrumbs = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Breadcrumbs");
        this._value = 0;
        this._formatList(b);
        this._props["aria-label"] = "breadcrumb";
        this._props.separator = "/";
        this._props.itemsAfterCollapse = 1;
        this._props.itemsBeforeCollapse = 1;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {}
    _initStyle() {
        this._options.includes("center") ?
            this._div.classList.add("breadcrumbs-align-center")
        :   this._options.includes("right") &&
            this._div.classList.add("breadcrumbs-align-right");
        this._activeHighlight = _color(this._options, "textPrimary");
        this._textSize = 16;
        this._iconSize = 21;
    }
    _formatList(a) {
        this._list =
            "string" === typeof a ?
                a.split(",").map(b => b.split(":").map(c => c.trim()))
            : "object" === typeof a && a.length ?
                a.map(b =>
                    "string" === typeof b ? b.split(":").map(c => c.trim()) : b,
                )
            :   [];
        this._value = this._list.length - 1;
    }
    _handleClick(a, b, c) {
        this._value = b;
        this._setValue();
        this._touch && this._touch(a[0], a[1], b);
    }
    _setValue() {
        this._options.includes("fixed") ||
            (this._list = this._list.splice(0, this._value + 1));
        this._render();
    }
    _getLeadingIcon(a) {
        return (
            (a = this._list[a][1]) ?
                a.includes(".") || a.includes("/") ?
                    "img"
                :   "icon"
            :   ""
        );
    }
    _render() {
        this._ctl = _R(
            _M.Breadcrumbs,
            Object.assign({}, this._props),
            this._list.map((a, b) =>
                this._value !== b || this._options.includes("interactive") ?
                    _R(
                        _M.Link,
                        {
                            key: b,
                            color:
                                (
                                    this._options.includes("interactive") &&
                                    this._value === b
                                ) ?
                                    this._activeHighlight
                                :   "inherit",
                            className: "ui-breadcrumb-item",
                            style: { fontSize: this._textSize || null },
                            onClick: this._handleClick.bind(this, a, b),
                        },
                        [
                            "icon" === this._getLeadingIcon(b) &&
                                _R(
                                    _M.Icon,
                                    {
                                        key: 0,
                                        style: {
                                            fontSize:
                                                this._iconSize ||
                                                this._textSize ||
                                                null,
                                            color:
                                                this._value === b ?
                                                    this._activeHighlight
                                                :   this._iconColor || null,
                                        },
                                    },
                                    a[1],
                                ),
                            "img" === this._getLeadingIcon(b) &&
                                _R("img", {
                                    key: 1,
                                    src: a[1],
                                    style: {
                                        width:
                                            this._iconSize ||
                                            this._textSize ||
                                            null,
                                    },
                                }),
                            _R(
                                "span",
                                {
                                    key: 2,
                                    style: {
                                        color:
                                            this._value === b ?
                                                this._activeHighlight
                                            :   this._textColor || null,
                                    },
                                },
                                a[0],
                            ),
                        ],
                    )
                :   _R(
                        _M.Typography,
                        {
                            key: b,
                            color: this._activeHighlight,
                            className: "ui-breadcrumb-item",
                            style: { fontSize: this._textSize || null },
                        },
                        [
                            "icon" === this._getLeadingIcon(b) &&
                                _R(
                                    _M.Icon,
                                    {
                                        key: 0,
                                        style: {
                                            fontSize:
                                                this._iconSize ||
                                                this._textSize ||
                                                null,
                                            color:
                                                this._value === b ?
                                                    this._activeHighlight
                                                :   this._iconColor || null,
                                        },
                                    },
                                    a[1],
                                ),
                            "img" === this._getLeadingIcon(b) &&
                                _R("img", {
                                    key: 1,
                                    src: a[1],
                                    style: {
                                        width:
                                            this._iconSize ||
                                            this._textSize ||
                                            null,
                                    },
                                }),
                            _R("span", { key: 2 }, a[0]),
                        ],
                    ),
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
    set list(a) {
        this._formatList(a);
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
    set value(a) {
        "string" === typeof a &&
            (a = this._list.findIndex(b => b[0].trim() === a));
        this._value = a;
        this._setValue();
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._value;
    }
    set color(a = "inherit") {
        this._activeHighlight = a.toLowerCase();
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._activeHighlight;
    }
    set separator(a) {
        this._props.separator = a;
        this._render();
    }
/**
 * separator
 * Context: get separator() {
 * @method separator
 * @public
 */
    get separator() {
        return this._props.separator;
    }
    set textSize(a) {
        this._textSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
    set textColor(a) {
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set iconSize(a) {
        this._iconSize = a;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconSize;
    }
    set iconColor(a) {
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a, b) {
        const c = this._list.findIndex(d => d[0] === a);
        this.setTextByIndex(c, b);
    }
/**
 * Sets the `textbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextByIndex(a, b) {
        this._list[a][0] = b;
        this._render();
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        const c = this._list.findIndex(d => d[0] === a);
        this.setIconByIndex(c, b);
    }
/**
 * Sets the `iconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconByIndex(a, b) {
        this._list[a][1] = b;
        this._render();
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        "number" === typeof c ?
            this._list.splice(c, 0, [a, b])
        :   this._list.push([a, b]);
        this._value = this._list.length - 1;
        this._render();
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._list.pop();
        this._render();
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        const a = this._list.shift();
        this._render();
        return a;
    }
    set maxItems(a) {
        this._props.maxItems = a;
        this._render();
    }
/**
 * maxItems
 * Context: get maxItems() {
 * @method maxItems
 * @public
 */
    get maxItems() {
        return this._props.maxItems;
    }
    set itemsAfterCollapse(a) {
        this._props.itemsAfterCollapse = a;
        this._render();
    }
/**
 * itemsAfterCollapse
 * Context: get itemsAfterCollapse() {
 * @method itemsAfterCollapse
 * @public
 */
    get itemsAfterCollapse() {
        return this._props.itemsAfterCollapse;
    }
    set itemsBeforeCollapse(a) {
        this._props.itemsBeforeCollapse = a;
        this._render();
    }
/**
 * itemsBeforeCollapse
 * Context: get itemsBeforeCollapse() {
 * @method itemsBeforeCollapse
 * @public
 */
    get itemsBeforeCollapse() {
        return this._props.itemsBeforeCollapse;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Button` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Button} The initialized control.
 */
ui.addButton = function (a, b, c, d, e) {
    return new ui.Button(a, b, c, d, e);
};
ui.Button = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Button");
        this._text = b;
        this._fileSelect = null;
        this._toolTip = ui._initToolTip();
        this._cls = [];
        this._fileAccept = "*/*";
        this._iconProps = ui._initCtlProps(!1);
        this._iconPosition = "left";
        this._inputProps = ui._initCtlProps(!1);
        this._icon = null;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._iconBtn = this._options.includes("icon");
        this._uploadBtn = this._options.includes("upload");
        this._options.includes("toggle") &&
            ((this._active = this._options.includes("active")),
            (this._cls += "uiButtonToggle"),
            this._active && (this._cls += " uiButtonToggle-active"));
        this._options.includes("keepcase") && (this._cls += " btn-keepcase");
        this._props.variant = _variant(this._options);
        this._props.color = _color(this._options, "primary");
        this._props.size = _size(this._options);
        this._props["aria-haspopup"] = !1;
        this._props["aria-controls"] = "";
        this._props.disabled = !1;
        this._props.disableTouchRipple = this._options.includes("noripple");
        this._options.includes("link") &&
            ((this._props.href = "#"),
            this._options.includes("newtab") &&
                (this._props.target = "_blank"));
        this._iconProps.gprops.color = "inherit";
        "small" == _size(this._options) &&
            (this._iconProps.gprops.fontSize = "small");
        this._inputProps.gprops.type = "file";
        this._inputProps.gstyles.display = "none";
        this._inputProps.gprops.accept = "*/*";
        this._inputProps.gprops.multiple = this._options.includes("multiple");
    }
    _initStyle() {
        this._style.width = this._iconBtn ? "fit-content" : "100%";
        this._style.height = this._iconBtn ? "fit-content" : "100%";
    }
    _onTouch(a) {
        a.stopPropagation();
        this._touchTimeout && clearTimeout(this._touchTimeout);
        if (2 == a.detail && this._doubleTouch)
            this._doubleTouch(this._getEventObject(a, null, null, "dbltouch"));
        else if (this._options.includes("toggle")) {
            this._active = !this._active;
            let b = this._div.querySelector(".MuiButton-root");
            this._active ?
                b.classList.add("uiButtonToggle-active")
            :   b.classList.remove("uiButtonToggle-active");
            this._touch &&
                this._touch(
                    this._active,
                    this._getEventObject(a, null, null, "touch"),
                );
        } else
            this._touch &&
                (this._uploadBtn ?
                    this._inputRef.click()
                :   this._touch(this._getEventObject(a, null, null, "touch")));
    }
    _onTouchStart(a) {
        a.stopPropagation();
        !this._longTouch ||
            (a.button && 0 != a.button) ||
            (this._touchTimeout = setTimeout(
                this._longTouch.bind(
                    this,
                    this._getEventObject(a, null, null, "longtouch"),
                ),
                this._touchTimer,
            ));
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
                    onTouchStart:
                        platform.ios ? this._onTouchStart.bind(this) : null,
                    onMouseDown:
                        platform.ios ? null : this._onTouchStart.bind(this),
                    onContextMenu: this._onContextMenu.bind(this),
                },
                this._props,
                {
                    style: Object.assign({}, this._style),
                    ref: a => {
                        a && (this._ctrlEl = a);
                    },
                },
            ),
            [
                this._icon &&
                    _R(
                        _M.Icon,
                        Object.assign({}, { key: 0 }, this._iconProps.gprops, {
                            style: Object.assign({}, this._iconProps.gstyles),
                        }),
                        this._icon,
                    ),
                this._iconBtn ?
                    _R(_M.Icon, { key: 1, fontSize: "inherit" }, this._text)
                :   this._text,
            ],
        );
        this._uploadBtn &&
            (this._ctl = _R("div", {}, [
                _R(
                    "input",
                    Object.assign({}, { key: 0 }, this._inputProps.gprops, {
                        style: Object.assign({}, this._inputProps.gstyles),
                        id: "ui-button-file-" + this._id,
                        onChange: this._onChange.bind(this),
                        value: [],
                        ref: a => {
                            a && (this._inputRef = a);
                        },
                    }),
                    null,
                ),
                _R(
                    "label",
                    { key: 1, htmlFor: "ui-button-file-" + this._id },
                    this._ctl,
                ),
            ]));
        this._toolTip.title &&
            (this._ctl = _R(
                _M.Tooltip,
                Object.assign({}, this._toolTip),
                this._ctl,
            ));
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
    _onChange(a) {
        this._fileSelect && this._fileSelect(a.currentTarget.files);
    }
/**
 * Sets the `onlongtouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnLongTouch(a) {
        this._longTouch = a;
    }
/**
 * Sets the `onfileselect` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnFileSelect(a) {
        this._fileSelect = a;
    }
    set text(a) {
        this._text = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._text;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this.text = a;
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this._text;
    }
/**
 * Sets the `tooltip` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setToolTip(a, b) {
        this._toolTip.title = a;
        b &&
            ((b = b.toLowerCase()),
            (this._toolTip.arrow = b.includes("arrow") || this._toolTip.arrow),
            (a = _position(b)) &&
                (b.includes("start") ?
                    (a += "-start")
                :   b.includes("end") && (a += NaN)),
            (this._toolTip.placement = a || this._toolTip.placement));
        this._render();
    }
    set toolTip(a) {
        this._toolTip.title = a;
        this._render();
    }
/**
 * toolTip
 * Context: get toolTip() {
 * @method toolTip
 * @public
 */
    get toolTip() {
        return this._toolTip.title;
    }
    set toolTipPosition(a) {
        this._toolTip.placement = a.toLowerCase();
        this._render();
    }
/**
 * toolTipPosition
 * Context: get toolTipPosition() {
 * @method toolTipPosition
 * @public
 */
    get toolTipPosition() {
        return this._toolTip.placement;
    }
    set variant(a) {
        a = a ? a.toLowerCase() : "contained";
        this._props.variant = a;
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this.variant = val;
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this.variant;
    }
    set color(a) {
        a = a ? a.toLowerCase() : "primary";
        "default,primary,secondary".includes(a) ?
            ((this._props.color = a), (this._style.backgroundColor = void 0))
        :   ((this._props.color = void 0), (this._style.backgroundColor = a));
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
/**
 * Sets the `textshadow` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextShadow(a, b, c, d) {
        this._style.textShadow = a + "px " + b + "px " + c + "px " + d;
        this._render();
    }
    set textColor(a) {
        this._style.color = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._style.color;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a) {
        this.textColor = a;
    }
    set textSize(a) {
        this._style.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._style.fontSize;
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._style.fontWeight = _weight(a);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set icon(a) {
        a ?
            ((a = a.toLowerCase()),
            this._iconBtn ? (this._text = a) : (this._icon = a))
        :   (this._icon = "");
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._iconBtn ? this._text : this._icon;
    }
    set iconColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary".includes(a) ?
            this._iconBtn ?
                ((this._props.color = a), delete this._style.color)
            :   ((this._iconProps.gprops.color = a),
                delete this._iconProps.gstyles.color)
        : this._iconBtn ? (delete this._props.color, (this._style.color = a))
        : (delete this._iconProps.gprops.color,
            (this._iconProps.gstyles.color = a));
        this._color = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._color;
    }
    set iconSize(a) {
        this._iconBtn ?
            (this._style.fontSize = a)
        :   (this._iconProps.gstyles.fontSize = a);
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconBtn ?
                this._style.fontSize
            :   this._iconProps.gstyles.fontSize;
    }
    set iconPosition(a) {
        this._iconBtn ||
            ((a = a ? a.toLowerCase() : "left"),
            "right" == a ?
                ((this._iconProps.gstyles.marginLeft = 8),
                (this._iconProps.gstyles.marginRight = 0))
            :   ((this._iconProps.gstyles.marginLeft = 0),
                (this._iconProps.gstyles.marginRight = 8)),
            (this._iconPosition = a),
            this._render());
    }
/**
 * iconPosition
 * Context: get iconPosition() {
 * @method iconPosition
 * @public
 */
    get iconPosition() {
        return this._iconPosition;
    }
/**
 * Sets the `padding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPadding(a, b, c, d, e) {
        e = e ? e.toLowerCase() : "";
        this._style.paddingLeft = e.includes("px") ? a + "px" : _W(a);
        this._style.paddingTop = e.includes("px") ? b + "px" : _H(b);
        this._style.paddingRight = e.includes("px") ? c + "px" : _W(c);
        this._style.paddingBottom = e.includes("px") ? d + "px" : _H(d);
        this._render();
    }
    set size(a) {
        a = a ? a.toLowerCase() : "medium";
        this._props.size = a;
        this._iconProps.gprops.fontSize = a;
        this._style.lineHeight = "small" == a ? 1 : 1.75;
        this._render();
    }
/**
 * size
 * Context: get size() {
 * @method size
 * @public
 */
    get size() {
        return this._props.size;
    }
    set sizeVariant(a) {
        this.size = a;
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this.size;
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this.sizeVariant = a;
    }
/**
 * Returns the current value of `sizevariant`.
 * @returns {any} Current value of `sizevariant`.
 */
    getSizeVariant() {
        return this.sizeVariant;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    set backColor(a) {
        this._style.backgroundColor = a;
        this._style.backgroundImage = "";
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._style.backgroundColor;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundImage = `url('${a}')`;
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._style.backgroundColor = "";
        this._render();
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    set acceptedFiles(a) {
        this._inputProps.gprops.accept = a;
        this._render();
    }
/**
 * acceptedFiles
 * Context: get acceptedFiles() {
 * @method acceptedFiles
 * @public
 */
    get acceptedFiles() {
        return this._inputProps.gprops.accept;
    }
    set active(a) {
        this._options.includes("toggle") &&
            ((this._active = a),
            (a = this._div.querySelector(".MuiButton-root")),
            this._active ?
                a.classList.add("uiButtonToggle-active")
            :   a.classList.remove("uiButtonToggle-active"));
    }
/**
 * active
 * Context: get active() {
 * @method active
 * @public
 */
    get active() {
        return this._options.includes("toggle") ? this._active : null;
    }
    set url(a) {
        this._props.href = a;
        this._render();
    }
/**
 * url
 * Context: get url() {
 * @method url
 * @public
 */
    get url() {
        return this._props.href;
    }
/**
 * Sets the `border` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorder(a, b, c, d, e, f = "solid") {
        f = f.toLowerCase();
        const g = this._div.querySelector(
            this._options.includes("icon") ?
                ".MuiIconButton-root"
            :   ".MuiButton-root",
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
    set border(a) {
        this._border.width = a;
        this._div.querySelector(
            this._options.includes("icon") ?
                ".MuiIconButton-root"
            :   ".MuiButton-root",
        ).style.borderWidth = a + "px";
        this._border.style || (this.borderStyle = "solid");
    }
    set borderColor(a) {
        this._border.color = a;
        this._div.querySelector(
            this._options.includes("icon") ?
                ".MuiIconButton-root"
            :   ".MuiButton-root",
        ).style.borderColor = a;
    }
    set borderStyle(a = "solid") {
        this._border.style = a.toLowerCase();
        this._div.querySelector(
            this._options.includes("icon") ?
                ".MuiIconButton-root"
            :   ".MuiButton-root",
        ).style.borderStyle = this._border.style;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `ButtonGroup` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {ButtonGroup} The initialized control.
 */
ui.addButtonGroup = function (a, b, c, d, e) {
    return new ui.ButtonGroup(a, b, c, d, e);
};
ui.ButtonGroup = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "ButtonGroup");
        this._list = [];
        this._formatList(b);
        this._toolTip = { titles: [], placement: "top", arrow: !0 };
        this._btnProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._iconPosition = "left";
        this._urls = [];
        this._active = Array(this._list.length).fill(!1);
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._icon = this._options.includes("icon");
        this._props.disabled = !1;
        this._props.variant = _variant(this._options, "contained");
        this._props.color = _color(this._options, "primary");
        this._props.size = _size(this._options, "medium");
        this._props.orientation =
            this._options.includes("vertical") ? "vertical" : "horizontal";
        this._props.disableElevation =
            this._options.includes("disableelevation") ||
            this._options.includes("noelevation");
        this._options.includes("toggle") && (this._cls += " uiButtonToggle");
        this._options.includes("keepcase") && (this._cls += " btn-keepcase");
    }
    _initStyle() {}
    _formatList(a) {
        "string" == typeof a ?
            (this._list = a
                .split(",")
                .map(b => b.split(":").map(c => c.trim())))
        :   "object" == typeof a &&
            (this._list = a.map(b =>
                "string" == typeof b ? b.split(":").map(c => c.trim()) : b,
            ));
    }
    _onTouch(a, b) {
        if (this._options.includes("toggle")) {
            let c;
            if (this._options.includes("radio")) {
                let d = this._active.findIndex(e => 1 == e);
                0 <= d &&
                    d !== a &&
                    ((c = this._div.querySelector(
                        ".MuiButton-root.uiButtonGroup-" + this._id + "-" + d,
                    )),
                    c.classList.remove("uiButtonToggle-active"),
                    (this._active[d] = !1));
            }
            this._active[a] = !this._active[a];
            c = this._div.querySelector(
                ".MuiButton-root.uiButtonGroup-" + this._id + "-" + a,
            );
            this._active[a] ?
                c.classList.add("uiButtonToggle-active")
            :   c.classList.remove("uiButtonToggle-active");
            this._touch &&
                this._touch(
                    this._list[a][0],
                    a,
                    this._active[a],
                    this._getEventObject(b, null, null, "touch"),
                );
        } else
            this._touch &&
                this._touch(
                    this._list[a][0],
                    a,
                    this._getEventObject(b, null, null, "touch"),
                );
    }
    _onContextMenu(a, b, c) {
        if (this._ctxMenu)
            return (
                this._ctxMenu(
                    a,
                    b,
                    this._getEventObject(c, null, null, "contextmenu"),
                ),
                (a = c || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
            );
    }
    _render() {
        this._ctl = _R(
            _M.ButtonGroup,
            Object.assign({}, this._props, {
                style: Object.assign({}, this._style, {
                    width: "100%",
                    height: "100%",
                }),
                ref: a => {
                    a && (this._ctrlEl = a);
                },
            }),
            this._list.map((a, b) => {
                this._btnProps.props[b] ||
                    ((this._btnProps.props[b] = []),
                    (this._btnProps.styles[b] = []),
                    (this._iconProps.props[b] = []),
                    (this._iconProps.styles[b] = []));
                0 == b && this._cornerRad ?
                    ((this._btnProps.styles[b].borderTopLeftRadius =
                        this._cornerRad.tl),
                    (this._btnProps.styles[b].borderBottomLeftRadius =
                        this._cornerRad.bl))
                :   b == this._list.length - 1 &&
                    this._cornerRad &&
                    ((this._btnProps.styles[b].borderTopLeftRadius =
                        this._cornerRad.tr),
                    (this._btnProps.styles[b].borderBottomLeftRadius =
                        this._cornerRad.br));
                a = _R(
                    _M.Button,
                    Object.assign(
                        {},
                        {
                            key: b,
                            onClick:
                                platform.ios ? null : (
                                    this._onTouch.bind(this, b)
                                ),
                            onTouchEnd:
                                platform.ios ?
                                    this._onTouch.bind(this, b)
                                :   null,
                            onContextMenu: this._onContextMenu.bind(
                                this,
                                a[0],
                                b,
                            ),
                            className:
                                this._cls +
                                (" uiButtonGroup-" + this._id + "-" + b) +
                                (a[1] ?
                                    " uiButton-icon-" + this._iconPosition
                                :   ""),
                        },
                        this._btnProps.gprops,
                        this._btnProps.props[b],
                        {
                            style: Object.assign(
                                {},
                                this._btnProps.gstyles,
                                this._btnProps.styles[b],
                            ),
                        },
                    ),
                    this._icon ?
                        _R(
                            _M.Icon,
                            Object.assign(
                                {},
                                this._iconProps.gprops,
                                this._iconProps.props[b],
                                {
                                    style: Object.assign(
                                        {},
                                        this._iconProps.gstyles,
                                        this._iconProps.styles[b],
                                    ),
                                },
                            ),
                            a[0],
                        )
                    :   [
                            a[1] &&
                                _R(
                                    _M.Icon,
                                    Object.assign(
                                        {},
                                        { key: 1 },
                                        this._iconProps.gprops,
                                        this._iconProps.props[b],
                                        {
                                            style: Object.assign(
                                                {},
                                                this._iconProps.gstyles,
                                                this._iconProps.styles[b],
                                            ),
                                        },
                                    ),
                                    a[1],
                                ),
                            a[0],
                        ],
                );
                return this._toolTip.titles[b] ?
                        _R(
                            _M.Tooltip,
                            {
                                key: b,
                                title: this._toolTip.titles[b],
                                placement: this._toolTip.placement,
                                arrow: this._toolTip.arrow,
                            },
                            a,
                        )
                    :   a;
            }),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this._formatList(a);
        this._btnProps.props.splice(this._list.length);
        this._btnProps.styles.splice(this._list.length);
        this._iconProps.props.splice(this._list.length);
        this._iconProps.styles.splice(this._list.length);
        this._active.splice(this._list.length);
        this._toolTip.titles.splice(this._list.length);
        this._urls.splice(this._list.length);
        this._render();
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._list;
    }
    set list(a) {
        this.setList(a);
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        "number" == typeof b && ((c = b), (b = null));
        "number" == typeof c ?
            this._list.splice(c, 0, [a, b])
        :   ((c = this._list.length), this._list.push([a, b]));
        this._btnProps.props.splice(c, 0, []);
        this._btnProps.styles.splice(c, 0, []);
        this._iconProps.props.splice(c, 0, []);
        this._iconProps.styles.splice(c, 0, []);
        this._active.splice(c, 0, !1);
        this._urls.splice(c, 0, "");
        this._toolTip.titles.splice(c, 0, "");
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._btnProps.props.splice(a, 1);
        this._btnProps.styles.splice(a, 1);
        this._iconProps.props.splice(a, 1);
        this._iconProps.styles.splice(a, 1);
        this._urls.splice(a, 1);
        this._active.splice(a, 1);
        this._toolTip.titles.splice(a, 1);
        this._render();
    }
/**
 * Sets the `item` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItem(a, b, c) {
        let d = a;
        "string" == typeof a && (d = this._list.findIndex(e => e[0] == a));
        this.setItemByIndex(d, b, c);
    }
/**
 * Sets the `itembyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemByIndex(a, b, c) {
        this._list[a][0] = b;
        c && (this._list[a][1] = c);
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        this.removeItem(a);
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._list.length - 1,
            b = [...this._list[a]];
        this.removeItemByIndex(a);
        return b;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        const a = [...this._list[0]];
        this.removeItemByIndex(0);
        return a;
    }
    set variant(a) {
        this._props.variant = a ? a.toLowerCase() : "contained";
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this._props.variant = a ? a.toLowerCase() : "contained";
        this._render();
    }
/**
 * Sets the `tooltips` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setToolTips(a, b) {
        b && (this._toolTip.placement = b.toLowerCase());
        this.toolTips = a;
    }
/**
 * Sets the `tooltip` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setToolTip(a, b, c) {
        let d = a;
        "string" == typeof a && (d = this._list.findIndex(e => e[0] == a));
        this.setToolTipByIndex(d, b, c);
    }
/**
 * Sets the `tooltipbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setToolTipByIndex(a, b, c) {
        this._toolTip.titles[a] = b;
        c && (this._toolTip.placement = c.toLowerCase());
        this._render();
    }
    set toolTips(a) {
        this._toolTip.titles = a;
        "string" == typeof a && (this._toolTip.titles = a.split(","));
        this._render();
    }
    set toolTip(a) {
        this.toolTips = a;
    }
/**
 * toolTips
 * Context: get toolTips() {
 * @method toolTips
 * @public
 */
    get toolTips() {
        return this._toolTip.titles;
    }
/**
 * toolTip
 * Context: get toolTip() {
 * @method toolTip
 * @public
 */
    get toolTip() {
        return this._toolTip.titles;
    }
    set toolTipPosition(a) {
        this._toolTip.placement = a ? a.toLowerCase() : "top";
        this._render();
    }
/**
 * toolTipPosition
 * Context: get toolTipPosition() {
 * @method toolTipPosition
 * @public
 */
    get toolTipPosition() {
        return this._toolTip.placement;
    }
    set size(a) {
        a = a ? a.toLowerCase() : "medium";
        this._props.size = a;
        this._render();
    }
/**
 * size
 * Context: get size() {
 * @method size
 * @public
 */
    get size() {
        return this._props.size;
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this.size = a;
    }
/**
 * Returns the current value of `sizevariant`.
 * @returns {any} Current value of `sizevariant`.
 */
    getSizeVariant() {
        return this._props.size;
    }
    set sizeVariant(a) {
        this.size = a;
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this._props.size;
    }
/**
 * Sets the `orientation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOrientation(a) {
        this._props.orientation = a ? a.toLowerCase() : "horizontal";
        this._render();
    }
/**
 * Returns the current value of `orientation`.
 * @returns {any} Current value of `orientation`.
 */
    getOrientation() {
        return this._props.orientation;
    }
    set orientation(a) {
        this._props.orientation = a ? a.toLowerCase() : "horizontal";
        this._render();
    }
/**
 * orientation
 * Context: get orientation() {
 * @method orientation
 * @public
 */
    get orientation() {
        return this._props.orientation;
    }
/**
 * enableElevation
 * Context: enableElevation(a) {
 * @method enableElevation
 * @public
 */
    enableElevation(a) {
        this._props.disableElevation = !a;
        this._render();
    }
    set disabled(a) {
        this._btnProps.gprops.disabled = a;
        this._btnProps.props.forEach(b => delete b.disabled);
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._btnProps.gprops.disabled;
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !b;
        else {
            var c = a;
            "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
            this.setEnabledByIndex(c, b);
        }
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        return this.getEnabledByIndex(b);
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._btnProps.props[a].disabled = !b;
        this._render();
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return !this._btnProps.props[a].disabled;
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        this.setEnabled(a, b);
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        return this.getEnabled(a);
    }
    set textColor(a) {
        this._btnProps.gstyles.color = a;
        this._btnProps.styles.forEach(b => delete b.color);
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._btnProps.gstyles.color;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTextColorByIndex(c, b);
    }
/**
 * Sets the `textcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColorByIndex(a, b) {
        this._btnProps.styles[a].color = b;
        this._render();
    }
    set textSize(a) {
        this._btnProps.gstyles.fontSize = a;
        this._btnProps.styles.forEach(b => delete b.fontSize);
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._btnProps.gstyles.fontSize;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTextSizeByIndex(c, b);
    }
/**
 * Sets the `textsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSizeByIndex(a, b) {
        this._btnProps.styles[a].fontSize = b;
        this._render();
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._btnProps.gstyles.fontWeight = _weight(a);
        this._btnProps.styles.forEach(b => delete b.fontWeight);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTextWeightByIndex(c, b);
    }
/**
 * Sets the `textweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeightByIndex(a, b) {
        b = b ? b.toLowerCase() : "regular";
        this._btnProps.styles[a].fontWeight = _weight(b);
        this._render();
    }
    set color(a) {
        a = a ? a.toLowerCase() : "primary";
        "default,primary,secondary".includes(a) ?
            ((this._btnProps.gprops.color = a),
            this._btnProps.props.forEach(b => delete b.color),
            delete this._btnProps.gstyles.backgroundColor,
            this._btnProps.styles.forEach(b => delete b.backgroundColor))
        :   (delete this._btnProps.gprops.color,
            this._btnProps.props.forEach(b => delete b.color),
            (this._btnProps.gstyles.backgroundColor = a),
            this._btnProps.styles.forEach(b => delete b.backgroundColor));
        delete this._style.backgroundImage;
        delete this._btnProps.gstyles.backgroundImage;
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
    set backColor(a) {
        this.color = a;
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this.color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setColorByIndex(c, b);
    }
/**
 * Sets the `colorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "primary";
        "default,primary,secondary".includes(b) ?
            ((this._btnProps.props[a].color = b),
            delete this._btnProps.styles[a].backgroundColor)
        :   (delete this._btnProps.props[a].color,
            (this._btnProps.styles[a].backgroundColor = b));
        delete this._btnProps.styles[a].backgroundImage;
        this._render();
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundImage = `url('${a}')`;
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._style.backgroundColor = "";
        this._render();
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    set activeItems(a) {
        if (
            this._options.includes("toggle") &&
            ("number" == typeof a && (a = [a]), "object" === typeof a)
        ) {
            1 < a.length && a.splice(1);
            for (var b, c = this._list.length - 1; 0 <= c; c--)
                ((b = this._div.querySelector(
                    ".MuiButton-root.uiButtonGroup-" + this._id + "-" + c,
                )),
                    a.includes(c) ?
                        (b.classList.add("uiButtonToggle-active"),
                        (this._active[c] = !0))
                    :   (b.classList.remove("uiButtonToggle-active"),
                        (this._active[c] = !1)));
        }
    }
/**
 * activeItems
 * Context: get activeItems() {
 * @method activeItems
 * @public
 */
    get activeItems() {
        const a = [];
        this._active.map((b, c) => {
            1 == b && a.push(c);
        });
        return a;
    }
/**
 * Sets the `border` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorder(a, b, c, d, e, f = "solid") {
        f = f.toLowerCase();
        const g = this._div.querySelector(".MuiButtonGroup-root");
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
    set border(a) {
        this._border.width = a;
        this._div.querySelector(".MuiButtonGroup-root").style.borderWidth =
            a + "px";
        this._border.style || (this.borderStyle = "solid");
    }
    set borderColor(a) {
        this._border.color = a;
        this._div.querySelector(".MuiButtonGroup-root").style.borderColor = a;
    }
    set borderStyle(a = "solid") {
        this._border.style = a.toLowerCase();
        this._div.querySelector(".MuiButtonGroup-root").style.borderStyle =
            this._border.style;
    }
/**
 * Sets the `urls` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setUrls(a) {
        this.urls = a;
    }
/**
 * Returns the current value of `urls`.
 * @returns {any} Current value of `urls`.
 */
    getUrls() {
        return this._urls;
    }
    set urls(a) {
        a.forEach((b, c) => {
            this.setUrlByIndex(c, b);
        });
        this._urls = a;
    }
/**
 * urls
 * Context: get urls() {
 * @method urls
 * @public
 */
    get urls() {
        return this._urls;
    }
/**
 * Sets the `url` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setUrl(a, b, c) {
        let d = a;
        "string" == typeof a && (d = this._list.findIndex(e => e[0] == a));
        this.setUrlByIndex(d, b, c);
    }
/**
 * Returns the current value of `url`.
 * @returns {any} Current value of `url`.
 */
    getUrl(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        return this.getUrlByIndex(b);
    }
/**
 * Sets the `urlbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setUrlByIndex(a, b, c) {
        this._btnProps.props[a].href = b;
        "boolean" == typeof c && (this._btnProps.props[a].target = "_blank");
        this._render();
    }
/**
 * Returns the current value of `urlbyindex`.
 * @returns {any} Current value of `urlbyindex`.
 */
    getUrlByIndex(a) {
        return this._btnProps.props[a].href;
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setIconByIndex(c, b);
    }
/**
 * Sets the `iconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconByIndex(a, b) {
        b && ((this._list[a][1] = b.toLowerCase()), this._render());
    }
    set iconColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes(a) ?
            ((this._iconProps.gprops.color = a),
            this._iconProps.props.forEach(b => delete b.color),
            delete this._iconProps.gstyles.color,
            this._iconProps.styles.forEach(b => delete b.color))
        :   (delete this._iconProps.gprops.color,
            this._iconProps.props.forEach(b => delete b.color),
            (this._iconProps.gstyles.color = a),
            this._iconProps.styles.forEach(b => delete b.color));
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        this._iconColor;
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,action,error".includes(b) ?
            ((this._iconProps.props[a].color = b),
            delete this._iconProps.styles[a].color)
        :   (delete this._iconProps.props[a].color,
            (this._iconProps.styles[a].color = b));
        this._render();
    }
    set iconSize(a) {
        this._iconProps.gstyles.fontSize = a;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        this._iconProps.styles[a].fontSize = b;
        this._render();
    }
    set iconPosition(a) {
        this._iconPosition = a = a ? a.toLowerCase() : "left";
        this._render();
    }
/**
 * iconPosition
 * Context: get iconPosition() {
 * @method iconPosition
 * @public
 */
    get iconPosition() {
        return this._iconPosition;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `CameraView` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {CameraView} The initialized control.
 */
ui.addCameraView = function (a, b, c, d) {
    return new ui.CameraView(a, b, c, d);
};
ui.CameraView = class extends ui.Control {
    constructor(a, b, c, d) {
        super(a, c, d, b, "CameraView");
        this._supported = !0;
        this._activePreview = !1;
        this._props.video = {
            facingMode:
                this._options.includes("front") ? "user" : "environment",
            width: { min: 320, ideal: 1080 },
            height: { min: 240, ideal: 720 },
            torch: this._options.includes("flash"),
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
        this._ctl = document.createElement("video");
        this._ctl.autoplay = !0;
        this._ctl.poster =
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAABHNCSVQICAgIfAhkiAAAAD5JREFUeJztwTEBAAAAwqD1T20LL6AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICnAZykAAGmdZWOAAAAAElFTkSuQmCC";
        this._ctl.classList.add("ui-camera-view");
        this._options.includes("fill") ?
            (this._ctl.style.objectFit = "cover")
        :   this._options.includes("stretch") &&
            (this._ctl.style.objectFit = "fill");
        this._div.appendChild(this._ctl);
        navigator.mediaDevices
            .enumerateDevices()
            .then(a => {
                this._camCount = a.filter(b => "videoinput" === b.kind).length;
                0 < this._camCount && this._onReady && this._onReady();
            })
            .catch(a => {
                this._onError && this._onError(a);
            });
    }
    _getTrack(a) {
        const b = this._ctl.srcObject.getTracks();
        return b && b.length ? b.find(c => c.kind == a) : null;
    }
/**
 * cameraCount
 * Context: get cameraCount() {
 * @method cameraCount
 * @public
 */
    get cameraCount() {
        return this._camCount;
    }
    set imageHeight(a) {
        return (this._props.video.height.ideal = a);
    }
/**
 * imageHeight
 * Context: get imageHeight() {
 * @method imageHeight
 * @public
 */
    get imageHeight() {
        return this._ctl.videoHeight;
    }
    set imageWidth(a) {
        this._props.video.width.ideal = a;
    }
/**
 * imageWidth
 * Context: get imageWidth() {
 * @method imageWidth
 * @public
 */
    get imageWidth() {
        return this._ctl.videoWidth;
    }
/**
 * maxZoom
 * Context: get maxZoom() {}
 * @method maxZoom
 * @public
 */
    get maxZoom() {}
    set zoom(a) {}
    get zoom() {}
    set colorEffect(a) {}
    set orientation(a) {}
    set flash(a) {
        const b = this._getTrack("video");
        a !== this._props.video.torch &&
            b &&
            "torch" in this.capabilities &&
            (this._props.video.torch = a);
    }
    get flash() {
        return this._props.video.torch;
    }
    get recording() {
        return this._recording;
    }
    get capabilities() {
        const a = this._getTrack("video");
        return a ? a.getCapabilities() : {};
    }
    set frameRate(a) {
        this._props.video.frameRate = a;
    }
    get frameRate() {
        return this._props.video.frameRate;
    }
    set focusMode(a = "continuous") {
        a = a.toLowerCase();
        this._props.video.focusMode = a;
    }
    get focusMode() {
        return this._props.video.focusMode;
    }
    set focusDistance(a) {
        this._props.video.focusDistance = a;
    }
    get focusDistance() {
        return this._props.video.focusDistance;
    }
    set previewImage(a) {
        "Image" == a.type && (this._previewImg = a);
    }
    set sound(a) {
        this._props.audio = a;
    }
    get sound() {
        return this._props.audio;
    }
    set source(a = "back") {
        a = a.toLowerCase().trim();
        a = "back" == a ? "environment" : "user";
        a !== this._props.video.facingMode &&
            (this._props.video.facingMode = a);
    }
    get source() {
        return "user" == this._props.video.facingMode ? "front" : "back";
    }
    set iso(a) {
        this._props.video.iso = a;
    }
    get iso() {
        return this._props.video.iso;
    }
    getPixelData(a = "rgba", b = 0, c = 0, d, e) {
        a = a.toLowerCase();
        const f = document.createElement("canvas");
        var g = f.getContext("2d");
        f.width = this._ctl.videoWidth;
        f.height = this._ctl.videoHeight;
        g.drawImage(this._ctl, 0, 0, f.width, f.height);
        b = g.getImageData(b, c, d || f.width, e || f.height);
        if ("rgba" == a) return b;
        c = document.createElement("canvas");
        g = c.getContext("2d");
        c.width = d || f.width;
        c.height = e || f.height;
        g.putImageData(b, 0, 0);
        if (a.includes("png")) return c.toDataURL("image/png");
        if (a.includes("jpg")) return c.toDataURL("image/jpg");
    }
    capture(a = "jpg", b = "base64") {
        a = a.toLowerCase();
        b = b.toLowerCase();
        var c = document.createElement("canvas"),
            d = c.getContext("2d");
        c.width = this._ctl.videoWidth;
        c.height = this._ctl.videoHeight;
        d.drawImage(this._ctl, 0, 0, c.width, c.height);
        a = c.toDataURL("image/" + a);
        this._previewImg && (this._previewImg.image = a);
        if ("base64" == b) return a;
        a = a.split(",")[1];
        a = atob(a);
        c = new Uint8Array(a.length);
        for (d = 0; d < a.length; d++) c[d] = a.charCodeAt(d);
        if ("uint8array" == b) return c;
        if (b.includes("bytes")) return [...c];
        if ("arraybuffer" == b) return c.buffer;
    }
    record(a = "mp4", b = "base64", c) {
        "function" == typeof c &&
            ((a = a.toLowerCase()),
            (b = b.toLowerCase()),
            (this._recording = !0),
            (this._onRecord = c),
            (this._MR = new MediaRecorder(this._ctl.srcObject)),
            (this._vidChunks = []),
            (this._MR.ondataavailable = d => {
                0 < d.data.size && this._vidChunks.push(d.data);
            }),
            (this._MR.onstop = () => {
                this._MR = null;
                const d = new Blob(this._vidChunks, { type: "video/" + b });
                if ("blob" == b) return this._onRecord(d);
                if ("objecturl" == b)
                    return this._onRecord(URL.createObjectURL(d));
                const e = new FileReader();
                e.onload = () => {
                    var f = e.result;
                    if ("base64" == b || "arraybuffer" == b)
                        return this._onRecord(f);
                    f = new Uint8Array(f);
                    if ("uint8array" == b) return this._onRecord(f);
                    f = [...f];
                    if (b.includes("byte")) return this._onRecord(f);
                };
                "base64" == b ? e.readAsDataURL(d) : e.readAsArrayBuffer(d);
            }),
            this._MR.start());
    }
    setImageSize(a, b) {
        this._props.video.width.ideal = a;
        this._props.video.height.ideal = b;
    }
    startPreview() {
        this.updatePreview();
    }
    updatePreview() {
        this._supported &&
            this._props != this._constraints &&
            (this._activePreview && (this._ctl.pause(), this.stopPreview()),
            navigator.mediaDevices
                .getUserMedia(this._props)
                .then(a => {
                    this._ctl.srcObject = a;
                    this._activePreview = !0;
                    this._constraints = JSON.parse(JSON.stringify(this._props));
                })
                .catch(a => {
                    this._onError && this._onError();
                }));
    }
    stopPreview() {
        const a = this._ctl.srcObject.getTracks();
        a && a.length && a.forEach(b => b.stop());
        this._activePreview = !1;
    }
    stop() {
        this._recording && ((this._recording = !1), this._MR.stop());
    }
    setOnReady(a) {
        this._onReady = a;
    }
    setOnError(a) {
        this._onError = a;
    }
    setOnFocus(a) {
        this._onFocus = a;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Card` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Card} The initialized control.
 */
ui.addCard = function (a, b, c, d, e) {
    return new ui.Card(a, b, c, d, e);
};
ui.Card = class extends ui.Control {
    constructor(a, b = {}, c, d, e) {
        super(a, d, e, c, "Card");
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
    _onAction(a) {
        const b = this._actions[a];
        this._cardOnAction && this._cardOnAction(b, a);
    }
    _onHeaderAction() {
        this._headerOnAction && this._headerOnAction();
    }
    _getRef(a) {
        a && (this._contentEL = a);
    }
    _render() {
        let a = [
            this._media &&
                _R(_M.CardMedia, {
                    key: 1,
                    image: this._media,
                    title: this._media,
                    component: "img",
                }),
            _R(_M.CardContent, { key: 2, ref: this._getRef.bind(this) }, [
                this._bodyTitle &&
                    _R(
                        _M.Typography,
                        {
                            key: 0,
                            gutterBottom: !0,
                            variant: "h5",
                            component: "h2",
                        },
                        this._bodyTitle,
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
                        this._bodyText,
                    ),
            ]),
        ];
        this._ctl = _R(
            _M.Card,
            Object.assign({}, this._cardOpt, {
                style: { width: "100%", height: "100%" },
                ref: b => {
                    b && (this._ctrlEl = b);
                },
            }),
            [
                (this._headerAction ||
                    this._headerTitle ||
                    this._headerSubtitle ||
                    this._headerAvatar) &&
                    _R(_M.CardHeader, {
                        key: 0,
                        action:
                            this._headerAction ?
                                _R(
                                    _M.IconButton,
                                    {
                                        onClick:
                                            this._onHeaderAction.bind(this),
                                        className: "material-icons",
                                    },
                                    this._headerAction,
                                )
                            :   null,
                        title: this._headerTitle ? this._headerTitle : null,
                        subheader:
                            this._headerSubtitle ? this._headerSubtitle : null,
                        avatar:
                            this._headerAvatar ?
                                _R(_M.Avatar, {}, this._headerAvatar)
                            :   null,
                    }),
                this._options.includes("touchable") ?
                    _R(_M.CardActionArea, { key: 1 }, a)
                :   a,
                0 < this._actions.length &&
                    _R(
                        _M.CardActions,
                        { key: 2 },
                        this._actions.map((b, c) =>
                            _R(
                                "icon" == this._actionType ?
                                    _M.IconButton
                                :   _M.Button,
                                {
                                    key: c,
                                    onClick: this._onAction.bind(this, c),
                                    size:
                                        "icon" == this._actionType ?
                                            "medium"
                                        :   "small",
                                    color:
                                        "icon" == this._actionType ?
                                            "default"
                                        :   _color(this._options),
                                    className:
                                        "icon" == this._actionType ?
                                            "material-icons"
                                        :   "",
                                },
                                b,
                            ),
                        ),
                    ),
            ],
        );
        ReactDOM.render(this._ctl, this._div);
    }
    set media(a) {
        this._media = a;
        this._render();
    }
/**
 * media
 * Context: get media() {
 * @method media
 * @public
 */
    get media() {
        return this._media;
    }
    set actions(a) {
        this._actions = a;
        "string" == typeof a && (this._actions = a.split(","));
        this._render();
    }
/**
 * actions
 * Context: get actions() {
 * @method actions
 * @public
 */
    get actions() {
        return this._actions;
    }
    set headerAvatar(a) {
        this._headerAvatar = a;
        this._render();
    }
/**
 * headerAvatar
 * Context: get headerAvatar() {
 * @method headerAvatar
 * @public
 */
    get headerAvatar() {
        return this._headerAvatar;
    }
    set headerTitle(a) {
        this._headerTitle = a;
        this._render();
    }
/**
 * headerTitle
 * Context: get headerTitle() {
 * @method headerTitle
 * @public
 */
    get headerTitle() {
        return this._headerTitle;
    }
    set headerSubtitle(a) {
        this._headerSubtitle = a;
        this._render();
    }
/**
 * headerSubtitle
 * Context: get headerSubtitle() {
 * @method headerSubtitle
 * @public
 */
    get headerSubtitle() {
        return this._headerSubtitle;
    }
    set headerAction(a) {
        this._headerAction = a;
        this._render();
    }
/**
 * headerAction
 * Context: get headerAction() {
 * @method headerAction
 * @public
 */
    get headerAction() {
        return this._headerAction;
    }
    set headerAvatarColor(a) {
        let b = this._div.querySelector(
            ".MuiCardHeader-avatar .MuiAvatar-root",
        );
        b && (b.style.backgroundColor = a);
    }
/**
 * headerAvatarColor
 * Context: get headerAvatarColor() {
 * @method headerAvatarColor
 * @public
 */
    get headerAvatarColor() {
        let a = this._div.querySelector(
            ".MuiCardHeader-avatar .MuiAvatar-root",
        );
        return a ? a.style.backgroundColor : null;
    }
    set bodyTitle(a) {
        this._bodyTitle = a;
        this._render();
    }
/**
 * bodyTitle
 * Context: get bodyTitle() {
 * @method bodyTitle
 * @public
 */
    get bodyTitle() {
        return this._bodyTitle;
    }
    set bodyText(a) {
        this._bodyText = a;
        this._render();
    }
/**
 * bodyText
 * Context: get bodyText() {
 * @method bodyText
 * @public
 */
    get bodyText() {
        return this._bodyText;
    }
/**
 * layout
 * Context: get layout() {
 * @method layout
 * @public
 */
    get layout() {
        return this._contentEL;
    }
    set actionType(a = "button") {
        this._actionType = a = a.toLowerCase();
        this._render();
    }
/**
 * actionType
 * Context: get actionType() {
 * @method actionType
 * @public
 */
    get actionType() {
        return this._actionType;
    }
    set elevation(a) {
        this._cardOpt.elevation = a;
        this._render();
    }
/**
 * elevation
 * Context: get elevation() {
 * @method elevation
 * @public
 */
    get elevation() {
        return this._cardOpt.elevation;
    }
/**
 * addHeaderItems
 * Context: addHeaderItems(a, b, c, d) {
 * @method addHeaderItems
 * @public
 */
    addHeaderItems(a, b, c, d) {
        this._headerTitle = a;
        this._headerSubtitle = b;
        this._headerAvatar = c;
        this._headerAction = d;
        this._render();
    }
/**
 * addBodyItems
 * Context: addBodyItems(a, b) {
 * @method addBodyItems
 * @public
 */
    addBodyItems(a, b) {
        this._bodyTitle = a;
        this._bodyText = b;
        this._render();
    }
/**
 * Sets the `onaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnAction(a) {
        this._cardOnAction = a;
    }
/**
 * Sets the `onheaderaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnHeaderAction(a) {
        this._headerOnAction = a;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a, tr: b, bl: d, br: c, mode: e };
        let f = this._div.querySelector(".MuiPaper-root.MuiCard-root");
        f.style.borderTopLeftRadius = isFinite(a) ? a + e : a;
        f.style.borderTopRightRadius = isFinite(b) ? b + e : b;
        f.style.borderBottomRightRadius = isFinite(c) ? c + e : c;
        f.style.borderBottomLeftRadius = isFinite(d) ? d + e : d;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Checkbox` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Checkbox} The initialized control.
 */
ui.addCheckbox = function (a, b, c, d, e) {
    return new ui.Checkbox(a, b, c, d, e);
};
ui.Checkbox = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Checkbox");
        this._icon = "check_box_outline_blank";
        this._checkedIcon = "check_box";
        this._disabled = !1;
        this._text = b;
        this._labelPlacement = "end";
        this._props.checked = !1;
        this._props.disableRipple = !1;
        this._props.disabled = !1;
        this._itemProps = ui._initCtlProps(!1);
        this._textProps = ui._initCtlProps(!1);
        this._iconProps = ui._initCtlProps(!1);
        this._toolTip = ui._initToolTip();
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._indet = this._options.includes("indeterm");
        this._props.color = _color(this._options);
        this._labelPlacement = this._getLabelPlacement();
        this._props.edge = "end" === this._labelPlacement ? "start" : "end";
    }
    _initStyle() {}
    _getLabelPlacement() {
        return (
            this._options.includes("right") ? "start"
            : this._options.includes("bottom") ? "top"
            : this._options.includes("top") ? "bottom"
            : "end"
        );
    }
    _onChange(a) {
        this._props.checked = !this._props.checked;
        this._change &&
            this._change(
                this._props.checked,
                this._getEventObject(a, null, null, "touch"),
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
                            Object.assign({}, this._textProps.gprops, {
                                style: Object.assign(
                                    {},
                                    this._textProps.gstyles,
                                ),
                            }),
                            this._text,
                        ),
                        labelPlacement: this._labelPlacement,
                        onChange: this._onChange.bind(this),
                        control: _R(
                            _M.Checkbox,
                            Object.assign({}, this._props, {
                                icon: _R(
                                    _M.Icon,
                                    Object.assign({}, this._iconProps.gprops, {
                                        style: Object.assign(
                                            {},
                                            this._iconProps.gstyles,
                                        ),
                                    }),
                                    this._icon,
                                ),
                                checkedIcon: _R(
                                    _M.Icon,
                                    Object.assign({}, this._iconProps.gprops, {
                                        style: Object.assign(
                                            {},
                                            this._iconProps.gstyles,
                                        ),
                                    }),
                                    this._checkedIcon,
                                ),
                                indeterminate: this._indet,
                            }),
                        ),
                        onContextMenu: this._onContextMenu.bind(this),
                        component: "div",
                    },
                    this._itemProps.gprops,
                    {
                        style: Object.assign({}, this._itemProps.gstyles, {
                            justifyContent:
                                "start" == this._labelPlacement ?
                                    "space-between"
                                :   "flex-start",
                        }),
                    },
                ),
            ),
        );
        this._toolTip.title &&
            (this._ctl = _R(
                _M.Tooltip,
                Object.assign({}, this._toolTip),
                this._ctl,
            ));
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `ontouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouch(a) {
        this._change = a;
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
    set textPosition(a) {
        a = a ? a.toLowerCase() : "";
        this._labelPlacement =
            "left" == a ? "start"
            : "bottom" == a ? "bottom"
            : "top" == a ? "top"
            : "end";
        this._props.edge =
            "end,bottom".includes(this._labelPlacement) ? "start" : "end";
        this._render();
    }
/**
 * textPosition
 * Context: get textPosition() {
 * @method textPosition
 * @public
 */
    get textPosition() {
        return (
            "start" == this._labelPlacement ? "left"
            : "top" == this._labelPlacement ? "top"
            : "bottom" == this._labelPlacement ? "bottom"
            : "right"
        );
    }
/**
 * Sets the `textposition` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextPosition(a) {
        this.textPosition = a;
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        this._icon = b;
        this._checkedIcon = a;
        this._render();
    }
/**
 * Returns the current value of `icon`.
 * @returns {any} Current value of `icon`.
 */
    getIcon() {
        return { checked: this._checkedIcon, unchecked: this._icon };
    }
    set checkIcon(a) {
        this._checkedIcon = a.toLowerCase();
        this._render();
    }
/**
 * checkIcon
 * Context: get checkIcon() {
 * @method checkIcon
 * @public
 */
    get checkIcon() {
        return this._checkedIcon;
    }
    set uncheckIcon(a) {
        this._icon = a.toLowerCase();
        this._render();
    }
/**
 * uncheckIcon
 * Context: get uncheckIcon() {
 * @method uncheckIcon
 * @public
 */
    get uncheckIcon() {
        return this._icon;
    }
    set value(a) {
        this._props.checked = a;
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._props.checked;
    }
/**
 * Sets the `value` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValue(a) {
        this.value = a;
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue() {
        return this.value;
    }
    set color(a) {
        this._props.color = a ? a.toLowerCase() : "primary";
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
    set text(a) {
        this._text = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._text;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this.text = a;
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this.text;
    }
    set textColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
                ("textprimary" == a ?
                    (a = "textPrimary")
                :   "textsecondary" == a && (a = "textSecondary"),
                (this._textProps.gprops.color = a),
                delete this._textProps.gstyles.color)
            :   (delete this._textProps.gprops.color,
                (this._textProps.gstyles.color = a)))
        :   (delete this._textProps.gprops.color,
            delete this._textProps.gstyles.color);
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a) {
        this.textColor = a;
    }
    set textSize(a) {
        a ?
            (this._textProps.gstyles.fontSize = a)
        :   delete this._textProps.gstyles.fontSize;
        this._textSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._textProps.gstyles.fontWeight = _weight(a)))
        :   delete this._textProps.gstyles.fontWeight;
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set iconSize(a) {
        a ?
            (this._iconProps.gstyles.fontSize = a)
        :   delete this._iconProps.gstyles.fontSize;
        this._iconSize = a;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconSize;
    }
    set iconColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "inherit,primary,secondary,action,error".includes(a) ?
                ((this._iconProps.gprops.color = a),
                delete this._iconProps.gstyles.color)
            :   (delete this._iconProps.gprops.color,
                (this._iconProps.gstyles.color = a)))
        :   (delete this._iconProps.gprops.color,
            delete this._iconProps.gstyles.color);
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
    set iconSize(a) {
        a ?
            (this._iconProps.gstyles.fontSize = a)
        :   delete this._iconProps.gstyles.fontSize;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
    set disabled(a) {
        this._itemProps.gprops.disabled = a;
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._itemProps.gprops.disabled;
    }
    set textOffset(a) {
        "end" == this._labelPlacement ? (this._textProps.gstyles.marginLeft = a)
        : "start" == this._labelPlacement ?
            (this._textProps.gstyles.marginRight = a)
        : "top" == this._labelPlacement ?
            (this._textProps.gstyles.marginBottom = a)
        :   (this._textProps.gstyles.marginTop = a);
        this._textOffset = a;
        this._render();
    }
/**
 * textOffset
 * Context: get textOffset() {
 * @method textOffset
 * @public
 */
    get textOffset() {
        return this._textOffset;
    }
    set spaceBetween(a) {
        this.textOffset = a;
    }
/**
 * spaceBetween
 * Context: get spaceBetween() {
 * @method spaceBetween
 * @public
 */
    get spaceBetween() {
        return this.textOffset;
    }
    set iconPosition(a) {
        a = a ? a.toLowerCase() : "left";
        this.textPosition =
            "right" == a ? "left"
            : "top" == a ? "bottom"
            : "bottom" == a ? "top"
            : "right";
        this._render();
    }
/**
 * iconPosition
 * Context: get iconPosition() {
 * @method iconPosition
 * @public
 */
    get iconPosition() {
        const a = this.textPosition;
        return (
            "left" == a ? "right"
            : "right" == a ? "left"
            : "top" == a ? "bottom"
            : "top"
        );
    }
    set toolTip(a) {
        this._toolTip.title = a;
        this._render();
    }
/**
 * toolTip
 * Context: get toolTip() {
 * @method toolTip
 * @public
 */
    get toolTip() {
        return this._toolTip.title;
    }
/**
 * Sets the `tooltip` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setToolTip(a, b) {
        this._toolTip.title = a;
        b &&
            ((b = b.toLowerCase()),
            (this._toolTip.arrow = b.includes("arrow") || this._toolTip.arrow),
            (a = _position(b)) &&
                (b.includes("start") ?
                    (a += "-start")
                :   b.includes("end") && (a += NaN)),
            (this._toolTip.placement = a || this._toolTip.placement));
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `CheckboxGroup` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {CheckboxGroup} The initialized control.
 */
ui.addCheckboxGroup = function (a, b, c, d, e) {
    return new ui.CheckboxGroup(a, b, c, d, e);
};
ui.CheckboxGroup = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "CheckboxGroup");
        this._label = "";
        this._list = [];
        this._formatList(b);
        this._icon = "check_box_outline_blank";
        this._checkedIcon = "check_box";
        this._checked = [];
        this._disabled = this._list.map(f => !1);
        this._itemPad = {};
        this._paperProps = ui._initCtlProps(!1);
        this._textProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._horiz = this._options.includes("horiz");
        this._props.color = _color(this._options);
        this._props.size = this._options.includes("small") ? "small" : "medium";
        this._props.edge = this._options.includes("right") ? "end" : "start";
        this._paperProps.gprops.square = this._options.includes("square");
        this._paperProps.gprops.variant =
            this._options.includes("outline") ? "outlined" : "elevation";
        this._paperProps.gprops.elevation =
            this._options.includes("elevate") ? 1 : 0;
        this._labelPlacement =
            this._options.includes("right") ? "left" : "right";
        this._itemProps.gprops.labelPlacement =
            "right" == this._labelPlacement ? "end" : "start";
        this._itemProps.gstyles.justifyContent =
            "right" == this._labelPlacement ? "flex-start" : "space-between";
    }
    _initStyle() {
        this._style = { width: "100%", height: "100%", padding: 0 };
    }
    _formatList(a, b) {
        "string" == typeof a ?
            (this._list = a.split(b || ",").map(c => c.trim()))
        :   "object" == typeof a && (this._list = [...a]);
    }
    _onChange(a) {
        this._change &&
            ((a = this._checked.reduce((b, c, d) => {
                c && b.push(d);
                return b;
            }, [])),
            this._change(a));
    }
    _onClick(a, b, c) {
        this._checked[b] = !this._checked[b];
        this._touch &&
            this._touch(
                this._checked[b],
                a,
                b,
                this._getEventObject(c, null, null, "touch"),
            );
        this._render();
    }
    _onContextMenu(a, b, c) {
        if (this._ctxMenu)
            return (
                this._ctxMenu(
                    a,
                    b,
                    this._getEventObject(c, null, null, "contextmenu"),
                ),
                (a = c || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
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
                    style: Object.assign({}, this._style),
                    ref: a => {
                        a && (this._ctrlEl = a);
                    },
                },
            ),
            _R(
                _M.FormControl,
                {
                    component: "div",
                    className:
                        "uiFormControl" +
                        (this._horiz ? " uiCheckboxGroupHorizontal" : ""),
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
                            this._label,
                        ),
                    _R(
                        _M.FormGroup,
                        { key: 2, style: { boxSizing: "border-box" } },
                        this._list.map((a, b) => {
                            this._textProps.props[b] ||
                                ((this._textProps.props[b] = {}),
                                (this._textProps.styles[b] = {}),
                                (this._itemProps.props[b] = {}),
                                (this._itemProps.styles[b] = {}),
                                (this._iconProps.props[b] = {}),
                                (this._iconProps.styles[b] = {}));
                            return _R(
                                _M.FormControlLabel,
                                Object.assign(
                                    {},
                                    {
                                        key: b,
                                        className: "uiFormGroup-formLabels",
                                        disabled: this._disabled[b],
                                        label: _R(
                                            _M.Typography,
                                            Object.assign(
                                                {},
                                                this._textProps.gprops,
                                                this._textProps.props[b],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        {
                                                            marginLeft:
                                                                (
                                                                    "left" ==
                                                                    this
                                                                        ._labelPlacement
                                                                ) ?
                                                                    "1rem"
                                                                :   null,
                                                        },
                                                        this._textProps.gstyles,
                                                        this._textProps.styles[
                                                            b
                                                        ],
                                                    ),
                                                },
                                            ),
                                            a,
                                        ),
                                        control: _R(
                                            _M.Checkbox,
                                            Object.assign({}, this._props, {
                                                checked: this._checked[b] || !1,
                                                icon: _R(
                                                    _M.Icon,
                                                    Object.assign(
                                                        {},
                                                        this._iconProps.gprops,
                                                        this._iconProps.props[
                                                            b
                                                        ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._iconProps
                                                                    .gstyles,
                                                                this._iconProps
                                                                    .styles[b],
                                                            ),
                                                        },
                                                    ),
                                                    this._icon,
                                                ),
                                                checkedIcon: _R(
                                                    _M.Icon,
                                                    Object.assign(
                                                        {},
                                                        this._iconProps.gprops,
                                                        this._iconProps.props[
                                                            b
                                                        ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._iconProps
                                                                    .gstyles,
                                                                this._iconProps
                                                                    .styles[b],
                                                            ),
                                                        },
                                                    ),
                                                    this._checkedIcon,
                                                ),
                                                name: a,
                                                onChange: this._onChange.bind(
                                                    this,
                                                    b,
                                                ),
                                                onClick:
                                                    platform.ios ? null : (
                                                        this._onClick.bind(
                                                            this,
                                                            a,
                                                            b,
                                                        )
                                                    ),
                                                onTouchEnd:
                                                    platform.ios ?
                                                        this._onClick.bind(
                                                            this,
                                                            a,
                                                            b,
                                                        )
                                                    :   null,
                                            }),
                                        ),
                                        onContextMenu: this._onContextMenu.bind(
                                            this,
                                            a,
                                            b,
                                        ),
                                    },
                                    this._itemProps.gprops,
                                    {
                                        style: Object.assign(
                                            {},
                                            this._itemPad,
                                            this._itemProps.gstyles,
                                            this._itemProps.styles[b],
                                        ),
                                    },
                                ),
                            );
                        }),
                    ),
                ],
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
/**
 * Sets the `label` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLabel(a) {
        this._label = a;
        this._render();
    }
/**
 * Returns the current value of `label`.
 * @returns {any} Current value of `label`.
 */
    getLabel() {
        return this._label;
    }
    set label(a) {
        this._label = a;
        this._render();
    }
/**
 * label
 * Context: get label() {
 * @method label
 * @public
 */
    get label() {
        return this._label;
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        this._icon = b || "check_box_outline_blank";
        this._checkedIcon = a || "check_box";
        this._render();
    }
/**
 * Returns the current value of `icon`.
 * @returns {any} Current value of `icon`.
 */
    getIcon() {
        return { checked: this._checkedIcon, unchecked: this._icon };
    }
    set checkIcon(a) {
        this._checkedIcon = a || "check_box";
        this._render();
    }
/**
 * checkIcon
 * Context: get checkIcon() {
 * @method checkIcon
 * @public
 */
    get checkIcon() {
        return this._checkedIcon;
    }
    set uncheckIcon(a) {
        this._icon = a || "check_box_outline_blank";
        this._render();
    }
/**
 * uncheckIcon
 * Context: get uncheckIcon() {
 * @method uncheckIcon
 * @public
 */
    get uncheckIcon() {
        return this._icon;
    }
/**
 * Sets the `checked` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setChecked(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setCheckedByIndex(c, b);
    }
/**
 * Sets the `checkedbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCheckedByName(a, b) {
        this.setChecked(a, b);
    }
/**
 * Sets the `checkedbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCheckedByIndex(a, b) {
        this._checked[a] = b;
        this._render();
    }
/**
 * Returns the current value of `checkeditems`.
 * @returns {any} Current value of `checkeditems`.
 */
    getCheckedItems() {
        let a = [];
        for (let b = 0; b < this._list.length; b++)
            this._checked[b] && a.push(this._list[b]);
        return a;
    }
/**
 * Returns the current value of `checked`.
 * @returns {any} Current value of `checked`.
 */
    getChecked(a) {
        let b = a;
        "string" == typeof a && (b = this._list.indexOf(a));
        return this.getCheckedByIndex(b);
    }
/**
 * Returns the current value of `checkedbyname`.
 * @returns {any} Current value of `checkedbyname`.
 */
    getCheckedByName(a) {
        return this.getChecked(a);
    }
/**
 * Returns the current value of `checkedbyindex`.
 * @returns {any} Current value of `checkedbyindex`.
 */
    getCheckedByIndex(a) {
        return this._checked[a];
    }
/**
 * clearSelections
 * Context: clearSelections() {
 * @method clearSelections
 * @public
 */
    clearSelections() {
        this._checked = [];
        this._render();
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a, b) {
        this._formatList(a, b);
        this._checked = [];
        this._disabled = Array(this._list.length).fill(!1);
        this._disabled.splice(this._list.length);
        this._itemProps.props.splice(this._list.length);
        this._itemProps.styles.splice(this._list.length);
        this._textProps.props.splice(this._list.length);
        this._textProps.styles.splice(this._list.length);
        this._iconProps.props.splice(this._list.length);
        this._iconProps.styles.splice(this._list.length);
        this._render();
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._list;
    }
    set list(a) {
        this.setList(a);
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this.size = a;
    }
/**
 * Returns the current value of `sizevariant`.
 * @returns {any} Current value of `sizevariant`.
 */
    getSizeVariant() {
        return this.size;
    }
    set sizeVariant(a) {
        this.size = a;
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this.size;
    }
    set size(a) {
        this._props.size = a ? a.toLowerCase() : "medium";
        this._render();
    }
/**
 * size
 * Context: get size() {
 * @method size
 * @public
 */
    get size() {
        return this._props.size;
    }
    set disabled(a) {
        this._disabled.fill(a);
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._disabled.every(a => !0 === a);
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !b;
        else {
            var c = a;
            "string" == typeof a && (c = this._list.indexOf(a));
            this.setEnabledByIndex(c, b);
        }
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._disabled[a] = !b;
        this._render();
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        this.setEnabled(a, b);
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        if (null == a || void 0 == a) return !this.disabled;
        let b = a;
        "string" == typeof a && (b = this._list.indexOf(a));
        return this.getEnabledByIndex(b);
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return !this._disabled[a];
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        return this.getEnabled(a);
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        "number" == typeof b ?
            this._list.splice(b, 0, a)
        :   ((b = this._list.length), this._list.push(a));
        this._disabled.splice(b, 0, !1);
        this._itemProps.props.splice(b, 0, {});
        this._itemProps.styles.splice(b, 0, {});
        this._textProps.props.splice(b, 0, {});
        this._textProps.styles.splice(b, 0, {});
        this._iconProps.props.splice(b, 0, {});
        this._iconProps.styles.splice(b, 0, {});
        this._checked.splice(b, 0, c || !1);
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._disabled.splice(a, 1);
        this._checked.splice(a, 1);
        this._itemProps.props.splice(a, 1);
        this._itemProps.styles.splice(a, 1);
        this._textProps.props.splice(a, 1);
        this._textProps.styles.splice(a, 1);
        this._iconProps.props.splice(a, 1);
        this._iconProps.styles.splice(a, 1);
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        let b = a;
        "string" == typeof a && (b = this._list.indexOf(a));
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        this.removeItem(a);
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._list.length - 1,
            b = this._list[a];
        this.removeItemByIndex(a);
        return b;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        const a = this._list[0];
        this.removeItemByIndex(0);
        return a;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setTextByIndex(c, b);
    }
/**
 * Sets the `textbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextByName(a, b) {
        this.setText(a, b);
    }
/**
 * Sets the `textbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextByIndex(a, b) {
        this._list[a] = b;
        this._render();
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText(a) {
        let b = a;
        "string" == typeof a && (b = this._list.indexOf(a));
        return this.getTextByIndex(b);
    }
/**
 * Returns the current value of `textbyindex`.
 * @returns {any} Current value of `textbyindex`.
 */
    getTextByIndex(a) {
        return this._list[a];
    }
    set textColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
                ("textprimary" == a ?
                    (a = "textPrimary")
                :   "textsecondary" == a && (a = "textSecondary"),
                (this._textProps.gprops.color = a),
                delete this._textProps.gstyles.color)
            :   (delete this._textProps.gprops.color,
                (this._textProps.gstyles.color = a)),
            this._textProps.props.forEach(b => delete b.color),
            this._textProps.styles.forEach(b => delete b.color))
        :   (delete this._textProps.gprops.color,
            delete this._textProps.gstyles.color,
            this._textProps.props.forEach(b => delete b.color),
            this._textProps.styles.forEach(b => delete b.color));
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setTextColorByIndex(c, b);
    }
/**
 * Sets the `textcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
                ("textprimary" == b ?
                    (b = "textPrimary")
                :   "textsecondary" == b && (b = "textSecondary"),
                (this._textProps.props[a].color = b),
                delete this._textProps.styles[a].color)
            :   (delete this._textProps.props[a].color,
                (this._textProps.styles[a].color = b)))
        :   (delete this._textProps.props[a].color,
            delete this._textProps.styles[a].color);
        this._render();
    }
    set textSize(a) {
        a ?
            (this._textProps.gstyles.fontSize = a)
        :   delete this._textProps.gstyles.fontSize;
        this._textProps.styles.forEach(b => delete b.fontSize);
        this._textSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setTextSizeByIndex(c, b);
    }
/**
 * Sets the `textsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSizeByIndex(a, b) {
        b ?
            (this._textProps.styles[a].fontSize = b)
        :   delete this._textProps.styles[a].fontSize;
        this._render();
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._textProps.gstyles.fontWeight = _weight(a)))
        :   delete this._textProps.gstyles.fontWeight;
        this._textProps.styles.forEach(b => delete b.fontWeight);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setTextWeightByIndex(c, b);
    }
/**
 * Sets the `textweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeightByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._textProps.styles[a].fontWeight = _weight(b)))
        :   delete this._textProps.styles[a].fontWeight;
        this._render();
    }
    set textPosition(a) {
        a = a ? a.toLowerCase() : "right";
        this._itemProps.gprops.labelPlacement = "right" == a ? "end" : "start";
        this._itemProps.gstyles.justifyContent =
            "right" == a ? "flex-start" : "space-between";
        this._labelPlacement = a;
        this._render();
    }
/**
 * textPosition
 * Context: get textPosition() {
 * @method textPosition
 * @public
 */
    get textPosition() {
        return this._labelPlacement;
    }
    set textOffset(a) {
        a ?
            (this._textProps.gstyles.marginLeft = a)
        :   delete this._textProps.gstyles.marginLeft;
        this._textOffset = a;
        this._render();
    }
/**
 * textOffset
 * Context: get textOffset() {
 * @method textOffset
 * @public
 */
    get textOffset() {
        return this._textOffset;
    }
    set iconColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "inherit,primary,secondary,action,error".includes(a) ?
                ((this._iconProps.gprops.color = a),
                delete this._iconProps.gstyles.color)
            :   (delete this._iconProps.gprops.color,
                (this._iconProps.gstyles.color = a)))
        :   (delete this._iconProps.gprops.color,
            delete this._iconProps.gstyles.color);
        this._iconProps.props.forEach(b => delete b.color);
        this._iconProps.styles.forEach(b => delete b.color);
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            "inherit,primary,secondary,action,error".includes(b) ?
                ((this._iconProps.props[a].color = b),
                delete this._iconProps.styles[a].color)
            :   (delete this._iconProps.props[a].color,
                (this._iconProps.styles[a].color = b)))
        :   (delete this._iconProps.props[a].color,
            delete this._iconProps.styles[a].color);
        this._render();
    }
    set iconPosition(a) {
        a = a ? a.toLowerCase() : "left";
        this.textPosition = "left" == a ? "right" : "left";
    }
/**
 * iconPosition
 * Context: get iconPosition() {
 * @method iconPosition
 * @public
 */
    get iconPosition() {
        return "right" == this._labelPlacement ? "left" : "right";
    }
/**
 * Sets the `itempadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemPadding(a, b, c, d, e = "rem") {
        e = e.toLowerCase();
        this._itemPad.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemPad.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemPad.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemPad.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemPad.mode = e;
        this._render();
    }
    set itemPadding(a) {
        "object" == typeof a ?
            this.setItemPadding(...a)
        :   this.setItemPadding(a, a, a, a);
    }
/**
 * itemPadding
 * Context: get itemPadding() {
 * @method itemPadding
 * @public
 */
    get itemPadding() {
        return this._itemPad;
    }
/**
 * Sets the `itemcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setItemColorByIndex(c, b);
    }
/**
 * Sets the `itemcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._itemProps.styles[a].backgroundColor = _cssColor(b, b)))
        :   delete this._itemProps.styles[a].backgroundColor;
        this._render();
    }
    set iconSize(a) {
        a ?
            (this._iconProps.gstyles.fontSize = a)
        :   delete this._iconProps.gstyles.fontSize;
        this._iconProps.styles.forEach(b => delete b.fontSize);
        this._iconSize = a;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconSize;
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        b ?
            (this._iconProps.styles[a].fontSize = b)
        :   delete this._iconProps.styles[a].fontSize;
        this._render();
    }
/**
 * Sets the `backcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBackColor(a) {
        this._style.backgroundColor = a;
        this._render();
    }
    set backColor(a) {
        this._style.backgroundColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._style.backgroundColor;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set spaceBetween(a) {
        this._options.includes("right") ||
            ((this._textProps.gstyles.marginLeft = a), this._render());
    }
/**
 * spaceBetween
 * Context: get spaceBetween() {
 * @method spaceBetween
 * @public
 */
    get spaceBetween() {
        return this._textProps.gstyles.marginLeft;
    }
    set color(a) {
        this._props.color = a ? a.toLowerCase() : "default";
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
    set outlined(a) {
        this._paperProps.gprops.variant = a ? "outlined" : "elevation";
        this._render();
    }
/**
 * outlined
 * Context: get outlined() {
 * @method outlined
 * @public
 */
    get outlined() {
        return "outlined" == this._paperProps.gprops.variant;
    }
    set orientation(a = "") {
        a = a.toLowerCase();
        this._horiz = a.includes("horiz");
        this._orientation = a;
        this._render();
    }
/**
 * orientation
 * Context: get orientation() {
 * @method orientation
 * @public
 */
    get orientation() {
        return this._orientation;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Chip` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Chip} The initialized control.
 */
ui.addChip = function (a, b, c, d, e) {
    return new ui.Chip(a, b, c, d, e);
};
ui.Chip = class extends ui.Control {
    constructor(a, b = "", c, d, e) {
        super(a, d, e, c, "Chip");
        this._text = b.trim();
        this._toggled = !1;
        this._textProps = ui._initCtlProps(!1);
        this._iconProps = ui._initCtlProps(!1);
        this._delIconProps = ui._initCtlProps(!1);
        this._avatarProps = ui._initCtlProps(!1);
        this._avatarChar = "";
        this._initProps();
        this._render();
    }
    _initProps() {
        this._cls = this._options.includes("toggle") ? "uiChipToggle" : "";
        this._props.clickable = this._options.includes("touchable");
        this._props.disabled = !1;
        this._props.size = this._options.includes("small") ? "small" : "medium";
        this._options.includes("link") &&
            ((this._props.component = "a"),
            (this._props.href = "#"),
            (this._props.clickable = !0),
            this._options.includes("newtab") &&
                (this._props.target = "_blank"));
        this._options.includes("toggle") ?
            (this._cls += " uiChipToggle-" + this._getColor())
        :   ((this._props.color = this._getColor()),
            (this._props.variant =
                this._options.includes("outlined") ? "outlined" : "default"));
        this._textProps.gprops.variant = "caption";
    }
    _getColor() {
        return (
            this._options.includes("primary") ? "primary"
            : this._options.includes("secondary") ? "secondary"
            : "default"
        );
    }
    _handleDelete() {
        this._onDelete && (this.hide(), this._onDelete());
    }
    _onTouch(a) {
        a.stopPropagation();
        if (this._options.includes("toggle")) {
            this._toggled = !this._toggled;
            var b = this._div.querySelector(".MuiChip-root");
            this._toggled ?
                b.classList.add("uiChipToggle-active")
            :   b.classList.remove("uiChipToggle-active");
            this._touch &&
                this._touch(
                    this._toggled,
                    this._getEventObject(a, null, null, "touch"),
                );
        } else
            this._touch &&
                this._touch(this._getEventObject(a, null, null, "touch"));
    }
    _render() {
        this._ctl = _R(
            _M.Chip,
            Object.assign(
                {},
                {
                    label: _R(
                        _M.Typography,
                        Object.assign({}, this._textProps.gprops, {
                            style: Object.assign(
                                {},
                                { fontSize: "0.8125rem" },
                                this._textProps.gstyles,
                            ),
                        }),
                        this._text,
                    ),
                },
                this._props,
                {
                    style: Object.assign({}, this._style, {
                        width: "100%",
                        height: 0 < this._height ? "100%" : null,
                    }),
                    onClick: platform.ios ? null : this._onTouch,
                    onTouchEnd: platform.ios ? this._onTouch : null,
                    onContextMenu: this._onContextMenu.bind(this),
                    className: this._cls,
                    icon:
                        this._icon ?
                            _R(
                                _M.Icon,
                                Object.assign({}, this._iconProps.gprops, {
                                    style: Object.assign(
                                        {},
                                        this._iconProps.gstyles,
                                    ),
                                }),
                                this._icon,
                            )
                        :   null,
                    deleteIcon:
                        this._deleteIcon ?
                            _R(
                                _M.Icon,
                                Object.assign({}, this._delIconProps.gprops, {
                                    style: Object.assign(
                                        {},
                                        { fontSize: "1.25rem" },
                                        this._delIconProps.gstyles,
                                    ),
                                }),
                                this._deleteIcon,
                            )
                        :   null,
                    avatar:
                        this._avatar || this._avatarChar ?
                            _R(
                                _M.Avatar,
                                Object.assign({}, this._avatarProps.gprops, {
                                    style: Object.assign(
                                        {},
                                        this._avatarProps.gstyles,
                                    ),
                                }),
                                this._avatarChar,
                            )
                        :   null,
                    ref: a => {
                        a && (this._ctrlEl = a);
                    },
                },
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `touchable` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTouchable(a) {
        this._props.clickable = a;
        this._render();
    }
    set text(a) {
        this._text = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._text;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this.text = a;
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this.text;
    }
    set textColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
                ((this._textProps.gprops.color = a),
                delete this._textProps.gstyles.color)
            :   (delete this._textProps.gprops.color,
                (this._textProps.gstyles.color = a)))
        :   (delete this._textProps.gprops.color,
            delete this._textProps.gstyles.color);
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set textSize(a) {
        a ?
            (this._textProps.gstyles.fontSize = a)
        :   delete this._textProps.gstyles.fontSize;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._textProps.gstyles.fontWeight = _weight(a)))
        :   delete this._textProps.gstyles.fontWeight;
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set icon(a) {
        this._icon = a ? a.toLowerCase().trim() : "";
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._icon;
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a) {
        this.icon = a;
    }
    set iconColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "inherit,primary,secondary,action,error".includes(a) ?
                ((this._iconProps.gprops.color = a),
                delete this._iconProps.gstyles.color)
            :   (delete this._iconProps.gprops.color,
                (this._iconProps.gstyles.color = a)))
        :   (delete this._iconProps.gprops.color,
            delete this._iconProps.gstyles.color);
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
    set iconSize(a) {
        a ?
            (this._iconProps.gstyles.fontSize = a)
        :   delete this._iconProps.gstyles.fontSize;
        this._iconSize = a;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconSize;
    }
    set deleteIcon(a) {
        this._deleteIcon = a ? a.toLowerCase().trim() : "";
        this._render();
    }
/**
 * deleteIcon
 * Context: get deleteIcon() {
 * @method deleteIcon
 * @public
 */
    get deleteIcon() {
        return this._deleteIcon;
    }
/**
 * Sets the `ondelete` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnDelete(a) {
        this._onDelete = a;
        this._props.onDelete = this._handleDelete.bind(this);
        this._render();
    }
/**
 * Sets the `deleteicon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setDeleteIcon(a) {
        this.deleteIcon = a;
    }
    set deleteIconColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "inherit,primary,secondary,action,error".includes(a) ?
                ((this._delIconProps.gprops.color = a),
                delete this._delIconProps.gstyles.color)
            :   (delete this._delIconProps.gprops.color,
                (this._delIconProps.gstyles.color = a)))
        :   (delete this._delIconProps.gprops.color,
            delete this._delIconProps.gstyles.color);
        this._deleteIconColor = a;
        this._render();
    }
/**
 * deleteIconColor
 * Context: get deleteIconColor() {
 * @method deleteIconColor
 * @public
 */
    get deleteIconColor() {
        return this._deleteIconColor;
    }
    set deleteIconSize(a) {
        a ?
            (this._delIconProps.gstyles.fontSize = a)
        :   delete this._delIconProps.gstyles.fontSize;
        this._deleteIconSize = a;
        this._render();
    }
/**
 * deleteIconSize
 * Context: get deleteIconSize() {
 * @method deleteIconSize
 * @public
 */
    get deleteIconSize() {
        return this._deleteIconSize;
    }
    set avatar(a) {
        a ?
            _isImg(a) ? ((this._avatar = a), (this._avatarChar = ""))
            :   ((this._avatar = ""),
                (this._avatarChar = a.charAt(0).toUpperCase()))
        :   (this._avatarChar = this._avatar = "");
        this._render();
    }
/**
 * avatar
 * Context: get avatar() {
 * @method avatar
 * @public
 */
    get avatar() {
        return this._avatar || this._avatarChar;
    }
/**
 * Sets the `avatar` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setAvatar(a) {
        this.avatar = a;
    }
    set size(a) {
        a ? (this._props.size = a.toLowerCase()) : delete this._props.size;
        this._render();
    }
/**
 * size
 * Context: get size() {
 * @method size
 * @public
 */
    get size() {
        return "small" == this._props.size ? "small" : "medium";
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this.size = a;
    }
/**
 * Returns the current value of `sizevariant`.
 * @returns {any} Current value of `sizevariant`.
 */
    getSizeVariant() {
        return this.size;
    }
    set sizeVariant(a) {
        this.size = a;
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this.size;
    }
    set variant(a) {
        this._props.variant = a ? a.toLowerCase() : "default";
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this.variant = a;
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this._props.variant;
    }
    set color(a) {
        this._props.color = a ? a.toLowerCase() : "default";
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
    set disabled(a) {
        this._props.disabled = a;
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._props.disabled;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
    set cornerRadius(a) {
        this._style.borderRadius = a;
        this._render();
    }
/**
 * cornerRadius
 * Context: get cornerRadius() {
 * @method cornerRadius
 * @public
 */
    get cornerRadius() {
        return this._style.borderRadius;
    }
    set backColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._style.backgroundColor = _cssColor(a, a)))
        :   delete this._style.backgroundColor;
        this._backColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._backColor;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
/**
 * Sets the `border` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorder(a, b, c, d, e, f = "solid") {
        f = f.toLowerCase();
        const g = this._div.querySelector(".MuiChip-root");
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
    set border(a) {
        this._border.width = a;
        this._div.querySelector(".MuiChip-root").style.borderWidth = a + "px";
        this._border.style || (this.borderStyle = "solid");
    }
    set borderColor(a) {
        this._border.color = a;
        this._div.querySelector(".MuiChip-root").style.borderColor = a;
    }
    set borderStyle(a = "solid") {
        this._border.style = a.toLowerCase();
        this._div.querySelector(".MuiChip-root").style.borderStyle =
            this._border.style;
    }
    set url(a) {
        this._props.href = a;
        this._render();
    }
/**
 * url
 * Context: get url() {
 * @method url
 * @public
 */
    get url() {
        return this._props.href;
    }
};

//===========================================================================================================================================================================

ui.showColorPicker = function (a, b, c) {
    "function" == typeof a ?
        ((c = a), (a = null), (b = ""))
    :   "function" == typeof b && ((c = b), (b = ""));
    return new ui.ColorPicker(a, b, c);
};
/**
 * `ColorPicker` control.
 * @extends ui.Control
 * @classdesc Public UI control for `ColorPicker`.
 */
ui.ColorPicker = class {
    constructor(a, b, c) {
        this.options = b ? b.toLowerCase() : "";
        this.onSelect = c;
        this._ctl = null;
        this._div = document.createElement("div");
        _popups().appendChild(this._div);
        this._id = "d" + _popups().children.length;
        this.props = {};
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ((this._fontFile = ui._fontFile), (this._fontName = ui._fontName));
        this.value =
            a || (this.options.includes("alpha") ? "#FF000000" : "#000000");
        a = this.hexToRgbArray(this.value);
        this._r = a[0];
        this._g = a[1];
        this._b = a[2];
        this._title = "Custom";
        this._custom = !0;
        this._tglTxt = "Presets";
        this._a = 255;
        this._ah = "FF";
        this._bh = this._gh = this._rh = "00";
        this._bgColor = this.value || "rgba(0,0,0,255)";
        this._presets =
            "#f44336 #e91e63 #9c27b0 #673ab7 #3f51b5 #2196f3 #03a9f4 #00bcd4 #009688 #4caf50 #8bc34a #cddc39 #ffeb3b #ffc107 #ff9800 #ff5722 #795548 #9e9e9e #607d8b".split(
                " ",
            );
        this._presOpen = !1;
        this._pii = this._pi = -1;
        this._pc = [];
        this._clrs = [
            "#ffebee #ffcdd2 #ef9a9a #e57373 #ef5350 #f44336 #e53935 #d32f2f #c62828 #b71c1c".split(
                " ",
            ),
            "#fce4ec #f8bbd0 #f48fb1 #f06292 #ec407a #e91e63 #d81b60 #c2185b #ad1457 #880e4f".split(
                " ",
            ),
            "#f3e5f5 #e1bee7 #ce93d8 #ba68c8 #ab47bc #9c27b0 #8e24aa #7b1fa2 #6a1b9a #4a148c".split(
                " ",
            ),
            "#ede7f6 #d1c4e9 #b39ddb #9575cd #7e57c2 #673ab7 #5e35b1 #512da8 #4527a0 #311b92".split(
                " ",
            ),
            "#e8eaf6 #c5cae9 #9fa8da #7986cb #5c6bc0 #3f51b5 #3949ab #303f9f #283593 #1a237e".split(
                " ",
            ),
            "#e3f2fd #bbdefb #90caf9 #64b5f6 #42a5f5 #2196f3 #1e88e5 #1976d2 #1565c0 #0d47a1".split(
                " ",
            ),
            "#e1f5fe #b3e5fc #81d4fa #4fc3f7 #29b6f6 #03a9f4 #039be5 #0288d1 #0277bd #01579b".split(
                " ",
            ),
            "#e0f7fa #b2ebf2 #80deea #4dd0e1 #26c6da #00bcd4 #00acc1 #0097a7 #00838f #006064".split(
                " ",
            ),
            "#e0f2f1 #b2dfdb #80cbc4 #4db6ac #26a69a #009688 #00897b #00796b #00695c #004d40".split(
                " ",
            ),
            "#e8f5e9 #c8e6c9 #a5d6a7 #81c784 #66bb6a #4caf50 #43a047 #388e3c #2e7d32 #1b5e20".split(
                " ",
            ),
            "#f1f8e9 #dcedc8 #c5e1a5 #aed581 #9ccc65 #8bc34a #7cb342 #689f38 #558b2f #33691e".split(
                " ",
            ),
            "#f9fbe7 #f0f4c3 #e6ee9c #dce775 #d4e157 #cddc39 #c0ca33 #afb42b #9e9d24 #827717".split(
                " ",
            ),
            "#fffde7 #fff9c4 #fff59d #fff176 #ffee58 #ffeb3b #fdd835 #fbc02d #f9a825 #f57f17".split(
                " ",
            ),
            "#fff8e1 #ffecb3 #ffe082 #ffd54f #ffca28 #ffc107 #ffb300 #ffa000 #ff8f00 #ff6f00".split(
                " ",
            ),
            "#fff3e0 #ffe0b2 #ffcc80 #ffb74d #ffa726 #ff9800 #fb8c00 #f57c00 #ef6c00 #e65100".split(
                " ",
            ),
            "#fbe9e7 #ffccbc #ffab91 #ff8a65 #ff7043 #ff5722 #f4511e #e64a19 #d84315 #bf360c".split(
                " ",
            ),
            "#efebe9 #d7ccc8 #bcaaa4 #a1887f #8d6e63 #795548 #6d4c41 #5d4037 #4e342e #3e2723".split(
                " ",
            ),
            "#fafafa #f5f5f5 #eeeeee #e0e0e0 #bdbdbd #9e9e9e #757575 #616161 #424242 #212121".split(
                " ",
            ),
            "#eceff1 #cfd8dc #b0bec5 #90a4ae #78909c #607d8b #546e7a #455a64 #37474f #263238".split(
                " ",
            ),
        ];
        this._initProps();
        this._initStyle();
        this._render();
        this._hash = "ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push({
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        });
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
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
    _onAlpha(a, b) {
        this._a = b;
        this._ah = this._toHex(this._a);
        this._setColor();
    }
    _onRed(a, b) {
        this._r = b;
        this._rh = this._toHex(this._r);
        this._setColor();
    }
    _onGreen(a, b) {
        this._g = b;
        this._gh = this._toHex(this._g);
        this._setColor();
    }
    _onBlue(a, b) {
        this._b = b;
        this._bh = this._toHex(this._b);
        this._setColor();
    }
    _setColor() {
        var a = this.options.includes("alpha") ? this._a : 255;
        this._bgColor = `rgba(${this._r}, ${this._g}, ${this._b}, ${parseFloat(a / 255).toFixed(3)})`;
        this.value =
            "#" +
            (this.options.includes("alpha") ? this._ah : "") +
            this._rh +
            this._gh +
            this._bh;
        this._render();
    }
    _onTfdChnge(a) {
        this._bgColor = this.value = a.target.value;
        a = this.hexToRgbArray(this.value);
        this._r = a[0];
        this._g = a[1];
        this._b = a[2];
        this._render();
    }
    _onClose() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this.props.open = !1;
        this._render();
    }
    _toHex(a) {
        return ("0" + Number(a).toString(16)).slice(-2).toUpperCase();
    }
    _onSubmit() {
        if (this.onSelect) this.onSelect(this.value);
        this._onClose();
    }
    _onToggle(a) {
        this._title =
            (this._custom = !this._custom) ? "Custom" : "Color palette";
        this._tglTxt = this._custom ? "Presets" : "Custom";
        this._presOpen = !1;
        this._render();
    }
    _goToPreset() {
        this._presOpen = !1;
        this._render();
    }
    _clrTouch(a) {
        this._pi = a;
        this._pc = this._clrs[this._pi];
        this._presOpen = !0;
        this._pii = 5;
        this._bgColor = this.value = this._clrs[this._pi][this._pii];
        a = this.hexToRgbArray(this.value);
        this._r = a[0];
        this._g = a[1];
        this._b = a[2];
        this._render();
    }
    _clrTouch2(a) {
        this._pii = a;
        this._bgColor = this.value = this._clrs[this._pi][this._pii];
        this._render();
    }
    _getRef(a) {
        a && ((this._ref = a), this._fontName && this._setFontName());
    }
    _setFontName() {
        this._ref
            .querySelectorAll("*:not(:empty):not(.material-icons)")
            .forEach(a => (a.style.fontFamily = this._fontName));
    }
/**
 * hexToRgbArray
 * Context: hexToRgbArray(a) {
 * @method hexToRgbArray
 * @public
 */
    hexToRgbArray(a) {
        a = a.replace(/^#/, "");
        const b = parseInt(a.slice(0, 2), 16),
            c = parseInt(a.slice(2, 4), 16);
        a = parseInt(a.slice(4, 6), 16);
        return [b, c, a];
    }
    _render() {
        this._ctl = _R(
            _M.Dialog,
            Object.assign({}, this.props, {
                onClose: this._onClose.bind(this),
                className: "color-picker-" + this._id,
                style: {},
                ref: this._getRef.bind(this),
            }),
            [
                _R(_M.DialogTitle, { key: 0 }, [
                    this._presOpen ?
                        _R(
                            _M.IconButton,
                            {
                                key: 0,
                                onClick:
                                    platform.ios ? null : (
                                        this._goToPreset.bind(this)
                                    ),
                                onTouchEnd:
                                    platform.ios ?
                                        this._goToPreset.bind(this)
                                    :   null,
                            },
                            _R(_M.Icon, {}, "arrow_back"),
                        )
                    :   null,
                    this._title,
                ]),
                this._custom ?
                    _R(
                        "div",
                        {
                            key: 1,
                            style: {
                                height: "350px",
                                width: "280px",
                                textAlign: "center",
                            },
                        },
                        [
                            _R("div", {
                                key: 0,
                                style: {
                                    width: "100%",
                                    height: "120px",
                                    backgroundColor: this._bgColor,
                                },
                            }),
                            _R(_M.TextField, {
                                key: 1,
                                variant: "outlined",
                                color: "secondary",
                                size: "small",
                                style: { margin: "16px 0px" },
                                value: this.value,
                                onChange: this._onTfdChnge.bind(this),
                            }),
                            this.options.includes("alpha") ?
                                _R(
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
                                        _R(_M.Typography, { key: 0 }, "A"),
                                        _R(_M.Slider, {
                                            key: 1,
                                            min: 0,
                                            max: 255,
                                            value: this._a,
                                            color: "secondary",
                                            onChange: this._onAlpha.bind(this),
                                            style: { width: "70%" },
                                        }),
                                        _R(_M.Typography, { key: 2 }, "255"),
                                    ],
                                )
                            :   null,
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
                                    _R(_M.Typography, { key: 0 }, "R"),
                                    _R(_M.Slider, {
                                        key: 1,
                                        min: 0,
                                        max: 255,
                                        value: this._r,
                                        color: "secondary",
                                        onChange: this._onRed.bind(this),
                                        style: { width: "70%" },
                                    }),
                                    _R(_M.Typography, { key: 2 }, "255"),
                                ],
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
                                    _R(_M.Typography, { key: 0 }, "G"),
                                    _R(_M.Slider, {
                                        key: 1,
                                        min: 0,
                                        max: 255,
                                        value: this._g,
                                        color: "secondary",
                                        onChange: this._onGreen.bind(this),
                                        style: { width: "70%" },
                                    }),
                                    _R(_M.Typography, { key: 2 }, "255"),
                                ],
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
                                    _R(_M.Typography, { key: 0 }, "B"),
                                    _R(_M.Slider, {
                                        key: 1,
                                        min: 0,
                                        max: 255,
                                        value: this._b,
                                        color: "secondary",
                                        onChange: this._onBlue.bind(this),
                                        style: { width: "70%" },
                                    }),
                                    _R(_M.Typography, { key: 2 }, "255"),
                                ],
                            ),
                        ],
                    )
                :   _R(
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
                        0 == this._presOpen ?
                            this._presets.map((a, b) =>
                                _R(
                                    "div",
                                    {
                                        key: b,
                                        style: Object.assign({}, this._stl),
                                    },
                                    _R(
                                        "button",
                                        {
                                            style: Object.assign(
                                                {},
                                                this._btl,
                                                { backgroundColor: a },
                                            ),
                                            onClick:
                                                platform.ios ? null : (
                                                    this._clrTouch.bind(this, b)
                                                ),
                                            onTouchEnd:
                                                platform.ios ?
                                                    this._clrTouch.bind(this, b)
                                                :   null,
                                            className:
                                                "color-picker-preset-btn",
                                        },
                                        this._pi == b ?
                                            _R(
                                                _M.Icon,
                                                {
                                                    style: {
                                                        fontSize: "1.8rem",
                                                        color: "white",
                                                    },
                                                },
                                                "check",
                                            )
                                        :   "",
                                    ),
                                ),
                            )
                        :   this._pc.map((a, b) =>
                                _R(
                                    "div",
                                    {
                                        key: b,
                                        style: Object.assign({}, this._stl),
                                    },
                                    _R(
                                        "button",
                                        {
                                            style: Object.assign(
                                                {},
                                                this._btl,
                                                { backgroundColor: a },
                                            ),
                                            onClick:
                                                platform.ios ? null : (
                                                    this._clrTouch2.bind(
                                                        this,
                                                        b,
                                                    )
                                                ),
                                            onTouchEnd:
                                                platform.ios ?
                                                    this._clrTouch2.bind(
                                                        this,
                                                        b,
                                                    )
                                                :   null,
                                            className:
                                                "color-picker-preset-btn",
                                        },
                                        this._pii == b ?
                                            _R(
                                                _M.Icon,
                                                {
                                                    style: {
                                                        fontSize: "1.8rem",
                                                        color: "white",
                                                    },
                                                },
                                                "check",
                                            )
                                        :   "",
                                    ),
                                ),
                            ),
                    ),
                _R(_M.DialogActions, { key: 2 }, [
                    _R(
                        _M.Button,
                        {
                            key: 0,
                            variant: "text",
                            onClick:
                                platform.ios ? null : this._onClose.bind(this),
                            onTouchEnd:
                                platform.ios ? this._onClose.bind(this) : null,
                            className:
                                this.options.includes("keepcase") ?
                                    "btn-keepcase"
                                :   "",
                            style: { color: "#ff9800" },
                        },
                        "Cancel",
                    ),
                    _R(
                        _M.Button,
                        {
                            key: 1,
                            variant: "text",
                            color: "primary",
                            onClick:
                                platform.ios ? null : this._onToggle.bind(this),
                            onTouchEnd:
                                platform.ios ? this._onToggle.bind(this) : null,
                            className:
                                this.options.includes("keepcase") ?
                                    "btn-keepcase"
                                :   "",
                        },
                        this._tglTxt,
                    ),
                    _R(
                        _M.Button,
                        {
                            key: 2,
                            variant: "text",
                            color: "primary",
                            onClick:
                                platform.ios ? null : this._onSubmit.bind(this),
                            onTouchEnd:
                                platform.ios ? this._onSubmit.bind(this) : null,
                            className:
                                this.options.includes("keepcase") ?
                                    "btn-keepcase"
                                :   "",
                        },
                        "Done",
                    ),
                ]),
            ],
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this.props.open ||
                setTimeout(() => {
                    this._div.remove();
                }, 0);
        });
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue() {
        return this.value;
    }
    set fontFile(a) {
        if ("string" == typeof a && a.includes(".")) {
            this._fontFile = a;
            this._fontName = a.split("/").pop().split(".")[0] + this._id;
            var b = document.createElement("style");
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild(b);
            this._setFontName();
        }
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
/**
 * Sets the `fontfile` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontFile(a) {
        this.fontFile = a;
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this.props.open = !1;
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `DatePicker` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {DatePicker} The initialized control.
 */
ui.addDatePicker = function (a, b, c) {
    return new ui.DatePicker(a, b, c);
};
/**
 * `DatePicker` control.
 * @extends ui.Control
 * @classdesc Public UI control for `DatePicker`.
 */
ui.DatePicker = class {
    constructor(a, b = "", c, d) {
        this.options = b.toLowerCase();
        this._shown = d;
        this._format = "YYYY-MM-DD";
        this._dateDlg = null;
        this._callback = c;
        this._el = document.createElement("input");
        this._el.setAttribute("type", "text");
        this._config = {
            type: "date",
            trigger: this._el,
            init: a ? moment(a, moment.DATE) : moment(),
            future:
                a ?
                    moment(a, moment.DATE).add(10, "years")
                :   moment().add(10, "years"),
        };
        this.options.includes("portrait") &&
            (this._config.orientation = "PORTRAIT");
        this._render();
        this._el.addEventListener("onOk", this._onOk.bind(this));
        this._el.addEventListener("onCancel", this._onCancel.bind(this));
        this._shown && this._dateDlg.toggle();
    }
    _render() {
        this._dateDlg = new mdDateTimePicker.default(this._config);
    }
    _onOk() {
        var a = this._dateDlg.time.format(this._format);
        this._callback &&
            setTimeout(() => {
                this._callback(a);
            }, 0);
        this._shown = !1;
    }
    _onCancel() {
        this._shown = !1;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._shown || (this._dateDlg.toggle(), (this._shown = !0));
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        this._shown && (this._dateDlg.toggle(), (this._shown = !1));
    }
/**
 * Sets the `limits` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLimits(a, b) {
        b && (this._config.future = moment(b, moment.DATE));
        a && (this._config.past = moment(a, moment.DATE));
        this._render();
    }
/**
 * Sets the `onselect` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSelect(a) {
        this._callback = a;
    }
/**
 * Sets the `format` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFormat(a) {
        this._format = a;
    }
    set format(a) {
        this._format = a;
    }
/**
 * format
 * Context: get format() {
 * @method format
 * @public
 */
    get format() {
        return this._format;
    }
/**
 * Reports whether the element is currently visible.
 * @returns {boolean}
 */
    isVisible() {
        return this._shown;
    }
};

//===========================================================================================================================================================================

ui.showDatePicker = function (a, b, c) {
    "function" == typeof a ?
        ((c = a), (a = ""), (b = {}))
    :   "function" == typeof b && ((c = b), (b = {}));
    return new ui.DatePickerDialog(a, b, c);
};
/**
 * `DatePickerDialog` control.
 * @extends ui.Control
 * @classdesc Public UI control for `DatePickerDialog`.
 */
ui.DatePickerDialog = class {
    constructor(a, b = {}, c) {
        this.options = b;
        this._format = b.format || "YYYY-MM-DD";
        this._callback = c;
        this._open = !0;
        this._id = _ids++;
        this._el = document.createElement("input");
        this._el.setAttribute("type", "text");
        this._config = {
            type: "date",
            trigger: this._el,
            init: a ? moment(a, moment.DATE) : moment(),
            future:
                b.future ?
                    moment(b.future, moment.DATE)
                :   moment().add(10, "years"),
            past: b.past ? moment(b.past, moment.DATE) : void 0,
            orientation: b.portrait ? "PORTRAIT" : "LANDSCAPE",
        };
        this._dateDlg = new mdDateTimePicker.default(this._config);
        this._el.addEventListener("onOk", this._onOk.bind(this));
        this._el.addEventListener("onCancel", this._onCancel.bind(this));
        this._dateDlg.toggle();
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push({
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        });
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
    }
    _onOk() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        var a = this._dateDlg.time.format(this._format);
        this._callback &&
            setTimeout(() => {
                this._callback(a);
            }, 0);
        this._open = !1;
    }
    _onCancel() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._open = !1;
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        this._open &&
            (ui._removeRoute(this._hash),
            ui._getRoute().includes(this._hash) && history.back(),
            (this._open = !1),
            this._dateDlg.toggle());
    }
};

//===========================================================================================================================================================================

ui.showDateTimePicker = function (a, b, c, d) {
    "function" == typeof a ? ((d = a), (c = b = a = ""))
    : "function" == typeof b ? ((d = b), (c = b = ""))
    : "function" == typeof c && ((d = c), (c = ""));
    return new ui.DateTimePicker(a, b, c, d);
};
/**
 * `DateTimePicker` control.
 * @extends ui.Control
 * @classdesc Public UI control for `DateTimePicker`.
 */
ui.DateTimePicker = class {
    constructor(a = "", b = "00:00:00", c = "YYYY-MM-DD", d) {
        this._objType = "DateTimePicker";
        this._submit = d;
        this._format = c;
        this._value = null;
        this._id = _ids++;
        this._picker = new MaterialDatetimePicker({
            format: this._format,
            default: a ? moment(a + "T" + b) : moment(),
        });
        this._picker.on("submit", this._handleSubmit.bind(this));
        this._picker.on("close", this._handleClose.bind(this));
        this._picker.open();
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push({
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        });
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
    }
/**
 * type
 * Context: get type() {
 * @method type
 * @public
 */
    get type() {
        return this._objType;
    }
    _handleSubmit(a) {
        this._value = a;
    }
    _handleClose() {
        ui._removeRoute(this._hash);
        this._submit &&
            this._value &&
            this._submit(this._value.format(this._format));
        ui._getRoute().includes(this._hash) && history.back();
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        ui._removeRoute(this._hash);
        this._picker.close();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Dialog` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Dialog} The initialized control.
 */
ui.addDialog = function (a, b, c, d, e) {
    return new ui.Dialog(a, b, c, d, e);
};
/**
 * `Dialog` control.
 * @extends ui.Control
 * @classdesc Public UI control for `Dialog`.
 */
ui.Dialog = class {
    constructor(a, b = "", c = [], d = "", e = "20rem") {
        this._props = {};
        this._title = a;
        this._body = b;
        this._actions = c;
        "string" == typeof c && (this._actions = c.split(","));
        this._options = d.toLowerCase();
        this._id = _ids++;
        this._dlgRef = this._ref = null;
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ((this._fontFile = ui._fontFile), (this._fontName = ui._fontName));
        this._styles = {
            titleColor: "#000000",
            contentWidth: isFinite(e) ? `${100 * e}vw` : e,
        };
        this._textProps = ui._initCtlProps(!1);
        this._titleProps = ui._initCtlProps(!1);
        this._actionProps = ui._initCtlProps();
        this._actionContainerProps = ui._initCtlProps(!1);
        this._layout = ui.addLayout(null, "Linear", "Top,Left", 1, 1);
        this._width = e;
        this._initProps();
        this._div = document.createElement("div");
        _popups().appendChild(this._div);
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push({ path: this._hash, view: this, dialog: !0 });
    }
    _initProps() {
        this._props.open = !1;
        this._props["aria-labelledby"] = `ui-dialog-${this._id}-title`;
        this._props["aria-describedby"] = `ui-dialog-${this._id}-description`;
        this._props.fullScreen = this._options.includes("fullscreen");
        this._actionProps.gprops.color = _color(this._options, "primary");
        this._actionProps.gprops.variant = "text";
        this._actionProps.props = this._actions.map(a => ({}));
        this._actionProps.styles = this._actions.map(a => ({}));
    }
    _initStyle() {}
    _onAction(a, b) {
        this._action && this._action(a, b);
        this._onClose();
    }
    _onClose(a) {
        this._options.includes("nocancel") ||
            (ui._removeRoute(this._hash),
            ui._getRoute().includes(this._hash) && history.back(),
            (this._props.open = !1),
            this._render());
    }
    _getDlgRef(a) {
        a && ((this._dlgRef = a), this._fontName && this._setFontName());
    }
    _setFontName() {
        this._dlgRef
            .querySelectorAll("*:not(:empty):not(.material-icons)")
            .forEach(a => (a.style.fontFamily = this._fontName));
    }
    _render() {
        this._ctl = _R(
            _M.Dialog,
            Object.assign({}, this._props, {
                onClose: this._onClose.bind(this),
                className: "uiDialog-" + this._id,
                ref: this._getDlgRef.bind(this),
            }),
            [
                this._title &&
                    _R(
                        _M.DialogTitle,
                        { key: 0 },
                        _R(
                            "span",
                            Object.assign({}, this._titleProps.gprops, {
                                style: Object.assign(
                                    {},
                                    this._titleProps.gstyles,
                                ),
                            }),
                            this._title,
                        ),
                    ),
                _R(
                    _M.DialogContent,
                    {
                        key: 1,
                        style: {
                            width: this._styles.contentWidth,
                            padding: this._body ? "8px 24px" : "0px 24px",
                        },
                        ref: a => {
                            a && a.appendChild(this._layout._div);
                        },
                    },
                    this._body ?
                        _R(
                            _M.DialogContentText,
                            Object.assign({}, this._textProps.gprops, {
                                style: Object.assign(
                                    {},
                                    this._textProps.gstyles,
                                ),
                            }),
                            this._body,
                        )
                    :   null,
                ),
                _R(
                    _M.DialogActions,
                    {
                        key: 2,
                        style: Object.assign(
                            {},
                            this._actionContainerProps.gstyles,
                        ),
                    },
                    [
                        this._actions.map((a, b) => {
                            this._actionProps.props[b] ||
                                ((this._actionProps.props[b] = {}),
                                (this._actionProps.styles[b] = {}));
                            return _R(
                                _M.Button,
                                Object.assign(
                                    {},
                                    {
                                        key: b,
                                        onClick:
                                            platform.ios ? null : (
                                                this._onAction.bind(this, a, b)
                                            ),
                                        onTouchEnd:
                                            platform.ios ?
                                                this._onAction.bind(this, a, b)
                                            :   null,
                                        className:
                                            this._options.includes("keepcase") ?
                                                "btn-keepcase"
                                            :   "",
                                    },
                                    this._actionProps.gprops,
                                    this._actionProps.props[b],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._actionProps.gstyles,
                                            this._actionProps.styles[b],
                                        ),
                                    },
                                ),
                                a,
                            );
                        }),
                    ],
                ),
            ],
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._props.open || _el("root").setAttribute("aria-hidden", !1);
            !this._props.open && this._close ?
                this._close()
            :   this._props.open && this._open && this._open();
        });
    }
/**
 * Returns the current value of `layout`.
 * @returns {any} Current value of `layout`.
 */
    getLayout() {
        return this._layout;
    }
/**
 * layout
 * Context: get layout() {
 * @method layout
 * @public
 */
    get layout() {
        return this._layout;
    }
/**
 * Sets the `onaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnAction(a) {
        this._action = a;
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._close = a;
    }
/**
 * Sets the `onopen` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnOpen(a) {
        this._open = a;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this._body = a;
        this._render();
    }
    set text(a) {
        this._body = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._body;
    }
    set textColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
                ("textprimary" == a ?
                    (a = "textPrimary")
                :   "textsecondary" == a && (a = "textSecondary"),
                (this._textProps.gprops.color = a),
                delete this._textProps.gstyles.color)
            :   (delete this._textProps.gprops.color,
                (this._textProps.gstyles.color = a)))
        :   (delete this._textProps.gprops.color,
            delete this._textProps.gstyles.color);
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set textSize(a) {
        a ?
            (this._textProps.gstyles.fontSize = a)
        :   delete this._textProps.gstyles.fontSize;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._textProps.gstyles.fontWeight = _weight(a)))
        :   delete this._textProps.gstyles.fontWeight;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textProps.gstyles.fontWeight;
    }
/**
 * Sets the `titletext` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleText(a) {
        this._title = a;
        this._render();
    }
    set titleText(a) {
        this._title = a;
        this._render();
    }
/**
 * titleText
 * Context: get titleText() {
 * @method titleText
 * @public
 */
    get titleText() {
        return this._title;
    }
    set title(a) {
        this._title = a;
        this._render();
    }
/**
 * title
 * Context: get title() {
 * @method title
 * @public
 */
    get title() {
        return this._title;
    }
    set titleColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            (this._titleProps.gprops.color = a),
            delete this._titleProps.gstyles.color)
        :   (delete this._titleProps.gprops.color,
            (this._titleProps.gstyles.color = a));
        this._titleColor = a;
        this._render();
    }
/**
 * titleColor
 * Context: get titleColor() {
 * @method titleColor
 * @public
 */
    get titleColor() {
        return this._titleColor;
    }
/**
 * Sets the `titlecolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleColor(a) {
        this.titleColor = a;
    }
    set titleSize(a) {
        a ?
            (this._titleProps.gstyles.fontSize = a)
        :   delete this._titleProps.gstyles.fontSize;
        this._render();
    }
/**
 * titleSize
 * Context: get titleSize() {
 * @method titleSize
 * @public
 */
    get titleSize() {
        return this._titleProps.gstyles.fontSize;
    }
    set titleWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._titleProps.gstyles.fontWeight = _weight(a)))
        :   delete this._titleProps.gstyles.fontWeight;
        this._titleWeight = a;
        this._render();
    }
/**
 * titleWeight
 * Context: get titleWeight() {
 * @method titleWeight
 * @public
 */
    get titleWeight() {
        return this._titleWeight;
    }
/**
 * addAction
 * Context: addAction(a, b) {
 * @method addAction
 * @public
 */
    addAction(a, b) {
        "number" == typeof b ?
            this._actions.splice(b, 0, a)
        :   ((b = this._actions.length), this._actions.push(a));
        this._actionProps.props.splice(b, 0, {});
        this._actionProps.styles.splice(b, 0, {});
        this._render();
    }
    set actionColor(a) {
        a ?
            ((a = a.toLowerCase()),
            "default,primary,secondary".includes(a) ?
                ((this._actionProps.gprops.color = a),
                delete this._actionProps.gstyles.color)
            :   (delete this._actionProps.gprops.color,
                (this._actionProps.gstyles.color = a)))
        :   (delete this._actionProps.gprops.color,
            delete this._actionProps.gstyles.color);
        this._actionColor = a;
        this._render();
    }
/**
 * actionColor
 * Context: get actionColor() {
 * @method actionColor
 * @public
 */
    get actionColor() {
        return this._actionColor;
    }
/**
 * Sets the `actioncolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._actions.indexOf(a));
        this.setActionColorByIndex(c, b);
    }
/**
 * Sets the `actioncolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            "default,primary,secondary".includes(b) ?
                ((this._actionProps.props[a].color = b),
                delete this._actionProps.styles[a].color)
            :   (delete this._actionProps.props[a].color,
                (this._actionProps.styles[a].color = b)))
        :   (delete this._actionProps.props[a].color,
            delete this._actionProps.styles[a].color);
        this._render();
    }
    set actionSize(a) {
        a ?
            (this._actionProps.gstyles.fontSize = a)
        :   delete this._actionProps.gstyles.fontSize;
        this._render();
    }
/**
 * actionSize
 * Context: get actionSize() {
 * @method actionSize
 * @public
 */
    get actionSize() {
        return this._actionProps.gstyles.fontSize;
    }
/**
 * Sets the `actionsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._actions.indexOf(a));
        this.setActionSizeByIndex(c, b);
    }
/**
 * Sets the `actionsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionSizeByIndex(a, b) {
        b ?
            (this._actionProps.styles[a].fontSize = b)
        :   delete this._actionProps.styles[a].fontSize;
        this._render();
    }
    set actionWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._actionProps.gstyles.fontWeight = _weight(a)))
        :   delete this._actionProps.gstyles.fontWeight;
        this._actionWeight = a;
        this._render();
    }
/**
 * actionWeight
 * Context: get actionWeight() {
 * @method actionWeight
 * @public
 */
    get actionWeight() {
        return this._actionWeight;
    }
/**
 * Sets the `actionweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._actions.indexOf(a));
        this.setActionWeightByIndex(c, b);
    }
/**
 * Sets the `actionweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionWeightByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._actionProps.styles[a].fontWeight = _weight(b)))
        :   delete this._actionProps.styles[a].fontWeight;
        this._render();
    }
    set justifyActions(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._actionContainerProps.gstyles.justifyContent = a))
        :   delete this._actionContainerProps.gstyles.justifyContent;
        this._actionAlignment = a;
        this._render();
    }
/**
 * justifyActions
 * Context: get justifyActions() {
 * @method justifyActions
 * @public
 */
    get justifyActions() {
        return this._actionAlignment;
    }
/**
 * Sets the `enabledaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledAction(a, b) {
        let c = a;
        "string" == typeof a && (c = this._actions.indexOf(a));
        this.setEnabledActionByIndex(c, b);
    }
/**
 * Sets the `enabledactionbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledActionByIndex(a, b) {
        this._actionProps.props[a].disabled = !b;
        this._render();
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._props.open = !0;
        this._render();
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._props.open = !1;
        this._render();
    }
    set fontFile(a) {
        if ("string" == typeof a && a.includes(".")) {
            this._fontFile = a;
            this._fontName = a.split("/").pop().split(".")[0] + this._id;
            var b = document.createElement("style");
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild(b);
            this._setFontName();
        }
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
/**
 * Sets the `fontfile` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontFile(a) {
        this.fontFile = a;
    }
    set width(a) {
        this._width = a;
        this._styles.contentWidth = isFinite(a) ? `${100 * a}vw` : a;
        this._render();
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Divider` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Divider} The initialized control.
 */
ui.addDivider = function (a, b, c) {
    return new ui.Divider(a, b, c);
};
ui.Divider = class extends ui.Control {
    constructor(a, b, c) {
        super(a, b || 1, "1px", c, "Divider");
        this._div.style.margin = "16px 0px";
        this._options.includes("inset") ?
            ((this._style.width = "80%"), (this._style.marginLeft = "10%"))
        :   (this._style.width = "100%");
        this._render();
    }
    _render() {
        this._ctl = _R(
            _M.Divider,
            { style: Object.assign({}, this._style) },
            null,
        );
        ReactDOM.render(this._ctl, this._div);
    }
    set color(a) {
        this._div.style.backgroundColor = a;
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._div.style.backgroundColor;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Drawer` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Drawer} The initialized control.
 */
ui.addDrawer = function (a, b, c) {
    return new ui.Drawer(a, b, c);
};
/**
 * `Drawer` control.
 * @extends ui.Control
 * @classdesc Public UI control for `Drawer`.
 */
ui.Drawer = class {
    constructor(a, b = "", c) {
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
        this._div = document.createElement("div");
        _drawer().appendChild(this._div);
        this.data = {};
        this._lay = a;
        this._initProps();
        "left" == this._props.anchor || "right" == this._props.anchor ?
            ((a =
                c ? c
                : "desktop" == platform.type ? 0.2
                : 0.7),
            (a = 100 * a + "vw"),
            (c = "100vh"))
        :   ((a = "100vw"),
            (c =
                c ? c
                : "desktop" == platform.type ? 0.3
                : 0.7),
            (c = 100 * c + "vh"));
        this._style = { width: a, height: c, boxSizing: "border-box" };
        this._render();
        this._hash = "#ui-drawer-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push({ path: this._hash, view: this, dialog: !0 });
    }
    _initProps() {
        this._props.anchor = this._getAnchor();
    }
    _getAnchor() {
        return (
            this._options.includes("right") ? "right"
            : this._options.includes("top") ? "top"
            : this._options.includes("bottom") ? "bottom"
            : "left"
        );
    }
    _render() {
        this._ctl = _R(
            _M.SwipeableDrawer,
            Object.assign({}, this._props, {
                onOpen: a => {
                    (a &&
                        "keydown" === a.type &&
                        ("Tab" === a.key || "Shift" === a.key)) ||
                        this._disabled ||
                        ((this._props.open = !0),
                        this._render(),
                        setTimeout(() => {
                            ui._appendRoute(this._hash);
                        }, 50));
                },
                onClose: (a, b) => {
                    console.log(b);
                    ui._getRoute().includes(this._hash) && history.back();
                    this._props.open = !1;
                    this._render();
                },
                style: { boxSizing: "border-box" },
                PaperProps: {
                    style: { boxSizing: "border-box", overflow: "hidden" },
                },
            }),
            _R(
                "div",
                {
                    ref: a => {
                        a && this._lay && a.appendChild(this._lay._div);
                    },
                    style: Object.assign({}, this._style, {
                        overflow: "hidden",
                    }),
                },
                "",
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._props.open && this._onOpen ?
                this._onOpen()
            :   !this._props.open && this._onClose && this._onClose();
        });
    }
/**
 * addLayout
 * Context: addLayout(a) {
 * @method addLayout
 * @public
 */
    addLayout(a) {
        this._lay = a;
    }
/**
 * disableSwipeToOpen
 * Context: disableSwipeToOpen(a) {
 * @method disableSwipeToOpen
 * @public
 */
    disableSwipeToOpen(a) {
        this._props.disableSwipeToOpen = a;
        this._render();
    }
/**
 * disableBackdropTransition
 * Context: disableBackdropTransition(a) {
 * @method disableBackdropTransition
 * @public
 */
    disableBackdropTransition(a) {
        this._props.disableBackdropTransition = a;
        this._render();
    }
/**
 * disableDiscovery
 * Context: disableDiscovery(a) {
 * @method disableDiscovery
 * @public
 */
    disableDiscovery(a) {
        this._props.disableDiscovery = a;
        this._render();
    }
/**
 * Sets the `onopen` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnOpen(a) {
        this._onOpen = a;
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._onClose = a;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show(a) {
        this._disabled ||
            ((this._props.open = !0),
            a && (this._props.anchor = a.toLowerCase()),
            this._render(),
            setTimeout(() => {
                ui._appendRoute(this._hash);
            }, 50));
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        ui._getRoute().includes(this._hash) && history.back();
        this._props.open = !1;
        this._render();
    }
    set disabled(a) {
        this._disabled = a;
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._disabled;
    }
    set width(a) {
        this._width = a;
        let b = "100vh";
        "left" == this._props.anchor || "right" == this._props.anchor ?
            "number" == typeof a && (a = 100 * a + "vw")
        :   ("number" == typeof a && (b = 100 * a + "vh"), (a = "100vw"));
        this._style.width = a;
        this._style.height = b;
        this._render();
    }
/**
 * width
 * Context: get width() {
 * @method width
 * @public
 */
    get width() {
        return this._width;
    }
    set anchor(a = "") {
        this._props.anchor = a.toLowerCase();
    }
/**
 * anchor
 * Context: get anchor() {
 * @method anchor
 * @public
 */
    get anchor() {
        return this._props.anchor;
    }
    set swipeAreaWidth(a) {
        this._props.swipeAreaWidth = a;
        this._render();
    }
/**
 * swipeAreaWidth
 * Context: get swipeAreaWidth() {
 * @method swipeAreaWidth
 * @public
 */
    get swipeAreaWidth() {
        return this._props.swipeAreaWidth;
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Dropdown` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Dropdown} The initialized control.
 */
ui.addDropdown = function (a, b, c, d, e) {
    return new ui.Dropdown(a, b, c, d, e);
};
ui.Dropdown = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Dropdown");
        this._list = [];
        this._formatList(b);
        this._value = this._list[0][0];
        this._open = !1;
        this._selectedIndex = 0;
        this._anchorRef = React.createRef(null);
        this._label = null;
        this._urls = [];
        this._btnProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._paperProps = ui._initCtlProps(!1);
        this._initProps();
        this._render();
        this._hash = "#ui-menus-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routesObj.push({ path: this._hash, view: this, dialog: !0 });
    }
    _initProps() {
        this._props.variant = _variant(this._options);
        this._props.color = _color(this._options);
        this._props.size = _size(this._options);
        this._props.orientation =
            this._options.includes("vertical") ? "vertical" : "horizontal";
        this._props.disableElevation =
            (
                this._options.includes("disableelevation") ||
                this._options.includes("noelevation")
            ) ?
                !0
            :   !1;
        this._options.includes("keepcase") && (this._cls += " btn-keepcase");
        this._props.disabled = !1;
        this._props["aria-label"] = "split button";
        this._btnProps.props[0] = {};
        this._btnProps.props[1] = { size: "small" };
        this._btnProps.styles[0] = {};
        this._btnProps.styles[1] = {};
        this._list.forEach((a, b) => {
            this._itemProps.props[b] = {};
            this._itemProps.styles[b] = {};
            this._iconProps.props[b] = {};
            this._iconProps.styles[b] = {};
        });
        this._iconProps.gprops.color = "action";
    }
    _formatList(a) {
        this._list =
            "string" == typeof a ?
                a.split(",").map(b => b.split(":").map(c => c.trim()))
            : "object" == typeof a ?
                a.map(b =>
                    "string" == typeof b ? b.split(":").map(c => c.trim()) : b,
                )
            :   [];
    }
    _onMenuClick(a, b) {
        a != this._selectedIndex &&
            this._change &&
            this._change(this._list[a][0], a, this._list[a][1]);
        this._selectedIndex = a;
        this._value = this._list[a][0];
        this._touch &&
            this._touch(
                this._list[a][0],
                a,
                this._list[a][1],
                this._getEventObject(b, null, null, "touch"),
            );
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._open = !1;
        this._render();
        this._close && this._close();
    }
    _onToggle() {
        this._open = !this._open;
        this._open ||
            (ui._removeRoute(this._hash),
            ui._getRoute().includes(this._hash) && history.back());
        this._render();
    }
    _onClose(a) {
        (a &&
            this._anchorRef.current &&
            this._anchorRef.current.contains(a.target)) ||
            ((this._open = !1),
            ui._removeRoute(this._hash),
            ui._getRoute().includes(this._hash) && history.back(),
            this._render(),
            this._close && this._close());
    }
    _render() {
        this._ctl = _R("div", { className: "uiDropdown-container" }, [
            _R(
                _M.ButtonGroup,
                Object.assign({}, { key: 1 }, this._props, {
                    style: Object.assign({}, this._style),
                    onContextMenu: this._onContextMenu.bind(this),
                    ref: a => {
                        a && (this._ctrlEl = a);
                    },
                }),
                [
                    _R(
                        _M.Button,
                        Object.assign(
                            {},
                            { key: 1, className: this._cls },
                            this._btnProps.gprops,
                            this._btnProps.props[0],
                            {
                                style: Object.assign(
                                    {},
                                    { flexGrow: 1 },
                                    this._btnProps.gstyles,
                                    this._btnProps.styles[0],
                                ),
                            },
                        ),
                        this._label || this._value,
                    ),
                    _R(
                        _M.Button,
                        Object.assign(
                            {},
                            {
                                key: 2,
                                "area-controls":
                                    this._open ?
                                        "split-button-menu-" + this._id
                                    :   void 0,
                                "aria-expanded": this._open ? "true" : void 0,
                                "aria-label": "select option",
                                "aria-haspopup": "menu",
                                onClick:
                                    platform.ios ? null : (
                                        this._onToggle.bind(this)
                                    ),
                                onTouchEnd:
                                    platform.ios ?
                                        this._onToggle.bind(this)
                                    :   null,
                                ref: this._anchorRef,
                            },
                            this._btnProps.gprops,
                            this._btnProps.props[1],
                            {
                                style: Object.assign(
                                    {},
                                    { flex: "none" },
                                    this._btnProps.gstyles,
                                    this._btnProps.styles[1],
                                ),
                            },
                        ),
                        _R(_M.Icon, {}, this._icon || "arrow_drop_down"),
                    ),
                ],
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
                ({ TransitionProps: a, placement: b }) =>
                    _R(
                        _M.Grow,
                        Object.assign({}, a, {
                            style: {
                                transformOrigin:
                                    "bottom" === b ? "center top" : (
                                        "center bottom"
                                    ),
                            },
                        }),
                        _R(
                            _M.Paper,
                            Object.assign({}, this._paperProps.gprops, {
                                style: Object.assign(
                                    {},
                                    this._paperProps.gstyles,
                                ),
                            }),
                            _R(
                                _M.ClickAwayListener,
                                { onClickAway: this._onClose.bind(this) },
                                _R(
                                    _M.MenuList,
                                    {
                                        id: "split-button-menu-" + this._id,
                                        className: "uiDropdown-menu",
                                    },
                                    this._list.map((c, d) =>
                                        _R(
                                            _M.MenuItem,
                                            Object.assign(
                                                {},
                                                {
                                                    key: d,
                                                    selected:
                                                        d ==
                                                        this._selectedIndex,
                                                    onClick:
                                                        platform.ios ? null : (
                                                            this._onMenuClick.bind(
                                                                this,
                                                                d,
                                                            )
                                                        ),
                                                    onTouchEnd:
                                                        platform.ios ?
                                                            this._onMenuClick.bind(
                                                                this,
                                                                d,
                                                            )
                                                        :   null,
                                                },
                                                this._itemProps.gprops,
                                                this._itemProps.props[d],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._itemProps.gstyles,
                                                        this._itemProps.styles[
                                                            d
                                                        ],
                                                    ),
                                                },
                                            ),
                                            [
                                                c[1] &&
                                                    _R(
                                                        _M.Icon,
                                                        Object.assign(
                                                            {},
                                                            { key: 0 },
                                                            this._iconProps
                                                                .gprops,
                                                            this._iconProps
                                                                .props[d],
                                                            {
                                                                style: Object.assign(
                                                                    {},
                                                                    this
                                                                        ._iconProps
                                                                        .gstyles,
                                                                    this
                                                                        ._iconProps
                                                                        .styles[
                                                                        d
                                                                    ],
                                                                ),
                                                            },
                                                        ),
                                                        c[1],
                                                    ),
                                                c[0],
                                            ],
                                        ),
                                    ),
                                ),
                            ),
                        ),
                    ),
            ),
        ]);
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
            !0 === this._open &&
                (this._onOpen && this._onOpen(),
                setTimeout(() => {
                    ui._appendRoute(this._hash);
                }, 50));
        });
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
/**
 * Sets the `onopen` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnOpen(a) {
        this._onOpen = a;
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._close = a;
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this.list = a;
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._list;
    }
    set list(a) {
        this._formatList(a);
        if (this._list.length > this._itemProps.props.length)
            for (a = this._itemProps.props.length; a < this._list.length; a++)
                ((this._itemProps.props[a] = {}),
                    (this._itemProps.styles[a] = {}),
                    (this._iconProps.props[a] = {}),
                    (this._iconProps.styles[a] = {}));
        else
            (this._itemProps.props.splice(this._list.length),
                this._itemProps.styles.splice(this._list.length),
                this._iconProps.props.splice(this._list.length),
                this._iconProps.styles.splice(this._list.length));
        let b, c;
        this._value =
            (
                null !=
                (c =
                    null == (b = this._list.find(d => d[0] == this._value)) ?
                        void 0
                    :   b[0])
            ) ?
                c
            :   this._list[0][0];
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        "number" == typeof b && ((c = b), (b = null));
        "number" == typeof c ?
            this._list.splice(c, 0, [a])
        :   ((c = this._list.length), this._list.push([a]));
        b && (this._list[c][1] = b);
        this._itemProps.props.splice(c, 0, {});
        this._itemProps.styles.splice(c, 0, {});
        this._iconProps.props.splice(c, 0, {});
        this._iconProps.styles.splice(c, 0, {});
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        this.removeItem(a);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._itemProps.props.splice(a, 1);
        this._itemProps.styles.splice(a, 1);
        this._iconProps.props.splice(a, 1);
        this._iconProps.styles.splice(a, 1);
        this._render();
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        const a = [...this._list[0]];
        this.removeItemByIndex(0);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._list.length - 1,
            b = [...this._list[a]];
        this.removeItemByIndex(a);
        return b;
    }
/**
 * Sets the `item` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItem(a, b, c) {
        let d = a;
        "string" == typeof a && (d = this._list.findIndex(e => e[0] == a));
        this.setItemByIndex(d, b, c);
    }
/**
 * Sets the `itembyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemByIndex(a, b, c) {
        if ("string" == typeof a) {
            const d = a;
            a = b;
            b = d;
        }
        this._list[a][0] = b;
        c && (this._list[a][1] = c);
        this._render();
    }
/**
 * Returns the current value of `itembyindex`.
 * @returns {any} Current value of `itembyindex`.
 */
    getItemByIndex(a) {
        return this._list[a][0];
    }
    set value(a) {
        "number" == typeof a ?
            ((this._value = this._list[val][0]), (this._selectedIndex = a))
        :   ((this._value = a),
            (this._selectedIndex = this._list.findIndex(b => b[0] == a)));
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._value;
    }
/**
 * Sets the `value` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValue(a) {
        this.value = a;
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue() {
        return this.value;
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
            this.setEnabledByIndex(c, b);
            this._render();
        }
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._itemProps.props[a].disabled = !b;
        this._render();
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        return this.getEnabledByIndex(b);
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return !this._itemProps.props[a].disabled;
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        this.setEnabled(a, b);
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        return this.getEnabled(a);
    }
    set variant(a) {
        this._props.variant = a ? a.toLowerCase() : "";
        this._paperProps.gprops.variant =
            "outlined" == this._props.variant ? "outlined" : null;
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this.variant = a;
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this.variant;
    }
    set size(a) {
        this._props.size = a ? a.toLowerCase() : "medium";
        this._render();
    }
/**
 * size
 * Context: get size() {
 * @method size
 * @public
 */
    get size() {
        return this._props.size;
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this.size = a;
    }
    set sizeVariant(a) {
        this.size = a;
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this.size;
    }
    set color(a) {
        a = a ? a.toLowerCase() : "default";
        "default,primary,secondary".includes(a) ?
            ((this._props.color = a),
            delete this._btnProps.gstyles.backgroundColor)
        :   (delete this._props.color,
            (this._btnProps.gstyles.backgroundColor = a));
        delete this._btnProps.styles[0].backgroundColor;
        delete this._btnProps.styles[1].backgroundColor;
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
    set orientation(a) {
        this._props.orientation = a ? a.toLowerCase() : "";
        this._render();
    }
/**
 * orientation
 * Context: get orientation() {
 * @method orientation
 * @public
 */
    get orientation() {
        return this._props.orientation;
    }
/**
 * Sets the `orientation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOrientation(a) {
        this.orientation = a;
    }
    set label(a) {
        this._label = a;
        this._render();
    }
/**
 * label
 * Context: get label() {
 * @method label
 * @public
 */
    get label() {
        return this._label;
    }
/**
 * Sets the `label` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLabel(a) {
        this.label = a;
    }
    set textColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._btnProps.gstyles.color = _cssColor(a, a)))
        :   delete this._btnProps.gstyles.color;
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set textSize(a) {
        a ?
            (this._btnProps.styles[0].fontSize = a)
        :   delete this._btnProps.styles[0].fontSize;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._btnProps.styles[0].fontSize;
    }
    set textWeight(a) {
        a ?
            (this._btnProps.styles[0].fontWeight = _weight(a))
        :   delete this._btnProps.styles[0].fontWeight;
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set icon(a) {
        this._icon = a.toLowerCase();
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._icon || "arrow_drop_down";
    }
    set iconSize(a) {
        a ?
            (this._btnProps.styles[1].fontSize = a)
        :   delete this._btnProps.styles[1].fontSize;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._btnProps.styles[1].fontSize;
    }
    set iconColor(a) {
        a = a ? a.toLowerCase() : "default";
        this._btnProps.styles[1].color = _cssColor(a, a);
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
    set iconPadding(a) {
        this._btnProps.styles[1].padding = a;
        this._render();
    }
/**
 * iconPadding
 * Context: get iconPadding() {
 * @method iconPadding
 * @public
 */
    get iconPadding() {
        return this._btnProps.styles[1].padding;
    }
    set buttonGap(a) {
        a ?
            (this._btnProps.styles[0].marginRight = a)
        :   delete this._btnProps.styles[0].marginRight;
        this._render();
    }
/**
 * buttonGap
 * Context: get buttonGap() {
 * @method buttonGap
 * @public
 */
    get buttonGap() {
        return this._btnProps.styles[0].marginRight;
    }
/**
 * Sets the `iconpadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconPadding(a, b, c, d, e = "px") {
        this._btnProps.styles[1].padding = `${a}${e} ${b}${e} ${c}${e} ${d}${e}`;
        this._render();
    }
    set menuTextColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._itemProps.gstyles.color = _cssColor(a, a)))
        :   delete this._itemProps.gstyles.color;
        this._menuTextColor = a;
        this._render();
    }
/**
 * menuTextColor
 * Context: get menuTextColor() {
 * @method menuTextColor
 * @public
 */
    get menuTextColor() {
        return this._itemProps.gstyles.color;
    }
/**
 * Sets the `menutextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setMenuTextColorByIndex(c, b);
    }
/**
 * Sets the `menutextcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuTextColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._itemProps.styles[a].color = _cssColor(b, b)))
        :   delete this._itemProps.styles[a].color;
        this._render();
    }
    set menuTextWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._itemProps.gstyles.fontWeight = _weight(a)))
        :   delete this._itemProps.gstyles.fontWeight;
        this._menuTextWeight = a;
        this._render();
    }
/**
 * menuTextWeight
 * Context: get menuTextWeight() {
 * @method menuTextWeight
 * @public
 */
    get menuTextWeight() {
        return this._menuTextWeight;
    }
/**
 * Sets the `menutextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setMenuTextWeightByIndex(c, b);
    }
/**
 * Sets the `menutextweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuTextWeightByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._itemProps.styles[a].fontWeight = _weight(b)))
        :   delete this._itemProps.styles[a].fontWeight;
        this._render();
    }
    set menuTextSize(a) {
        a ?
            (this._itemProps.gstyles.fontSize = a)
        :   delete this._itemProps.gstyles.fontSize;
        this._render();
    }
/**
 * menuTextSize
 * Context: get menuTextSize() {
 * @method menuTextSize
 * @public
 */
    get menuTextSize() {
        return this._itemProps.gstyles.fontSize;
    }
/**
 * Sets the `menutextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setMenuTextSizeByIndex(c, b);
    }
/**
 * Sets the `menutextsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuTextSizeByIndex(a, b) {
        b ?
            (this._itemProps.styles[a].fontSize = b)
        :   delete this._itemProps.styles[a].fontSize;
        this._render();
    }
    set itemColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._itemProps.gstyles.backgroundColor = _cssColor(a, a)))
        :   delete this._itemProps.gstyles.backgroundColor;
        this._itemColor = a;
        this._render();
    }
/**
 * itemColor
 * Context: get itemColor() {
 * @method itemColor
 * @public
 */
    get itemColor() {
        return this._itemColor;
    }
/**
 * Sets the `itemcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setItemColorByIndex(c, b);
    }
/**
 * Sets the `itemcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._itemProps.styles[a].backgroundColor = _cssColor(b, b)))
        :   delete this._itemProps.styles[a].backgroundColor;
        this._render();
    }
/**
 * Sets the `menuicon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuIcon(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setMenuIconByIndex(c, b);
    }
/**
 * Sets the `menuiconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuIconByIndex(a, b) {
        this._list[a][1] = b;
        this._render();
    }
    set menuIconColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._iconProps.gstyles.color = _cssColor(a, a)))
        :   delete this._iconProps.gstyles.color;
        this._menuIconColor = a;
        this._render();
    }
/**
 * menuIconColor
 * Context: get menuIconColor() {
 * @method menuIconColor
 * @public
 */
    get menuIconColor() {
        return this._menuIconColor;
    }
/**
 * Sets the `menuiconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setMenuIconColorByIndex(c, b);
    }
/**
 * Sets the `menuiconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuIconColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._iconProps.styles[a].color = _cssColor(b, b)))
        :   delete this._iconProps.styles[a].color;
        this._render();
    }
    set menuIconSize(a) {
        a ?
            (this._iconProps.gstyles.fontSize = a)
        :   delete this._iconProps.gstyles.fontSize;
        this._render();
    }
/**
 * menuIconSize
 * Context: get menuIconSize() {
 * @method menuIconSize
 * @public
 */
    get menuIconSize() {
        return this._iconProps.gstyles.fontSize;
    }
/**
 * Sets the `menuiconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setMenuIconSizeByIndex(c, b);
    }
/**
 * Sets the `menuiconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMenuIconSizeByIndex(a, b) {
        b ?
            (this._iconProps.styles[a].fontSize = b)
        :   delete this._iconProps.styles[a].fontSize;
        this._render();
    }
    set backColor(a) {
        this.color = a;
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this.color;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._btnProps.styles[0].backgroundColor = "";
        this._btnProps.styles[0].backgroundImage = "url('" + a + "')";
        this._btnProps.styles[0].backgroundSize = "cover";
        this._btnProps.styles[0].backgroundPosition = "center";
        this._btnProps.styles[0].backgroundRepeat = "no-repeat";
        this._render();
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._btnProps.styles[0].borderTopLeftRadius = this._cornerRad.tl;
        this._btnProps.styles[0].borderBottomLeftRadius = this._cornerRad.bl;
        this._btnProps.styles[1].borderTopRightRadius = this._cornerRad.tr;
        this._btnProps.styles[1].borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
    set fontFile(a) {
        if ("string" == typeof a && a.includes(".")) {
            this._fontFile = a;
            var b = a.split("/")[a.split("/").length - 1],
                c = b.substr(0, b.lastIndexOf(".")) + "-" + this._id;
            a =
                "@font-face {font-family: '" +
                c +
                "'; src: url('" +
                a +
                "'); }";
            b = document.createElement("style");
            b.innerText = a;
            document.head.appendChild(b);
            this._div
                .querySelectorAll("*:not(:empty):not(.material-icons)")
                .forEach(d => (d.style.fontFamily = c));
        }
    }
/**
 * Sets the `border` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorder(a, b, c, d, e, f = "solid") {
        f = f.toLowerCase();
        const g = this._div.querySelector(".MuiButtonGroup-root");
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
    set border(a) {
        this._border.width = a;
        this._div.querySelector(".MuiButtonGroup-root").style.borderWidth =
            a + "px";
        this._border.style || (this.borderStyle = "solid");
    }
    set borderColor(a) {
        this._border.color = a;
        this._div.querySelector(".MuiButtonGroup-root").style.borderColor = a;
    }
    set borderStyle(a = "solid") {
        this._border.style = a.toLowerCase();
        this._div.querySelector(".MuiButtonGroup-root").style.borderStyle =
            this._border.style;
    }
/**
 * Sets the `urls` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setUrls(a) {
        a.map((b, c) => {
            this.setUrlByIndex(c, b);
        });
    }
/**
 * Returns the current value of `urls`.
 * @returns {any} Current value of `urls`.
 */
    getUrls() {
        return this._urls;
    }
/**
 * urls
 * Context: get urls() {
 * @method urls
 * @public
 */
    get urls() {
        return this._urls;
    }
/**
 * Sets the `url` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setUrl(a, b, c) {
        let d = a;
        "string" == typeof a && (d = this._list.findIndex(e => e[0] == a));
        this.setUrlByIndex(d, b, c);
    }
/**
 * Sets the `urlbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setUrlByIndex(a, b, c) {
        this._itemProps.props[a].component = "a";
        this._itemProps.props[a].href = b;
        this._itemProps.props[a].target = c ? "_blank" : null;
        this._urls[a] = b;
        this._render();
    }
/**
 * Returns the current value of `urlbyindex`.
 * @returns {any} Current value of `urlbyindex`.
 */
    geturlByIndex(a) {
        return this._itemProps.props[a].href;
    }
/**
 * toggleMenu
 * Context: toggleMenu() {
 * @method toggleMenu
 * @public
 */
    toggleMenu() {
        this._onToggle();
    }
/**
 * showMenu
 * Context: showMenu() {
 * @method showMenu
 * @public
 */
    showMenu() {
        this._open = !0;
        this._render();
    }
/**
 * hideMenu
 * Context: hideMenu() {
 * @method hideMenu
 * @public
 */
    hideMenu() {
        this._open = !1;
        this._render();
        this._close && this._close();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `FAB` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {FAB} The initialized control.
 */
ui.addFAB = function (a, b, c, d) {
    return new ui.FloatingActionButton(a, b, c, d);
};
ui.FloatingActionButton = class extends ui.Control {
    constructor(a, b, c, d) {
        super(a, null, null, c, "FAB");
        this._icon = b;
        this._text = d || "";
        this._iconProps = ui._initCtlProps(!1);
        this._textProps = ui._initCtlProps(!1);
        this._initProps();
        this._render();
    }
    _initProps() {
        this._options.includes("keepcase") && (this._cls += "btn-keepcase");
        this._props.color = _color(this._options, "primary");
        this._props.size = _size(this._options, "medium");
        this._props.variant =
            this._options.includes("extend") ? "extended" : "round";
        this._props["aria-label"] = "Floating Action Button";
        this._options.includes("static") ||
            ((this._div.style.position = "fixed"),
            (this._div.style.bottom = "2.5rem"),
            (this._div.style.zIndex = 1),
            this._options.includes("left") ?
                (this._div.style.left = "1.8rem")
            :   (this._div.style.right = "1.8rem"));
    }
    _click(a) {
        this._touch &&
            this._touch(this._getEventObject(a, null, null, "touch"));
    }
    _render() {
        this._ctl = _R(
            _M.Fab,
            Object.assign({}, this._props, {
                onClick: platform.ios ? null : this._click.bind(this),
                onTouchEnd: platform.ios ? this._click.bind(this) : null,
                onContextMenu: this._onContextMenu.bind(this),
                className: this._cls,
                style: Object.assign({}, this._style),
                ref: a => {
                    a && (this._ctrlEl = a);
                },
            }),
            [
                _R(
                    _M.Icon,
                    {
                        key: 1,
                        style: Object.assign(
                            {},
                            {
                                marginRight:
                                    "extended" === this._props.variant ?
                                        "12px"
                                    :   "0px",
                            },
                            this._iconProps.gstyles,
                        ),
                    },
                    this._icon,
                ),
                this._text &&
                    "extended" === this._props.variant &&
                    _R(
                        "span",
                        {
                            key: 2,
                            style: Object.assign({}, this._textProps.gstyles),
                        },
                        this._text,
                    ),
            ],
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
    set icon(a) {
        this._icon = a.toLowerCase();
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._icon;
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a) {
        this.icon = a;
    }
    set text(a) {
        this._text = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._text;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this.text = a;
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this.text;
    }
    set color(a) {
        a = a ? a.toLowerCase() : "primary";
        this._style.backgroundColor = _cssColor(a, a);
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
    set backColor(a) {
        this.color = a;
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this.color;
    }
    set variant(a) {
        this._props.variant = a ? a.toLowerCase() : "round";
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this.variant = a;
    }
    set size(a) {
        "string" == typeof a ?
            (this._props.size = a ? a.toLowerCase() : "medium")
        :   "extended" !== this._props.variant &&
            ((this._style.width = a + "rem"), (this._style.height = a + "rem"));
        this._render();
    }
/**
 * size
 * Context: get size() {
 * @method size
 * @public
 */
    get size() {
        return this._props.size;
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this.size = a;
    }
    set sizeVariant(a) {
        this.size = a;
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this.size;
    }
    set disabledRipple(a) {
        this._props.disableRipple = a;
        this._render();
    }
/**
 * disabledRipple
 * Context: get disabledRipple() {
 * @method disabledRipple
 * @public
 */
    get disabledRipple() {
        return this._props.disableRipple;
    }
/**
 * Sets the `enabledripple` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledRipple(a) {
        this.disabledRipple = !a;
    }
    set textSize(a) {
        a ?
            (this._textProps.gstyles.fontSize = a)
        :   delete this._textProps.gstyles.fontSize;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._iconProps.gstyles.fontSize;
    }
    set textColor(a) {
        a ?
            (this._textProps.gstyles.color = _cssColor(a, a))
        :   delete this._textProps.gstyles.color;
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set textSize(a) {
        a ?
            (this._textProps.gstyles.fontSize = a)
        :   delete this._textProps.gstyles.fontSize;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._textProps.gstyles.fontWeight = _weight(a)))
        :   delete this._textProps.gstyles.fontWeight;
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set iconColor(a) {
        a ?
            (this._iconProps.gstyles.color = _cssColor(a, a))
        :   delete this._iconProps.gstyles.color;
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
    set iconSize(a) {
        a ?
            (this._iconProps.gstyles.fontSize = a)
        :   delete this._iconProps.gstyles.fontSize;
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set cornerRadius(a) {
        this.setCornerRadius(a, a, a, a);
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
/**
 * Sets the `border` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorder(a, b, c, d, e, f = "solid") {
        f = f.toLowerCase();
        const g = this._div.querySelector(".MuiFab-root");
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
    set border(a) {
        this._border.width = a;
        this._div.querySelector(".MuiFab-root").style.borderWidth = a + "px";
        this._border.style || (this.borderStyle = "solid");
    }
    set borderColor(a) {
        this._border.color = a;
        this._div.querySelector(".MuiFab-root").style.borderColor = a;
    }
    set borderStyle(a = "solid") {
        this._border.style = a.toLowerCase();
        this._div.querySelector(".MuiFab-root").style.borderStyle =
            this._border.style;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `HTMLElement` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {HTMLElement} The initialized control.
 */
ui.addHTMLElement = function (a, b, c, d, e) {
    return new HtmlElement(a, b, c, d, e);
};
const HtmlElement = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "HTMLElement");
        this._tag = b;
        this._ctl = _newEl(this._tag);
        this._ctl.style.width = "100%";
        this._ctl.style.height = "100%";
        this._div.appendChild(this._ctl);
        return new Proxy(this, {
/**
 * Returns the current value of ``.
 * @returns {any} Current value of ``.
 */
            get(f, g, h) {
                if ("function" === typeof f[g]) return Reflect.get(f, g, h);
                if ("function" === typeof f._ctl[g])
                    return (...k) => f._ctl[g](...k);
                if (g in f) return Reflect.get(f, g, h);
                if (g in f._ctl) return Reflect.get(f._ctl, g);
            },
/**
 * Sets the `` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
            set(f, g, h) {
                g in f ? (f[g] = h) : (f._ctl[g] = h);
                return !0;
            },
        });
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Image` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Image} The initialized control.
 */
ui.addImage = function (a, b, c, d, e) {
    return new ui.Image(a, b, d, e, c);
};
ui.Image = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, c, d, e, "Image");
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
        this.setOnLoad = this.setOnLoad.bind(this);
    }
    _initProps() {
        this._options.includes("avatar") ?
            this._setAvatar()
        :   this._options.includes("canvas") && (this._canvas = !0);
    }
    _initStyle() {}
    _setAvatar() {
        this._avatar = !0;
        this._options.includes("small") ?
            ((this._avatarSize = "small"), (this._h = this._w = 24))
        : this._options.includes("large") ?
            ((this._avatarSize = "large"), (this._h = this._w = 56))
        :   ((this._avatarSize = "medium"), (this._h = this._w = 40));
    }
    _onload() {
        this._loaded = !0;
        this._load && this._load();
    }
    _onTouchDown(a, b) {
        b.stopPropagation();
        this._touchStart = !0;
        this._options.includes("button") &&
            (this._div.style.transform = "scale(0.98, 0.98)");
        this._touchDown &&
            this._touchDown(this._getEventObject(b, a, this._ctl, "touchdown"));
        (b.button && 0 != b.button) ||
            !this._longTouch ||
            (this._touchTimeout = setTimeout(
                this._longTouch.bind(
                    this,
                    this._getEventObject(b, null, null, "longtouch"),
                ),
                this._touchTimer,
            ));
    }
    _onTouchUp(a, b) {
        b.stopPropagation();
        this._touchStart = !1;
        this._touchTimeout && clearTimeout(this._touchTimeout);
        this._touchUp &&
            this._touchUp(this._getEventObject(b, a, this._ctl, "touchup"));
        this._options.includes("button") &&
            (this._div.style.transform = "scale(1, 1)");
        this._touch &&
            this._touch(this._getEventObject(b, a, this._ctl, "touch"));
    }
    _onTouchMove(a, b) {
        b.stopPropagation();
        this._touchTimeout && clearTimeout(this._touchTimeout);
        this._touchStart &&
            this._touchMove(this._getEventObject(b, a, this._ctl, "touchmove"));
    }
    _onDoubleClick(a) {
        this._doubleClick &&
            this._doubleClick(
                this._getEventObject(a, touch, this._ctl, "dbltouch"),
            );
    }
    _onContextMenu(a) {
        if ((this._ctxMenu || this._longTouch) && a.target == this._ctl)
            return (
                this._ctxMenu &&
                    this._ctxMenu(
                        this._getEventObject(a, null, null, "contextmenu"),
                    ),
                (a = a || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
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
        if (this._canvas) {
            if (
                ((this._ctl = document.createElement("canvas")),
                (this._ctl.style.width = "100%"),
                (this._ctl.style.height = "100%"),
                (this._ctl.width = this._div.offsetWidth),
                (this._ctl.height = this._div.offsetHeight),
                (this._ctl.willReadFrequently = !0),
                (this._ctx = this._ctl.getContext("2d")),
                this._file)
            ) {
                const a = new Image();
                a.crossOrigin = "anonymous";
                a.onload = () => {
                    this._ctx.drawImage(
                        a,
                        0,
                        0,
                        this._ctl.width,
                        this._ctl.height,
                    );
                    this._onload();
                };
                a.src = this._file;
            }
        } else
            ((this._div.style.display = "flex"),
                (this._div.style.justifyContent = "center"),
                (this._div.style.alignItems = "center"),
                (this._ctl = document.createElement("img")),
                (this._ctl.crossOrigin = "anonymous"),
                (this._ctl.src = this._file),
                (this._ctl.alt = this._file.split("/").pop()),
                (this._ctl.onload = this._onload.bind(this)),
                (this._ctl.style.width =
                    this._avatar ? this._w + "px" : "100%"),
                (this._ctl.style.height =
                    this._avatar ? this._h + "px" : "100%"),
                (this._errorIconEl = document.createElement("i")),
                this._errorIconEl.classList.add("material-icons"),
                (this._errorIconEl.style = `font-size:${0.4 * this._div.offsetWidth}px; color: ${ui.theme.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.15)"}`),
                this._div.appendChild(this._errorIconEl),
                (this._errorIconEl.style.display = "none"),
                (this._ctl.onerror = () => {
                    this._ctl.style.display = "none";
                    this._errorIconEl.innerText = this._errorIcon;
                    this._errorIconEl.style.display = "block";
                }),
                this._avatar &&
                    (this._ctl.style.borderRadius = this._w + "px"));
        this._options.includes("button") &&
            (this._ctl.style.cursor = "pointer");
        this._ctl.oncontextmenu = this._onContextMenu.bind(this);
        this._div.appendChild(this._ctl);
        this._div.style.overflow = "hidden";
        this._ctl.onclick =
            platform.ios || platform.android ?
                null
            :   this._onTouchUp.bind(this, !1);
        this._ctl.ontouchend =
            platform.ios || platform.android ?
                this._onTouchUp.bind(this, !0)
            :   null;
        this._ctl.onmousedown =
            platform.ios || platform.android ?
                null
            :   this._onTouchDown.bind(this, !1);
        this._ctl.ontouchstart =
            platform.ios || platform.android ?
                this._onTouchDown.bind(this, !0)
            :   null;
        this._ctrlEl = this._ctl;
    }
    _render() {}
/**
 * enableContextMenu
 * Context: enableContextMenu(a) {
 * @method enableContextMenu
 * @public
 */
    enableContextMenu(a) {
        this._enabledCtxMenu = a;
    }
/**
 * Sets the `image` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setImage(a) {
        this.image = a;
    }
    set image(a) {
        this._canvas ||
            (this._errorIconEl &&
                ((this._errorIconEl.style.display = "none"),
                (this._ctl.style.display = "block")),
            (this._file = a),
            (this._ctl.src = this._file));
    }
/**
 * image
 * Context: get image() {
 * @method image
 * @public
 */
    get image() {
        return this._file;
    }
/**
 * Sets the `options` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOptions(a) {
        this._options = a ? a.toLowerCase() : "";
        this._canvas ||
            (this._options.includes("button") ?
                ((this._ctl.style.cursor = "pointer"),
                (this._ctl.style.width = "100%"),
                (this._ctl.style.height = "100%"),
                (this._ctl.style.borderRadius = 0))
            :   this._options.includes("avatar") &&
                (this._setAvatar(),
                (this._ctl.style.width = this._w + "px"),
                (this._ctl.style.height = this._h + "px"),
                (this._ctl.style.borderRadius = this._w + "px")));
    }
/**
 * Returns the current value of `pixelcolor`.
 * @returns {any} Current value of `pixelcolor`.
 */
    getPixelColor(a, b, c = "") {
        if (this._canvas || this._loaded) {
            var d = [];
            if (this._canvas) d = this._ctx.getImageData(a, b, 1, 1).data;
            else if (this._loaded) {
                const e = document.createElement("canvas");
                e.width = this._ctl.width;
                e.height = this._ctl.height;
                d = e.getContext("2d");
                d.drawImage(this._ctl, 0, 0, e.width, e.height);
                d = d.getImageData(a, b, 1, 1).data;
            }
            a = [...d];
            c = c.toLowerCase().trim();
            "hex" == c ?
                (a =
                    "#" +
                    a[0].toString(16).padStart(2, "0") +
                    a[1].toString(16).padStart(2, "0") +
                    a[2].toString(16).padStart(2, "0"))
            : "hexa" == c ?
                (a =
                    "#" +
                    a[3].toString(16).padStart(2, "0") +
                    a[0].toString(16).padStart(2, "0") +
                    a[1].toString(16).padStart(2, "0") +
                    a[2].toString(16).padStart(2, "0"))
            : "rgb" == c ? (a = `rgb(${a[0]}, ${a[1]}, ${a[2]})`)
            : "rgba" == c && (a = `rgb(${a[0]}, ${a[1]}, ${a[2]}, ${a[3]})`);
            return a;
        }
        console.warn(
            "Image is not yet loaded. Try calling inside the onLoad function.",
        );
    }
/**
 * Sets the `pixelcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPixelColor(a = 0, b = 0, c) {
        if (c) {
            var d = c;
            if (c.includes(",")) {
                var e = c.split(",");
                c = Number(e[0]).toString(16).padStart(2, "0");
                d = Number(e[1]).toString(16).padStart(2, "0");
                e = Number(e[2]).toString(16).padStart(2, "0");
                d = `#${c}${d}${e}`;
            }
            this._ctx.fillStyle = d;
            this._ctx.fillRect(a, b, 1, 1);
            this._resetCtxStyle();
        }
    }
/**
 * Returns the current value of `pixeldata`.
 * @returns {any} Current value of `pixeldata`.
 */
    getPixelData(a = 0, b = 0, c, d) {
        var e = {};
        c = c || this._ctl.width - a;
        d = d || this._ctl.height - b;
        if (this._canvas) e = this._ctx.getImageData(a, b, c, d);
        else if (this._loaded) {
            const f = document.createElement("canvas");
            f.width = this._ctl.width;
            f.height = this._ctl.height;
            e = f.getContext("2d");
            e.drawImage(this._ctl, 0, 0, f.width, f.height);
            e = e.getImageData(a, b, c, d);
        }
        return e;
    }
/**
 * pixelData
 * Context: get pixelData() {
 * @method pixelData
 * @public
 */
    get pixelData() {
        return this.getPixelData();
    }
/**
 * Sets the `pixeldata` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPixelData(a, b = 0, c = 0, d, e) {
        if ("string" == typeof a) {
            const f = new Image();
            f.onload = () => {
                var g = document.createElement("canvas");
                g.width = f.width;
                g.height = f.height;
                const h = g.getContext("2d");
                h.drawImage(f, 0, 0);
                g = h.getImageData(0, 0, g.width, g.height);
                this._ctx.putImageData(g, b, c, d, e);
            };
            f.onerror = g => {
                console.log(g);
            };
            f.src = a;
        } else a instanceof ImageData && this._ctx.putImageData(a, b, c, d, e);
    }
    set fillColor(a) {
        this._ctxFs = a;
    }
/**
 * fillColor
 * Context: get fillColor() {
 * @method fillColor
 * @public
 */
    get fillColor() {
        return this._ctxFs;
    }
    set strokeColor(a) {
        this._ctxSs = a;
    }
/**
 * strokeColor
 * Context: get strokeColor() {
 * @method strokeColor
 * @public
 */
    get strokeColor() {
        return this._ctxSs;
    }
    set lineWidth(a) {
        this._ctxLw = a;
    }
/**
 * lineWidth
 * Context: get lineWidth() {
 * @method lineWidth
 * @public
 */
    get lineWidth() {
        return this._ctxLw;
    }
    set lineCap(a) {
        this._ctxLc = a;
    }
/**
 * lineCap
 * Context: get lineCap() {
 * @method lineCap
 * @public
 */
    get lineCap() {
        return this._ctxLc;
    }
    set lineJoin(a) {
        this._ctxLj = a;
    }
/**
 * lineJoin
 * Context: get lineJoin() {
 * @method lineJoin
 * @public
 */
    get lineJoin() {
        return this._ctxLj;
    }
    set miterLimit(a) {
        this._ctxMl = a;
    }
/**
 * miterLimit
 * Context: get miterLimit() {
 * @method miterLimit
 * @public
 */
    get miterLimit() {
        return this._ctxMl;
    }
    set fontFile(a) {
        this._fontFile = a;
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile;
    }
    set textStyle(a = "normal") {
        this._ctxFont.style = a.toLowerCase();
    }
/**
 * textStyle
 * Context: get textStyle() {
 * @method textStyle
 * @public
 */
    get textStyle() {
        return this._ctxFont.style;
    }
    set textSize(a) {
        this._ctxFont.size = "number" == typeof a ? a + "px" : a;
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._ctxFont.size;
    }
    set textWeight(a) {
        this._ctxFont.weight = a;
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._ctxFont.weight;
    }
/**
 * Sets the `font` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFont(a, b, c, d) {
        a = this._ctxFont.family;
        b = this._ctxFont.size;
        c = this._ctxFont.style;
        d = this._ctxFont.weight;
        this._ctx.font = `${c} ${d} ${b} ${a}`;
    }
/**
 * drawLine
 * Context: drawLine(a, b, c, d, e, f) {
 * @method drawLine
 * @public
 */
    drawLine(a, b, c, d, e, f) {
        if (this._canvas) {
            this._ctx.beginPath();
            if (e || 0 < f)
                ((this._ctx.lineCap = this._ctxLc),
                    (this._ctx.lineWidth = 0 === f ? 0 : f || this._ctxLw),
                    (this._ctx.strokeStyle = e || this._ctxSs));
            this._ctx.moveTo(a, b);
            this._ctx.lineTo(c, d);
            this._ctx.stroke();
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
/**
 * drawCircle
 * Context: drawCircle(a, b, c, d, e, f) {
 * @method drawCircle
 * @public
 */
    drawCircle(a, b, c, d, e, f) {
        if (this._canvas) {
            this._ctx.beginPath();
            this._ctx.fillStyle = d || this._ctxFs;
            this._ctx.arc(a, b, c, 0, 2 * Math.PI);
            this._ctx.fill();
            if (e || 0 < f)
                ((this._ctx.lineCap = this._ctxLc),
                    (this._ctx.lineWidth = 0 === f ? 0 : f || this._ctxLw),
                    (this._ctx.strokeStyle = e || this._ctxSs),
                    this._ctx.stroke());
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
/**
 * drawSquare
 * Context: drawSquare(a, b, c, d, e, f) {
 * @method drawSquare
 * @public
 */
    drawSquare(a, b, c, d, e, f) {
        if (this._canvas) {
            this._ctx.fillStyle = d || this._ctxFs;
            this._ctx.fillRect(a, b, c, c);
            if (e || 0 < f)
                ((this._ctx.lineWidth = 0 == f ? 0 : f || this._ctxLw),
                    (this._ctx.strokeStyle = e || this._ctxSs),
                    this._ctx.strokeRect(a, b, c, c));
            this._resetCtxStyle();
        }
    }
/**
 * drawRectangle
 * Context: drawRectangle(a, b, c, d, e, f, g) {
 * @method drawRectangle
 * @public
 */
    drawRectangle(a, b, c, d, e, f, g) {
        if (this._canvas) {
            this._ctx.fillStyle = e || this._ctxFs;
            this._ctx.fillRect(a, b, c, d);
            if (f || 0 < g)
                ((this._ctx.lineWidth = 0 == g ? 0 : g || this._ctxLw),
                    (this._ctx.strokeStyle = f || this._ctxSs),
                    this._ctx.strokeRect(a, b, c, d));
            this._resetCtxStyle();
        }
    }
/**
 * drawArc
 * Context: drawArc(a, b, c, d, e, f, g, h, k = "filled") {
 * @method drawArc
 * @public
 */
    drawArc(a, b, c, d, e, f, g, h, k = "filled") {
        if (this._canvas) {
            k = k.toLowerCase();
            this._ctx.beginPath();
            this._ctx.fillStyle = f || this._ctxFs;
            "filled" == k && this._ctx.moveTo(a, b);
            this._ctx.arc(a, b, c, (d * Math.PI) / 180, (e * Math.PI) / 180);
            "filled" == k && this._ctx.lineTo(a, b);
            this._ctx.fill();
            if (g || 0 < h)
                ((this._ctx.lineWidth = 0 == h ? 0 : h || this._ctxLw),
                    (this._ctx.strokeStyle = g || this._ctxSs),
                    this._ctx.stroke());
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
/**
 * drawPolyline
 * Context: drawPolyline(a, b, c) {
 * @method drawPolyline
 * @public
 */
    drawPolyline(a, b, c) {
        if (this._canvas) {
            this._ctx.beginPath();
            this._ctx.lineCap = this._ctxLc;
            this._ctx.lineJoin = this._ctxLj;
            this._ctx.lineWidth = 0 == c ? 0 : c || this._ctxLw;
            this._ctx.strokeStyle = b || this._ctxSs;
            this._ctx.moveTo(a[0][0] || a[0].x, a[0][1] || a[0].y);
            for (b = 1; b < a.length; b++)
                this._ctx.lineTo(a[b][0] || a[b].x, a[b][1] || a[b].y);
            this._ctx.stroke();
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
/**
 * drawPolygon
 * Context: drawPolygon(a, b, c, d) {
 * @method drawPolygon
 * @public
 */
    drawPolygon(a, b, c, d) {
        if (this._canvas) {
            this._ctx.beginPath();
            this._ctx.fillStyle = b || this._ctxFs;
            this._ctx.moveTo(a[0][0] || a[0].x, a[0][1] || a[0].y);
            for (b = 1; b < a.length; b++)
                this._ctx.lineTo(a[b][0] || a[b].x, a[b][1] || a[b].y);
            this._ctx.lineTo(a[0][0] || a[0].x, a[0][1] || a[0].y);
            this._ctx.fill();
            if (c || 0 < d)
                ((this._ctx.lineCap = this._ctxLc),
                    (this._ctx.lineJoin = this._ctxLj),
                    (this._ctx.lineWidth = 0 == d ? 0 : d || this._ctxLw),
                    (this._ctx.strokeStyle = c || this._ctxSs),
                    this._ctx.stroke());
            this._ctx.closePath();
            this._resetCtxStyle();
        }
    }
/**
 * drawPoint
 * Context: drawPoint(a, b, c = 1, d) {
 * @method drawPoint
 * @public
 */
    drawPoint(a, b, c = 1, d) {
        this._canvas &&
            ((this._ctx.fillStyle = d || this._ctxFs),
            this._ctx.fillRect(a, b, c, c),
            this._resetCtxStyle());
    }
/**
 * drawText
 * Context: drawText(a, b, c, d, e, f) {
 * @method drawText
 * @public
 */
    drawText(a, b, c, d, e, f) {
        if (this._canvas) {
            this.setFont();
            this._ctx.fillStyle = d || this._ctxFs;
            d = this.measureText(a);
            if (e || 0 < f)
                ((this._ctx.strokeStyle = e || this._ctxSs),
                    (this._ctx.lineWidth = f || this._ctxLw),
                    this._ctx.strokeText(a, b, c + d.height));
            this._ctx.fillText(a, b, c + d.height);
            this._resetCtxStyle();
        }
    }
/**
 * drawImage
 * Context: drawImage(a, b = 0, c = 0, d, e) {
 * @method drawImage
 * @public
 */
    drawImage(a, b = 0, c = 0, d, e) {
        if (this._canvas) {
            var f = new Image();
            f.onload = () => {
                d = d || f.width;
                e = e || f.height;
                this._ctx.drawImage(f, b, c, d, e);
            };
            f.src = a;
        }
    }
/**
 * clear
 * Context: clear() {
 * @method clear
 * @public
 */
    clear() {
        this._canvas &&
            ((this._ctx.fillStyle = "#ffffff"),
            this._ctx.fillRect(0, 0, this._ctl.width, this._ctl.height));
    }
/**
 * translateOrigin
 * Context: translateOrigin(a = 0, b = 0, c = 0) {
 * @method translateOrigin
 * @public
 */
    translateOrigin(a = 0, b = 0, c = 0) {
        c *= Math.PI / 180;
        this._ctx.translate(a, b);
        this._ctx.rotate(c);
    }
/**
 * rotate
 * Context: rotate(a, b, c) {
 * @method rotate
 * @public
 */
    rotate(a, b, c) {
        b = b || this._ctl.offsetWidth / 2;
        c = c || this._ctl.offsetHeight / 2;
        this._ctl.style.transform = `rotate(${a}deg)`;
        this._ctl.style.transformOrigin = `${b}px ${c}px`;
    }
/**
 * measureText
 * Context: measureText(a) {
 * @method measureText
 * @public
 */
    measureText(a) {
        if (this._canvas)
            return (
                this.setFont(),
                (a = this._ctx.measureText(a)),
                {
                    height:
                        a.actualBoundingBoxAscent + a.actualBoundingBoxDescent,
                    width: a.width,
                }
            );
    }
    set fill(a) {
        this._canvas &&
            ((this._ctx.fillStyle = a),
            this._ctx.fillRect(0, 0, this._ctl.width, this._ctl.height));
    }
/**
 * fill
 * Context: get fill() {
 * @method fill
 * @public
 */
    get fill() {
        return this._ctx.fillStyle;
    }
/**
 * Sets the `ontouchdown` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouchDown(a) {
        this._touchDown = a;
    }
/**
 * Sets the `ontouchup` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouchUp(a) {
        this._touchUp = a;
    }
/**
 * Sets the `onload` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnLoad(a) {
        this._load = a;
    }
/**
 * Sets the `ontouchmove` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouchMove(a) {
        this._touchMove = a;
        platform.ios || platform.android ?
            (this._ctl.ontouchmove = this._onTouchMove.bind(this, !0))
        :   (this._ctl.onmousemove = this._onTouchMove.bind(this, !1));
    }
/**
 * Sets the `onlongtouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnLongTouch(a) {
        this._longTouch = a;
    }
    set errorIcon(a) {
        this._errorIcon = a;
        this._errorIconEl && (this._errorIconEl.innerText = this._errorIcon);
    }
/**
 * errorIcon
 * Context: get errorIcon() {
 * @method errorIcon
 * @public
 */
    get errorIcon() {
        return this._errorIcon;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Layout` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Layout} The initialized control.
 */
ui.addLayout = function (a, b = "Linear", c = "", d, e) {
    "string" != typeof a || a || (a = null);
    c = c.toLowerCase();
    c.includes("fillxy") || "string" === typeof a ?
        ((d = null == d ? 1 : d), (e = null == e ? 1 : e))
    : c.includes("filly") ? (e = null == e ? 1 : e)
    : c.includes("fillx") && (d = null == d ? 1 : d);
    if (c.includes("nodom") || null == a) ((d = d || 1), (e = e || 1));
    return new ui.Layout(a, b, c, d, e);
};
ui.Layout = class extends ui.Control {
    constructor(a, b, c = "top,left", d, e) {
        super("string" == typeof a ? _root() : a, d, e, c, "Layout");
        this._type = b.toLowerCase().trim();
        this._childMargins = { left: 0, top: 0, right: 0, bottom: 0 };
        this._children = [];
        this._div2 = null;
        this._route = "";
        this._currIndex = "slide" == this._type ? 0 : null;
        this._sldStyles = {};
        "main" == a && (this._div.style.display = "inline-flex");
        (this._options.includes("backcolor") || "string" == typeof a) &&
            this._div.classList.add("backColor");
        this._render();
        "string" == typeof a &&
            (this._div.classList.add("ui-route-" + a),
            (this._route = "#" + a),
            (b = ui._routesObj.findIndex(f => f.path == this._route)),
            0 <= b ?
                (ui._routesObj[b].view = this)
            :   ui._routesObj.push({
                    view: this,
                    path: this._route,
                    config: {},
                }),
            "main" !== a ?
                ((this._div.style.display = "none"),
                (this._visibility = "hide"),
                (this._anim.in = "slideInRight"),
                (this._anim.out = "slideOutRight"))
            :   ui._routes.push({ view: this, path: this._route, config: {} }));
    }
    _initProps() {
        this._render();
    }
    _resize() {
        if ("absolute" == this._type) {
            var a = this._div.getBoundingClientRect();
            this._div2.style.width = a.width + "px";
            this._div2.style.height = a.height + "px";
        }
    }
    _onContextMenu(a) {
        a.preventDefault();
        (!this._ctxMenu && !this._longTouch) ||
            (a.target != this._div && a.target != this._div2) ||
            (this._ctxMenu &&
                this._ctxMenu(
                    this._getEventObject(a, null, null, "contextmenu"),
                ));
    }
    _getRef(a) {
        a && (this._cardEl = a);
    }
    _render() {
        let a = this._options.includes("horiz");
        "frame" == this._type ? (this._div.style.position = "relative")
        : "slide" == this._type ? (this._initSlideStyles(), this._renderSwipe())
        : "absolute" == this._type ?
            (glob._abs_lay.push(this),
            ui._observeAbsLay(),
            (this._div2 = document.createElement("div")),
            (this._div2.style.position = "relative"),
            this._div2.setAttribute("parent-layout", "abs"),
            this._div2.classList.add("abs-lay"),
            this._resize(),
            this._div.appendChild(this._div2),
            (this._div2.oncontextmenu = this._onContextMenu.bind(this)))
        :   "linear" == this._type &&
            ((this._div.style.flexDirection = a ? "row" : "column"),
            this._options.includes("overflowhidden") &&
                (this._div.style.overflow = "hidden"),
            this._options.includes("scrollxy") ?
                (this._div.style.overflow = "auto")
            : this._options.includes("scrolly") ?
                (this._div.style.overflowY = "auto")
            :   this._options.includes("scrollx") &&
                (this._div.style.overflowX = "auto"),
            this._options.includes("noscrollbar") &&
                this._div.classList.add("no-scroll-bar"),
            (this._div.oncontextmenu = this._onContextMenu.bind(this)));
        a && "linear" === this._type ?
            ((this._div.style.justifyContent =
                this._options.includes("left") ? "flex-start"
                : this._options.includes("right") ? "flex-end"
                : "center"),
            (this._div.style.alignItems =
                this._options.includes("vcenter") ? "center"
                : this._options.includes("bottom") ? "flex-end"
                : "flex-start"))
        : "linear" === this._type ?
            ((this._div.style.flexDirection = "column"),
            (this._div.style.justifyContent =
                this._options.includes("vcenter") ? "center"
                : this._options.includes("bottom") ? "flex-end"
                : "flex-start"),
            (this._div.style.alignItems =
                this._options.includes("left") ? "flex-start"
                : this._options.includes("right") ? "flex-end"
                : "center"))
        :   "card" == this._type &&
            ((this._cardOpt = {
                variant:
                    this._options.includes("outline") ?
                        "outlined"
                    :   "elevation",
                square: this._options.includes("square"),
            }),
            (this._cardStyle = { display: "flex", padding: 0 }),
            this._options.includes("horiz") ?
                ((this._cardStyle.justifyContent =
                    this._options.includes("left") ? "flex-start"
                    : this._options.includes("right") ? "flex-end"
                    : "center"),
                (this._cardStyle.alignItems =
                    this._options.includes("vcenter") ? "center"
                    : this._options.includes("bottom") ? "flex-end"
                    : "flex-start"))
            :   ((this._cardStyle.flexDirection = "column"),
                (this._cardStyle.justifyContent =
                    this._options.includes("vcenter") ? "center"
                    : this._options.includes("bottom") ? "flex-end"
                    : "flex-start"),
                (this._cardStyle.alignItems =
                    this._options.includes("left") ? "flex-start"
                    : this._options.includes("right") ? "flex-end"
                    : "center")),
            (this._cardEl = null),
            this._renderCard());
        this._fontFile && this._setFontName();
    }
    _cardClick(a) {
        this._touch &&
            this._touch(this._getEventObject(a, null, null, "touch"));
    }
    _renderCard() {
        this._ctl = _R(
            _M.Card,
            Object.assign({}, this._cardOpt, {
                style: { width: "100%", height: "100%" },
            }),
            this._options.includes("touchable") ?
                _R(
                    _M.CardActionArea,
                    {
                        onClick: this._cardClick.bind(this),
                        style: { width: "100%", height: "100%" },
                    },
                    _R(_M.CardContent, {
                        style: Object.assign(
                            {},
                            { width: "100%", height: "100%" },
                            this._cardStyle,
                        ),
                        ref: this._getRef.bind(this),
                    }),
                )
            :   _R(_M.CardContent, {
                    ref: this._getRef.bind(this),
                    style: Object.assign(
                        {},
                        { width: "100%", height: "100%" },
                        this._cardStyle,
                    ),
                }),
        );
        ReactDOM.render(this._ctl, this._div);
    }
    _initSlideStyles() {
        this._sldStyles.display = "flex";
        this._sldStyles.width = "100%";
        this._sldStyles.height = "100%";
        this._sldStyles.flexDirection = "row";
        this._sldStyles.justifyContent =
            this._options.includes("left") ? "flex-start"
            : this._options.includes("right") ? "flex-end"
            : "center";
        this._sldStyles.alignItems =
            this._options.includes("vcenter") ? "center"
            : this._options.includes("bottom") ? "flex-end"
            : "flex-start";
    }
    _onChangeIndex(a) {
        0 > a ||
            a >= this._children.length ||
            ((this._currIndex = a),
            this._renderSwipe(),
            this._change && this._change(this._children[a], a));
    }
    _renderSwipe() {
        this._ctl = _R(
            SwipeableViews,
            {
                onChangeIndex: this._onChangeIndex.bind(this),
                axis: this._options.includes("vertical") ? "y" : "x",
                disabled: this._options.includes("disabled"),
                style: { width: "100%", height: "100%" },
                containerStyle: { width: "100%", height: "100%" },
                slideStyle: {
                    width: "100%",
                    height: "100%",
                    overflow: "hidden",
                },
                enableMouseEvents: !0,
                index: this._currIndex,
            },
            this._children.map((a, b) =>
                _R("div", {
                    key: b,
                    style: Object.assign({}, this._sldStyles),
                    ref: c => {
                        c &&
                            0 == c.children.length &&
                            c.appendChild(this._children[b]._div);
                    },
                }),
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * addChild
 * Context: addChild(a, b = !0) {
 * @method addChild
 * @public
 */
    addChild(a, b = !0) {
        b && this._children.push(a);
        "frame" == this._type ?
            ((b = document.createElement("div")),
            b.classList.add("frame-child-wrapper"),
            b.appendChild(a._div),
            this._div.appendChild(b),
            this._options.includes("touchthrough") &&
                ((b.style.pointerEvents = "none"),
                (a._div.style.pointerEvents = "auto")))
        : "slide" == this._type ?
            (this._renderSwipe(), (a._div.ontouchend = null))
        : "absolute" == this._type ? this._div2.appendChild(a._div)
        : "card" == this._type ? this._cardEl.appendChild(a._div)
        : this._div.appendChild(a._div);
    }
/**
 * Sets the `childmargins` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setChildMargins(a, b, c, d, e = "") {
        if (!"absolute,slide".includes(this._type)) {
            e = e.toLowerCase();
            var f = _W(e ? a + e : a),
                g = _H(e ? b + e : b),
                h = _W(e ? c + e : c),
                k = _H(e ? d + e : d);
            this._childMargins.left = f;
            this._childMargins.top = g;
            this._childMargins.right = h;
            this._childMargins.bottom = k;
            this._children.map(l => {
                l.margins = [f, g, h, k];
            });
        }
    }
    set childMargins(a) {
        if (!"absolute,slide".includes(this._type)) {
            var b = a,
                c = a,
                d = a,
                e = a;
            "object" == typeof a &&
                ((b = _W(a[0])),
                (c = _H(a[1])),
                (d = _W(a[2])),
                (e = _H(a[3])));
            this._childMargins.left = b;
            this._childMargins.top = c;
            this._childMargins.right = d;
            this._childMargins.bottom = e;
            this._children.map(f => {
                f.margins = [b, c, d, e];
            });
        }
    }
/**
 * Sets the `orientation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOrientation(a) {
        this.orientation = a;
    }
    set orientation(a = "vertical") {
        "linear" == this._type &&
            ((a = a.toLowerCase()),
            (this._div.style.flexDirection =
                a.includes("horiz") ? "row" : "column"),
            (this._options = this._options.replace(
                a.includes("horiz") ? "vertical" : "horizontal",
                a,
            )));
    }
/**
 * orientation
 * Context: get orientation() {
 * @method orientation
 * @public
 */
    get orientation() {
        return this._div.style.flexDirection.includes("row") ?
                "horizontal"
            :   "vertical";
    }
/**
 * Sets the `alignment` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setAlignment(a) {
        this.alignment = a;
    }
/**
 * Returns the current value of `alignment`.
 * @returns {any} Current value of `alignment`.
 */
    getAlignment() {
        return this.alignment;
    }
    set alignment(a = "") {
        "linear" == this._type &&
            ((a = a.toLowerCase().trim()),
            this._div.style.flexDirection.includes("row") ?
                (this._div.style.justifyContent =
                    "left" == a ? "start"
                    : "right" == a ? "end"
                    : "center")
            :   (this._div.style.alignItems =
                    "left" == a ? "start"
                    : "right" == a ? "end"
                    : "center"),
            (this._alignment = a));
    }
/**
 * alignment
 * Context: get alignment() {
 * @method alignment
 * @public
 */
    get alignment() {
        return this._alignment || "";
    }
/**
 * Sets the `verticalalignment` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVerticalAlignment(a) {
        this.verticalAlignment = a;
    }
/**
 * Returns the current value of `verticalalignment`.
 * @returns {any} Current value of `verticalalignment`.
 */
    getVerticalAlignment() {
        return this.verticalAlignment;
    }
    set verticalAlignment(a = "") {
        "linear" == this._type &&
            ((a = a.toLowerCase().trim()),
            this._div.style.flexDirection.includes("row") ?
                (this._div.style.alignItems =
                    "top" == a ? "start"
                    : "bottom" == a ? "end"
                    : "center")
            :   (this._div.style.justifyContent =
                    "top" == a ? "flex-start"
                    : "bottom" == a ? "flex-end"
                    : "center"),
            (this._verticalAlignment = a));
    }
/**
 * verticalAlignment
 * Context: get verticalAlignment() {
 * @method verticalAlignment
 * @public
 */
    get verticalAlignment() {
        return this._verticalAlignment || "";
    }
/**
 * goto
 * Context: goto(a) {
 * @method goto
 * @public
 */
    goto(a) {
        0 <= a &&
            a < this._children.length &&
            ((this._currIndex = a), this._onChangeIndex(this._currIndex));
    }
/**
 * Returns the current value of `currentslide`.
 * @returns {any} Current value of `currentslide`.
 */
    getCurrentSlide() {
        return this._currIndex;
    }
    set currentSlide(a) {
        0 <= a &&
            a < this._children.length &&
            ((this._currIndex = a), this._onChangeIndex(this._currIndex));
    }
/**
 * currentSlide
 * Context: get currentSlide() {
 * @method currentSlide
 * @public
 */
    get currentSlide() {
        return this._currIndex;
    }
/**
 * next
 * Context: next() {
 * @method next
 * @public
 */
    next() {
        "slide" != this._type ||
            this._currIndex >= this._children.length - 1 ||
            ((this._currIndex += 1), this._onChangeIndex(this._currIndex));
    }
/**
 * previous
 * Context: previous() {
 * @method previous
 * @public
 */
    previous() {
        "slide" != this._type ||
            0 >= this._currIndex ||
            (--this._currIndex, this._onChangeIndex(this._currIndex));
    }
/**
 * Sets the `onslide` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSlide(a) {
        this._change = a;
    }
/**
 * Returns the current value of `childorder`.
 * @returns {any} Current value of `childorder`.
 */
    getChildOrder(a) {
        return Array.prototype.indexOf.call(this._div.children, a._div);
    }
/**
 * childToFront
 * Context: childToFront(a) {
 * @method childToFront
 * @public
 */
    childToFront(a) {
        if (this.hasChild(a)) {
            var b = window.getComputedStyle(a._div).getPropertyValue("z-index");
            b = (parseInt(b) + 1).toString();
            a._div.style.zIndex = b;
        }
    }
/**
 * hasChild
 * Context: hasChild(a) {
 * @method hasChild
 * @public
 */
    hasChild(a) {
        return 0 <= Array.prototype.indexOf.call(this._div.children, a._div);
    }
/**
 * removeChild
 * Context: removeChild(a) {
 * @method removeChild
 * @public
 */
    removeChild(a) {
        this.hasChild(a) &&
            ((a = Array.prototype.indexOf.call(this._div.children, a._div)),
            this._div.removeChild(this._div.children[a]));
    }
/**
 * Sets the `childspacing` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setChildSpacing(a = "") {
        this.childSpacing = a;
    }
/**
 * Returns the current value of `childspacing`.
 * @returns {any} Current value of `childspacing`.
 */
    getChildSpacing() {
        return this.childSpacing;
    }
    set childSpacing(a = "") {
        "linear" === this._type &&
            ((a = a.toLowerCase().trim()),
            a.includes("even") && (a = "evenly"),
            (this._spacing = a),
            (this._div.style.justifyContent = "space-" + this._spacing));
    }
/**
 * childSpacing
 * Context: get childSpacing() {
 * @method childSpacing
 * @public
 */
    get childSpacing() {
        return this._spacing;
    }
    set width(a) {
        this._width = _W(a);
        this._div.style.width = this._width;
        "absolute" == this._type && this._resize();
    }
/**
 * width
 * Context: get width() {
 * @method width
 * @public
 */
    get width() {
        return Number((this.absWidth / this.parent.absWidth).toFixed(3));
    }
    set height(a) {
        this._height = _H(a);
        this._div.style.height = this._height;
        "absolute" == this._type && this._resize();
    }
/**
 * height
 * Context: get height() {
 * @method height
 * @public
 */
    get height() {
        return Number((this.absHeight / this.parent.absHeight).toFixed(3));
    }
/**
 * Sets the `ontouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouch(a) {
        a && (this._touch = a);
        a = "absolute" == this._type ? this._div2 : this._div;
        a.onclick = platform.ios ? null : this._onTouch;
        a.ontouchend = platform.ios ? this._onTouch : null;
        a.oncontextmenu = this._onContextMenu.bind(this);
    }
/**
 * Sets the `onlongtouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnLongTouch(a) {
        this._longTouch = a;
        let b = "absolute" == this._type ? this._div2 : this._div;
        a = platform.ios || platform.android ? "touchstart" : "mousedown";
        this.setOnTouch();
        b.addEventListener(a, c => {
            c.target != b ||
                (c.button && 0 != c.button) ||
                (this._touchTimeout = setTimeout(
                    this._longTouch.bind(
                        this,
                        this._getEventObject(c, null, null, "longtouch"),
                    ),
                    this._touchTimer,
                ));
        });
    }
/**
 * clear
 * Context: clear() {
 * @method clear
 * @public
 */
    clear() {
        "absolute" == this._type ?
            (this._div2.innerHTML = "")
        :   (this._div.innerHTML = "");
        this._children = [];
    }
/**
 * children
 * Context: get children() {
 * @method children
 * @public
 */
    get children() {
        return this._children;
    }
    set padding(a) {
        if ("card" == this._type) {
            let b = this._div.querySelector(".MuiCardContent-root");
            b &&
                ("object" == typeof a && a.length ?
                    _padding(b, this, ...a)
                :   ("number" == typeof a || "string" == typeof a) &&
                    _padding(b, this, a, a, a, a));
        } else
            "absolute" == this._type ?
                "object" == typeof a && a.length ?
                    _padding(this._div2, this, ...a)
                :   ("number" == typeof a || "string" == typeof a) &&
                    _padding(this._div2, this, a, a, a, a)
            : "object" == typeof a && a.length ? _padding(this._div, this, ...a)
            : ("number" == typeof a || "string" == typeof a) &&
                _padding(this._div, this, a, a, a, a);
    }
    set elevation(a) {
        "card" === this._type ?
            ((this._cardOpt.elevation = a), this._renderCard())
        :   ((this._props.elevation = a),
            this._div.classList.add(
                "MuiPaper-elevation" + this._props.elevation,
            ),
            (this._props.elevation = a));
    }
/**
 * elevation
 * Context: get elevation() {
 * @method elevation
 * @public
 */
    get elevation() {
        return "card" === this._type ?
                this._cardOpt.elevation
            :   this._props.elevation;
    }
    set variant(a = "elevation") {
        a = a.toLowerCase();
        this._cardOpt.variant = a;
        this._renderCard();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._cardOpt.variant;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a, tr: b, bl: d, br: c, mode: e };
        let f = this._div;
        "card" == this._type &&
            (f = this._div.querySelector(".MuiPaper-root.MuiCard-root"));
        f.style.borderTopLeftRadius = isFinite(a) ? a + e : a;
        f.style.borderTopRightRadius = isFinite(b) ? b + e : b;
        f.style.borderBottomRightRadius = isFinite(c) ? c + e : c;
        f.style.borderBottomLeftRadius = isFinite(d) ? d + e : d;
    }
    set layoutType(a = "") {
        for (var b = 0; b < this._children.length; b++) {
            var c = this._children[b]._div.parentNode;
            "card" == this._type ?
                ReactDOM.unmountComponentAtNode(this._children[b]._div)
            :   c.removeChild(this._children[b]._div);
        }
        this._type = a.toLowerCase();
        this._div.innerHTML = "";
        this._render();
        for (b = 0; b < this._children.length; b++)
            ((a = this._children[b]),
                this.addChild(a, !1),
                "absolute" != this._type && "frame" != this._type ?
                    (a._div.style.position = null)
                :   ((a._div.style.position = "absolute"),
                    a._div.style.top || (a._div.style.top = 0),
                    a._div.style.left || (a._div.style.left = 0)));
    }
/**
 * layoutType
 * Context: get layoutType() {
 * @method layoutType
 * @public
 */
    get layoutType() {
        return this._type;
    }
/**
 * Sets the `onscroll` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnScroll(a) {
        this._scroll = a;
        "linear" == this._type &&
            (this._div.onscroll = () => {
                this._scroll(
                    this._div.scrollLeft,
                    this._div.scrollTop,
                    this._div.scrollLeft + this._div.clientWidth >=
                        this._div.scrollWidth,
                    this._div.scrollTop + this._div.clientHeight >=
                        this._div.scrollHeight,
                );
            });
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `List` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {List} The initialized control.
 */
ui.addList = function (a, b, c, d, e) {
    return new ui.List(a, b, c, d, e);
};
ui.List = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "List");
        this._list = [];
        this._inset = !1;
        this._trailing = this._leading = "";
        this._selectable = !1;
        this._checked = [];
        this._label = "";
        this._divider = !1;
        this._button = !0;
        this._paperProps = ui._initCtlProps(!1);
        this._titleProps = ui._initCtlProps();
        this._bodyProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._checkboxProps = ui._initCtlProps();
        this._actionProps = ui._initCtlProps();
        this._itemProps = ui._initCtlProps();
        this._itemPad = {};
        this._initProps();
        this._formatList(b);
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._inset = this._options.includes("inset") ? !0 : !1;
        this._leading =
            this._options.includes("icon") ? "icon"
            : this._options.includes("avatar") ? "avatar"
            : "";
        this._selectable = this._options.includes("selectable") ? !0 : !1;
        this._divider = this._options.includes("divider");
        this._props.list = {
            component: this._options.includes("noripple") ? "div" : "nav",
            dense: this._options.includes("dense") ? !0 : !1,
        };
        this._props.avatar = { variant: "circle", style: { marginRight: 16 } };
        this._props.secondaryAction = { edge: "end" };
        this._paperProps.gprops.square = this._options.includes("square");
        this._paperProps.gprops.variant =
            this._options.includes("outline") ? "outlined" : "elevation";
        this._paperProps.gprops.elevation =
            this._options.includes("elevate") ? 1 : 0;
        this._button = !this._options.includes("noripple");
        this._trailing =
            this._options.includes("secondarytext") ? "text" : "icon";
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
    _formatList(a) {
        let b = [];
        b =
            "string" == typeof a ?
                a.split(",").map(c => c.split(":").map(d => d.trim()))
            :   a.map(c =>
                    "string" == typeof c ?
                        c.split(":").map(d => d.trim())
                    :   [...c],
                );
        this._list = b.map(c => {
            if (2 < c.length) {
                if (this._leading || 4 == c.length) {
                    var d = c.shift();
                    c.splice(2, 0, d);
                }
            } else
                this._leading &&
                    ((d = c.shift()), (c[1] = ""), c.splice(2, 0, d));
            return c;
        });
    }
    _onTouch(a, b) {
        b.stopPropagation();
        this._touchTimeout && clearTimeout(this._touchTimeout);
        this._selectable ?
            ((this._checked[a] = !this._checked[a]),
            this._render(),
            this._select && this._select(this._list[a][0], a, this._checked[a]))
        :   this._touch &&
            this._touch(
                this._list[a][0],
                this._list[a][1],
                this._list[a][2],
                this._list[a][3],
                a,
                this._getEventObject(b, null, null, "touch"),
            );
    }
    _onTouchStart(a, b) {
        if (this._longTouch && (!b.button || 0 == b.button))
            return (
                (this._touchTimeout = setTimeout(
                    this._longTouch.bind(
                        this,
                        this._list[a][0],
                        this._list[a][1],
                        this._list[a][2],
                        this._list[a][3],
                        a,
                        this._getEventObject(b, null, null, "longtouch"),
                    ),
                    this._touchTimer,
                )),
                (b = b || window.event),
                b.preventDefault && b.preventDefault(),
                b.stopPropagation && b.stopPropagation(),
                (b.cancelBubble = !0),
                (b.returnValue = !1)
            );
    }
    _onContextMenu(a, b, c) {
        if (this._ctxMenu || this._longTouch)
            return (
                this._ctxMenu &&
                    this._ctxMenu(
                        a[0],
                        a[1],
                        a[2],
                        a[3],
                        b,
                        this._getEventObject(c, null, null, "contextmenu"),
                    ),
                (a = c || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
            );
    }
    _onaction(a, b, c) {
        c.stopPropagation();
        this._onAction &&
            this._onAction(b, a, this._getEventObject(c, null, null, "touch"));
    }
    _render() {
        this._options.includes("secondarytext") &&
            ((this._props.secondaryAction.variant = "subtitle2"),
            (this._props.secondaryAction.color = "textSecondary"));
        this._ctl = _R(
            _M.Paper,
            Object.assign({}, this._paperProps.gprops, {
                style: Object.assign({}, this._paperProps.gstyles),
            }),
            _R(
                _M.List,
                Object.assign({}, this._props.list, {
                    subheader:
                        this._label ?
                            _R(
                                _M.ListSubheader,
                                { style: { position: "relative", zIndex: 0 } },
                                this._label,
                            )
                        :   "",
                    style: Object.assign(
                        {},
                        {
                            padding: "0px 0px",
                            overflowY: "auto",
                            overflowX: "hidden",
                            width: "100%",
                            height: "100%",
                        },
                        this._style,
                    ),
                    className:
                        this._options.includes("noscrollbar") ?
                            "no-scroll-bar"
                        :   "",
                }),
                [
                    this._list.map((a, b) => {
                        this._titleProps.props[b] ||
                            ((this._itemProps.props[b] = {}),
                            (this._itemProps.styles[b] = {}),
                            (this._titleProps.props[b] = { display: "block" }),
                            (this._titleProps.styles[b] = {}),
                            (this._bodyProps.props[b] = { display: "block" }),
                            (this._bodyProps.styles[b] = {}),
                            (this._iconProps.props[b] = {}),
                            (this._iconProps.styles[b] = {}),
                            (this._checkboxProps.props[b] = {
                                color: "secondary",
                            }),
                            (this._checkboxProps.styles[b] = {}),
                            (this._actionProps.props[b] = {
                                edge: "end",
                                variant:
                                    "text" == this._trailing ?
                                        "subtitle2"
                                    :   void 0,
                                color:
                                    "text" == this._trailing ?
                                        "textSecondary"
                                    :   void 0,
                                buttonsize: "medium",
                            }),
                            (this._actionProps.styles[b] = {}));
                        return _R(
                            _M.ListItem,
                            Object.assign(
                                {},
                                {
                                    button: this._button,
                                    key: b,
                                    divider: this._divider,
                                    onClick:
                                        platform.ios ? null : (
                                            this._onTouch.bind(this, b)
                                        ),
                                    onTouchEnd:
                                        platform.ios ?
                                            this._onTouch.bind(this, b)
                                        :   null,
                                    onTouchStart:
                                        platform.ios || platform.android ?
                                            this._onTouchStart.bind(this, b)
                                        :   null,
                                    onMouseDown:
                                        platform.ios || platform.android ?
                                            null
                                        :   this._onTouchStart.bind(this, b),
                                    onContextMenu: this._onContextMenu.bind(
                                        this,
                                        a,
                                        b,
                                    ),
                                },
                                this._itemProps.gprops,
                                this._itemProps.props[b],
                                {
                                    style: Object.assign(
                                        {},
                                        this._itemPad,
                                        this._itemProps.gstyles,
                                        this._itemProps.styles[b],
                                    ),
                                },
                            ),
                            [
                                this._selectable ?
                                    _R(
                                        _M.ListItemIcon,
                                        { key: 0 },
                                        _R(
                                            _M.Icon,
                                            Object.assign(
                                                {},
                                                this._iconProps.props[b],
                                                this._checkboxProps.gprops,
                                                this._checkboxProps.props[b],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._iconProps.styles[
                                                            b
                                                        ],
                                                        this._checkboxProps
                                                            .gstyles,
                                                        this._checkboxProps
                                                            .styles[b],
                                                    ),
                                                },
                                            ),
                                            this._checked[b] ?
                                                "check_box"
                                            :   "check_box_outline_blank",
                                        ),
                                    )
                                : "avatar" == this._leading ?
                                    _R(
                                        _M.Avatar,
                                        Object.assign(
                                            {},
                                            {
                                                key: 0,
                                                alt: a[0] || "",
                                                src: a[2],
                                            },
                                            this._props.avatar,
                                        ),
                                        a[0] ? a[0][0].toUpperCase() : "",
                                    )
                                : "icon" == this._leading ?
                                    _R(
                                        _M.ListItemIcon,
                                        { key: 0 },
                                        _R(
                                            _M.Icon,
                                            Object.assign(
                                                {},
                                                this._iconProps.gprops,
                                                this._iconProps.props[b],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._iconProps.gstyles,
                                                        this._iconProps.styles[
                                                            b
                                                        ],
                                                    ),
                                                },
                                            ),
                                            a[2],
                                        ),
                                    )
                                :   null,
                                _R(
                                    _M.ListItemText,
                                    {
                                        key: 1,
                                        primary: _R(
                                            _M.Typography,
                                            Object.assign(
                                                {},
                                                this._titleProps.gprops,
                                                this._titleProps.props[b],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._titleProps
                                                            .gstyles,
                                                        this._titleProps.styles[
                                                            b
                                                        ],
                                                    ),
                                                },
                                            ),
                                            a[0],
                                        ),
                                        secondary: _R(
                                            _M.Typography,
                                            Object.assign(
                                                {},
                                                this._bodyProps.gprops,
                                                this._bodyProps.props[b],
                                                {
                                                    style: Object.assign(
                                                        {},
                                                        this._bodyProps.gstyles,
                                                        this._bodyProps.styles[
                                                            b
                                                        ],
                                                    ),
                                                },
                                            ),
                                            a[1] || null,
                                        ),
                                        inset: this._inset,
                                        disableTypography: !0,
                                    },
                                    null,
                                ),
                                a[3] &&
                                    _R(
                                        _M.ListItemSecondaryAction,
                                        { key: 2 },
                                        "text" == this._trailing ?
                                            _R(
                                                _M.Typography,
                                                Object.assign(
                                                    {},
                                                    this._actionProps.gprops,
                                                    this._actionProps.props[b],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._actionProps
                                                                .gstyles,
                                                            this._actionProps
                                                                .styles[b],
                                                        ),
                                                    },
                                                ),
                                                a[3],
                                            )
                                        :   _R(
                                                _M.IconButton,
                                                {
                                                    size:
                                                        this._actionProps.gprops
                                                            .buttonsize ||
                                                        this._actionProps.props[
                                                            b
                                                        ].buttonsize,
                                                    onClick:
                                                        platform.ios ? null : (
                                                            this._onaction.bind(
                                                                this,
                                                                b,
                                                                a[3],
                                                            )
                                                        ),
                                                    onTouchEnd:
                                                        platform.ios ?
                                                            this._onaction.bind(
                                                                this,
                                                                b,
                                                                a[3],
                                                            )
                                                        :   null,
                                                },
                                                _R(
                                                    _M.Icon,
                                                    Object.assign(
                                                        {},
                                                        this._actionProps
                                                            .gprops,
                                                        this._actionProps.props[
                                                            b
                                                        ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this
                                                                    ._actionProps
                                                                    .gstyles,
                                                                this
                                                                    ._actionProps
                                                                    .styles[b],
                                                            ),
                                                        },
                                                    ),
                                                    a[3],
                                                ),
                                            ),
                                    ),
                            ],
                        );
                    }),
                ],
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `onlongtouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnLongTouch(a) {
        this._longTouch = a;
    }
/**
 * Sets the `onselect` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSelect(a) {
        this._select = a;
    }
/**
 * Sets the `onaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnAction(a) {
        this._onAction = a;
    }
/**
 * Sets the `avatarsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setAvatarSize(a) {
        "avatar" != !this._leading &&
            ((this._props.avatar.size = a), this._render());
    }
    set avatarSize(a) {
        "avatar" != !this._leading &&
            ((this._props.avatar.size = a), this._render());
    }
/**
 * avatarSize
 * Context: get avatarSize() {
 * @method avatarSize
 * @public
 */
    get avatarSize() {
        return this._props.avatar.size;
    }
/**
 * Sets the `avatarvariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setAvatarVariant(a) {
        this._props.avatar.variant = a.toLowerCase();
        this._render();
    }
    set avatarVariant(a) {
        this._props.avatar.variant = a.toLowerCase();
        this._render();
    }
/**
 * avatarVariant
 * Context: get avatarVariant() {
 * @method avatarVariant
 * @public
 */
    get avatarVariant() {
        return this._props.avatar.variant;
    }
/**
 * Returns the current value of `selecteditems`.
 * @returns {any} Current value of `selecteditems`.
 */
    getSelectedItems() {
        return this._checked.reduce((a, b, c) => {
            !0 === b && a.push(c);
            return a;
        }, []);
    }
/**
 * Returns the current value of `selectedtitles`.
 * @returns {any} Current value of `selectedtitles`.
 */
    getSelectedTitles() {
        return this._checked.reduce((a, b, c) => {
            !0 === b && a.push(this._list[c][0]);
            return a;
        }, []);
    }
    set checkboxColor(a = "") {
        a = a.toLowerCase();
        "inherit,primary,secondary,action,error".includes(a) ?
            ((this._checkboxProps.gprops.color = a),
            delete this._checkboxProps.gstyles.color)
        :   (delete this._checkboxProps.gprops.color,
            (this._checkboxProps.gstyles.color = a));
        this._checkboxProps.props.forEach(b => delete b.color);
        this._checkboxProps.styles.forEach(b => delete b.color);
        this._checkboxColor = a;
        this._render();
    }
/**
 * checkboxColor
 * Context: get checkboxColor() {
 * @method checkboxColor
 * @public
 */
    get checkboxColor() {
        return this._checkboxColor;
    }
/**
 * Sets the `checkboxcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCheckboxColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setCheckboxColorByIndex(c, b);
    }
/**
 * Sets the `checkboxcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCheckboxColorByIndex(a, b = "") {
        b = b.toLowerCase();
        "inherit,primary,secondary,action".includes(b) ?
            ((this._checkboxProps.props[a].color = b),
            delete this._checkboxProps.styles[a].color)
        :   (delete this._checkboxProps.props[a].color,
            (this._checkboxProps.styles[a].color = b));
        this._render();
    }
    set checkboxSize(a) {
        this._checkboxSize = a;
        (
            "string" == typeof a &&
            "inherit,small,medium,large".includes(a.toLowerCase())
        ) ?
            ((this._checkboxSize = a.toLowerCase()),
            (this._checkboxProps.gprops.fontSize = this._checkboxSize),
            delete this._checkboxProps.gstyles.fontSize)
        :   (delete this._checkboxProps.gprops.fontSize,
            (this._checkboxProps.gstyles.fontSize = a));
        this._checkboxProps.props.forEach(b => delete b.fontSize);
        this._checkboxProps.styles.forEach(b => delete b.fontSize);
        this._render();
    }
/**
 * checkboxSize
 * Context: get checkboxSize() {
 * @method checkboxSize
 * @public
 */
    get checkboxSize() {
        return this._checkboxSize;
    }
/**
 * Sets the `checkboxsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCheckboxSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setCheckboxSizeByIndex(c, b);
    }
/**
 * Sets the `checkboxsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCheckboxSizeByIndex(a, b) {
        (
            "string" == typeof b &&
            "inherit,small,medium,large".includes(b.toLowerCase())
        ) ?
            ((this._checkboxProps.props[a].fontSize = b.toLowerCase()),
            (this._checkboxProps.styles[a].fontSize = void 0))
        :   ((this._checkboxProps.props[a].fontSize = void 0),
            (this._checkboxProps.styles[a].fontSize = b));
        this._render();
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        let c = a;
        "string" == typeof c && (c = this._list.findIndex(d => d[0] == a));
        this.setIconByIndex(c, b);
    }
/**
 * Sets the `iconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconByIndex(a, b = "") {
        this._list[a][2] = b.toLowerCase();
        this._render();
    }
    set iconColor(a) {
        this._iconColor = a = a.toLowerCase();
        "inherit,primary,secondary,action,error".includes(a) ?
            ((this._iconProps.gprops.color = a),
            delete this._iconProps.gstyles.color)
        :   (delete this._iconProps.gprops.color,
            (this._iconProps.gstyles.color = a));
        this._iconProps.props.forEach(b => delete b.color);
        this._iconProps.styles.forEach(b => delete b.color);
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b = "") {
        b = b.toLowerCase();
        "inherit,primary,secondary,action".includes(b) ?
            ((this._iconProps.props[a].color = b),
            (this._iconProps.styles[a].color = void 0))
        :   ((this._iconProps.props[a].color = void 0),
            (this._iconProps.styles[a].color = b));
        this._render();
    }
    set iconSize(a) {
        this._iconSize = a;
        (
            "string" == typeof a &&
            "inherit,small,medium,large".includes(a.toLowerCase())
        ) ?
            ((this._iconSize = a.toLowerCase()),
            (this._iconProps.gprops.fontSize = this._iconSize),
            delete this._iconProps.gstyles.fontSize)
        :   (delete this._iconProps.gprops.fontSize,
            (this._iconProps.gstyles.fontSize = a));
        this._iconProps.props.forEach(b => delete b.fontSize);
        this._iconProps.styles.forEach(b => delete b.fontSize);
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconSize;
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        (
            "string" == typeof b &&
            "inherit,small,medium,large".includes(b.toLowerCase())
        ) ?
            ((this._iconProps.props[a].fontSize = b.toLowerCase()),
            (this._iconProps.styles[a].fontSize = void 0))
        :   ((this._iconProps.props[a].fontSize = void 0),
            (this._iconProps.styles[a].fontSize = b));
        this._render();
    }
/**
 * Sets the `titletext` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleText(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTitleTextByIndex(c, b);
    }
/**
 * Sets the `titletextbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextByIndex(a, b) {
        this._list[a][0] = b;
        this._render();
    }
    set titleTextColor(a = "") {
        a = a.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            (this._titleProps.gprops.color = a),
            delete this._titleProps.gstyles.color)
        :   (delete this._titleProps.gprops.color,
            (this._titleProps.gstyles.color = a));
        this._titleProps.props.forEach(b => delete b.color);
        this._titleProps.styles.forEach(b => delete b.color);
        this._titleTextColor = a;
        this._render();
    }
/**
 * titleTextColor
 * Context: get titleTextColor() {
 * @method titleTextColor
 * @public
 */
    get titleTextColor() {
        return this._titleTextColor;
    }
/**
 * Sets the `titletextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTitleTextColorByIndex(c, b);
    }
/**
 * Sets the `titletextcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextColorByIndex(a, b = "") {
        b = b.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
            ("textprimary" == b ?
                (b = "textPrimary")
            :   "textsecondary" == b && (b = "textSecondary"),
            (this._titleProps.props[a].color = b),
            (this._titleProps.styles[a].color = void 0))
        :   ((this._titleProps.props[a].color = void 0),
            (this._titleProps.styles[a].color = b));
        this._render();
    }
    set titleTextWeight(a = "regular") {
        a = a.toLowerCase();
        this._titleProps.gstyles.fontWeight = _weight(a);
        this._titleProps.styles.forEach(b => delete b.fontWeight);
        this._titleTextWeight = a;
        this._render();
    }
/**
 * titleTextWeight
 * Context: get titleTextWeight() {
 * @method titleTextWeight
 * @public
 */
    get titleTextWeight() {
        return this._titleTextWeight;
    }
/**
 * Sets the `titletextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTitleTextWeightByIndex(c, b);
    }
/**
 * Sets the `titletextweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextWeightByIndex(a, b = "regular") {
        this._titleProps.styles[a].fontWeight = _weight(b);
        this._render();
    }
    set titleTextSize(a) {
        this._titleProps.gstyles.fontSize = a;
        this._titleProps.styles.forEach(b => delete b.fontSize);
        this._titleTextSize = a;
        this._render();
    }
/**
 * titleTextSize
 * Context: get titleTextSize() {
 * @method titleTextSize
 * @public
 */
    get titleTextSize() {
        return this._titleTextSize;
    }
/**
 * Sets the `titletextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTitleTextSizeByIndex(c, b);
    }
/**
 * Sets the `titletextsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleTextSizeByIndex(a, b) {
        this._titleProps.styles[a].fontSize = b;
        this._render();
    }
    set titleOffset(a) {
        this._titleProps.gstyles.marginLeft = a;
        this._titleProps.styles.forEach(b => delete b.marginLeft);
        this._titleOffset = a;
        this._render();
    }
/**
 * titleOffset
 * Context: get titleOffset() {
 * @method titleOffset
 * @public
 */
    get titleOffset() {
        return this._titleOffset;
    }
/**
 * Sets the `bodytext` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBodyText(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setBodyTextByIndex(c, b);
    }
/**
 * Sets the `bodytextbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBodyTextByIndex(a, b) {
        this._list[a][1] = b;
        this._render();
    }
    set bodyTextColor(a) {
        a = a.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            (this._bodyProps.gprops.color = a),
            delete this._bodyProps.gstyles.color)
        :   (delete this._bodyProps.gprops.color,
            (this._bodyProps.gstyles.color = a));
        this._bodyProps.props.forEach(b => delete b.color);
        this._bodyProps.styles.forEach(b => delete b.color);
        this._bodyTextColor = a;
        this._render();
    }
/**
 * bodyTextColor
 * Context: get bodyTextColor() {
 * @method bodyTextColor
 * @public
 */
    get bodyTextColor() {
        return this._bodyTextColor;
    }
/**
 * Sets the `bodytextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBodyTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setBodyTextColorByIndex(c, b);
    }
/**
 * Sets the `bodytextcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBodyTextColorByIndex(a, b) {
        b = b.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
            ("textprimary" == b ?
                (b = "textPrimary")
            :   "textsecondary" == b && (b = "textSecondary"),
            (this._bodyProps.props[a].color = b),
            (this._bodyProps.styles[a].color = void 0))
        :   ((this._bodyProps.props[a].color = void 0),
            (this._bodyProps.styles[a].color = b));
        this._render();
    }
    set bodyTextSize(a) {
        this._bodyProps.gstyles.fontSize = a;
        this._bodyProps.styles.forEach(b => delete b.fontSize);
        this._bodyTextSize = a;
        this._render();
    }
/**
 * bodyTextSize
 * Context: get bodyTextSize() {
 * @method bodyTextSize
 * @public
 */
    get bodyTextSize() {
        return this._bodyTextSize;
    }
/**
 * Sets the `bodytextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBodyTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setBodyTextSizeByIndex(c, b);
    }
/**
 * Sets the `bodytextsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBodyTextSizeByIndex(a, b) {
        this._bodyProps.styles[a].fontSize = b;
        this._render();
    }
    set bodyTextWeight(a = "") {
        a = a.toLowerCase();
        this._bodyProps.gstyles.fontWeight = _weight(a);
        this._bodyProps.styles.forEach(b => delete b.fontWeight);
        this._bodyTextWeight = a;
        this._render();
    }
/**
 * bodyTextWeight
 * Context: get bodyTextWeight() {
 * @method bodyTextWeight
 * @public
 */
    get bodyTextWeight() {
        return this._bodyTextWeight;
    }
/**
 * Sets the `bodytextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBodyTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setBodyTextWeightByIndex(c, b);
    }
/**
 * Sets the `bodytextweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBodyTextWeightByIndex(a, b = "") {
        b = b.toLowerCase();
        this._bodyProps.styles[a].fontWeight = _weight(b);
        this._render();
    }
    set bodyOffset(a) {
        this._bodyProps.gstyles.marginLeft = a;
        this._bodyProps.styles.forEach(b => delete b.marginLeft);
        this._bodyOffset = a;
        this._render();
    }
/**
 * bodyOffset
 * Context: get bodyOffset() {
 * @method bodyOffset
 * @public
 */
    get bodyOffset() {
        return this._bodyOffset;
    }
/**
 * Sets the `actiontext` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionText(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setActionTextByIndex(c, b);
    }
/**
 * Sets the `actiontextbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionTextByIndex(a, b) {
        this._list[a][3] = b;
        this._render();
    }
    set actionTextColor(a) {
        a = a.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            (this._actionProps.gprops.color = a),
            delete this._actionProps.gstyles.color)
        :   (delete this._actionProps.gprops.color,
            (this._actionProps.gstyles.color = a));
        this._actionProps.props.forEach(b => delete b.color);
        this._actionProps.styles.forEach(b => delete b.color);
        this._actionTextColor = a;
        this._render();
    }
/**
 * actionTextColor
 * Context: get actionTextColor() {
 * @method actionTextColor
 * @public
 */
    get actionTextColor() {
        return this._actionTextColor;
    }
/**
 * Sets the `actiontextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionTextColor(a, b = "") {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setActionTextColorByIndex(c, b);
    }
/**
 * Sets the `actiontextcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionTextColorByIndex(a, b = "") {
        b = b.toLowerCase();
        "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
            ("textprimary" == b ?
                (b = "textPrimary")
            :   "textsecondary" == b && (b = "textSecondary"),
            (this._actionProps.props[a].color = b),
            (this._actionProps.styles[a].color = void 0))
        :   ((this._actionProps.props[a].color = void 0),
            (this._actionProps.styles[a].color = b));
        this._render();
    }
    set actionTextSize(a) {
        this._actionProps.gstyles.fontSize = a;
        this._actionProps.styles.forEach(b => delete b.fontSize);
        this._actionTextSize = a;
        this._render();
    }
/**
 * actionTextSize
 * Context: get actionTextSize() {
 * @method actionTextSize
 * @public
 */
    get actionTextSize() {
        return this._actionTextSize;
    }
/**
 * Sets the `actiontextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setActionTextSizeByIndex(c, b);
    }
/**
 * Sets the `actiontextsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionTextSizeByIndex(a, b) {
        this._actionProps.styles[a].fontSize = b;
        this._render();
    }
    set actionTextWeight(a = "") {
        a = a.toLowerCase();
        this._actionProps.gstyles.fontWeight = _weight(a);
        this._actionProps.styles.forEach(b => delete b.fontWeight);
        this._actionTextWeight = a;
        this._render();
    }
/**
 * actionTextWeight
 * Context: get actionTextWeight() {
 * @method actionTextWeight
 * @public
 */
    get actionTextWeight() {
        return this._actionTextWeight;
    }
/**
 * Sets the `actiontextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setActionTextWeightByIndex(c, b);
    }
/**
 * Sets the `actiontextweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionTextWeightByIndex(a, b = "") {
        b = b.toLowerCase();
        this._actionProps.styles[a].fontWeight = _weight(b);
        this._render();
    }
/**
 * Sets the `actionicon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionIcon(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setActionIconByIndex(c, b);
    }
/**
 * Sets the `actioniconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionIconByIndex(a, b) {
        this._list[a][3] = b;
        this._render();
    }
    set actionIconColor(a = "") {
        a = a.toLowerCase();
        "inherit,primary,secondary,action,error".includes(a) ?
            ((this._actionProps.gprops.color = a),
            delete this._actionProps.gstyles.color)
        :   (delete this._actionProps.gprops.color,
            (this._actionProps.gstyles.color = a));
        this._actionProps.props.forEach(b => delete b.color);
        this._actionProps.styles.forEach(b => delete b.color);
        this._actionIconColor = a;
        this._render();
    }
/**
 * actionIconColor
 * Context: get actionIconColor() {
 * @method actionIconColor
 * @public
 */
    get actionIconColor() {
        return this._actionIconColor;
    }
/**
 * Sets the `actioniconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setActionIconColorByIndex(c, b);
    }
/**
 * Sets the `actioniconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionIconColorByIndex(a, b) {
        b = b.toLowerCase();
        "inherit,primary,secondary,action".includes(b) ?
            ((this._actionProps.props[a].color = b),
            (this._actionProps.styles[a].color = void 0))
        :   ((this._actionProps.props[a].color = void 0),
            (this._actionProps.styles[a].color = b));
        this._render();
    }
    set actionIconSize(a) {
        "string" == typeof a ?
            ((a = a.toLowerCase()),
            (this._actionProps.gprops.buttonsize =
                "small" == a ? "small" : "medium"),
            (this._actionProps.gprops.fontSize = "medium" == a ? "inherit" : a),
            delete this._actionProps.gstyles.fontSize)
        :   ((this._actionProps.gprops.buttonsize =
                20 > a ? "small" : "medium"),
            delete this._actionProps.gprops.fontSize,
            (this._actionProps.gstyles.fontSize = a));
        this._actionProps.props.forEach(b => delete b.fontSize);
        this._actionProps.styles.forEach(b => delete b.fontSize);
        this._actionIconSize = a;
        this._render();
    }
/**
 * actionIconSize
 * Context: get actionIconSize() {
 * @method actionIconSize
 * @public
 */
    get actionIconSize() {
        return this._actionIconSize;
    }
/**
 * Sets the `actioniconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setActionIconSizeByIndex(c, b);
    }
/**
 * Sets the `actioniconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionIconSizeByIndex(a, b) {
        "string" == typeof b ?
            ((b = b.toLowerCase()),
            (this._actionProps.props[a].buttonsize =
                "small" == b ? "small" : "medium"),
            (this._actionProps.props[a].fontSize =
                "medium" == b ? "inherit" : b),
            (this._actionProps.styles[a].fontSize = void 0))
        :   ((this._actionProps.props[a].buttonsize =
                20 > b ? "small" : "medium"),
            (this._actionProps.props[a].fontSize = void 0),
            (this._actionProps.styles[a].fontSize = b));
        this._render();
    }
    set textSize(a) {
        this.setTextSize(a, a);
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        a && (this.titleTextSize = a);
        b && (this.bodyTextSize = b);
    }
    set textColor(a) {
        this.setTextColor(a, a);
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        a && (this.titleTextColor = a);
        b && (this.bodyTextColor = b);
    }
    set textWeight(a) {
        this.setTextWeight(a, a);
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        a && (this.titleTextWeight = a);
        b && (this.bodyTextWeight = b);
    }
    set textOffset(a) {
        this.bodyOffset = this.titleOffset = a;
    }
    set label(a) {
        this._label = a;
        this._render();
    }
/**
 * label
 * Context: get label() {
 * @method label
 * @public
 */
    get label() {
        return this._label;
    }
/**
 * Sets the `label` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLabel(a) {
        this.label = a;
    }
    set list(a) {
        this._formatList(a);
        this._checked = [];
        this._titleProps.props.splice(this._list.length);
        this._titleProps.styles.splice(this._list.length);
        this._bodyProps.props.splice(this._list.length);
        this._bodyProps.styles.splice(this._list.length);
        this._checkboxProps.props.splice(this._list.length);
        this._checkboxProps.styles.splice(this._list.length);
        this._iconProps.props.splice(this._list.length);
        this._iconProps.styles.splice(this._list.length);
        this._actionProps.props.splice(this._list.length);
        this._actionProps.styles.splice(this._list.length);
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this.list = a;
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._list;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c, d, e) {
        "number" == typeof e ?
            (this._list.splice(e, 0, [a, b, c, d]),
            this._checked.splice(e, 0, !1))
        :   (this._list.push([a, b, c, d]), this._checked.push(!1));
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._checked.splice(a, 1);
        this._titleProps.props.splice(a, 1);
        this._titleProps.styles.splice(a, 1);
        this._bodyProps.props.splice(a, 1);
        this._bodyProps.styles.splice(a, 1);
        this._iconProps.props.splice(a, 1);
        this._iconProps.styles.splice(a, 1);
        this._checkboxProps.props.splice(a, 1);
        this._checkboxProps.styles.splice(a, 1);
        this._actionProps.props.splice(a, 1);
        this._actionProps.styles.splice(a, 1);
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a = "") {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        this.removeItem(a);
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        const a = this._list[0];
        this.removeItemByIndex(0);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._list[this._list.length - 1];
        this.removeItemByIndex(this._list.length - 1);
        return a;
    }
    set selectable(a) {
        this._selectable = a;
        this._render();
    }
/**
 * selectable
 * Context: get selectable() {
 * @method selectable
 * @public
 */
    get selectable() {
        return this._selectable;
    }
/**
 * Sets the `selectable` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSelectable(a) {
        this.selectable = a;
    }
/**
 * Sets the `item` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItem(a, b, c, d, e) {
        const f = this._list.findIndex(g => g[0] == a);
        this.setItemByIndex(f, b, c, d, e);
    }
/**
 * Sets the `itembyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemByIndex(a, b, c, d, e) {
        "string" == typeof b && (this._list[a][0] = b);
        "string" == typeof c && (this._list[a][1] = c);
        "string" == typeof d && (this._list[a][2] = d);
        "string" == typeof e && (this._list[a][3] = e);
        this._render();
    }
/**
 * Returns the current value of `item`.
 * @returns {any} Current value of `item`.
 */
    getItem(a, b) {
        var c = this._list.findIndex(d => d[0].trim() == a.trim());
        return this.getItemByIndex(c, b);
    }
/**
 * Returns the current value of `itembyindex`.
 * @returns {any} Current value of `itembyindex`.
 */
    getItemByIndex(a, b) {
        if (!(0 > a)) {
            a = this._list[a];
            var c = null;
            a && b ?
                (c = { title: a[0], body: a[1], image: a[2], action: a[3] })
            :   a && (c = [a[2], a[0], a[1], a[3]]);
            return c;
        }
    }
/**
 * deselectAll
 * Context: deselectAll() {
 * @method deselectAll
 * @public
 */
    deselectAll() {
        this._checked = [];
        this._render();
    }
/**
 * selectItem
 * Context: selectItem(a = "") {
 * @method selectItem
 * @public
 */
    selectItem(a = "") {
        const b = this._list.findIndex(c => c[0] == a);
        this.selectItemByIndex(b);
    }
/**
 * selectItemByIndex
 * Context: selectItemByIndex(a) {
 * @method selectItemByIndex
 * @public
 */
    selectItemByIndex(a) {
        this._checked[a] = !0;
        this._render();
    }
    set elevation(a) {
        this._paperProps.gprops.elevation = a;
        this._render();
    }
/**
 * elevation
 * Context: get elevation() {
 * @method elevation
 * @public
 */
    get elevation() {
        return this._paperProps.gprops.elevation;
    }
/**
 * Sets the `elevation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setElevation(a) {
        this.elevation = a;
    }
/**
 * Sets the `backcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBackColor(a) {
        this._paperProps.gstyles.backgroundColor = a;
        this._render();
    }
    set backColor(a) {
        this._paperProps.gstyles.backgroundColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._paperProps.gstyles.backgroundColor;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._paperProps.gstyles.backgroundColor = "";
        this._paperProps.gstyles.backgroundImage = "url('" + a + "')";
        this._paperProps.gstyles.backgroundSize = "cover";
        this._paperProps.gstyles.backgroundPosition = "center";
        this._paperProps.gstyles.backgroundRepeat = "no-repeat";
        this._render();
    }
    set textSize1(a) {
        this.titleTextSize = a;
    }
/**
 * textSize1
 * Context: get textSize1() {
 * @method textSize1
 * @public
 */
    get textSize1() {
        return this.titleTextSize;
    }
    set textSize2(a) {
        this.bodyTextSize = a;
    }
/**
 * textSize2
 * Context: get textSize2() {
 * @method textSize2
 * @public
 */
    get textSize2() {
        return this.bodyTextSize;
    }
    set textColor1(a) {
        this.titleTextColor = a;
    }
/**
 * textColor1
 * Context: get textColor1() {
 * @method textColor1
 * @public
 */
    get textColor1() {
        return this.titleTextColor;
    }
    set textColor2(a) {
        this.bodyTextColor = a;
    }
/**
 * textColor2
 * Context: get textColor2() {
 * @method textColor2
 * @public
 */
    get textColor2() {
        return this.bodyTextColor;
    }
    set outlined(a) {
        this._paperProps.gprops.variant = a ? "outlined" : "elevation";
        this._render();
    }
/**
 * outlined
 * Context: get outlined() {
 * @method outlined
 * @public
 */
    get outlined() {
        return "outlined" == this._paperProps.gprops.variant;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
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
/**
 * Sets the `itempadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemPadding(a, b, c, d, e = "rem") {
        e = e.toLowerCase();
        this._itemPad.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemPad.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemPad.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemPad.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemPad.mode = e;
        this._render();
    }
    set itemPadding(a) {
        this.setItemPadding(...a);
    }
/**
 * itemPadding
 * Context: get itemPadding() {
 * @method itemPadding
 * @public
 */
    get itemPadding() {
        return this._itemPad;
    }
/**
 * highlightItem
 * Context: highlightItem(a) {
 * @method highlightItem
 * @public
 */
    highlightItem(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        this.highlightItemByIndex(b);
    }
/**
 * highlightItemByIndex
 * Context: highlightItemByIndex(a) {
 * @method highlightItemByIndex
 * @public
 */
    highlightItemByIndex(a) {
        0 > a ||
            !(a = this._div.querySelectorAll(".MuiListItem-root")[a]) ||
            (a.style.backgroundColor =
                ui.theme.dark ? "#50565a" : "rgba(0,0,0,0.15)");
    }
/**
 * removeHighlight
 * Context: removeHighlight(a) {
 * @method removeHighlight
 * @public
 */
    removeHighlight(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        this.removeHighlightByIndex(b);
    }
/**
 * removeHighlightByIndex
 * Context: removeHighlightByIndex(a) {
 * @method removeHighlightByIndex
 * @public
 */
    removeHighlightByIndex(a) {
        0 > a ||
            !(a = this._div.querySelectorAll(".MuiListItem-root")[a]) ||
            (a.style.backgroundColor = null);
    }
/**
 * Sets the `itemstyle` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemStyle(a, b) {
        var c = this._list.findIndex(d => d[0] == a);
        this.setItemStyleByIndex(c, b);
    }
/**
 * Sets the `itemstylebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemStyleByIndex(a, b) {
        0 > a ||
            !(a = this._div.querySelectorAll(".MuiListItem-root")[a]) ||
            (a.style = b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemStyle(a) {
        var b = this._list.findIndex(c => c[0] == a);
        this.removeItemStyleByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemStyleByIndex(a) {
        0 > a ||
            !(a = this._div.querySelectorAll(".MuiListItem-root")[a]) ||
            (a.style = "");
    }
/**
 * Sets the `itemcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setItemColorByIndex(c, b);
    }
/**
 * Sets the `itemcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._itemProps.styles[a].backgroundColor = _cssColor(b, b)))
        :   delete this._itemProps.styles[a].backgroundColor;
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Menu` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Menu} The initialized control.
 */
ui.addMenu = function (a, b, c, d, e) {
    return new ui.Menu(a, b, c, d, e);
};
ui.Menu = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(null, d, e, c, "Menu");
        this._menus = b || [];
        this._formatList(b);
        (this._parent = a) && this._initParent();
        this._props.id = "menu-" + this._id;
        this._props.keepMounted = !0;
        this._icon = this._props.open = !1;
        this._color = "inherit";
        this._disabledItems = [];
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ((this._fontFile = ui._fontFile), (this._fontName = ui._fontName));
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
        ui._routesObj.push({ path: this._hash, view: this, dialog: !0 });
    }
    _initProps() {
        this._props.anchorEl = this._parent ? this._parent._div : null;
        this._icon = this._options.includes("icon");
        this._color = this._getColor();
    }
    _formatList(a) {
        this._menus =
            "string" == typeof a ? a.split(",").map(b => b.trim())
            : "object" == typeof a ? JSON.parse(JSON.stringify(a))
            : [];
    }
    _getColor() {
        return (
            this._options.includes("primary") ? "primary"
            : this._options.includes("secondary") ? "secondary"
            : this._options.includes("error") ? "error"
            : "inherit"
        );
    }
    _onClick(a, b, c) {
        if (this._touch) {
            var d = "";
            this._icon &&
                ((d = a.split(":")),
                (a = d[1] || d[0]),
                (d = d[1] ? d[0] : ""));
            this._touch(a, d, b, this._getEventObject(c, null, null, "touch"));
        }
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._props.open = !1;
        this._render();
    }
    _onClose() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._props.open = !1;
        this._render();
        this._close && this._close();
    }
    _clearParent() {
        this._parent._props["aria-haspopup"] = !1;
        this._parent._props["aria-controls"] = "";
        this._parent._render();
    }
    _initParent() {
        this._parent._props["aria-haspopup"] = !0;
        this._parent._props["aria-controls"] = this._props.id;
        this._parent._render();
    }
    _getIndexByName(a) {
        var b = this._menus.indexOf(a.trim());
        this._icon &&
            (b = this._menus
                .map(c => {
                    c = c.split(":");
                    return c[1] ? c[1].trim() : c[0].trim();
                })
                .indexOf(a.trim()));
        return b;
    }
    _setFontName() {
        this._ref
            .querySelectorAll("*:not(:empty):not(.material-icons)")
            .forEach(a => (a.style.fontFamily = this._fontName));
    }
    _render() {
        this._ctl = _R(
            _M.Menu,
            Object.assign({}, this._props, {
                onClose: this._onClose.bind(this),
                style: Object.assign({}, this._style, {
                    paddingTop: 0,
                    paddingBottom: 0,
                }),
                ref: a => {
                    a &&
                        ((this._ref = a),
                        this._fontName && this._setFontName());
                },
                id: "menu_" + this._id,
            }),
            this._menus.map((a, b) => {
                a = a.trim();
                var c;
                if (":" == a[0])
                    a = _R(
                        _M.ListSubheader,
                        { key: b, style: { position: "relative" } },
                        a.replace(":", ""),
                    );
                else {
                    this._icon && (c = "string" == typeof a ? a.split(":") : a);
                    var d = {};
                    this._urls[b] &&
                        ((d.component = "a"),
                        (d.href = this._urls[b]),
                        this._newtabs[b] && (d.target = "_blank"));
                    a = _R(
                        _M.MenuItem,
                        Object.assign({}, d, {
                            key: b,
                            onClick:
                                platform.ios ? null : (
                                    this._onClick.bind(this, a, b)
                                ),
                            onTouchEnd:
                                platform.ios ?
                                    this._onClick.bind(this, a, b)
                                :   null,
                            dense: this._options.includes("dense"),
                            disabled: this._disabledItems[b],
                            style: Object.assign({}, this._itemPad),
                        }),
                        this._icon ?
                            [
                                _R(
                                    _M.Icon,
                                    {
                                        key: 1,
                                        style: { fontSize: 20 },
                                        color: this._color,
                                    },
                                    c[0],
                                ),
                                _R(_M.ListItemText, {
                                    key: 2,
                                    primary: c[1] || c[0],
                                    style: { marginLeft: 12 },
                                }),
                            ]
                        :   a,
                    );
                }
                return a;
            }),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            var a = document.querySelector("#menu_" + this._id);
            let b;
            a &&
                ((a.style.zIndex = 1301),
                (b = a.querySelector(
                    ".MuiPaper-root.MuiMenu-paper.MuiPopover-paper.MuiPaper-rounded",
                )),
                (b.style.width = _W(this._width)),
                (b.style.height = _H(this._height)),
                (a = a.querySelector(".MuiMenu-list.MuiList-padding")),
                (a.style.padding = 0));
        });
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show(a, b) {
        a && b && "number" == typeof a && "number" == typeof b ?
            ((this._props.anchorEl = null),
            (this._props.anchorReference = "anchorPosition"),
            (this._props.anchorPosition = { top: b, left: a }))
        :   a &&
            ((this._parent = a),
            this._initParent(),
            (this._props.anchorEl = a._div));
        this._props.open = !0;
        this._render();
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._props.open = !1;
        this._render();
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this._formatList(a);
        this._disabledItems = [];
        this._render();
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._menus;
    }
    set list(a) {
        this.setList(a);
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._menus;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b) {
        "number" != typeof b ?
            this._menus.push(a)
        :   (this._menus.splice(b, 0, a), this._disabledItems.splice(b, 0, !1));
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        0 > a ||
            (this._menus.splice(a, 1),
            this._disabledItems.splice(a, 1),
            this._render());
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        if ("string" == typeof a) {
            a = a.trim();
            var b = this._menus.indexOf(a);
            this._icon &&
                (b = this._menus
                    .map(c => {
                        c = c.split(":");
                        return c[1] ? c[1].trim() : c[0].trim();
                    })
                    .indexOf(a));
            this.removeItemByIndex(b);
        }
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        this.removeItemByName(a);
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        let a = this._menus[this._menus.length - 1];
        this.removeItemByIndex(this._menus.length - 1);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        let a = this._menus[0];
        this.removeItemByIndex(0);
        return a;
    }
/**
 * Sets the `position` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPosition(a, b) {
        this._style.marginLeft = a + "px";
        this._style.marginTop = b + "px";
        this._render();
    }
/**
 * Sets the `autofocus` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setAutoFocus(a) {
        this._props.autoFocus = a;
        this._render();
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        "number" != typeof a ||
            "boolean" != typeof b ||
            0 > a ||
            ((this._disabledItems[a] = !b), this._render());
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        return "number" != typeof a || 0 > a ? null : !this._disabledItems[a];
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        "string" == typeof a &&
            "boolean" == typeof b &&
            this.setEnabled(this._getIndexByName(a), b);
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        return "string" != typeof a ? null : (
                !this._disabledItems[this._getIndexByName(a)]
            );
    }
    set fontFile(a) {
        if ("string" == typeof a && a.includes(".")) {
            this._fontFile = a;
            this._fontName = a.split("/").pop().split(".")[0] + this._id;
            var b = document.createElement("style");
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild(b);
            this._setFontName();
        }
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
/**
 * Sets the `fontfile` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontFile(a) {
        this.fontFile = a;
    }
/**
 * Sets the `itempadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemPadding(a, b, c, d, e = "rem") {
        e = e.toLowerCase();
        this._itemPad.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemPad.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemPad.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemPad.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemPad.mode = e;
        this._render();
    }
    set itemPadding(a) {
        this.setItemPadding(...a);
    }
/**
 * itemPadding
 * Context: get itemPadding() {
 * @method itemPadding
 * @public
 */
    get itemPadding() {
        return this._itemPad;
    }
/**
 * Sets the `urls` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setUrls(a) {
        this._urls = a;
        this._render();
    }
/**
 * Returns the current value of `urls`.
 * @returns {any} Current value of `urls`.
 */
    getUrls() {
        return this._urls;
    }
/**
 * urls
 * Context: get urls() {
 * @method urls
 * @public
 */
    get urls() {
        return this._urls;
    }
/**
 * Sets the `urlbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setUrlByIndex(a, b, c) {
        this._urls[a] = b;
        this._newtabs[a] = c;
        this._render();
    }
/**
 * Returns the current value of `urlbyindex`.
 * @returns {any} Current value of `urlbyindex`.
 */
    geturlByIndex(a) {
        return this._urls[a];
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
    }
};

//===========================================================================================================================================================================

ui.load = function (a, b) {
    return $jscomp.asyncExecutePromiseGeneratorFunction(function* () {
        ui._page_rendering = !0;
        var c = null,
            d = null;
        ui._cfg = { parents: {}, pages: {}, pageCount: 0, loadedPageCount: 0 };
        a && (ui._cfg.parents = a);
        try {
            _hybrid ?
                ((d = $file.read("~pages.json")), (c = yield JSON.parse(d)))
            :   ((d = yield fetch("~pages.json")),
                d.ok && (c = yield d.json()));
        } catch (f) {
            console.log("Error: No pages available!");
        }
        if (c) {
            ui._cfg.pages = c;
            d = c.pages;
            !1 === c.settings.portrait &&
                _hybrid &&
                app.SetOrientation("Landscape");
            c.theme &&
                (ui.setThemeColor(c.theme.primary, c.theme.secondary),
                ui.setTheme(c.theme.mode || ""),
                c.theme.fontFile && ui.setFontFile(c.theme.fontFile));
            c.plugins &&
                c.plugins.map(g => {
                    _hybrid && app.LoadPlugin(g);
                });
            let f;
            (null == (f = ui._cfg.pages) ? 0 : f.main) &&
                ui.include(ui._cfg.pages.main + ".js", "ui-page-main");
            for (var e in d)
                (e != ui._cfg.pages.main &&
                    ui.include(d[e].funcFile, "ui-page-" + e),
                    ui._cfg.pageCount++);
        }
    });
};
ui.include = function (a, b) {
    if (!window._scripts) window._scripts = [];
    else if (window._scripts[a]) return;
    var c = document.getElementsByTagName("head")[0],
        d = document.createElement("script");
    d.type = a.endsWith(".py") ? "text/python" : "text/javascript";
    b && (d.id = b);
    d.defer = !0;
    d.src = a;
    c.appendChild(d);
    window._scripts[a] = !0;
};

//===========================================================================================================================================================================

ui._initPage = function () {
    if (
        ui._cfg.pageCount === ui._cfg.loadedPageCount &&
        !0 === ui._cfg.pages.runCurrentPageOnly
    ) {
        const a = ui._cfg.pages.currentEditedPage;
        a && ui.show(a);
    }
};
/**
 * `Page` control.
 * @extends ui.Control
 * @classdesc Public UI control for `Page`.
 */
ui.Page = class {
    constructor(a, b = "Page") {
        ui.pages || (ui.pages = []);
        this.type = b;
        this.name = a;
        this.parent = null;
        this.json = {};
        ui.pages[this.name] = this;
        ui._cfg.loadedPageCount ?
            ui._cfg.loadedPageCount++
        :   (ui._cfg.loadedPageCount = 1);
        "Page" == this.type ?
            this.load()
        :   "Drawer" == this.type && this.initDrawer();
        this._bindMethods(this);
    }
    _bindMethods(a) {
        var b = Object.getOwnPropertyNames(Object.getPrototypeOf(a)),
            c;
        for (c in b) {
            var d = a[b[c]];
            a[b[c]] = d.bind(a);
            d._ctx = a;
            d._nohash = !0;
        }
    }
/**
 * loadJson
 * Context: loadJson() {
 * @method loadJson
 * @public
 */
    loadJson() {
        const a = this;
        return $jscomp.asyncExecutePromiseGeneratorFunction(function* () {
            const b = "~" + a.name + ".json";
            try {
                let c = null;
                _hybrid ?
                    ((c = $file.read(b)), (a.json = yield JSON.parse(c)))
                :   ((c = yield fetch(b)), c.ok && (a.json = yield c.json()));
            } catch (c) {
                throw (
                    console.log("Error: No drawer data found!"),
                    Error("Error: " + b + " not found")
                );
            }
        });
    }
/**
 * initDrawer
 * Context: initDrawer() {
 * @method initDrawer
 * @public
 */
    initDrawer() {
        const a = this;
        return $jscomp.asyncExecutePromiseGeneratorFunction(function* () {
            yield a.loadJson();
            if (a.json && a.json.raw && a.json.raw.children) {
                var b;
                if ((b = Object.values(a.json.raw.children)[0]))
                    ((b = a._renderControl(null, b, !0)),
                        (b.width = 1),
                        (a.parent = ui.addDrawer(b, ...a.json.raw.params)),
                        ui._cfg.pageCount == Object.keys(ui.pages).length &&
                            ((ui._page_rendering = !1), ui._observeAbsLay()));
            }
        });
    }
/**
 * load
 * Context: load() {
 * @method load
 * @public
 */
    load() {
        const a = this;
        return $jscomp.asyncExecutePromiseGeneratorFunction(function* () {
            yield a.loadJson();
            if (a.json && a.json.raw) {
                let b = a.name;
                ui._cfg.pages.main == a.name && (b = "main");
                a._renderControl(b, a.json.raw, !0);
                ui._cfg.pageCount == Object.keys(ui.pages).length &&
                    ((ui._page_rendering = !1), ui._observeAbsLay());
                ui._initPage();
            } else console.log("page json not found");
        });
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this.parent.show();
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        this.parent.hide();
    }
    _renderControl(a, b, c, d) {
        d ? (this[b.name] = d)
        : !1 !== b.control ?
            ((this[b.name] = window[b.src || "ui"][b.method](a, ...b.params)),
            c &&
                "Layout" == b.type &&
                "Page" == this.type &&
                (this.parent = this[b.name]))
        :   (this[b.name] = window[b.src || "ui"][b.method](...b.params));
        for (var e in b.setters)
            if (
                ((!d && "string" != typeof a) || "setPosition" != e) &&
                b.setters[e].val &&
                b.setters[e].val.length
            )
                if (
                    (b.setters[e].path &&
                        (b.setters[e].val[0] = b.setters[e].raw),
                    b.setters[e].method)
                )
                    this[b.name][e](...b.setters[e].val);
                else
                    this[b.name][e] =
                        b.setters[e].list ?
                            b.setters[e].val
                        :   b.setters[e].val[0];
        for (var f in b.events)
            if (
                ((c = b.events[f]),
                (d = c.name.replace("async ", "")),
                c.name &&
                    "function" == typeof this[d] &&
                    this[b.name][c.method])
            )
                this[b.name][f](this[d]);
        f = 0;
        for (var g in b.children)
            if ("Layout" == b.type)
                this._renderControl(this[b.name], b.children[g]);
            else if (
                "Tabs" == b.type ||
                "Accordion" == b.type ||
                "Stepper" == b.type ||
                "AppBar" == b.type
            )
                ((c =
                    "AppBar" == b.type ?
                        this[b.name].layout
                    :   this[b.name].getLayout(f)),
                    this._renderControl(this[b.name], b.children[g], !1, c),
                    f++);
        if (null == a) return this[b.name];
    }
};

//===========================================================================================================================================================================

ui.showPage = function (a) {
    ui.pages[a] &&
        ("Page" == ui.pages[a].type ? ui.show(a) : ui.pages[a].show());
};
ui.hidePage = function (a) {
    ui.pages[a] && ui.pages[a].hide();
};

//===========================================================================================================================================================================

ui.showPopover = function (a, b, c, d, e) {
    return new ui.Popover(a, b, c, d, e);
};
/**
 * `Popover` control.
 * @extends ui.Control
 * @classdesc Public UI control for `Popover`.
 */
ui.Popover = class {
    constructor(a, b = "", c = "", d, e) {
        this._ctl = null;
        this._div = document.createElement("div");
        _popups().appendChild(this._div);
        this._id = "d" + _popups().children.length;
        c = c.toLowerCase().split(",");
        this._child = b;
        this._popRef = this._ref = null;
        this._pos = c[0] ? c[0].toLowerCase() : "bc";
        this._orig = c[1] ? c[1].toLowerCase() : "tc";
        this._props = { open: a ? !0 : !1, anchorEl: a ? a._div : void 0 };
        this._style = {
            width: isFinite(d) ? 100 * d + "vw" : d,
            height: isFinite(e) ? 100 * e + "vh" : e,
            boxSizing: "border-box",
        };
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ((this._fontFile = ui._fontFile), (this._fontName = ui._fontName));
        this._textProps = ui._initCtlProps(!1);
        this._initProps();
        this._render();
        this._hash = "#ui-popups-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push({ path: this._hash, view: this, dialog: !0 });
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
    }
    _initProps() {
        switch (this._pos) {
            case "tl":
                this._props.anchorOrigin = {
                    vertical: "top",
                    horizontal: "left",
                };
                break;
            case "tc":
                this._props.anchorOrigin = {
                    vertical: "top",
                    horizontal: "center",
                };
                break;
            case "tr":
                this._props.anchorOrigin = {
                    vertical: "top",
                    horizontal: "right",
                };
                break;
            case "cl":
                this._props.anchorOrigin = {
                    vertical: "center",
                    horizontal: "left",
                };
                break;
            case "cc":
                this._props.anchorOrigin = {
                    vertical: "center",
                    horizontal: "center",
                };
                break;
            case "cr":
                this._props.anchorOrigin = {
                    vertical: "center",
                    horizontal: "right",
                };
                break;
            case "bl":
                this._props.anchorOrigin = {
                    vertical: "bottom",
                    horizontal: "left",
                };
                break;
            case "br":
                this._props.anchorOrigin = {
                    vertical: "bottom",
                    horizontal: "right",
                };
                break;
            default:
                this._props.anchorOrigin = {
                    vertical: "bottom",
                    horizontal: "center",
                };
        }
        switch (this._orig) {
            case "tl":
                this._props.transformOrigin = {
                    vertical: "top",
                    horizontal: "left",
                };
                break;
            case "tc":
                this._props.transformOrigin = {
                    vertical: "top",
                    horizontal: "center",
                };
                break;
            case "tr":
                this._props.transformOrigin = {
                    vertical: "top",
                    horizontal: "right",
                };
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
    _getRef(a) {
        (this._ref = a) &&
            "object" == typeof this._child &&
            this._ref.appendChild(this._child._div);
    }
    _handleClose() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._props.open = !1;
        this._render();
    }
    _getPopver(a) {
        a && ((this._popRef = a), this._fontName && this._setFontName());
    }
    _setFontName() {
        this._popRef
            .querySelectorAll("*:not(:empty):not(.material-icons)")
            .forEach(a => (a.style.fontFamily = this._fontName));
    }
    _render() {
        this._ctl = _R(
            _M.Popover,
            Object.assign({}, this._props, {
                onClose: this._handleClose.bind(this),
                ref: this._getPopver.bind(this),
            }),
            _R(
                "div",
                {
                    ref: this._getRef.bind(this),
                    style: Object.assign({}, this._style, {
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }),
                },
                this._child &&
                    "string" == typeof this._child &&
                    _R(
                        _M.Typography,
                        Object.assign({}, this._textProps.gprops, {
                            style: Object.assign(
                                {},
                                { padding: "12px 16px" },
                                this._textProps.gstyles,
                            ),
                        }),
                        this._child,
                    ),
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            !this._props.open && this._close && this._close();
        });
    }
    set fontFile(a) {
        if ("string" == typeof a && a.includes(".")) {
            this._fontFile = a;
            this._fontName = a.split("/").pop().split(".")[0] + this._id;
            var b = document.createElement("style");
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild(b);
        }
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
/**
 * Sets the `fontfile` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontFile(a) {
        this.fontFile = a;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._props.open = !0;
        this._render();
        this._addRoute();
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._props.open = !1;
        this._render();
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
/**
 * backImage
 * Context: get backImage() {
 * @method backImage
 * @public
 */
    get backImage() {
        return this._backImageUrl;
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._close = a;
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
    }
    set text(a) {
        this._child = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._child;
    }
    set textColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        this._textProps.gstyles.color = _cssColor(a, a);
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textProps.gstyles.color;
    }
    set textSize(a) {
        this._textProps.gstyles.fontSize = a ? a.toLowerCase() : null;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight(a);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set anchor(a) {
        this._props.anchorEl = a ? a._div : void 0;
        this._render();
    }
/**
 * anchor
 * Context: get anchor() {
 * @method anchor
 * @public
 */
    get anchor() {
        return this._props.anchorEl;
    }
};

//===========================================================================================================================================================================

ui.showPopup = function (a, b, c, d) {
    return new ui.Popup(a, b, c, d);
};
/**
 * `Popup` control.
 * @extends ui.Control
 * @classdesc Public UI control for `Popup`.
 */
ui.Popup = class {
    constructor(a, b, c, d) {
        this._options = b ? b.toLowerCase() : "top,center";
        this._ctl = null;
        this._div = document.createElement("div");
        _popups().appendChild(this._div);
        this._id = "d" + _popups().children.length;
        a =
            "object" == typeof a ? JSON.stringify(a, null, 2)
            : "undefined" == typeof a ? "undefined"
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
        this._actionType = this._options.includes("icon") ? "icon" : "text";
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ((this._fontFile = ui._fontFile), (this._fontName = ui._fontName));
        this._transition = !1;
        this._initProps();
        this._render();
    }
    _initProps() {
        this._options.includes("bottom") ?
            (this._props.anchorOrigin.vertical = "bottom")
        :   (this._props.anchorOrigin.vertical = "top");
        this._options.includes("left") ?
            (this._props.anchorOrigin.horizontal = "left")
        : this._options.includes("right") ?
            (this._props.anchorOrigin.horizontal = "right")
        :   (this._props.anchorOrigin.horizontal = "center");
        this._options.includes("grow") ?
            (this._props.TransitionComponent = window.MaterialUI.Grow)
        : this._options.includes("slide") ?
            (this._props.TransitionComponent = window.MaterialUI.Slide)
        : this._options.includes("zoom") ?
            (this._props.TransitionComponent = window.MaterialUI.Zoom)
        :   this._options.includes("collapse") &&
            (this._props.TransitionComponent = window.MaterialUI.Collapse);
        this._props.autoHideDuration ||
            (this._options.includes("short") ?
                (this._props.autoHideDuration = 1500)
            : this._options.includes("long") ?
                (this._props.autoHideDuration = 4e3)
            :   (this._props.autoHideDuration = 2500));
    }
    _onClose(a, b) {
        this._props.open = !1;
        this._render();
    }
    _onAction() {
        this._options.includes("hideonaction") &&
            ((this._props.open = !1), this._render());
        this._action && this._action();
    }
    _setFontName() {
        this._div
            .querySelectorAll("*:not(:empty):not(.material-icons)")
            .forEach(a => (a.style.fontFamily = this._fontName));
    }
    _render() {
        this._ctl = _R(
            _M.Snackbar,
            Object.assign({}, this._props, {
                id: this._id,
                key: this._id,
                onClose: this._onClose.bind(this),
                action:
                    this._actnTxt ?
                        _R(
                            "icon" == this._actionType ?
                                _M.IconButton
                            :   _M.Button,
                            {
                                variant: "text",
                                size: "small",
                                style: Object.assign({}, this._actionStyle),
                                onClick:
                                    platform.ios ? null : (
                                        this._onAction.bind(this)
                                    ),
                                onTouchEnd:
                                    platform.ios ?
                                        this._onAction.bind(this)
                                    :   null,
                            },
                            "icon" == this._actionType ?
                                _R(_M.Icon, {}, this._actnTxt)
                            :   this._actnTxt,
                        )
                    :   null,
                ContentProps: { style: Object.assign({}, this._style) },
            }),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
            this._props.open ||
                this._options.includes("persistent") ||
                (setTimeout(() => {
                    this._div.remove();
                }, 0),
                this._close && this._close());
        });
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._close = a;
    }
/**
 * Sets the `onaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnAction(a) {
        this._action = a;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this._props.message = a;
        this._render();
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this._props.message;
    }
    set text(a) {
        this._props.message = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._props.message;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._props.open = !0;
        this._render();
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        this._props.open = !1;
        this._render(!1);
    }
/**
 * Sets the `duration` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setDuration(a) {
        this._props.autoHideDuration = a || 3e4;
    }
/**
 * Returns the current value of `duration`.
 * @returns {any} Current value of `duration`.
 */
    getDuration() {
        return this._props.autoHideDuration;
    }
    set duration(a) {
        this._props.autoHideDuration = a || 3e4;
    }
/**
 * duration
 * Context: get duration() {
 * @method duration
 * @public
 */
    get duration() {
        return this._props.autoHideDuration;
    }
/**
 * Sets the `position` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPosition(a, b) {
        this._props.anchorOrigin.vertical = a || "top";
        this._props.anchorOrigin.horizontal = b || "center";
        this._render();
    }
/**
 * Returns the current value of `position`.
 * @returns {any} Current value of `position`.
 */
    getPosition() {
        return this._props.anchorOrigin;
    }
    set fontFile(a) {
        if ("string" == typeof a && a.includes(".")) {
            this._fontFile = a;
            this._fontName = a.split("/").pop().split(".")[0] + this._id;
            var b = document.createElement("style");
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild(b);
        }
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
/**
 * Sets the `fontfile` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontFile(a) {
        this.fontFile = a;
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
    }
    set textColor(a) {
        a = a ? a.toLowerCase() : "";
        this._style.color = _cssColor(a, a);
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._style.color;
    }
    set textSize(a) {
        a ? (this._style.fontSize = a) : delete this._style.fontSize;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._style.fontSize;
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._style.fontWeight = _weight(a);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `action` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setAction(a, b = "") {
        this._actnTxt = a;
        this._actionType = "icon" == b.toLowerCase() ? "icon" : "text";
        "icon" == this._actionType && (this._actnTxt = a.toLowerCase());
        this._render();
    }
    set actionColor(a) {
        a = a ? a.toLowerCase() : "#ff9800";
        this._actionStyle.color = _cssColor(a, a);
        this._actionColor = a;
        this._render();
    }
/**
 * actionColor
 * Context: get actionColor() {
 * @method actionColor
 * @public
 */
    get actionColor() {
        return this._actionColor || this._actionStyle.color;
    }
    set actionSize(a) {
        a ?
            (this._actionStyle.fontSize = a)
        :   delete this._actionStyle.fontSize;
        this._render();
    }
/**
 * actionSize
 * Context: get actionSize() {
 * @method actionSize
 * @public
 */
    get actionSize() {
        return this._actionStyle.fontSize;
    }
    set actionWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._actionStyle.fontWeight = _weight(a);
        this._actionWeight = a;
        this._render();
    }
/**
 * actionWeight
 * Context: get actionWeight() {
 * @method actionWeight
 * @public
 */
    get actionWeight() {
        return this._actionWeight;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Progress` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Progress} The initialized control.
 */
ui.addProgress = function (a, b, c, d, e) {
    return new ui.Progress(a, b, c, d, e);
};
ui.Progress = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Progress");
        this._value = b;
        this._div.style.display = "inline-flex";
        this._div.style.alignItems = "center";
        this._div.style.justifyContent = "center";
        this._initProps();
        this._initStyles();
        this._render();
    }
    _initProps() {
        this._type = this._options.includes("circular") ? "circular" : "linear";
        this._props.variant =
            this._value || !this._options.includes("indeterminate") ?
                "determinate"
            :   "indeterminate";
        this._props.color =
            this._options.includes("secondary") ? "secondary" : "primary";
        "determinate" == this._props.variant &&
            (this._props.value = this._value);
    }
    _initStyles() {
        "linear" == this._type && (this._style.width = "100%");
    }
    _render() {
        this._ctl = _R(
            "circular" === this._type ? _M.CircularProgress : _M.LinearProgress,
            Object.assign({}, this._props, {
                style: Object.assign({}, this._style),
                onContextMenu: this._onContextMenu.bind(this),
            }),
            "",
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
    set value(a) {
        "determinate" == this._props.variant &&
            ((this._props.value = a), this._render());
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._props.value;
    }
/**
 * Sets the `value` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValue(a) {
        "determinate" == this._props.variant &&
            ((this._props.value = a), this._render());
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue() {
        return this._props.value;
    }
    set type(a) {
        this._type = a ? a.toLowerCase() : "linear";
        this._render();
    }
/**
 * type
 * Context: get type() {
 * @method type
 * @public
 */
    get type() {
        return this._type;
    }
/**
 * Sets the `type` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setType(a) {
        this._type = a ? a.toLowerCase() : "linear";
        this._render();
    }
/**
 * Returns the current value of `type`.
 * @returns {any} Current value of `type`.
 */
    getType() {
        return this._type;
    }
    set variant(a) {
        this._props.variant = a ? a.toLowerCase() : "determinate";
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this._props.variant = a ? a.toLowerCase() : "determinate";
        this._render();
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this._props.variant;
    }
    set color(a) {
        a = a ? a.toLowerCase() : "primary";
        "default,primary,secondary".includes(a) ?
            ((this._props.color = a), (this._style.color = void 0))
        :   ((this._props.color = void 0), (this._style.color = a));
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
/**
 * Returns the current value of `color`.
 * @returns {any} Current value of `color`.
 */
    getColor() {
        return this.color;
    }
    set circleSize(a) {
        "circular" == this._type && ((this._props.size = a), this._render());
    }
/**
 * circleSize
 * Context: get circleSize() {
 * @method circleSize
 * @public
 */
    get circleSize() {
        return this._props.size;
    }
/**
 * Sets the `circlesize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCircleSize(a) {
        "circular" == this._type && ((this._props.size = a), this._render());
    }
/**
 * Returns the current value of `circlesize`.
 * @returns {any} Current value of `circlesize`.
 */
    getCircleSize() {
        return this._props.size;
    }
    set thickness(a) {
        "circular" == this._type &&
            ((this._props.thickness = a), this._render());
    }
/**
 * thickness
 * Context: get thickness() {
 * @method thickness
 * @public
 */
    get thickness() {
        return this._props.thickness;
    }
/**
 * Sets the `thickness` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setThickness(a) {
        this.thickness = a;
    }
/**
 * Returns the current value of `thickness`.
 * @returns {any} Current value of `thickness`.
 */
    getThickness() {
        return this._props.thickness;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
};

//===========================================================================================================================================================================

ui.showProgressDialog = function (a, b) {
    return new ui.ProgressDialog(a, b);
};
/**
 * `ProgressDialog` control.
 * @extends ui.Control
 * @classdesc Public UI control for `ProgressDialog`.
 */
ui.ProgressDialog = class {
    constructor(a, b) {
        this._text = a || "";
        this._options = b ? b.toLowerCase() : "";
        this._autoDismiss = this._options.includes("autocancel") ? !0 : !1;
        this._props = {};
        this._styles = {};
        this._progProps = ui._initCtlProps(!1);
        this._textProps = ui._initCtlProps(!1);
        this._fontName = this._fontFile = "";
        ui._fontFile &&
            ((this._fontFile = ui._fontFile), (this._fontName = ui._fontName));
        this._div = document.createElement("div");
        _popups().appendChild(this._div);
        this._initProps();
        this._initStyles();
        this._render();
    }
    _initProps() {
        this._props.open = !0;
        this._progProps.gprops.value = 5;
        this._progProps.gprops.color = _color(this._options, "inherit");
        this._options.includes("determinate") &&
            !this._options.includes("indeter") &&
            ((this._progProps.gprops.variant = "static"),
            (this._progProps.gprops.value = 0));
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
            ((this._props.open = !1),
            this._render(),
            this._close && this._close());
    }
    _getRef(a) {
        a && ((this._ref = a), this._fontName && this._setFontName());
    }
    _setFontName() {
        this._ref
            .querySelectorAll("*:not(:empty):not(.material-icons)")
            .forEach(a => (a.style.fontFamily = this._fontName));
    }
    _render() {
        this._ctl = _R(
            _M.Backdrop,
            Object.assign({}, this._props, {
                onClick: platform.ios ? null : this._onClick.bind(this),
                onTouchEnd: platform.ios ? this._onClick.bind(this) : null,
                ref: this._getRef.bind(this),
                style: Object.assign({}, this._styles),
            }),
            _R(
                _M.Box,
                {
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    style: Object.assign({}, this._style),
                },
                [
                    _R(
                        _M.CircularProgress,
                        Object.assign({}, { key: 0 }, this._progProps.gprops, {
                            style: Object.assign({}, this._progProps.gstyles),
                        }),
                        null,
                    ),
                    _R(
                        _M.Typography,
                        Object.assign({}, { key: 1 }, this._textProps.gprops, {
                            style: Object.assign({}, this._textProps.gstyles),
                        }),
                        this._text,
                    ),
                ],
            ),
        );
        ReactDOM.render(this._ctl, this._div);
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._props.open = !0;
        this._render();
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        this._props.open = !1;
        this._render();
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._close = a;
    }
/**
 * Removes the control from the document.
 * @returns {void}
 */
    destroy() {
        this._div.remove();
    }
    set color(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary".includes(a) ?
            ((this._progProps.gprops.color = a),
            (this._progProps.gstyles.color = void 0))
        :   ((this._progProps.gprops.color = void 0),
            (this._progProps.gstyles.color = a));
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
    set circleSize(a) {
        this._circleSize = this._progProps.gprops.size = a;
        this._render();
    }
/**
 * circleSize
 * Context: get circleSize() {
 * @method circleSize
 * @public
 */
    get circleSize() {
        return this._size;
    }
    set thickness(a) {
        this._thickness = this._progProps.gprops.thickness = a;
        this._render();
    }
/**
 * thickness
 * Context: get thickness() {
 * @method thickness
 * @public
 */
    get thickness() {
        return this._thickness;
    }
    set value(a) {
        this._value = this._progProps.gprops.value = a;
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._value;
    }
    set text(a) {
        this._text = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._text;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this.text = a;
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this.text;
    }
    set fontFile(a) {
        if ("string" == typeof a && a.includes(".")) {
            this._fontFile = a;
            this._fontName = a.split("/").pop().split(".")[0] + this._id;
            var b = document.createElement("style");
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild(b);
            this._setFontName();
        }
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
/**
 * Sets the `fontfile` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontFile(a) {
        this.fontFile = a;
    }
    set textColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            (this._textProps.gprops.color = a),
            (this._textProps.gstyles.color = void 0))
        :   ((this._textProps.gprops.color = void 0),
            (this._textProps.gstyles.color = a));
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set textSize(a) {
        this._textSize = this._textProps.gstyles.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._textProps.gstyles.fontWeight = _weight(a);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `RadioGroup` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {RadioGroup} The initialized control.
 */
ui.addRadioGroup = function (a, b, c, d, e) {
    return new ui.RadioGroup(a, b, c, d, e);
};
ui.RadioGroup = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "RadioGroup");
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
        this._formatList(b);
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._horiz = this._options.includes("horiz");
        this._radioProps.size =
            this._options.includes("small") ? "small" : "medium";
        this._radioProps.color = _color(this._options);
        this._paperProps.square = this._options.includes("square");
        this._paperProps.variant =
            this._options.includes("outline") ? "outlined" : "elevation";
        this._paperProps.elevation = this._options.includes("elevate") ? 1 : 0;
        this._props.value =
            this._options.includes("required") ? this._props.value || 0 : null;
        this._labelPlacement =
            this._options.includes("right") ? "left" : "right";
    }
    _initStyle() {
        this._style = { width: "100%", height: "100%", padding: 0 };
    }
    _formatList(a) {
        "string" == typeof a ?
            (this._list = a.split(",").map(b => b.trim()))
        :   "object" == typeof a && (this._list = [...a]);
    }
    _onChange(a) {
        this._props.value = parseInt(a.target.value);
        this._change &&
            this._change(this._list[this._props.value], this._props.value);
        this._render();
    }
    _onClick(a, b, c) {
        "INPUT" === c.target.tagName &&
            "radio" === c.target.type &&
            (this._touch &&
                this._touch(
                    this._props.value !== b,
                    a,
                    b,
                    this._getEventObject(c, null, null, "touch"),
                ),
            this._props.value !== b ||
                this._options.includes("required") ||
                ((this._props.value = -1), this._render()));
    }
    _onContextMenu(a, b, c) {
        if (this._ctxMenu)
            return (
                this._ctxMenu(
                    a,
                    b,
                    this._getEventObject(c, null, null, "contextmenu"),
                ),
                (a = c || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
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
                    style: Object.assign({}, this._style),
                    ref: a => {
                        a && (this._ctrlEl = a);
                    },
                },
            ),
            _R(
                _M.FormControl,
                {
                    component: "div",
                    className:
                        "uiFormControl" +
                        (this._horiz ? " uiRadioGroupHorizontal" : ""),
                },
                [
                    this._label ?
                        _R(
                            _M.FormLabel,
                            {
                                key: 1,
                                component: "legend",
                                className: "uiFormControl-legend",
                            },
                            this._label,
                        )
                    :   null,
                    _R(
                        _M.RadioGroup,
                        Object.assign(
                            {},
                            {
                                key: 2,
                                name: "RadioGroup-" + this._id,
                                onChange: this._onChange.bind(this),
                            },
                            this._props,
                            { style: { boxSizing: "border-box" } },
                        ),
                        [
                            this._list.map((a, b) => {
                                this._radioProps[b] ||
                                    ((this._formLabelProps[b] = {
                                        disabled: !1,
                                    }),
                                    (this._formLabelStyles[b] = {}),
                                    (this._radioProps[b] = {
                                        color: _color(
                                            this._options,
                                            "secondary",
                                        ),
                                    }),
                                    (this._radioStyles[b] = {}),
                                    (this._textProps[b] = {}),
                                    (this._textStyles[b] = {}));
                                this._formLabelProps[b].value = b;
                                this._formLabelProps[b].labelPlacement =
                                    "left" == this._labelPlacement ?
                                        "start"
                                    :   "end";
                                this._formLabelStyles[b].justifyContent =
                                    "left" == this._labelPlacement ?
                                        "space-between"
                                    :   "flex-start";
                                this._formLabelStyles[b] = Object.assign(
                                    {},
                                    this._formLabelStyles[b],
                                    this._itemPad,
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
                                                Object.assign(
                                                    {},
                                                    this._textProps[b],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._textStyles[b],
                                                        ),
                                                    },
                                                ),
                                                a,
                                            ),
                                            control: _R(
                                                _M.Radio,
                                                Object.assign(
                                                    {},
                                                    this._radioProps[b],
                                                    { value: b, name: a },
                                                ),
                                                null,
                                            ),
                                        },
                                        this._formLabelProps[b],
                                        {
                                            style: Object.assign(
                                                {},
                                                this._formLabelStyles[b],
                                            ),
                                            onClick:
                                                platform.ios ? null : (
                                                    this._onClick.bind(
                                                        this,
                                                        a,
                                                        b,
                                                    )
                                                ),
                                            onTouchEnd:
                                                platform.ios ?
                                                    this._onClick.bind(
                                                        this,
                                                        a,
                                                        b,
                                                    )
                                                :   null,
                                            onContextMenu:
                                                this._onContextMenu.bind(
                                                    this,
                                                    a,
                                                    b,
                                                ),
                                        },
                                    ),
                                    null,
                                );
                            }),
                        ],
                    ),
                ],
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
    set value(a) {
        "string" == typeof a && (a = this._list.indexOf(a));
        this._props.value = a;
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._props.value;
    }
/**
 * Sets the `value` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValue(a) {
        this.value = a;
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue() {
        return this._props.value;
    }
    set label(a) {
        this._label = a;
        this._render();
    }
/**
 * label
 * Context: get label() {
 * @method label
 * @public
 */
    get label() {
        return this._label;
    }
/**
 * Sets the `label` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLabel(a) {
        this.label = a;
    }
/**
 * Returns the current value of `label`.
 * @returns {any} Current value of `label`.
 */
    getLabel() {
        return this.label;
    }
    set list(a) {
        this._formatList(a);
        this._props.value = null;
        this._formLabelProps.splice(this._list.length);
        this._formLabelStyles.splice(this._list.length);
        this._radioProps.splice(this._list.length);
        this._radioStyles.splice(this._list.length);
        this._textProps.splice(this._list.length);
        this._textStyles.splice(this._list.length);
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this.list = a;
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this.list;
    }
/**
 * Sets the `item` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItem(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setItemByIndex(c, b);
    }
/**
 * Sets the `itembyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemByName(a, b) {
        this.setItem(a, b);
    }
/**
 * Sets the `itembyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemByIndex(a, b) {
        this._list[a] = b;
        this._render();
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b) {
        "number" == typeof b ?
            this._list.splice(b, 0, a)
        :   (this._list.push(a), (b = this._list.length - 1));
        this._formLabelProps.splice(b, 0, null);
        this._formLabelStyles.splice(b, 0, null);
        this._radioProps.splice(b, 0, null);
        this._radioStyles.splice(b, 0, null);
        this._textProps.splice(b, 0, null);
        this._textStyles.splice(b, 0, null);
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        let b = a;
        "string" == typeof a && (b = this._list.indexOf(a));
        this.removeItemByIndex(b, a);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        this.removeItem(a);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._formLabelProps.splice(a, 1);
        this._formLabelStyles.splice(a, 1);
        this._radioProps.splice(a, 1);
        this._radioStyles.splice(a, 1);
        this._textProps.splice(a, 1);
        this._textStyles.splice(a, 1);
        this._render();
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        let a = this._list[this._list.length - 1];
        this.removeItemByIndex(this._list.length - 1);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        let a = this._list[0];
        this.removeItemByIndex(0);
        return a;
    }
    set disabled(a) {
        this._formLabelProps.forEach(b => (b.disabled = a));
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._formLabelProps.every(a => !0 === a.disabled);
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !b;
        else {
            var c = a;
            "string" == typeof a && (c = this._list.indexOf(a));
            this.setEnabledByIndex(c, b);
        }
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        let b = a;
        "string" == typeof a && (b = this._list.indexOf(a));
        return this.getEnabledByIndex(b);
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        this.setEnabled(a, b);
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        return this.getEnabled(a);
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._formLabelProps[a].disabled = !b;
        this._render();
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return 0 == this._formLabelProps[a].disabled;
    }
/**
 * Sets the `elevation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setElevation(a) {
        this.elevation = a;
    }
/**
 * Returns the current value of `elevation`.
 * @returns {any} Current value of `elevation`.
 */
    getElevation() {
        return this.elevation;
    }
/**
 * Sets the `backcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBackColor(a) {
        this._style.backgroundColor = a;
        this._render();
    }
    set backColor(a) {
        this._style.backgroundColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._style.backgroundColor;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
    set textSize(a) {
        this._textStyles.forEach(b => (b.fontSize = a));
        this._textSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setTextSizeIndex(c, b);
    }
/**
 * Sets the `textsizeindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSizeIndex(a, b) {
        this._textStyles[a].fontSize = b;
        this._render();
    }
    set textColor(a) {
        a = a ? a.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes(a) ?
            ("textprimary" == a ?
                (a = "textPrimary")
            :   "textsecondary" == a && (a = "textSecondary"),
            this._textProps.forEach(b => (b.color = a)),
            this._textStyles.forEach(b => (b.color = void 0)))
        :   (this._textProps.forEach(b => (b.color = void 0)),
            this._textStyles.forEach(b => (b.color = a)));
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setTextColorByIndex(c, b);
    }
/**
 * Sets the `textcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "inherit";
        "inherit,primary,secondary,textprimary,textsecondary".includes(b) ?
            ("textprimary" == b ?
                (b = "textPrimary")
            :   "textsecondary" == b && (b = "textSecondary"),
            (this._textProps[a].color = b),
            (this._textStyles[a].color = void 0))
        :   ((this._textProps[a].color = void 0),
            (this._textStyles[a].color = b));
        this._render();
    }
    set textWeight(a) {
        a = a ? a.toLowerCase() : "regular";
        this._textStyles.forEach(b => (b.fontWeight = _weight(a)));
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setTextWeightByIndex(c, b);
    }
/**
 * Sets the `textweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeightByIndex(a, b) {
        b = b ? b.toLowerCase() : "regular";
        this._textStyles[a].fontWeight = _weight(b);
        this._render();
    }
    set textPosition(a) {
        this._labelPlacement = a ? a.toLowerCase() : "right";
        this._render();
    }
/**
 * textPosition
 * Context: get textPosition() {
 * @method textPosition
 * @public
 */
    get textPosition() {
        return this._labelPlacement;
    }
    set textOffset(a) {
        "right" == this._labelPlacement &&
            (this._textStyles.forEach(b => (b.marginLeft = a)),
            (this._textOffset = a),
            this._render());
    }
/**
 * textOffset
 * Context: get textOffset() {
 * @method textOffset
 * @public
 */
    get textOffset() {
        return this._textOffset;
    }
    set spaceBetween(a) {
        this.textOffset = a;
    }
/**
 * spaceBetween
 * Context: get spaceBetween() {
 * @method spaceBetween
 * @public
 */
    get spaceBetween() {
        return this.textOffset;
    }
    set color(a) {
        a = a ? a.toLowerCase() : "secondary";
        "default,primary,secondary".includes(a) ?
            (this._radioProps.forEach(b => (b.color = a)),
            this._radioStyles.forEach(b => (b.color = void 0)))
        :   (this._radioProps.forEach(b => (b.color = void 0)),
            this._radioStyles.forEach(b => (b.color = a)));
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setColorByIndex(c, b);
    }
/**
 * Sets the `colorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "secondary";
        "default,primary,secondary".includes(b);
        this._radioProps[a].color = b;
        this._radioStyles[a].color = void 0;
        this._render();
    }
    set iconColor(a) {
        this.color = a;
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this.color;
    }
    set radioSize(a) {
        a = a ? a.toLowerCase() : "medium";
        this._radioProps.forEach(b => (b.size = a));
        this._radioSize = a;
        this._render();
    }
/**
 * radioSize
 * Context: get radioSize() {
 * @method radioSize
 * @public
 */
    get radioSize() {
        return this._radioSize;
    }
/**
 * Sets the `radiosize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setRadioSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setRadioSizeByIndex(c, b);
    }
/**
 * Sets the `radiosizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setRadioSizeByIndex(a, b) {
        b = b ? b.toLowerCase() : "medium";
        this._radioProps[a].size = b;
        this._render();
    }
    set icon(a) {
        this._radioProps.forEach(b => {
            b.icon = _R(_M.Icon, {}, a);
            b.checkedIcon = _R(_M.Icon, {}, a);
        });
        this._icon = a;
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._icon;
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setIconByIndex(c, b);
    }
/**
 * Sets the `iconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconByIndex(a, b) {
        this._radioProps[a].icon = _R(_M.Icon, {}, b);
        this._radioProps[a].checkedIcon = _R(_M.Icon, {}, b);
        this._render();
    }
    set checkedIcon(a) {
        this._radioProps.forEach(b => (b.checkedIcon = _R(_M.Icon, {}, a)));
        this._checkedIcon = a;
        this._render();
    }
/**
 * checkedIcon
 * Context: get checkedIcon() {
 * @method checkedIcon
 * @public
 */
    get checkedIcon() {
        return this._checkedIcon;
    }
/**
 * Sets the `checkedicon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCheckedIcon(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setCheckedIconByIndex(c, b);
    }
/**
 * Sets the `checkediconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCheckedIconByIndex(a, b) {
        this._radioProps[a].checkedIcon = _R(_M.Icon, {}, b);
        this._render();
    }
    set radioPosition(a) {
        a = a ? a.toLowerCase() : "left";
        this._labelPlacement = "left" == a ? "right" : "left";
        this._render();
    }
/**
 * radioPosition
 * Context: get radioPosition() {
 * @method radioPosition
 * @public
 */
    get radioPosition() {
        return "left" == this._labelPlacement ? "right" : "left";
    }
    set iconPosition(a) {
        this.radioPosition = a;
    }
/**
 * iconPosition
 * Context: get iconPosition() {
 * @method iconPosition
 * @public
 */
    get iconPosition() {
        return this.radioPosition;
    }
    set outlined(a) {
        this._paperProps.variant = a ? "outlined" : "elevation";
        this._render();
    }
/**
 * outlined
 * Context: get outlined() {
 * @method outlined
 * @public
 */
    get outlined() {
        return "outlined" == this._paperProps.variant;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._style.borderTopLeftRadius = this._cornerRad.tl;
        this._style.borderTopRightRadius = this._cornerRad.tr;
        this._style.borderBottomLeftRadius = this._cornerRad.bl;
        this._style.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
/**
 * Sets the `itempadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemPadding(a, b, c, d, e = "rem") {
        e = e.toLowerCase();
        this._itemPad.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemPad.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemPad.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemPad.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemPad.mode = e;
        this._render();
    }
    set itemPadding(a) {
        "object" == typeof a ?
            this.setItemPadding(...a)
        :   this.setItemPadding(a, a, a, a);
        this._itemPadding = a;
    }
/**
 * itemPadding
 * Context: get itemPadding() {
 * @method itemPadding
 * @public
 */
    get itemPadding() {
        return this._itemPadding;
    }
    set orientation(a = "") {
        a = a.toLowerCase();
        this._horiz = a.includes("horiz");
        this._orientation = a;
        this._render();
    }
/**
 * orientation
 * Context: get orientation() {
 * @method orientation
 * @public
 */
    get orientation() {
        return this._orientation;
    }
    set itemColor(a) {
        a = a ? a.toLowerCase() : "secondary";
        "primary,secondary".includes(a) ?
            this._formLabelStyles.forEach(
                b => (b.backgroundColor = _cssColor(a)),
            )
        :   this._formLabelStyles.forEach(b => (b.backgroundColor = a));
        this._itemColor = a;
        this._render();
    }
/**
 * itemColor
 * Context: get itemColor() {
 * @method itemColor
 * @public
 */
    get itemColor() {
        return this._itemColor;
    }
/**
 * Sets the `itemcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.indexOf(a));
        this.setItemColorByIndex(c, b);
    }
/**
 * Sets the `itemcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColorByIndex(a, b) {
        b = b ? b.toLowerCase() : "secondary";
        "primary,secondary".includes(b) ?
            (this._formLabelStyles[a].backgroundColor = _cssColor(b))
        :   (this._formLabelStyles[a].backgroundColor = b);
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Rating` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Rating} The initialized control.
 */
ui.addRating = function (a, b, c, d, e) {
    return new ui.Rating(a, b, c, d, e);
};
ui.Rating = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Rating");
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
        this._props.size = _size(this._options, "medium");
    }
    _initStyle() {
        this._div.style.alignItems = "center";
        const a = _color(this._options, "default");
        this._renderedColor =
            "primary" == a ? "var(--primary)"
            : "secondary" == a ? "var(--secondary)"
            : "#ffb400";
    }
    _render() {
        const a = _M.withStyles({
            iconFilled: { color: this._renderedColor },
            iconHover: { color: this._renderedColor },
        })(_L.Rating);
        this._ctl = _R(
            a,
            Object.assign(
                {},
                {
                    onChange: (b, c) => {
                        this._props.value = c;
                        this._render();
                        this._onChange && this._onChange(c);
                    },
                },
                this._props,
                {
                    IconContainerComponent: b => {
                        var c = Object.assign({}, b);
                        b = b.value;
                        c = (delete c.value, c);
                        return _R(
                            "span",
                            Object.assign({}, c),
                            _R(_M.Icon, {}, this._icons[b - 1] || this._icon),
                        );
                    },
                },
            ),
        );
        ReactDOM.render(this._ctl, this._div);
    }
    set icon(a) {
        a = a ? a.toLowerCase() : "star";
        this._props.icon = _R(_M.Icon, {}, a);
        this._icon = a;
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._icon;
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        this.setIconByIndex(a - 1, b);
    }
/**
 * Sets the `iconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconByIndex(a, b) {
        b = b ? b.toLowerCase() : this._icon;
        this._icons[a] = b;
        this._render();
    }
    set emptyIcon(a) {
        a = a ? a.toLowerCase() : "star";
        this._emptyIcon = this._props.emptyIcon = a;
        this._render();
    }
/**
 * emptyIcon
 * Context: get emptyIcon() {
 * @method emptyIcon
 * @public
 */
    get emptyIcon() {
        return this._emptyIcon;
    }
    set color(a) {
        this._color = a = a ? a.toLowerCase() : "default";
        this._renderedColor =
            "primary" == a ? "var(--primary)"
            : "secondary" == a ? "var(--secondary)"
            : "default" == a ? "#ffb400"
            : a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
    set precision(a) {
        this._props.precision = a;
        this._render();
    }
/**
 * precision
 * Context: get precision() {
 * @method precision
 * @public
 */
    get precision() {
        return this._props.precision;
    }
    set value(a) {
        this._props.value = a;
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._props.value;
    }
    set maxValue(a) {
        this._props.max = a;
        this._render();
    }
/**
 * maxValue
 * Context: get maxValue() {
 * @method maxValue
 * @public
 */
    get maxValue() {
        return this._props.max;
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._onChange = a;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Select` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Select} The initialized control.
 */
ui.addSelect = function (a, b, c, d, e) {
    return new ui.Select(a, b, c, d, e);
};
ui.Select = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Select");
        this._list = [];
        this._formatList(b);
        this._formProps = { style: { width: "100%" }, error: !1 };
        this._style1 = {};
        this._style2 = {};
        this._style3 = { position: "relative" };
        this._props.id = "id-" + this._id;
        this._props.labelId = "id-" + this._id + "-label";
        this._props.disabled = !1;
        this._props.MenuProps = { PaperProps: { style: { width: 250 } } };
        this._disabledItems = [];
        this._containerProps = ui._initCtlProps(!1);
        this._labelProps = ui._initCtlProps(!1);
        this._initProps();
        this._initStyle();
        this._render();
    }
    _formatList(a) {
        "string" == typeof a ?
            (this._list = a.split(",").map(d => d.trim()))
        :   "object" == typeof a &&
            (this._list = JSON.parse(JSON.stringify(a)));
        this.__l = {};
        this.__la = [];
        for (var b = (a = 0); b < this._list.length; b++) {
            var c = this._list[b];
            c.includes(":") ? a++ : (this.__l[c] = a);
        }
    }
    _initProps() {
        this._props.value = this._options.includes("multiple") ? [] : "";
        this._props.multiple = this._options.includes("multiple");
        this._props.multiple ?
            (this._props.renderValue = a => a.join(", "))
        :   this._options.includes("radio") &&
            (this._props.renderValue = a => a);
        this._formProps.variant = this._variant();
        this._formProps.size =
            this._options.includes("small") ? "small" : "medium";
        this._formProps.required = this._options.includes("required");
        this._formProps.disabled = this._options.includes("disabled");
        this._formProps.focused = this._options.includes("autofocus");
        this._formProps.fullWidth = this._options.includes("fullwidth");
        this._formProps.margin =
            this._options.includes("dense") ? "dense"
            : this._options.includes("normal") ? "normal"
            : "none";
        this._formProps.color =
            this._options.includes("secondary") ? "secondary" : "primary";
    }
    _initStyle() {
        this._div.style.display = "inline-flex";
        this._div.style.alignItems = "center";
        this._fontName && (this._style1.fontFamily = this._fontName);
    }
    _variant() {
        return (
            this._options.includes("fill") ? "filled"
            : this._options.includes("outline") ? "outlined"
            : "standard"
        );
    }
    _onChange(a, b) {
        a = a.target.value;
        if (this._props.multiple && this._options.includes("radio")) {
            var c = b.props.value,
                d = this.__la[this.__l[c]];
            b.props.children[0] && !b.props.children[0].props.checked ?
                (d && a.splice(a.indexOf(d), 1), (this.__la[this.__l[c]] = c))
            :   this.__la.splice(this.__l[c], 1);
        }
        this._props.value = a;
        this._change && this._change(this._props.value, this._getIndexes());
        this._render();
    }
    _getIndexes() {
        return this._props.multiple ?
                this._props.value.map(a => this._list.indexOf(a))
            :   this._list.indexOf(this._props.value);
    }
    _onClose(a) {
        this._close && this._close();
    }
    _onOpen(a) {
        this._open && this._open();
    }
    _onTouch(a, b) {
        b.stopPropagation();
        this._touch &&
            this._touch(
                this._list[a],
                a,
                this._getEventObject(b, null, null, "touch"),
            );
    }
    _render() {
        this._ctl = _R(
            _M.FormControl,
            Object.assign({}, this._formProps, {
                ref: a => {
                    a && (this._ctrlEl = a);
                },
            }),
            [
                _R(
                    _M.InputLabel,
                    {
                        key: 1,
                        id: this._props.id + "-label",
                        style: Object.assign({}, this._labelProps.gstyles),
                    },
                    this._props.label,
                ),
                _R(
                    _M.Select,
                    Object.assign({}, { key: 2 }, this._props, {
                        onChange: this._onChange.bind(this),
                        style: Object.assign({}, this._style),
                        onContextMenu: this._onContextMenu.bind(this),
                        onClose: this._onClose.bind(this),
                        onOpen: this._onOpen.bind(this),
                        MenuProps: { className: "select-menu-" + this._id },
                        SelectDisplayProps: {
                            style: Object.assign(
                                {},
                                this._containerProps.gstyles,
                            ),
                        },
                    }),
                    [
                        this._list.map((a, b) => {
                            let c = (a = a.trim());
                            ":" == a[0] ?
                                (c = _R(_M.ListItemText, {
                                    key: 2,
                                    primary: a.substring(1),
                                    primaryTypographyProps: {
                                        style: Object.assign({}, this._style1),
                                    },
                                }))
                            : this._props.multiple ?
                                (c = [
                                    _R(
                                        this._options.includes("radio") ?
                                            _M.Radio
                                        :   _M.Checkbox,
                                        {
                                            key: 1,
                                            checked:
                                                -1 <
                                                this._props.value.indexOf(a),
                                            style: Object.assign(
                                                {},
                                                this._style2,
                                            ),
                                        },
                                    ),
                                    _R(_M.ListItemText, {
                                        key: 2,
                                        primary: a,
                                        primaryTypographyProps: {
                                            style: Object.assign(
                                                {},
                                                this._style1,
                                            ),
                                        },
                                    }),
                                ])
                            :   this._options.includes("radio") &&
                                (c = [
                                    _R(_M.Radio, {
                                        key: 1,
                                        checked:
                                            -1 < this._props.value.indexOf(a),
                                        style: Object.assign({}, this._style2),
                                    }),
                                    _R(_M.ListItemText, {
                                        key: 2,
                                        primary: a,
                                        primaryTypographyProps: {
                                            style: Object.assign(
                                                {},
                                                this._style1,
                                            ),
                                        },
                                    }),
                                ]);
                            return _R(
                                _M.MenuItem,
                                {
                                    key: b,
                                    value: a,
                                    style: Object.assign({}, this._style1),
                                    disabled:
                                        ":" == a[0] ?
                                            !0
                                        :   this._disabledItems[b],
                                    onClick:
                                        platform.ios ? null : (
                                            this._onTouch.bind(this, b)
                                        ),
                                    onTouchEnd:
                                        platform.ios ?
                                            this._onTouch.bind(this, b)
                                        :   null,
                                },
                                c,
                            );
                        }),
                    ],
                ),
            ],
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
/**
 * Sets the `onopen` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnOpen(a) {
        this._open = a;
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._close = a;
    }
/**
 * Sets the `label` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLabel(a) {
        this._props.label = a;
        this._render();
    }
/**
 * Returns the current value of `label`.
 * @returns {any} Current value of `label`.
 */
    getLabel() {
        return this._props.label;
    }
    set label(a) {
        this._props.label = a;
        this._render();
    }
/**
 * label
 * Context: get label() {
 * @method label
 * @public
 */
    get label() {
        return this._props.label;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b) {
        "number" == typeof b && -1 < b ?
            (this._list.splice(b, 0, a), this._disabledItems.splice(b, 0, !1))
        :   this._list.push(a);
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        0 > a ||
            (this._list.splice(a, 1),
            this._disabledItems.splice(a, 1),
            this._render());
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        a = this._list.indexOf(a);
        this.removeItemByIndex(a);
    }
/**
 * shifItem
 * Context: shifItem() {
 * @method shifItem
 * @public
 */
    shifItem() {
        let a = this._list[0];
        this.removeItemByIndex(0);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        let a = this._list[this._list.length - 1];
        this.removeItemByIndex(this._list.length - 1);
        return a;
    }
/**
 * Returns the current value of `item`.
 * @returns {any} Current value of `item`.
 */
    getItem(a) {
        return this._list[a];
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this._list = a || [];
        "string" == typeof a ?
            (this._list = a.split(",").map(b => b.trim()))
        :   "object" == typeof a &&
            (this._list = JSON.parse(JSON.stringify(a)));
        this._props.value = this._options.includes("multiple") ? [] : "";
        this._disabledItems = [];
        this._formatList();
        this._render();
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._list;
    }
    set list(a) {
        this._list = a || [];
        "string" == typeof a ?
            (this._list = a.split(",").map(b => b.trim()))
        :   "object" == typeof a &&
            (this._list = JSON.parse(JSON.stringify(a)));
        this._props.value = this._options.includes("multiple") ? [] : "";
        this._disabledItems = [];
        this._formatList();
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this._props.disabled = !a;
        else if ("number" != typeof a) return;
        this._disabledItems[a] = !b;
        this._render();
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        return "number" !== typeof a ?
                !this._props.disabled
            :   !this._disabledItems[a];
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        "string" == typeof a &&
            "boolean" == typeof b &&
            ((a = this._list.indexOf(a.trim())),
            0 > a || ((this._disabledItems[a] = !b), this._render()));
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        if ("string" != typeof a) return null;
        a = this._list.indexOf(a.trim());
        return 0 > a ? null : !this._disabledItems[a];
    }
/**
 * Sets the `value` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValue(a) {
        var b = this._list.filter(f => ":" != f.trim()[0]);
        if (this._props.multiple) {
            if (
                ("object" == typeof a ?
                    (a = a.map(f => ("number" == typeof f ? b[f] : f)))
                : "number" == typeof a ? (a = [b[a]])
                : "string" == typeof a ? (a = a.split(",").map(f => f.trim()))
                : a || (a = this._props.multiple ? [] : ""),
                this._options.includes("radio"))
            ) {
                for (var c = [], d = 0; d < a.length; d++) {
                    var e = a[d];
                    this.__la[this.__l[e]] ?
                        c.push(d)
                    :   (this.__la[this.__l[e]] = e);
                }
                c.map(f => a.splice(f, 1));
            }
        } else
            "number" == typeof a && 0 <= a ?
                (a = b[a])
            :   "object" == typeof a &&
                a.length &&
                (a = "number" == typeof a[0] ? b[a[0]] : a[0]);
        this._props.value = a;
        this._render();
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue() {
        return this._props.value;
    }
    set value(a) {
        this.setValue(a);
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this.getValue();
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this.variant = a;
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this.variant;
    }
    set variant(a) {
        this._formProps.variant = a.toLowerCase();
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._formProps.variant;
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this.size = a;
    }
/**
 * Returns the current value of `sizevariant`.
 * @returns {any} Current value of `sizevariant`.
 */
    getSizeVariant() {
        return this.size;
    }
    set sizeVariant(a) {
        this.size = a;
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this.size;
    }
    set size(a) {
        this._formProps.size = a.toLowerCase();
        this._render();
    }
/**
 * size
 * Context: get size() {
 * @method size
 * @public
 */
    get size() {
        return this._formProps.size;
    }
    set textSize(a) {
        a ? (this._style1.fontSize = a) : delete this._style1.fontSize;
        this._textSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textSize;
    }
    set textColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._style1.color = _cssColor(a, a)),
            (this._containerProps.gstyles.color = _cssColor(a, a)))
        :   (delete this._style1.color,
            delete this._containerProps.gstyles.color);
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
    set textWeight(a) {
        a ?
            ((this._style1.fontWeight = _weight(a)),
            (this._containerProps.gstyles.fontWeight = _weight(a)),
            (this._labelProps.gstyles.fontWeight = _weight(a)))
        :   (delete this._style1.fontWeight,
            delete this._containerProps.gstyles.fontWeight,
            delete this._labelProps.gstyles.fontWeight);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set iconColor(a) {
        this._style2.color = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._style2.color;
    }
    set labelSize(a) {
        a ?
            (this._labelProps.gstyles.fontSize = a)
        :   delete this._labelProps.gstyles.fontSize;
        this._render();
    }
/**
 * labelSize
 * Context: get labelSize() {
 * @method labelSize
 * @public
 */
    get labelSize() {
        return this._labelProps.gstyles.fontSize;
    }
    set labelColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._labelProps.gstyles.color = _cssColor(a, a)))
        :   delete this._labelProps.gstyles.color;
        this._labelColor = a;
        this._render();
    }
/**
 * labelColor
 * Context: get labelColor() {
 * @method labelColor
 * @public
 */
    get labelColor() {
        return this._labelColor;
    }
    set labelTextWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._labelProps.gstyles.fontWeight = _weight(a)))
        :   delete this._labelProps.gstyles.fontWeight;
        this._labelTextWeight = a;
        this._render();
    }
/**
 * labelTextWeight
 * Context: get labelTextWeight() {
 * @method labelTextWeight
 * @public
 */
    get labelTextWeight() {
        return this._labelTextWeight;
    }
    set popupColor(a) {
        this._props.MenuProps.PaperProps.style.backgroundColor = _cssColor(
            a,
            a,
        );
        this._render();
    }
/**
 * popupColor
 * Context: get popupColor() {
 * @method popupColor
 * @public
 */
    get popupColor() {
        return this._props.MenuProps.PaperProps.style.backgroundColor;
    }
    set maxHeight(a) {
        this._props.MenuProps.PaperProps.style.maxHeight = a;
        this._render();
    }
/**
 * maxHeight
 * Context: get maxHeight() {
 * @method maxHeight
 * @public
 */
    get maxHeight() {
        return this._props.MenuProps.PaperProps.style.maxHeight;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._div.style.display = "inline-flex";
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Slider` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Slider} The initialized control.
 */
ui.addSlider = function (a, b, c, d, e) {
    return new ui.Slider(a, b, c, d, e);
};
ui.Slider = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Slider");
        document.addEventListener("touchstart", this._touchStart, {
            passive: !1,
            useCapture: !1,
            once: !1,
        });
        this._props.step = 1;
        this._props.value = b || 0;
        this._props.marks = null;
        this._props.min = 0;
        this._props.max = 100;
        this._props["aria-labelledby"] = "slider-" + this._id;
        this._props.valueLabelDisplay = "off";
        this._props["aria-valuetext"] = "";
        this._props.disabled = !1;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.color =
            this._options.includes("primary") ? "primary" : "secondary";
        this._props.orientation =
            this._options.includes("vertical") ? "vertical" : "horizontal";
        this._props.track =
            this._options.includes("inverted") ? "inverted"
            : this._options.includes("false") ? "false"
            : "normal";
    }
    _initStyle() {
        this._div.style.display = "inline-flex";
        this._div.style.alignItems = "center";
        this._div.style.justifyContent = "center";
    }
    _touchStart(a) {}
    _onChange(a, b) {
        a.stopPropagation();
        this._click && this._click(b);
        this._props.value = b;
        this._render();
    }
    _onSelect(a, b) {
        this._select && this._select(b);
    }
    _render() {
        this._ctl = _R(
            _M.Slider,
            Object.assign({}, this._props, {
                onChange: this._onChange.bind(this),
                onChangeCommitted: this._onSelect.bind(this),
                onClick: platform.ios ? null : this._onTouch,
                onTouchEnd: platform.ios ? this._onTouch : null,
                style: Object.assign({}, this._style),
                onContextMenu: this._onContextMenu.bind(this),
            }),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._click = a;
    }
/**
 * Sets the `onselect` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSelect(a) {
        this._select = a;
    }
/**
 * Sets the `range` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setRange(a, b) {
        a && (this._props.min = a);
        b && (this._props.max = b);
        this._render();
    }
    set minValue(a) {
        this._props.min = a;
        this._render();
    }
/**
 * minValue
 * Context: get minValue() {
 * @method minValue
 * @public
 */
    get minValue() {
        return this._props.min;
    }
    set maxValue(a) {
        this._props.max = a;
        this._render();
    }
/**
 * maxValue
 * Context: get maxValue() {
 * @method maxValue
 * @public
 */
    get maxValue() {
        return this._props.max;
    }
/**
 * Sets the `track` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTrack(a) {
        this._props.track = a;
        this._render();
    }
/**
 * Returns the current value of `track`.
 * @returns {any} Current value of `track`.
 */
    getTrack() {
        return this._props.track;
    }
    set track(a) {
        this._props.track = a;
        this._render();
    }
/**
 * track
 * Context: get track() {
 * @method track
 * @public
 */
    get track() {
        return this._props.track;
    }
/**
 * Sets the `step` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setStep(a) {
        this._props.step = a;
        this._render();
    }
/**
 * Returns the current value of `step`.
 * @returns {any} Current value of `step`.
 */
    getStep() {
        return this._props.step;
    }
    set step(a) {
        this._props.step = a;
        this._render();
    }
/**
 * step
 * Context: get step() {
 * @method step
 * @public
 */
    get step() {
        return this._props.step;
    }
/**
 * Sets the `orientation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOrientation(a) {
        this._props.orientation = a;
        this._render();
    }
/**
 * Returns the current value of `orientation`.
 * @returns {any} Current value of `orientation`.
 */
    getOrientation() {
        return this._props.orientation || "horizontal";
    }
    set orientation(a) {
        this._props.orientation = a;
        this._render();
    }
/**
 * orientation
 * Context: get orientation() {
 * @method orientation
 * @public
 */
    get orientation() {
        return this._props.orientation || "horizontal";
    }
/**
 * Sets the `value` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValue(a) {
        this._props.value = a;
        this._render();
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue() {
        return this._props.value;
    }
    set value(a) {
        this._props.value = a;
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._props.value;
    }
/**
 * Sets the `marks` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setMarks(a) {
        this._props.marks = a;
        this._render();
    }
    set marks(a) {
        this._props.marks = a;
        this._render();
    }
/**
 * Returns the current value of `marks`.
 * @returns {any} Current value of `marks`.
 */
    getMarks() {
        return this._props.marks;
    }
/**
 * marks
 * Context: get marks() {
 * @method marks
 * @public
 */
    get marks() {
        return this._props.marks;
    }
/**
 * Sets the `valuelabeldisplay` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValueLabelDisplay(a) {
        this._props.valueLabelDisplay = a;
        this._render();
    }
/**
 * Returns the current value of `valuelabeldisplay`.
 * @returns {any} Current value of `valuelabeldisplay`.
 */
    getValueLabelDisplay() {
        return this._props.valueLabelDisplay;
    }
    set valueLabelDisplay(a) {
        this._props.valueLabelDisplay = a;
        this._render();
    }
/**
 * valueLabelDisplay
 * Context: get valueLabelDisplay() {
 * @method valueLabelDisplay
 * @public
 */
    get valueLabelDisplay() {
        return this._props.valueLabelDisplay;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this._props.color = a.toLowerCase();
        this._render();
    }
/**
 * Returns the current value of `color`.
 * @returns {any} Current value of `color`.
 */
    getColor() {
        return this._props.color;
    }
    set color(a) {
        this._props.color = a.toLowerCase();
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
    set textSize(a) {
        this._style1.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._style1.fontSize;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._div.style.display = "inline-flex";
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `SpeedDial` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {SpeedDial} The initialized control.
 */
ui.addSpeedDial = function (a, b, c, d, e) {
    return new ui.SpeedDial(a, b, c, d, e);
};
ui.SpeedDial = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "SpeedDial");
        this._icon = "add";
        this._openIcon = "close";
        this._formatActions(b);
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
            this._options.includes("backdrop") || this._options.includes("dim");
        this._fabProps.color = _color(this._options, "primary");
        this._tooltipProps.placement =
            "up,bottom".includes(this._props.direction) ? "left" : "top";
    }
    _initStyle() {
        this._options.includes("fix") &&
            ((this._div.style.position = "fixed"),
            (this._div.style.zIndex = 101));
    }
    _getDirection(a) {
        a = a || this._options;
        return (
            a.includes("down") ? "down"
            : a.includes("left") ? "left"
            : a.includes("right") ? "right"
            : "up"
        );
    }
    _formatActions(a) {
        this._actions =
            "string" === typeof a ?
                a.split(",").map(b => b.split(":").map(c => c.trim()))
            : "object" === typeof a && a.length ?
                a.map(b =>
                    "string" === typeof b ? b.split(":").map(c => c.trim()) : b,
                )
            :   [];
    }
    _handleToggle(a) {
        this._props.open = !this._props.open;
        this._render();
        this._props.open && this._onOpen ?
            this._onOpen()
        :   !this._props.open && this._onClose && this._onClose();
    }
    _handleAction(a, b) {
        this._touch && this._touch(...this._actions[a], a);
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
                    _R(_M.Backdrop, { key: -1, open: this._props.open }),
                _R(
                    _M.Fab,
                    Object.assign(
                        {},
                        { key: 0, onClick: this._handleToggle.bind(this) },
                        this._fabProps,
                        {
                            style: Object.assign({}, this._fabStyles),
                            ref: a => {
                                a && (this._ctrlEl = a);
                            },
                        },
                    ),
                    [
                        _R(
                            _M.Icon,
                            {
                                key: 0,
                                style: {
                                    transform:
                                        this._props.open ?
                                            "rotate(-90deg)"
                                        :   null,
                                },
                            },
                            this._props.open ? this._openIcon : this._icon,
                        ),
                    ],
                ),
                _R(
                    "div",
                    { key: 1, className: "uiSpeedDial-actions-container" },
                    this._actions.map((a, b) => {
                        this._actionProps[b] ||
                            ((this._actionProps[b] = { size: "small" }),
                            (this._iconProps[b] = {}),
                            (this._actionStyles[b] = {}),
                            (this._actionIconProps[b] = {}),
                            (this._actionIconStyles[b] = {}));
                        return _R(
                            _M.Zoom,
                            {
                                key: b,
                                in: this._props.open,
                                timeout: 100 * (b + 1),
                            },
                            _R(
                                "div",
                                { className: "uiSpeedDial-action-container" },
                                [
                                    this._props.backdrop &&
                                        _R(
                                            _M.Button,
                                            {
                                                key: 0,
                                                variant: "contained",
                                                size: "small",
                                                disabled:
                                                    (
                                                        "boolean" ==
                                                        typeof this
                                                            ._actionProps[b]
                                                            .disabled
                                                    ) ?
                                                        this._actionProps[b]
                                                            .disabled
                                                    :   !1,
                                                onClick:
                                                    this._handleAction.bind(
                                                        this,
                                                        b,
                                                    ),
                                            },
                                            a[0],
                                        ),
                                    this._props.backdrop &&
                                        _R(
                                            _M.Fab,
                                            Object.assign(
                                                {},
                                                {
                                                    key: 1,
                                                    onClick:
                                                        this._handleAction.bind(
                                                            this,
                                                            b,
                                                        ),
                                                },
                                                this._actionProps[b],
                                            ),
                                            [_R(_M.Icon, { key: 0 }, a[1])],
                                        ),
                                    0 == this._props.backdrop &&
                                        _R(
                                            _M.Tooltip,
                                            Object.assign(
                                                {},
                                                { key: 2, title: a[0] },
                                                this._tooltipProps,
                                            ),
                                            _R(
                                                _M.Fab,
                                                Object.assign(
                                                    {},
                                                    {
                                                        size: "small",
                                                        onClick:
                                                            this._handleAction.bind(
                                                                this,
                                                                b,
                                                            ),
                                                    },
                                                    this._actionProps[b],
                                                    {
                                                        style: Object.assign(
                                                            {},
                                                            this._actionStyles[
                                                                b
                                                            ],
                                                        ),
                                                    },
                                                ),
                                                [
                                                    _R(
                                                        _M.Icon,
                                                        Object.assign(
                                                            {},
                                                            { key: 0 },
                                                            this
                                                                ._actionIconProps[
                                                                b
                                                            ],
                                                            {
                                                                style: Object.assign(
                                                                    {},
                                                                    this
                                                                        ._actionIconStyles[
                                                                        b
                                                                    ],
                                                                ),
                                                            },
                                                        ),
                                                        a[1],
                                                    ),
                                                ],
                                            ),
                                        ),
                                ],
                            ),
                        );
                    }),
                ),
            ],
        );
        ReactDOM.render(this._ctl, this._div);
    }
    set icon(a) {
        this._icon = a;
        this._render();
    }
/**
 * icon
 * Context: get icon() {
 * @method icon
 * @public
 */
    get icon() {
        return this._icon;
    }
    set openIcon(a) {
        this._openIcon = a;
        this._render();
    }
/**
 * openIcon
 * Context: get openIcon() {
 * @method openIcon
 * @public
 */
    get openIcon() {
        return this._openIcon;
    }
    set color(a = "") {
        a = a.toLowerCase();
        "default,primary,secondary".includes(a) ?
            ((this._fabProps.color = a),
            (this._fabStyles.backgroundColor = void 0))
        :   ((this._fabProps.color = void 0),
            (this._fabStyles.backgroundColor = a));
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._fabProps.color;
    }
    set backColor(a) {
        this.color = a;
    }
    set top(a) {
        this._div.style.top = _H(a);
    }
    set left(a) {
        this._div.style.left = _W(a);
    }
/**
 * Sets the `position` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPosition(a, b) {
        this.left = a;
        this.top = b;
    }
    set cornerRadius(a) {
        this._fabStyles.borderRadius = a;
        this._render();
    }
/**
 * cornerRadius
 * Context: get cornerRadius() {
 * @method cornerRadius
 * @public
 */
    get cornerRadius() {
        return this._fabStyles.borderRadius || "50%";
    }
    set tooltipPosition(a = "") {
        a && ((this._tooltipProps.placement = a), this._render());
    }
/**
 * tooltipPosition
 * Context: get tooltipPosition() {
 * @method tooltipPosition
 * @public
 */
    get tooltipPosition() {
        return this._tooltipProps.placement;
    }
    set tooltipArrow(a) {
        "boolean" == typeof a &&
            ((this._tooltipProps.arrow = a), this._render());
    }
/**
 * tooltipArrow
 * Context: get tooltipArrow() {
 * @method tooltipArrow
 * @public
 */
    get tooltipArrow() {
        return this._tooltipProps.arrow;
    }
    set actionColor(a = "") {
        a = a.toLowerCase();
        "default,primary,secondary".includes(a) ?
            (this._actionStyles.forEach(b => (b.backgroundColor = void 0)),
            this._actionProps.forEach(b => (b.color = a)))
        :   (this._actionStyles.forEach(b => (b.backgroundColor = a)),
            this._actionProps.forEach(b => (b.color = void 0)));
        this._render();
    }
/**
 * Sets the `actioncolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionColor(a, b) {
        const c = this._actions.findIndex(d => d[0] === a);
        this.setActionColorByIndex(c, b);
    }
/**
 * Sets the `actioncolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionColorByIndex(a, b) {
        b = b.toLowerCase();
        "default,primary,secondary".includes(b) ?
            ((this._actionStyles[a].backgroundColor = void 0),
            (this._actionProps[a].color = b))
        :   ((this._actionStyles[a].backgroundColor = b),
            (this._actionProps[a].color = void 0));
        this._render();
    }
    set actionSize(a) {
        "string" == typeof a && "small,medium,large".includes(a.toLowerCase()) ?
            (this._actionProps.forEach(b => (b.size = a.toLowerCase())),
            this._actionStyles.forEach(b => {
                b.width = void 0;
                b.height = void 0;
            }))
        :   (this._actionProps.forEach(b => (b.size = void 0)),
            this._actionStyles.forEach(b => {
                b.width = a;
                b.height = a;
            }));
        this._render();
    }
/**
 * Sets the `actionsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionSize(a, b) {
        const c = this._actions.findIndex(d => d[0] === a);
        this.setActionSizeByIndex(c, b);
    }
/**
 * Sets the `actionsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionSizeByIndex(a, b) {
        "string" == typeof b && "small,medium,large".includes(b.toLowerCase()) ?
            ((this._actionProps[a].size = b.toLowerCase()),
            (this._actionStyles[a].width = void 0),
            (this._actionStyles[a].height = void 0))
        :   ((this._actionProps[a].size = void 0),
            (this._actionStyles[a].width = b),
            (this._actionStyles[a].height = b));
        this._render();
    }
    set actionCornerRadius(a) {
        this._actionStyles.forEach(b => (b.borderRadius = a));
        this._render();
    }
/**
 * Sets the `actioncornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionCornerRadius(a, b) {
        const c = this._actions.findIndex(d => d[0] == a);
        this.setActionCornerRadiusByIndex(c, b);
    }
/**
 * Sets the `actioncornerradiusbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActionCornerRadiusByIndex(a, b) {
        this._actionStyles[a].borderRadius = b;
        this._render();
    }
/**
 * Sets the `name` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setName(a, b) {
        const c = this._actions.findIndex(d => d[0] == a);
        this.setNameByIndex(c, b);
    }
/**
 * Sets the `namebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setNameByIndex(a, b) {
        this._actions[a][0] = b;
        this._render();
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        const c = this._actions.findIndex(d => d[0].trim() == a.trim());
        this.setIconByIndex(c, b);
    }
/**
 * Sets the `iconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconByIndex(a, b) {
        this._actions[a][1] = b;
        this._render();
    }
    set iconColor(a) {
        this._actionStyles.forEach(b => (b.color = a));
        this._fabStyles.color = a;
        this._render();
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        const c = this._actions.findIndex(d => d[0] === a);
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b) {
        this._actionStyles[a].color = b;
        this._render();
    }
    set iconSize(a) {
        "string" == typeof a && "small,medium,large".includes(a.toLowerCase()) ?
            (this._actionIconProps.forEach(b => (b.fontSize = a.toLowerCase())),
            this._actionIconStyles.forEach(b => (b.fontSize = void 0)))
        :   (this._actionIconProps.forEach(b => (b.fontSize = void 0)),
            this._actionIconStyles.forEach(b => (b.fontSize = a)));
        this._render();
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        const c = this._actions.findIndex(d => d[0] === a);
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        "string" == typeof b && "small,medium,large".includes(b.toLowerCase()) ?
            ((this._actionIconProps[a].fontSize = b.toLowerCase()),
            (this._actionIconStyles[a].fontSize = void 0))
        :   ((this._actionIconProps[a].fontSize = void 0),
            (this._actionIconStyles[a].fontSize = b));
        this._render();
    }
    set list(a) {
        this._formatActions(a);
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._actions;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        "number" === typeof c ?
            this._actions.splice(c, 0, [a, b])
        :   this._actions.push([a, b]);
        this._render();
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._actions.pop();
        this._render();
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        const a = this._actions.shift();
        this._render();
        return a;
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        const b = this._actions.findIndex(c => c[0] == a);
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._actions.splice(a, 1);
        this._actionProps.splice(a, 1);
        this._actionStyles.splice(a, 1);
        this._iconProps.splice(a, 1);
        this._actionIconProps.splice(a, 1);
        this._actionIconStyles.splice(a, 1);
        this._render();
    }
/**
 * Sets the `onopen` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnOpen(a) {
        this._onOpen = a;
    }
/**
 * Sets the `onclose` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnClose(a) {
        this._onClose = a;
    }
/**
 * Sets the `onaction` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnAction(a) {
        this._touch = a;
    }
    set disabled(a) {
        this._fabProps.disabled = a;
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._fabProps.disabled;
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !a;
        else {
            const c = this._actions.findIndex(d => d[0] == a);
            this.setEnabledByIndex(c, b);
        }
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._actionProps[a].disabled = !b;
        this._render();
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        if (!a) return !this._fabProps.disabled;
        const b = this._actions.findIndex(c => c[0] == a);
        return this.getEnabledByIndex(b);
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return null == this._actionProps[a].disabled ?
                !0
            :   !this._actionProps[a].disabled;
    }
    set direction(a) {
        a = a ? a.toLowerCase() : "up";
        this._props.direction = this._getDirection(a);
        this._tooltipProps.placement =
            "up,bottom".includes(this._props.direction) ? "left" : "top";
        this._render();
    }
/**
 * direction
 * Context: get direction() {
 * @method direction
 * @public
 */
    get direction() {
        return this._props.direction;
    }
    set backdrop(a) {
        this._props.backdrop = a;
        this._render();
    }
/**
 * backdrop
 * Context: get backdrop() {
 * @method backdrop
 * @public
 */
    get backdrop() {
        return this._props.backdrop;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Stepper` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Stepper} The initialized control.
 */
ui.addStepper = function (a, b, c, d, e) {
    return new ui.Stepper(a, b, c, d, e);
};
ui.Stepper = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Stepper");
        this._steps = b || [];
        "string" == typeof b ?
            (this._steps = b.split(","))
        :   "object" == typeof b &&
            (this._steps = JSON.parse(JSON.stringify(b)));
        this._loop = this._options.includes("loop");
        this._onChange = this._onComplete = null;
        this._layouts = [];
        this._layType =
            this.options.includes("absolute") ? "Absolute" : "Linear";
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
        this._props.orientation =
            this._options.includes("vert") ? "vertical" : "horizontal";
        this._props.alternativeLabel =
            this._options.includes("alternativelabel");
        if (
            "vertical" == this._props.orientation ||
            this._options.includes("mobile")
        )
            for (var a = 0; a < this._steps.length; a++)
                this._layouts[a] ||
                    ((this._layouts[a] = ui.addLayout(
                        null,
                        this._layType,
                        "Left",
                        1,
                        1,
                    )),
                    "Absolute" == this._layType &&
                        (this._layouts[a]._div2.style.height = "100%"));
        this._options.includes("mobile") &&
            ((this._props = {
                steps: this._steps.length,
                position:
                    this._options.includes("top") ? "top"
                    : this._options.includes("bottom") ? "bottom"
                    : "static",
                variant:
                    this._options.includes("fraction") ? "text"
                    : this._options.includes("progress") ? "progress"
                    : "dots",
                activeStep: 0,
            }),
            (this._refs = []));
    }
    _initStyle() {
        this._style.boxSizing = "border-box";
        this._style.width = "100%";
        this._style.padding = 0;
        this._div.style.display = "inline-flex";
        this._div.classList.add("MuiPaper-root", "MuiPaper-elevation0");
        "horizontal" == this._props.orientation ?
            ((this._style.height = "100%"),
            (this._div.style.alignItems = "center"))
        :   (this._div.style.alignItems = "start");
    }
    _getRef(a, b) {
        b && this._layouts[a] && b.appendChild(this._layouts[a]._div);
    }
    _nxt(a) {
        a.stopPropagation();
        this.nextStep();
    }
    _prv(a) {
        a.stopPropagation();
        this.previousStep();
    }
    _checkComplete() {
        this._onComplete &&
            ((
                this._props.activeStep == this._steps.length - 1 &&
                this._options.includes("mobile")
            ) ?
                this._onComplete()
            :   this._props.activeStep != this._steps.length ||
                this._options.includes("mobile") ||
                this._onComplete());
    }
    _render() {
        let a = null;
        this._options.includes("mobile") &&
            (this._props.steps = this._steps.length);
        this._options.includes("mobile") &&
            this._options.includes("autoswipe") &&
            (a = autoPlay(SwipeableViews));
        this._ctl =
            this._options.includes("mobile") ?
                _R(
                    "div",
                    {
                        style: Object.assign({}, this._style, {
                            position: "relative",
                            display: "flex",
                            flexDirection: "column",
                            height: "100%",
                            overflow: "hidden",
                            borderRadius: this._cornerRadius,
                        }),
                        onContextMenu: this._onContextMenu.bind(this),
                    },
                    [
                        _R(
                            _M.Paper,
                            Object.assign({}, this._mobileProps, {
                                key: 0,
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    height: 50,
                                    backgroundColor:
                                        this._backColor ?
                                            this._backColor
                                        :   null,
                                },
                            }),
                            _R(
                                _M.Typography,
                                {
                                    style: Object.assign({}, this._style1, {
                                        marginLeft: 16,
                                    }),
                                },
                                this._steps[this._props.activeStep],
                            ),
                        ),
                        this._options.includes("autoswipe") ?
                            _R(
                                a,
                                {
                                    key: 1,
                                    index: this._props.activeStep,
                                    onChangeIndex: b => {
                                        this._props.activeStep = b;
                                        b =
                                            this._layouts[
                                                this._props.activeStep
                                            ]._div;
                                        this._render();
                                        if (
                                            b.offsetWidth ||
                                            b.offsetHeight ||
                                            b.getClientRects().length
                                        )
                                            (this._props.activeStep ==
                                                this._steps.length - 1 &&
                                                this._onComplete &&
                                                this._onComplete(),
                                                this._change &&
                                                    this._change(
                                                        this._props.activeStep,
                                                    ));
                                    },
                                    enableMouseEvents: !0,
                                    style: {
                                        width: "100%",
                                        height: "100%",
                                        flexGrow: 1,
                                    },
                                    containerStyle: {
                                        with: "100%",
                                        height: "100%",
                                    },
                                },
                                this._steps.map((b, c) =>
                                    _R(
                                        "div",
                                        {
                                            key: c + 1,
                                            ref: this._getRef.bind(this, c),
                                            style: {
                                                width: "100%",
                                                height: "100%",
                                                display: "block",
                                                flexGrow: 1,
                                            },
                                        },
                                        "",
                                    ),
                                ),
                            )
                        :   this._steps.map((b, c) => {
                                if (this._props.activeStep == c)
                                    return _R(
                                        "div",
                                        {
                                            key: c + 1,
                                            ref: this._getRef.bind(this, c),
                                            style: {
                                                width: "100%",
                                                display: "block",
                                                overflow: "hidden",
                                                flexGrow: 1,
                                            },
                                        },
                                        "",
                                    );
                            }),
                        _R(
                            _M.MobileStepper,
                            Object.assign(
                                {},
                                { key: this._steps.length + 1 },
                                this._props,
                                {
                                    nextButton: _R(
                                        _M.Button,
                                        {
                                            size: "small",
                                            disabled:
                                                this._props.activeStep >=
                                                this._steps.length - 1,
                                            onClick:
                                                platform.ios ? null : (
                                                    this._nxt.bind(this)
                                                ),
                                            onTouchEnd:
                                                platform.ios ?
                                                    this._nxt.bind(this)
                                                :   null,
                                        },
                                        [
                                            _R("span", { key: 0 }, "Next"),
                                            _R(
                                                "i",
                                                {
                                                    className: "material-icons",
                                                    key: 1,
                                                },
                                                "keyboard_arrow_right",
                                            ),
                                        ],
                                    ),
                                    backButton: _R(
                                        _M.Button,
                                        {
                                            size: "small",
                                            disabled:
                                                0 >= this._props.activeStep,
                                            onClick:
                                                platform.ios ? null : (
                                                    this._prv.bind(this)
                                                ),
                                            onTouchEnd:
                                                platform.ios ?
                                                    this._prv.bind(this)
                                                :   null,
                                        },
                                        [
                                            _R(
                                                "i",
                                                {
                                                    className: "material-icons",
                                                    key: 0,
                                                },
                                                "keyboard_arrow_left",
                                            ),
                                            _R("span", { key: 1 }, "Back"),
                                        ],
                                    ),
                                    style: {
                                        width: "100%",
                                        boxSizing: "border-box",
                                        backgroundColor:
                                            this._backColor ?
                                                this._backColor
                                            :   null,
                                    },
                                },
                            ),
                        ),
                    ],
                )
            :   _R(
                    _M.Stepper,
                    Object.assign({}, this._props, {
                        style: Object.assign({}, this._style),
                        onContextMenu: this._onContextMenu.bind(this),
                    }),
                    this._steps.map((b, c) =>
                        _R(
                            _M.Step,
                            {
                                key: c,
                                active: this._props.activeStep == c,
                                style: {
                                    boxSizing: "border-box",
                                    height: "fit-content",
                                },
                            },
                            [
                                _R(
                                    _M.StepLabel,
                                    { key: 0 },
                                    _R(
                                        "span",
                                        {
                                            style: Object.assign(
                                                {},
                                                this._style1,
                                            ),
                                        },
                                        b,
                                    ),
                                ),
                                "vertical" == this._props.orientation ?
                                    _R(
                                        _M.StepContent,
                                        { key: 1 },
                                        _R(
                                            "div",
                                            { ref: this._getRef.bind(this, c) },
                                            null,
                                        ),
                                    )
                                :   null,
                            ],
                        ),
                    ),
                );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `oncomplete` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnComplete(a) {
        this._onComplete = a;
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
/**
 * nextStep
 * Context: nextStep() {
 * @method nextStep
 * @public
 */
    nextStep() {
        this._props.activeStep < this._steps.length ?
            this._props.activeStep++
        :   this._loop && (this._props.activeStep = 0);
        this._change && this._change(this._props.activeStep);
        this._checkComplete();
        this._render();
    }
/**
 * previousStep
 * Context: previousStep() {
 * @method previousStep
 * @public
 */
    previousStep() {
        0 < this._props.activeStep ?
            this._props.activeStep--
        :   this._loop && (this._props.activeStep = this._steps.length - 1);
        this._change && this._change(this._props.activeStep);
        this._render();
    }
/**
 * Sets the `activestep` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setActiveStep(a) {
        this.activeStep = a;
    }
/**
 * Returns the current value of `activestep`.
 * @returns {any} Current value of `activestep`.
 */
    getActiveStep() {
        return this._props.activeStep;
    }
    set activeStep(a) {
        a < this._steps.length &&
            ((this._props.activeStep = a),
            this._change && this._change(this._props.activeStep),
            this._checkComplete(),
            this._render());
    }
/**
 * activeStep
 * Context: get activeStep() {
 * @method activeStep
 * @public
 */
    get activeStep() {
        return this._props.activeStep;
    }
/**
 * Sets the `orientation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOrientation(a) {
        this._props.orientation = a.toLowerCase();
        this._render();
    }
/**
 * Returns the current value of `orientation`.
 * @returns {any} Current value of `orientation`.
 */
    getOrientation() {
        return this._props.orientation;
    }
    set orientation(a) {
        this._props.orientation = a.toLowerCase();
        this._render();
    }
/**
 * orientation
 * Context: get orientation() {
 * @method orientation
 * @public
 */
    get orientation() {
        return this._props.orientation;
    }
/**
 * Returns the current value of `layout`.
 * @returns {any} Current value of `layout`.
 */
    getLayout(a) {
        return this._layouts[a];
    }
/**
 * Returns the current value of `layoutindex`.
 * @returns {any} Current value of `layoutindex`.
 */
    getLayoutIndex(a) {
        for (var b = 0; b < this._layouts.length; b++)
            if (a == this._layouts[b]) return b;
        return -1;
    }
/**
 * addStep
 * Context: addStep(a, b) {
 * @method addStep
 * @public
 */
    addStep(a, b) {
        if (
            this._options.includes("vertical") ||
            this._options.includes("mobile")
        ) {
            var c = ui.addLayout(null, this._layType, "nodom", 1, 1);
            "Absolute" == this._layType && (c._div2.style.height = "100%");
        }
        "number" == typeof b && 0 <= b ?
            (this._steps.splice(b, 0, a), c && this._layouts.splice(b, 0, c))
        :   (this._steps.push(a), c && this._layouts.push(c));
        this._steps.splice();
        this._render();
    }
/**
 * removeStep
 * Context: removeStep(a) {
 * @method removeStep
 * @public
 */
    removeStep(a) {
        0 > a ||
            (this._steps.splice(a, 1),
            (this._options.includes("vertical") ||
                this._options.includes("mobile")) &&
                this._layouts.splice(a, 1),
            this._props.steps && this._props.steps--,
            this._render());
    }
/**
 * Sets the `titletext` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleText(a, b) {
        this._steps[a] = b;
        this._render();
    }
    set textSize(a) {
        this._style1.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._style1.fontSize;
    }
    set textColor(a) {
        this._style1.color = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._style1.color;
    }
    set backColor(a) {
        this._style.backgroundColor = a;
        this._backColor = this._div.style.backgroundColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._style.backgroundColor;
    }
    set cornerRadius(a) {
        this._div.style.borderRadius = a + "px";
        this._cornerRadius = a + "px";
        this._render();
    }
/**
 * cornerRadius
 * Context: get cornerRadius() {
 * @method cornerRadius
 * @public
 */
    get cornerRadius() {
        return this._div.style.borderRadius;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._div.style.display = "inline-flex";
    }
    set elevation(a) {
        this._mobileProps.elevation = a;
        this._render();
    }
/**
 * elevation
 * Context: get elevation() {
 * @method elevation
 * @public
 */
    get elevation() {
        return this._mobileProps.elevation;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._style.backgroundColor = "";
        this._style.backgroundImage = "url('" + a + "')";
        this._style.backgroundSize = "cover";
        this._style.backgroundPosition = "center";
        this._style.backgroundRepeat = "no-repeat";
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Switch` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Switch} The initialized control.
 */
ui.addSwitch = function (a, b, c, d, e) {
    return new ui.Switch(a, b, c, d, e);
};
ui.Switch = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Switch");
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
        this._labelPlacement =
            this._options.includes("right") ? "start" : "end";
        this._props.size = _size(this._options);
        this._props.color = _color(this._options);
        this._options.includes("right") ? (this._labelPlacement = "start")
        : this._options.includes("top") ? (this._labelPlacement = "bottom")
        : this._options.includes("bottom") ? (this._labelPlacement = "top")
        : (this._labelPlacement = "end");
    }
    _initStyle() {}
    _onChange(a) {
        this._props.checked = a.target.checked;
        this._touch &&
            this._touch(
                this._props.checked,
                this._getEventObject(a, null, null, "touch"),
            );
        this._render();
    }
    _render() {
        this._ctl = _R(
            _M.FormGroup,
            {
                component: "div",
                style: { width: "100%", height: "100%" },
                ref: a => {
                    a && (this._ctrlEl = a);
                },
            },
            _R(
                _M.FormControlLabel,
                {
                    label: _R(
                        _M.Typography,
                        Object.assign({}, this._textProps, {
                            style: Object.assign({}, this._style1),
                        }),
                        this._text,
                    ),
                    labelPlacement: this._labelPlacement,
                    onChange: this._onChange.bind(this),
                    control: _R(
                        _M.Switch,
                        Object.assign({}, this._props, {
                            edge:
                                "start" == this._labelPlacement ?
                                    "end"
                                :   "start",
                        }),
                        "",
                    ),
                    style: {
                        margin: 0,
                        display: "flex",
                        justifyContent:
                            "start" == this._labelPlacement ?
                                "space-between"
                            :   "flex-start",
                        width: "100%",
                        height: "100%",
                    },
                    onContextMenu: this._onContextMenu.bind(this),
                },
                null,
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `value` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValue(a) {
        this._props.checked = a;
        this._render();
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue() {
        return this._props.checked;
    }
    set value(a) {
        this._props.checked = a;
        this._render();
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._props.checked;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this._text = a;
        this._render();
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this._text;
    }
    set text(a) {
        this._text = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._text;
    }
/**
 * Sets the `iconposition` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconPosition(a) {
        a = a ? a.toLowerCase().trim() : "left";
        this._labelPlacement =
            "bottom" == a ? "top"
            : "right" == a ? "start"
            : "top" == a ? "bottom"
            : "end";
        this._render();
    }
/**
 * Returns the current value of `iconpositon`.
 * @returns {any} Current value of `iconpositon`.
 */
    getIconPositon() {
        var a = "left";
        "left" == this._labelPlacement ? (a = "right")
        : "top" == this._labelPlacement ? (a = "bottom")
        : "bottom" == this._labelPlacement && (a = "top");
        return a;
    }
    set iconPosition(a) {
        a = a ? a.toLowerCase().trim() : "left";
        this._labelPlacement =
            "bottom" == a ? "top"
            : "right" == a ? "start"
            : "top" == a ? "bottom"
            : "end";
        this._render();
    }
/**
 * iconPosition
 * Context: get iconPosition() {
 * @method iconPosition
 * @public
 */
    get iconPosition() {
        var a = "left";
        "left" == this._labelPlacement ? (a = "right")
        : "top" == this._labelPlacement ? (a = "bottom")
        : "bottom" == this._labelPlacement && (a = "top");
        return a;
    }
/**
 * Sets the `required` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setRequired(a) {
        this._props.required = a;
        this._render();
    }
    set required(a) {
        this._props.required = a;
        this._render();
    }
/**
 * required
 * Context: get required() {
 * @method required
 * @public
 */
    get required() {
        return this._props.required;
    }
    set disableRipple(a) {
        this._props.disableRipple = a;
        this._render();
    }
/**
 * disableRipple
 * Context: get disableRipple() {
 * @method disableRipple
 * @public
 */
    get disableRipple() {
        return this._props.disableRipple;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this._props.color = a.toLowerCase();
        this._render();
    }
/**
 * Returns the current value of `color`.
 * @returns {any} Current value of `color`.
 */
    getColor() {
        return this._props.color;
    }
    set color(a) {
        this._props.color = a.toLowerCase();
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a) {
        this._style1.color = a;
        this._render();
    }
    set textColor(a) {
        this._style1.color = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._style1.color;
    }
    set textSize(a) {
        this._style1.fontSize = a;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._style1.fontSize;
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this._props.size = a.toLowerCase();
        this._render();
    }
/**
 * Returns the current value of `sizevariant`.
 * @returns {any} Current value of `sizevariant`.
 */
    getSizeVariant() {
        return this._props.size;
    }
    set sizeVariant(a) {
        this._props.size = a.toLowerCase();
        this._render();
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this._props.size;
    }
/**
 * Sets the `edge` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEdge(a) {
        a && ((this._props.edge = a.toLowerCase().trim()), this._render());
    }
/**
 * Returns the current value of `edge`.
 * @returns {any} Current value of `edge`.
 */
    getEdge() {
        return this._props.edge;
    }
    set edge(a) {
        a && ((this._props.edge = a.toLowerCase().trim()), this._render());
    }
/**
 * edge
 * Context: get edge() {
 * @method edge
 * @public
 */
    get edge() {
        return this._props.edge;
    }
    set enable(a) {
        this._props.disabled = !a;
        this._render();
    }
/**
 * enable
 * Context: get enable() {
 * @method enable
 * @public
 */
    get enable() {
        return !this._props.disabled;
    }
/**
 * isEnabled
 * Context: isEnabled() {
 * @method isEnabled
 * @public
 */
    isEnabled() {
        return !this._props.disabled;
    }
/**
 * isEnabled
 * Context: get isEnabled() {
 * @method isEnabled
 * @public
 */
    get isEnabled() {
        return !this._props.disabled;
    }
    set spaceBetween(a) {
        this._style1.marginLeft = a;
        this._render();
    }
/**
 * spaceBetween
 * Context: get spaceBetween() {
 * @method spaceBetween
 * @public
 */
    get spaceBetween() {
        return this._style1.marginLeft;
    }
    set textPosition(a) {
        a = a ? a.toLowerCase().trim() : "left";
        this._labelPlacement =
            "bottom" == a ? "bottom"
            : "right" == a ? "end"
            : "top" == a ? "top"
            : "start";
        this._render();
    }
/**
 * textPosition
 * Context: get textPosition() {
 * @method textPosition
 * @public
 */
    get textPosition() {
        return (
            "end" == this._labelPlacement ? "right"
            : "start" == this._labelPlacement ? "left"
            : this._labelPlacement
        );
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `SwitchGroup` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {SwitchGroup} The initialized control.
 */
ui.addSwitchGroup = function (a, b, c, d, e) {
    return new ui.SwitchGroup(a, b, c, d, e);
};
ui.SwitchGroup = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "SwitchGroup");
        this._list = [];
        this._formatList(b);
        this._label = "";
        this._checked = this._list.map(f => !1);
        this._paperProps = ui._initCtlProps(!1);
        this._itemProps = ui._initCtlProps();
        this._textProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._switchProps = ui._initCtlProps(!1);
        this._labelProps = ui._initCtlProps(!1);
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._icon = this._options.includes("icon");
        this._props.color = _color(this._options);
        this._props.edge = "end";
        this._paperProps.gprops.square = this._options.includes("square");
        this._paperProps.gprops.variant =
            this._options.includes("outline") ? "outlined" : "elevation";
        this._paperProps.gprops.elevation =
            this._options.includes("elevate") ? 1 : 0;
        this._iconProps.gprops.color = "action";
        this._options.includes("divider") && this._div.cla;
    }
    _initStyle() {
        this._paperProps.gstyles.width = "100%";
        this._paperProps.gstyles.height = "100%";
        this._itemProps.gstyles.justifyContent = "space-between";
        this._itemProps.gstyles.paddingRight = "0.5rem";
        this._iconProps.gstyles.marginRight = "1rem";
    }
    _formatList(a) {
        this._list =
            "string" === typeof a ?
                a.split(",").map(b => b.trim().split(":"))
            :   a.map(b => ("string" === typeof b ? b.trim().split(":") : b));
        this._options.includes("icon") &&
            this._list.forEach(b => {
                1 < b.length && ([b[0], b[1]] = [b[1], b[0]]);
            });
    }
    _onChange(a, b) {
        let c = this._list[a];
        this._checked[a] = b.target.checked;
        this._touch &&
            this._touch(
                c[0],
                this._checked[a],
                a,
                this._getEventObject(b, null, null, "touch"),
            );
        this._change &&
            ((a = this._checked.reduce((d, e, f) => {
                e && d.push(f);
                return d;
            }, [])),
            (b = a.map(d => this._list[d][0])),
            this._change(b, a));
        this._render();
    }
    _onContextMenu(a, b) {
        if (this._ctxMenu)
            return (
                this._ctxMenu(
                    this._list[a][0],
                    a,
                    this._getEventObject(b, null, null, "contextmenu"),
                ),
                (a = b || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
            );
    }
    _render() {
        this._ctl = _R(
            _M.Paper,
            Object.assign({}, this._paperProps.gprops, {
                className: "uiFormControl-Paper",
                style: Object.assign({}, this._paperProps.gstyles),
                ref: a => {
                    a && (this._ctrlEl = a);
                },
            }),
            _R(
                _M.FormControl,
                { className: "uiFormControl", component: "div" },
                [
                    this._label &&
                        _R(
                            _M.FormLabel,
                            {
                                key: 0,
                                component: "legend",
                                className: "uiFormControl-legend",
                                style: Object.assign(
                                    {},
                                    this._labelProps.gstyles,
                                ),
                            },
                            this._label,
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
                        this._list.map((a, b) => {
                            this._itemProps.props[b] ||
                                ((this._textProps.props[b] = {}),
                                (this._textProps.styles[b] = {}),
                                (this._itemProps.props[b] = {}),
                                (this._itemProps.styles[b] = {}),
                                (this._iconProps.props[b] = {}),
                                (this._iconProps.styles[b] = {}));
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
                                                a[1] &&
                                                    _R(
                                                        _M.Icon,
                                                        Object.assign(
                                                            {},
                                                            { key: 0 },
                                                            this._iconProps
                                                                .gprops,
                                                            this._iconProps
                                                                .props[b],
                                                            {
                                                                style: Object.assign(
                                                                    {},
                                                                    this
                                                                        ._iconProps
                                                                        .gstyles,
                                                                    this
                                                                        ._iconProps
                                                                        .styles[
                                                                        b
                                                                    ],
                                                                ),
                                                            },
                                                        ),
                                                        a[1],
                                                    ),
                                                _R(
                                                    _M.Typography,
                                                    Object.assign(
                                                        {},
                                                        { key: 1 },
                                                        this._textProps.gprops,
                                                        this._textProps.props[
                                                            b
                                                        ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._textProps
                                                                    .gstyles,
                                                                this._textProps
                                                                    .styles[b],
                                                            ),
                                                        },
                                                    ),
                                                    a[0],
                                                ),
                                            ],
                                        ),
                                        control: _R(
                                            _M.Switch,
                                            Object.assign({}, this._props, {
                                                onChange: this._onChange.bind(
                                                    this,
                                                    b,
                                                ),
                                                checked: this._checked[b],
                                            }),
                                        ),
                                    },
                                    this._itemProps.gprops,
                                    this._itemProps.props[b],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._itemProps.gstyles,
                                            this._itemProps.styles[b],
                                        ),
                                        onContextMenu: this._onContextMenu.bind(
                                            this,
                                            b,
                                        ),
                                    },
                                ),
                            );
                        }),
                    ),
                ],
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
/**
 * Sets the `value` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValue(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setValueByIndex(c, b);
    }
/**
 * Sets the `valuebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setValueByIndex(a, b) {
        this._checked[a] = b;
        this._render();
    }
/**
 * Returns the current value of `value`.
 * @returns {any} Current value of `value`.
 */
    getValue(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        return this.getValueByIndex(b);
    }
/**
 * Returns the current value of `valuebyindex`.
 * @returns {any} Current value of `valuebyindex`.
 */
    getValueByIndex(a) {
        return this._checked[a];
    }
/**
 * clearSelections
 * Context: clearSelections() {
 * @method clearSelections
 * @public
 */
    clearSelections() {
        this._checked = [];
        this._render();
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this.list = a;
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._list;
    }
    set list(a) {
        this._formatList(a);
        this._checked = [];
        this._itemProps.props.splice(this._list.length);
        this._itemProps.styles.splice(this._list.length);
        this._textProps.props.splice(this._list.length);
        this._textProps.styles.splice(this._list.length);
        this._iconProps.props.splice(this._list.length);
        this._iconProps.styles.splice(this._list.length);
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c, d) {
        a = [b, a];
        "number" != typeof d && (d = this._list.length);
        this._list.splice(d, 0, a);
        this._checked.splice(d, 0, c);
        this._itemProps.props.splice(d, 0, {});
        this._itemProps.styles.splice(d, 0, {});
        this._textProps.props.splice(d, 0, {});
        this._textProps.styles.splice(d, 0, {});
        this._iconProps.props.splice(d, 0, {});
        this._iconProps.styles.splice(d, 0, {});
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] == a));
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        this.removeItem(a);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._checked.splice(a, 1);
        this._itemProps.props.splice(a, 1);
        this._itemProps.styles.splice(a, 1);
        this._textProps.props.splice(a, 1);
        this._textProps.styles.splice(a, 1);
        this._iconProps.props.splice(a, 1);
        this._iconProps.styles.splice(a, 1);
        this._render();
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        let a = [...this._list[this._list.length - 1]];
        this.removeItemByIndex(this._list.length - 1);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        let a = [...this._list[0]];
        this.removeItemByIndex(0);
        return a;
    }
    set color(a) {
        this._props.color = a.toLowerCase();
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
/**
 * Returns the current value of `color`.
 * @returns {any} Current value of `color`.
 */
    getColor() {
        return this._props.color;
    }
    set disabled(a) {
        this._itemProps.props.forEach(b => (b.disabled = a));
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        return this._itemProps.props.every(a => !0 === a.disabled);
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
            this.setEnabledByIndex(c, b);
        }
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._itemProps.props[a].disabled = !b;
        this._render();
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        let b = a;
        "string" === typeof a && (b = this._list.findIndex(c => c[0] == a));
        return this.getEnabledByIndex(b);
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return !this._itemProps.props[a].disabled;
    }
    set textColor(a) {
        (a = a ? a.toLowerCase() : "") ?
            "primary,secondary,textprimary,textsecondary".includes(a) ?
                ("textprimary" == a ?
                    (a = "textPrimary")
                :   "textsecondary" == a && (a = "textSecondary"),
                (this._textProps.gprops.color = a),
                delete this._textProps.gstyles.color)
            :   (delete this._textProps.gprops.color,
                (this._textProps.gstyles.color = a))
        :   (delete this._textProps.gprops.color,
            delete this._textProps.gstyles.color);
        this._textProps.props.forEach(b => delete b.color);
        this._textProps.styles.forEach(b => delete b.color);
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTextColorByIndex(c, b);
    }
/**
 * Sets the `textcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            "primary,secondary,textprimary,textsecondary".includes(b) ?
                ("textprimary" == b ?
                    (b = "textPrimary")
                :   "textsecondary" == b && (b = "textSecondary"),
                (this._textProps.props[a].color = b),
                delete this._textProps.styles[a].color)
            :   (delete this._textProps.props[a].color,
                (this._textProps.styles[a].color = b)))
        :   (delete this._textProps.props[a].color,
            delete this._textProps.styles[a].color);
        this._render();
    }
    set textSize(a) {
        a ?
            (this._textProps.gstyles.fontSize = a)
        :   delete this._textProps.gstyles.fontSize;
        this._textProps.styles.forEach(b => delete b.fontSize);
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTextSizeByIndex(c, b);
    }
/**
 * Sets the `textsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSizeByIndex(a, b) {
        b ?
            (this._textProps.styles[a].fontSize = b)
        :   delete this._textProps.styles[a].fontSize;
        this._render();
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._textProps.gstyles.fontWeight = _weight(a)))
        :   delete this._textProps.gstyles.fontWeight;
        this._textProps.styles.forEach(b => delete b.fontWeight);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTextWeightByIndex(c, b);
    }
/**
 * Sets the `textweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeightByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._textProps.styles[a].fontWeight = _weight(b)))
        :   delete this._textProps.styles[a].fontWeight;
        this._render();
    }
    set textOffset(a) {
        a ?
            (this._textProps.gstyles.marginLeft = a)
        :   delete this._textProps.gstyles.marginLeft;
        this._render();
    }
/**
 * textOffset
 * Context: get textOffset() {
 * @method textOffset
 * @public
 */
    get textOffset() {
        return this._textProps.gstyles.marginLeft;
    }
    set iconSize(a) {
        a ?
            (this._iconProps.gstyles.fontSize = a)
        :   delete this._iconProps.gstyles.fontSize;
        this._iconProps.styles.forEach(b => delete b.fontSize);
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        b ?
            (this._iconProps.styles[a].fontSize = b)
        :   delete this._iconProps.styles[a].fontSize;
        this._render();
    }
    set iconColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._iconProps.gstyles.color = _cssColor(a, a)))
        :   delete this._iconProps.gstyles.color;
        this._iconProps.styles.forEach(b => delete b.color);
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._iconProps.styles[a].color = _cssColor(b, b)))
        :   delete this._iconProps.styles[a].color;
        this._render();
    }
    set label(a) {
        this._label = a;
        this._render();
    }
/**
 * label
 * Context: get label() {
 * @method label
 * @public
 */
    get label() {
        return this._label;
    }
/**
 * Sets the `label` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLabel(a) {
        this.label = a;
    }
/**
 * Returns the current value of `label`.
 * @returns {any} Current value of `label`.
 */
    getLabel() {
        return this._label;
    }
    set labelColor(a) {
        a ?
            (this._labelProps.gstyles.color = _cssColor(a, a))
        :   delete this._labelProps.gstyles.color;
        this._labelColor = a;
        this._render();
    }
/**
 * labelColor
 * Context: get labelColor() {
 * @method labelColor
 * @public
 */
    get labelColor() {
        return this._labelColor;
    }
    set labelSize(a) {
        a ?
            (this._labelProps.gstyles.fontSize = a)
        :   delete this._labelProps.gstyles.fontSize;
        this._render();
    }
/**
 * labelSize
 * Context: get labelSize() {
 * @method labelSize
 * @public
 */
    get labelSize() {
        return this._labelProps.gstyles.fontSize;
    }
    set labelWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._labelProps.gstyles.fontWeight = _weight(a)))
        :   delete this._labelProps.gstyles.fontWeight;
        this._labelWeight = a;
        this._render();
    }
/**
 * labelWeight
 * Context: get labelWeight() {
 * @method labelWeight
 * @public
 */
    get labelWeight() {
        return this._labelWeight;
    }
    set outlined(a) {
        this._paperProps.gprops.variant = a ? "outlined" : "elevation";
        this._render();
    }
/**
 * outlined
 * Context: get outlined() {
 * @method outlined
 * @public
 */
    get outlined() {
        return "outlined" == this._paperProps.gprops.variant;
    }
/**
 * Sets the `elevation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setElevation(a) {
        this.elevation = a;
    }
/**
 * Returns the current value of `elevation`.
 * @returns {any} Current value of `elevation`.
 */
    getElevation() {
        return this.elevation;
    }
/**
 * Sets the `itempadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemPadding(a, b, c, d, e = "rem") {
        e = e.toLowerCase();
        this._itemProps.gstyles.paddingLeft = "v" == e ? a + "vw" : a + e;
        this._itemProps.gstyles.paddingTop = "v" == e ? b + "vh" : b + e;
        this._itemProps.gstyles.paddingRight = "v" == e ? c + "vw" : c + e;
        this._itemProps.gstyles.paddingBottom = "v" == e ? d + "vw" : d + e;
        this._itemProps.gstyles.mode = e;
        this._render();
    }
    set itemPadding(a) {
        "object" == typeof a ?
            this.setItemPadding(...a)
        :   this.setItemPadding(a, a, a, a);
    }
/**
 * itemPadding
 * Context: get itemPadding() {
 * @method itemPadding
 * @public
 */
    get itemPadding() {
        return this._itemProps.gstyles;
    }
    set itemColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._itemProps.gstyles.backgroundColor = _cssColor(a, a)))
        :   delete this._itemProps.gstyles.backgroundColor;
        this._itemProps.styles.forEach(b => delete b.backgroundColor);
        this._itemColor = a;
        this._render();
    }
/**
 * Sets the `itemcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColor(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setItemColorByIndex(c, b);
    }
/**
 * Sets the `itemcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._itemProps.styles[a].backgroundColor = _cssColor(b, b)))
        :   delete this._itemProps.styles[a].backgroundColor;
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Table` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Table} The initialized control.
 */
ui.addTable = function (a, b, c, d, e) {
    return new ui.Table(a, b, c, d, e);
};
ui.Table = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Table");
        this._list = [];
        this._headerItems = [];
        this._headerProps = ui._initCtlProps();
        this._rowProps = ui._initCtlProps();
        this._cellProps = ui._initCtlProps();
        this._headerProps.gprops = { align: "center" };
        this._formatList(b);
        this._selected = Array(this._list.length).fill(!1);
        this._sortable = {};
        this._alignment = [];
        this._initProps();
        this._initStyle();
        this._getCurrentList();
        this._render();
    }
    _initProps() {
        this._props.selectable = this._options.includes("selectable");
        this._props.pagination = this._options.includes("pagination");
        this._props.variant =
            this._options.includes("outline") ? "outlined" : "elevation";
        this._props.fixedHeader = this._options.includes("fixedheader");
        this._props.color = _color(this._options, "secondary");
        this._props.elevation = 1;
        this._props.toolbar = this._options.includes("toolbar");
        this._props.title = this._props.toolbar ? "Data" : "";
        this._props.page = 0;
        this._props.rowsPerPage =
            this._props.pagination ? 5 : this._list.length;
        this._props.rowsPerPageOptions =
            this._props.pagination ? [5, 10, 25] : [];
        this._props.rowsPerPageText = "Rows per page:";
        this._props.totalPages = Math.ceil(
            this._list.length / this._props.rowsPerPage,
        );
        this._props.longPressTimer = 500;
        this._props.order = "asc";
        this._props.orderBy = "";
        this._props.sortStartIndex = 0;
        this._props.sortStopIndex = -1;
    }
    _initStyle() {
        this._div.classList.add("uiTable-" + this._props.color);
    }
    _formatList(a) {
        0 == this._headerItems.length &&
            (this._headerItems = [-1, ...a.shift()]);
        this._headerItems.forEach((b, c) => {
            0 < c &&
                !this._headerProps.props[c] &&
                ((this._headerProps.props[c - 1] = {}),
                (this._headerProps.styles[c - 1] = {}));
        });
        this._list = a.map((b, c) => {
            this._cellProps.props[c] ||
                ((this._rowProps.props[c] = {
                    hover: !this._options.includes("nohover"),
                }),
                (this._rowProps.styles[c] = {}),
                (this._cellProps.props[c] = []),
                (this._cellProps.styles[c] = []));
            return [c, ...b];
        });
    }
    _getCurrentList() {
        var a = this._list;
        this._props.rowsPerPage =
            this._props.pagination ?
                this._props.rowsPerPage
            :   this._list.length;
        if (this._props.order && this._props.orderBy) {
            var b = this._headerItems.findIndex(e => e === this._props.orderBy);
            a = this._list.slice(0, this._props.sortStartIndex);
            const c = this._list.slice(
                    this._props.sortStartIndex,
                    0 < this._props.sortStopIndex ?
                        this._props.sortStopIndex + 1
                    :   this._list.length,
                ),
                d = this._list.slice(
                    this._props.sortStopIndex + 1,
                    this._list.length,
                );
            b = this._stableSort(c, this._getComparator(this._props.order, b));
            a = [...a, ...b, ...d];
        }
        this._currList = a.slice(
            this._props.page * this._props.rowsPerPage,
            this._props.page * this._props.rowsPerPage +
                this._props.rowsPerPage,
        );
        this._props.rowsPerPage &&
            (this._props.totalPages = Math.ceil(
                this._list.length / this._props.rowsPerPage,
            ));
    }
    _getToolbarCls() {
        const a = ["uiTable-Toolbar-header"];
        this._selected.filter(b => 1 == b).length ?
            a.push("uiTable-Toolbar-selected")
        :   this._props.description &&
            a.push("uiTable-Toolbar-active-description");
        return a.join(" ");
    }
    _handleRequestSort(a) {
        this._props.order =
            this._props.orderBy === a && "asc" === this._props.order ?
                "desc"
            :   "asc";
        this._props.orderBy = a;
        this._getCurrentList();
        this._render();
    }
    _getComparator(a, b) {
        return "desc" === a ?
                (c, d) => -this._descendingComparator(c, d, b)
            :   (c, d) => this._descendingComparator(c, d, b);
    }
    _descendingComparator(a, b, c) {
        b = b[c] + "";
        a = (a[c] + "").match(/(\d+|\D+)/g) || [];
        c = b.match(/(\d+|\D+)/g) || [];
        for (b = 0; b < Math.max(a.length, c.length); b++) {
            var d = a[b],
                e = c[b];
            if (void 0 === d) return -1;
            if (void 0 === e) return 1;
            const f = /^\d+$/.test(d),
                g = /^\d+$/.test(e);
            if (f && g) {
                if (((d = parseInt(d, 10)), (e = parseInt(e, 10)), d !== e))
                    return d - e;
            } else {
                if (f || g) return f ? -1 : 1;
                e = d.localeCompare(e);
                if (0 !== e) return e;
            }
        }
        return 0;
    }
    _stableSort(a, b) {
        a = a.map((c, d) => [c, d]);
        a.sort((c, d) => {
            const e = b(c[0], d[0]);
            return 0 !== e ? e : c[1] - d[1];
        });
        return a.map(c => c[0]);
    }
    _handleSelect(a, b) {
        this._selected[b] = a;
        this._render();
        a && this._onSelect ?
            this._onSelect(this._list[b].slice(1), b)
        :   !a && this._onDeselect && this._onSelect(this._list[b].slice(1), b);
    }
    _getCellCoords(a, b) {
        let c = a,
            d = b;
        "string" == typeof a && (c = this._list.findIndex(e => e[1] == a));
        "string" == typeof b &&
            (d = this._headerItems.findIndex(e => e === b) - 1);
        return { row: c, col: d };
    }
    _render() {
        this._ctl = _R(
            _M.Paper,
            {
                variant: this._props.variant,
                elevation: this._props.elevation,
                style: Object.assign({}, this._style),
            },
            [
                (this._props.title ||
                    this._props.description ||
                    this._selected.some(a => 1 == a) ||
                    this._props.toolbar) &&
                    _R(
                        _M.Toolbar,
                        { key: 0, className: this._getToolbarCls() },
                        [
                            this._selected.some(a => 1 == a) ?
                                _R(
                                    _M.Typography,
                                    {
                                        key: 0,
                                        color: "inherit",
                                        variant: "subtitle1",
                                        component: "div",
                                        className: "uiTable-Toolbar-title",
                                    },
                                    this._selected.filter(a => 1 == a).length +
                                        " selected",
                                )
                            :   _R(
                                    _M.Box,
                                    {
                                        key: 0,
                                        className:
                                            "uiTable-Toolbar-title uiTable-Toolbar-info",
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
                                            this._props.title,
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
                                                this._props.description,
                                            ),
                                    ],
                                ),
                            _R("div", {
                                key: 1,
                                ref: a => {
                                    a &&
                                        !this._headerActionsLay &&
                                        ((this._headerActionsLay = a),
                                        (this._header = ui.addLayout(
                                            a,
                                            "Linear",
                                            "Horizontal,VCenter",
                                        )),
                                        this._onReady &&
                                            (this._onReady(),
                                            (this._onReady = null)));
                                },
                            }),
                        ],
                    ),
                _R(
                    _M.TableContainer,
                    { key: 1, className: "uiTable-container" },
                    _R(
                        _M.Table,
                        {
                            stickyHeader: this._props.fixedHeader,
                            className:
                                this._selected.some(a => a) ?
                                    "uiTable-active-selection"
                                :   "",
                            "aria-label": "table control",
                        },
                        [
                            _R(
                                _M.TableHead,
                                { key: 0 },
                                _R(
                                    _M.TableRow,
                                    { padding: "normal", align: "right" },
                                    [
                                        this._props.selectable &&
                                            _R(
                                                _M.TableCell,
                                                {
                                                    padding: "checkbox",
                                                    key: -1,
                                                },
                                                _R(_M.Checkbox, {
                                                    indeterminate:
                                                        this._currList.some(
                                                            a =>
                                                                !this._selected[
                                                                    a[0]
                                                                ],
                                                        ) &&
                                                        this._currList.some(
                                                            a =>
                                                                this._selected[
                                                                    a[0]
                                                                ],
                                                        ),
                                                    checked:
                                                        0 <
                                                            this._currList
                                                                .length &&
                                                        this._currList.every(
                                                            a =>
                                                                this._selected[
                                                                    a[0]
                                                                ],
                                                        ),
                                                    onChange: (a, b) => {
                                                        this._currList.forEach(
                                                            c =>
                                                                (this._selected[
                                                                    c[0]
                                                                ] = b),
                                                        );
                                                        this._render();
                                                        b && this._onSelectAll ?
                                                            ((a =
                                                                this._currList.map(
                                                                    c =>
                                                                        c.slice(
                                                                            1,
                                                                        ),
                                                                )),
                                                            this._onSelectAll(
                                                                a,
                                                                this._props
                                                                    .page - 1,
                                                            ))
                                                        :   !b &&
                                                            this
                                                                ._onDeselectAll &&
                                                            ((a =
                                                                this._currList.map(
                                                                    c =>
                                                                        c.slice(
                                                                            1,
                                                                        ),
                                                                )),
                                                            this._onDeselectAll(
                                                                a,
                                                                this._props
                                                                    .page - 1,
                                                            ));
                                                    },
                                                    inputProps: {
                                                        "aria-label":
                                                            "select all " +
                                                            this._props.title,
                                                    },
                                                    color: this._props.color,
                                                }),
                                            ),
                                        ...this._headerItems
                                            .slice(1)
                                            .map((a, b) => {
                                                this._headerProps.props[
                                                    b
                                                ].sortDirection =
                                                    this._props.orderBy == a ?
                                                        this._props.order
                                                    :   !1;
                                                return _R(
                                                    _M.TableCell,
                                                    Object.assign(
                                                        {},
                                                        { key: b },
                                                        this._headerProps
                                                            .gprops,
                                                        this._headerProps.props[
                                                            b
                                                        ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this
                                                                    ._headerProps
                                                                    .gstyles,
                                                                this
                                                                    ._headerProps
                                                                    .styles[b],
                                                            ),
                                                        },
                                                    ),
                                                    this._sortable[a] ?
                                                        _R(
                                                            _M.TableSortLabel,
                                                            {
                                                                active:
                                                                    this._props
                                                                        .orderBy ==
                                                                    a,
                                                                direction:
                                                                    (
                                                                        this
                                                                            ._props
                                                                            .orderBy ==
                                                                        a
                                                                    ) ?
                                                                        this
                                                                            ._props
                                                                            .order
                                                                    :   "asc",
                                                                onClick: c => {
                                                                    this._handleRequestSort(
                                                                        a,
                                                                    );
                                                                    this
                                                                        ._onSort &&
                                                                        this._onSort(
                                                                            this
                                                                                ._props
                                                                                .orderBy,
                                                                            this
                                                                                ._props
                                                                                .order,
                                                                        );
                                                                },
                                                            },
                                                            [
                                                                a,
                                                                this._props
                                                                    .orderBy ==
                                                                    a &&
                                                                    _R(
                                                                        "span",
                                                                        {
                                                                            key: 1,
                                                                            className:
                                                                                "uiTable-header-sortable",
                                                                        },
                                                                        (
                                                                            "desc" ==
                                                                                this
                                                                                    ._props
                                                                                    .order
                                                                        ) ?
                                                                            "sorted descending"
                                                                        :   "sorted ascending",
                                                                    ),
                                                            ],
                                                        )
                                                    :   a,
                                                );
                                            }),
                                    ],
                                ),
                            ),
                            _R(
                                _M.TableBody,
                                { key: 1 },
                                this._currList.map((a, b) => {
                                    const c = "table-row-checkbox-" + b;
                                    return _R(
                                        _M.TableRow,
                                        Object.assign(
                                            {},
                                            { key: b, tabIndex: -1 },
                                            this._rowProps.props[b],
                                            {
                                                style: Object.assign(
                                                    {},
                                                    this._rowProps.styles[b],
                                                ),
                                                selected: this._selected[a[0]],
                                            },
                                            this._useLongPress(() => {
                                                this._onLongTouch &&
                                                    this._onLongTouch(
                                                        a.slice(1),
                                                        a[0],
                                                    );
                                            }, this._props.longPressTimer),
                                            {
                                                onClick: d => {
                                                    (
                                                        this._props
                                                            .activeLongTouch
                                                    ) ?
                                                        (this._props.activeLongTouch =
                                                            !1)
                                                    : (
                                                        this._selected.some(
                                                            e => e,
                                                        )
                                                    ) ?
                                                        this._handleSelect(
                                                            !this._selected[
                                                                a[0]
                                                            ],
                                                            a[0],
                                                        )
                                                    :   this._touch &&
                                                        this._touch(
                                                            a.slice(1),
                                                            a[0],
                                                            this._getEventObject(
                                                                d,
                                                            ),
                                                        );
                                                },
                                            },
                                        ),
                                        [
                                            this._props.selectable &&
                                                _R(
                                                    _M.TableCell,
                                                    {
                                                        key: -1,
                                                        padding: "checkbox",
                                                    },
                                                    _R(_M.Checkbox, {
                                                        checked:
                                                            this._selected[
                                                                a[0]
                                                            ] || !1,
                                                        inputProps: {
                                                            "aria-labelledby":
                                                                c,
                                                        },
                                                        onChange: (d, e) => {
                                                            this._handleSelect(
                                                                e,
                                                                a[0],
                                                            );
                                                        },
                                                        color: this._props
                                                            .color,
                                                        onClick: d =>
                                                            d.stopPropagation(),
                                                    }),
                                                ),
                                            ...a.slice(1).map((d, e) => {
                                                this._cellProps.props[a[0]][
                                                    e
                                                ] ||
                                                    ((this._cellProps.props[
                                                        a[0]
                                                    ][e] = {
                                                        align:
                                                            this._headerProps
                                                                .props[e]
                                                                .align ||
                                                            "center",
                                                    }),
                                                    (this._cellProps.styles[
                                                        a[0]
                                                    ][e] = {}));
                                                return _R(
                                                    _M.TableCell,
                                                    Object.assign(
                                                        {},
                                                        { key: e },
                                                        this._cellProps.gprops,
                                                        this._cellProps.props[
                                                            a[0]
                                                        ][e],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._cellProps
                                                                    .gstyles,
                                                                this._cellProps
                                                                    .styles[
                                                                    a[0]
                                                                ][e],
                                                            ),
                                                        },
                                                    ),
                                                    d,
                                                );
                                            }),
                                        ],
                                    );
                                }),
                            ),
                        ],
                    ),
                ),
                this._props.pagination &&
                    _R(_M.TablePagination, {
                        key: 2,
                        count: this._list.length,
                        page: this._props.page,
                        rowsPerPage: this._props.rowsPerPage,
                        rowsPerPageOptions: this._props.rowsPerPageOptions,
                        onChangePage: (a, b) => {
                            this._props.page = b;
                            this._getCurrentList();
                            this._render();
                        },
                        onChangeRowsPerPage: a => {
                            this._props.rowsPerPage = a.target.value;
                            this._props.page = 0;
                            this._getCurrentList();
                            this._render();
                        },
                        component: "div",
                        labelRowsPerPage: this._props.rowsPerPageText,
                        labelDisplayedRows: a => {
                            this._props.currPageData = a;
                            return `${a.from}-${a.to} of ${-1 !== a.count ? a.count : "more than " + a.to}`;
                        },
                    }),
            ],
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
    set title(a) {
        this._props.title = a;
        this._render();
    }
/**
 * title
 * Context: get title() {
 * @method title
 * @public
 */
    get title() {
        return this._props.title;
    }
    set description(a) {
        this._props.description = a;
        this._render();
    }
/**
 * description
 * Context: get description() {
 * @method description
 * @public
 */
    get description() {
        return this._props.description;
    }
/**
 * header
 * Context: get header() {
 * @method header
 * @public
 */
    get header() {
        return this._header;
    }
    set elevation(a) {
        this._props.elevation = a;
        this._render();
    }
/**
 * elevation
 * Context: get elevation() {
 * @method elevation
 * @public
 */
    get elevation() {
        return this._props.elevation;
    }
    set backColor(a) {
        this._style.backgroundColor = a;
        this._render();
    }
    set rowsPerPage(a) {
        this._props.rowsPerPage = a;
        this._getCurrentList();
        this._render();
    }
    set rowsPerPageOptions(a) {
        "string" == typeof a && (a = a.split(",").map(b => parseInt(b)));
        this._props.rowsPerPageOptions = a;
        this._render();
    }
/**
 * rowsPerPageOptions
 * Context: get rowsPerPageOptions() {
 * @method rowsPerPageOptions
 * @public
 */
    get rowsPerPageOptions() {
        return this._props.rowsPerPageOptions;
    }
    set rowsPerPageText(a) {
        this._props.rowsPerPageText = a;
        this._render();
    }
/**
 * rowsPerPageText
 * Context: get rowsPerPageText() {
 * @method rowsPerPageText
 * @public
 */
    get rowsPerPageText() {
        return this._props.rowsPerPageText;
    }
    set selectable(a) {
        this._props.selectable !== a &&
            ((this._props.selectable = a), this._render());
    }
/**
 * selectable
 * Context: get selectable() {
 * @method selectable
 * @public
 */
    get selectable() {
        return this._props.selectable;
    }
    set longTouchDelay(a) {
        this._props.longPressDelay = a;
        this._render();
    }
/**
 * longTouchDelay
 * Context: get longTouchDelay() {
 * @method longTouchDelay
 * @public
 */
    get longTouchDelay() {
        return this._props.longPressDelay;
    }
/**
 * Sets the `ontouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouch(a) {
        this._div.classList.add("uiTable-touchable");
        this._touch = a;
    }
/**
 * Sets the `onlongtouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnLongTouch(a) {
        this._div.classList.add("uiTable-touchable");
        this._onLongTouch = a;
    }
/**
 * Sets the `onselect` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSelect(a) {
        this._onSelect = a;
    }
/**
 * Sets the `ondeselect` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnDeselect(a) {
        this._onDeselect = a;
    }
/**
 * Sets the `onselectall` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSelectAll(a) {
        this._onSelectAll = a;
    }
/**
 * Sets the `ondeselectall` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnDeselectAll(a) {
        this._onDeselectAll = a;
    }
/**
 * Sets the `onready` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnReady(a) {
        this._onReady = a;
    }
/**
 * Sets the `onsort` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSort(a) {
        this._onSort = a;
    }
/**
 * selectRowByIndex
 * Context: selectRowByIndex(a) {
 * @method selectRowByIndex
 * @public
 */
    selectRowByIndex(a) {
        this._selected[a] = !0;
        this._render();
    }
/**
 * selectRowByValue
 * Context: selectRowByValue(a, b) {
 * @method selectRowByValue
 * @public
 */
    selectRowByValue(a, b) {
        const c = this._headerItems.findIndex(d => d === a);
        0 > c ||
            (this._list.forEach((d, e) => {
                d[c] === b && (this._selected[e] = !0);
            }),
            this._render());
    }
    set list(a) {
        this._formatList(a);
        this._selected = Array(this._list.length).fill(!1);
        this._getCurrentList();
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list.map(a => a.slice(1));
    }
/**
 * Returns the current value of `selectedrows`.
 * @returns {any} Current value of `selectedrows`.
 */
    getSelectedRows() {
        return this._list
            .filter((a, b) => this._selected[b])
            .map(a => a.slice(1));
    }
/**
 * Returns the current value of `selectedindexes`.
 * @returns {any} Current value of `selectedindexes`.
 */
    getSelectedIndexes() {
        const a = [];
        this._selected.forEach((b, c) => {
            b && a.push(c);
        });
        return a;
    }
    set page(a) {
        --a;
        0 <= a &&
            a < this._props.totalPages &&
            ((this._props.page = a), this._render());
    }
/**
 * page
 * Context: get page() {
 * @method page
 * @public
 */
    get page() {
        return this._props.page;
    }
/**
 * totalPages
 * Context: get totalPages() {
 * @method totalPages
 * @public
 */
    get totalPages() {
        return this._props.totalPages;
    }
/**
 * nextPage
 * Context: nextPage() {
 * @method nextPage
 * @public
 */
    nextPage() {
        this.page = this._props.page + 1;
    }
/**
 * previousPage
 * Context: previousPage() {
 * @method previousPage
 * @public
 */
    previousPage() {
        this.page = this._props.page - 1;
    }
/**
 * Returns the current value of `currentpagerows`.
 * @returns {any} Current value of `currentpagerows`.
 */
    getCurrentPageRows() {
        return this._currList.map(a => a.slice(1));
    }
/**
 * Returns the current value of `currentpagedata`.
 * @returns {any} Current value of `currentpagedata`.
 */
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
/**
 * Sets the `rowbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setRowByIndex(a, b) {
        this._list[a] = [a, ...b];
        this._render();
    }
/**
 * addRow
 * Context: addRow(a, b) {
 * @method addRow
 * @public
 */
    addRow(a, b) {
        "number" === typeof b ?
            (this._list.splice(b, 0, [b, ...a]),
            this._selected.splice(b, 0, !1),
            this._list.forEach((c, d) => (this._list[d][0] = 1)))
        :   ((b = this._list.length),
            this._list.push([b, ...a]),
            (this._selected[b] = !1));
        this._rowProps.props.splice(b, 0, {
            hover: !this._options.includes("nohover"),
        });
        this._rowProps.styles.splice(b, 0, {});
        this._cellProps.props.splice(
            b,
            0,
            a.map(() => ({})),
        );
        this._cellProps.styles.splice(
            b,
            0,
            a.map(() => ({})),
        );
        this._getCurrentList();
        this._render();
    }
/**
 * popRow
 * Context: popRow() {
 * @method popRow
 * @public
 */
    popRow() {
        const a = this._list.pop().slice(1);
        this._getCurrentList();
        this._render();
        return a;
    }
/**
 * shiftRow
 * Context: shiftRow() {
 * @method shiftRow
 * @public
 */
    shiftRow() {
        const a = this._list.shift().slice(1);
        this._getCurrentList();
        this._render();
        return a;
    }
/**
 * removeRowByIndex
 * Context: removeRowByIndex(a) {
 * @method removeRowByIndex
 * @public
 */
    removeRowByIndex(a) {
        this._list.splice(a, 1);
        this._getCurrentList();
        this._render();
    }
/**
 * Sets the `sortable` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSortable(a, b) {
        this._sortable[a] = b;
        this._render();
    }
/**
 * Returns the current value of `sortable`.
 * @returns {any} Current value of `sortable`.
 */
    getSortable(a) {
        return this._sortable[a];
    }
/**
 * Sets the `sortablerange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSortableRange(a, b) {
        this._props.sortStartIndex = a;
        this._props.sortStopIndex = b;
    }
    set headerAlignment(a) {
        a = a ? a.toLowerCase() : "center";
        this._headerProps.gprops.align = a;
        this._headerProps.props.forEach(b => delete b.align);
        this._render();
    }
/**
 * headerAlignment
 * Context: get headerAlignment() {
 * @method headerAlignment
 * @public
 */
    get headerAlignment() {
        return this._headerProps.gprops.align || "center";
    }
/**
 * Sets the `headeralignment` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setHeaderAlignment(a, b) {
        a = this._getCellCoords(null, a);
        this._headerProps.props[a.col].align = b.toLowerCase();
        this._render();
    }
    set headerColor(a) {
        (a = a ? a.toLowerCase() : "") ?
            (this._headerProps.gstyles.backgroundColor = _cssColor(a, a))
        :   delete this._headerProps.gstyles.backgroundColor;
        this._headerProps.styles.forEach(b => delete b.backgroundColor);
        this._render();
    }
/**
 * headerColor
 * Context: get headerColor() {
 * @method headerColor
 * @public
 */
    get headerColor() {
        return this._headerProps.gstyles.backgroundColor || "";
    }
/**
 * Sets the `headercolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setHeaderColor(a, b) {
        a = this._getCellCoords(null, a);
        console.log(a);
        (b = b ? b.toLowerCase() : "") ?
            (this._headerProps.styles[a.col].backgroundColor = _cssColor(b, b))
        :   delete this._headerProps.styles[a.col].backgroundColor;
        this._render();
    }
    set headerTextColor(a) {
        (a = a ? a.toLowerCase() : "") ?
            (this._headerProps.gstyles.color = _cssColor(a, a))
        :   delete this._headerProps.gstyles.color;
        this._headerProps.styles.forEach(b => delete b.color);
        this._headerTextColor = a;
        this._render();
    }
/**
 * headerTextColor
 * Context: get headerTextColor() {
 * @method headerTextColor
 * @public
 */
    get headerTextColor() {
        return this._headerTextColor;
    }
/**
 * Sets the `headertextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setHeaderTextColor(a, b) {
        a = this._getCellCoords(null, a);
        (b = b ? b.toLowerCase() : "") ?
            (this._headerProps.styles[a.col].color = _cssColor(b, b))
        :   delete this._headerProps.styles[a.col].color;
        this._render();
    }
    set headerTextSize(a) {
        a ?
            (this._headerProps.gstyles.fontSize = a)
        :   delete this._headerProps.gstyles.fontSize;
        this._headerProps.styles.forEach(b => delete b.fontSize);
        this._headerTextSize = a;
        this._render();
    }
/**
 * headerTextSize
 * Context: get headerTextSize() {
 * @method headerTextSize
 * @public
 */
    get headerTextSize() {
        return this._headerTextSize;
    }
/**
 * Sets the `headertextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setHeaderTextSize(a, b) {
        a = this._getCellCoords(null, a);
        b ?
            (this._headerProps.styles[a.col].fontSize = b)
        :   delete this._headerProps.styles[a.col].fontSize;
        this._render();
    }
    set headerTextWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._headerProps.gstyles.fontWeight = _weight(a)))
        :   delete this._headerProps.gstyles.fontWeight;
        this._headerProps.styles.forEach(b => delete b.fontWeight);
        this._headerTextWeight = a;
        this._render();
    }
/**
 * headerTextWeight
 * Context: get headerTextWeight() {
 * @method headerTextWeight
 * @public
 */
    get headerTextWeight() {
        return this._headerTextWeight;
    }
/**
 * Sets the `headertextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setHeaderTextWeight(a, b) {
        a = this._getCellCoords(null, a);
        b ?
            ((b = b.toLowerCase()),
            (this._headerProps.styles[a.col].fontWeight = _weight(b)))
        :   delete this._headerProps.styles[a.col].fontWeight;
        this._render();
    }
    set columnAlignment(a) {
        a = a ? a.toLowerCase() : "center";
        this._cellProps.gprops.align = a;
        this._cellProps.props.forEach(b => b.forEach(c => delete c.align));
        this._render();
    }
/**
 * columnAlignment
 * Context: get columnAlignment() {
 * @method columnAlignment
 * @public
 */
    get columnAlignment() {
        return this._cellProps.gprops.align || "center";
    }
/**
 * Sets the `columnalignment` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColumnAlignment(a, b = "center") {
        const c = this._getCellCoords(null, a);
        this._cellProps.props.forEach(d => {
            d[c.col] && (d[c.col].align = b.toLowerCase());
        });
        this._render();
    }
    set cellAlignment(a) {
        this.columnAlignment = a;
    }
/**
 * Sets the `cellalignment` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCellAlignment(a, b, c = "center") {
        a = this._getCellCoords(a, b);
        this._cellProps.props[a.row][a.col].align = c.toLowerCase();
        this._render();
    }
/**
 * Sets the `cellrowspan` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCellRowSpan(a, b, c) {
        "number" == typeof c &&
            ((a = this._getCellCoords(a, b)),
            (this._cellProps.props[a.row][a.col].rowSpan = c),
            this._render());
    }
/**
 * Sets the `cellcolumnspan` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCellColumnSpan(a, b, c) {
        "number" == typeof c &&
            ((a = this._getCellCoords(a, b)),
            (this._cellProps.props[a.row][a.col].colSpan = c),
            this._render());
    }
    set cellColor(a) {
        a ?
            (this._cellProps.gstyles.backgroundColor = _cssColor(a, a))
        :   delete this._cellProps.gstyles.backgroundColor;
        this._cellProps.styles.forEach(b =>
            b.forEach(c => delete c.backgroundColor),
        );
        this._cellColor = a;
        this._render();
    }
/**
 * cellColor
 * Context: get cellColor() {
 * @method cellColor
 * @public
 */
    get cellColor() {
        return this._cellColor;
    }
/**
 * Sets the `cellcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCellColor(a, b, c) {
        a = this._getCellCoords(a, b);
        c ?
            ((c = c.toLowerCase()),
            (this._cellProps.styles[a.row][a.col].backgroundColor = _cssColor(
                c,
                c,
            )))
        :   delete this._cellProps.styles[a.row][a.col].backgroundColor;
        this._render();
    }
    set cellTextColor(a) {
        a ?
            (this._cellProps.gstyles.color = _cssColor(a, a))
        :   delete this._cellProps.gstyles.color;
        this._cellProps.styles.forEach(b => b.forEach(c => delete c.color));
        this._cellTextColor = a;
        this._render();
    }
/**
 * cellTextColor
 * Context: get cellTextColor() {
 * @method cellTextColor
 * @public
 */
    get cellTextColor() {
        return this._cellTextColor;
    }
/**
 * Sets the `celltextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCellTextColor(a, b, c) {
        a = this._getCellCoords(a, b);
        c ?
            (this._cellProps.styles[a.row][a.col].color = _cssColor(c, c))
        :   delete this._cellProps.styles[a.row][a.col].color;
        this._render();
    }
    set cellTextSize(a) {
        a ?
            (this._cellProps.gstyles.fontSize = a)
        :   delete this._cellProps.gstyles.fontSize;
        this._cellProps.styles.forEach(b => b.forEach(c => delete c.fontSize));
        this._cellTextSize = a;
        this._render();
    }
/**
 * cellTextSize
 * Context: get cellTextSize() {
 * @method cellTextSize
 * @public
 */
    get cellTextSize() {
        return this._cellTextSize;
    }
/**
 * Sets the `celltextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCellTextSize(a, b, c) {
        a = this._getCellCoords(a, b);
        c ?
            (this._cellProps.styles[a.row][a.col].fontSize = c)
        :   delete this._cellProps.styles[a.row][a.col].fontSize;
        this._render();
    }
    set cellTextWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._cellProps.gstyles.fontWeight = _weight(a)))
        :   delete this._cellProps.gstyles.fontWeight;
        this._cellProps.styles.forEach(b =>
            b.forEach(c => delete c.fontWeight),
        );
        this._cellTextWeight = a;
        this._render();
    }
/**
 * cellTextWeight
 * Context: get cellTextWeight() {
 * @method cellTextWeight
 * @public
 */
    get cellTextWeight() {
        return this._cellTextWeight;
    }
/**
 * Sets the `celltextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCellTextWeight(a, b, c) {
        a = this._getCellCoords(a, b);
        c ?
            ((c = c.toLowerCase()),
            (this._cellProps.styles[a.row][a.col].fontWeight = _weight(c)))
        :   delete this._cellProps.styles[a.row][a.col].fontWeight;
        this._render();
    }
    set columnNames(a) {
        "string" === typeof a && (a = a.split(",").map(b => b.trim()));
        this._headerItems = [-1, ...a];
        this._render();
    }
/**
 * columnNames
 * Context: get columnNames() {
 * @method columnNames
 * @public
 */
    get columnNames() {
        return this._headerItems.slice(1);
    }
    set order(a = "asc") {
        a = a.toLowerCase();
        a.startsWith("desc") ?
            (this._props.order = "desc")
        :   (this._props.order = "asc");
        this._props.orderBy && (this._getCurrentList(), this._render());
    }
/**
 * order
 * Context: get order() {
 * @method order
 * @public
 */
    get order() {
        return this._props.order;
    }
    set orderBy(a) {
        this._headerItems.some(b => b === a) &&
            ((this._props.orderBy = a),
            this._props.order && (this._getCurrentList(), this._render()));
    }
/**
 * orderBy
 * Context: get orderBy() {
 * @method orderBy
 * @public
 */
    get orderBy() {
        return this._props.orderBy;
    }
    set border(a) {
        this._style.borderWidth = a;
        this._render();
    }
    set borderColor(a) {
        this._style.borderColor = a;
        this._render();
    }
    set borderStyle(a = "solid") {
        this._style.borderStyle = a;
        this._render();
    }
    set cornerRadius(a) {
        this._style.borderRadius = a;
        this._render();
    }
/**
 * Sets the `border` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setBorder(a, b, c, d, e, f) {
        e && (this._style.borderColor = e);
        f && (this._style.borderStyle = f.toLowerCase());
        [null, void 0].includes(a) || (this._style.borderLeftWidth = a + "px");
        [null, void 0].includes(b) || (this._style.borderTopWidth = b + "px");
        [null, void 0].includes(c) || (this._style.borderRightWidth = c + "px");
        [null, void 0].includes(d) ||
            (this._style.borderBottomWidth = d + "px");
        this._render();
    }
/**
 * clear
 * Context: clear() {
 * @method clear
 * @public
 */
    clear() {
        this.list = [];
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Tabs` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Tabs} The initialized control.
 */
ui.addTabs = function (a, b, c, d, e) {
    return new ui.Tabs(a, b, c, d, e);
};
ui.Tabs = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Tabs");
        this._names = [];
        this._formatList(b);
        this._value = 0;
        this._layouts = [];
        this._icon = !1;
        this._refs = [];
        this._indicatorStyle = {};
        this._indicator = {};
        this._layType = "Linear";
        this._paperProps = ui._initCtlProps(!1);
        this._tabProps = ui._initCtlProps();
        this._iconProps = ui._initCtlProps();
        this._textProps = ui._initCtlProps();
        this._indicatorProps = ui._initCtlProps();
        this._initProps();
        this._initStyle();
        this._addLayouts();
        this._render();
        glob._abs_lay.push(this);
    }
    _initProps() {
        this._paperProps.gprops.color = _color(this._options, "default");
        this._props.variant = this._getVariant();
        this._props.centered =
            (
                this._options.includes("center") &&
                "scrollable" !== this._getVariant()
            ) ?
                !0
            :   !1;
        this._props.orientation =
            this._options.includes("vert") ? "vertical" : "horizontal";
        this._icon = this._options.includes("icon");
        this._layType =
            this.options.includes("absolute") ? "Absolute" : "Linear";
        this._props.indicatorColor = "primary";
        this._props.textColor = "primary";
        this._paperProps.gprops.position = "static";
        this._tabProps.props = this._names.map(() => ({}));
        this._tabProps.styles = this._names.map(() => ({}));
        this._textProps.props = this._names.map(() => ({}));
        this._textProps.styles = this._names.map(() => ({}));
        this._iconProps.props = this._names.map(() => ({}));
        this._iconProps.styles = this._names.map(() => ({}));
    }
    _initStyle() {
        "horizontal" == this._props.orientation ?
            ((this._paperProps.gstyles = { width: "100%", display: "flex" }),
            (this._divStyle = {
                width: "100%",
                height: "100%",
                display: "inline-flex",
                flexDirection: "column",
            }),
            (this.slideStyle = { overflowY: "hidden" }))
        :   ((this._paperProps.gstyles = {
                width: "fit-content",
                height: "100%",
                display: "flex",
            }),
            (this._divStyle = {
                width: "100%",
                height: "100%",
                display: "inline-flex",
                flexDirection: "row",
            }),
            (this.slideStyle = { overflowX: "hidden", height: "100%" }));
    }
    _formatList(a) {
        this._names =
            "string" == typeof a ?
                a.split(",").map(b => b.split(":").map(c => c.trim()))
            : "object" == typeof a ?
                a.map(b =>
                    "string" == typeof b ? b.split(":").map(c => c.trim()) : b,
                )
            :   [];
        this._options.includes("icon") &&
            (this._names = this._names.map(([b, c]) => [c, b]));
    }
    _addLayouts() {
        for (var a = 0; a < this._names.length; a++)
            this._layouts[a] ||
                (this._layouts[a] = ui.addLayout(
                    null,
                    this._layType,
                    "Top,Center",
                    1,
                    1,
                ));
    }
    _getRef(a, b) {
        b &&
            ((this._refs[a] = b),
            this._layouts[a].parent ||
                (this._refs[a].appendChild(this._layouts[a]._div),
                (this._layouts[a]._parent = this._refs[a])));
    }
    _getVariant() {
        return (
            this._options.includes("fullwidth") ? "fullWidth"
            : this._options.includes("scrollable") ? "scrollable"
            : window.matchMedia("only screen and (max-width: 760px)").matches ?
                "fullWidth"
            :   "standard"
        );
    }
    _onChange(a, b) {
        this._value = b;
        this._render();
        this._change &&
            ((a = this._names[b]),
            this._icon && a[1] ? (a = a[1]) : this._icon && a[0] && (a = a[0]),
            this._change(a, b));
    }
    _onClick(a, b) {
        this._touch &&
            this._touch(
                this._icon ? this._names[a][1] : this._names[a][0],
                a,
                this._getEventObject(b, null, null, "touch"),
            );
    }
    _onContextMenu(a, b) {
        if (this._ctxMenu)
            return (
                this._ctxMenu(
                    this._icon ? this._names[a][1] : this._names[a][0],
                    a,
                    this._getEventObject(b, null, null, "contextmenu"),
                ),
                (a = b || window.event),
                a.preventDefault && a.preventDefault(),
                a.stopPropagation && a.stopPropagation(),
                (a.cancelBubble = !0),
                (a.returnValue = !1)
            );
    }
    _getIndexByName(a) {
        var b = this._names.indexOf(a.trim());
        this._icon &&
            (b = this._names
                .map(c => {
                    c = "string" == typeof c ? c.split(":") : c;
                    return c[1] ? c[1].trim() : c[0].trim();
                })
                .indexOf(a.trim()));
        return b;
    }
    _render() {
        this._tabpanels = this._names.map((a, b) => {
            a = this._value !== b;
            this._options.includes("swipe") && (a = !1);
            return _R("div", {
                key: b,
                role: "tabpanel",
                className: "uiTabPanel",
                ref: this._value == b ? this._getRef.bind(this, b) : null,
                style: { display: a ? "none" : "block" },
            });
        });
        this._ctl = _R(
            "div",
            {
                style: Object.assign({}, this._divStyle),
                className: "tab-panels",
            },
            [
                _R(
                    this._options.includes("paper") ? _M.Paper : _M.AppBar,
                    Object.assign({}, this._paperProps.gprops, {
                        key: 0,
                        style: Object.assign(
                            {},
                            { position: "relative", zIndex: 1 },
                            this._paperProps.gstyles,
                        ),
                        ref: a => {
                            a && (this._ctrlEl = a);
                        },
                    }),
                    _R(
                        _M.Tabs,
                        Object.assign(
                            {},
                            {
                                value: this._value,
                                onChange: this._onChange.bind(this),
                                "aria-label": "full width tabs example",
                            },
                            this._props,
                            {
                                style: Object.assign({}, this._style),
                                TabIndicatorProps: {
                                    style: Object.assign(
                                        {},
                                        this._indicatorProps.gstyles,
                                    ),
                                },
                            },
                        ),
                        this._names.map((a, b) =>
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
                                                    this._textProps.styles[b],
                                                ),
                                            },
                                            a[0],
                                        ),
                                        key: b,
                                    },
                                    this._tabProps.gprops,
                                    this._tabProps.props[b],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._tabProps.gstyles,
                                            this._tabProps.styles[b],
                                        ),
                                        className:
                                            this._options.includes("keepcase") ?
                                                "btn-keepcase"
                                            :   "",
                                        onClick:
                                            platform.ios ? null : (
                                                this._onClick.bind(this, b)
                                            ),
                                        onTouchEnd:
                                            platform.ios ?
                                                this._onClick.bind(this, b)
                                            :   null,
                                        onContextMenu: this._onContextMenu.bind(
                                            this,
                                            b,
                                        ),
                                        id: `full-width-tab-${this._id}-${b}`,
                                        "aria-controls": `full-width-tabpanel-${this._id}-${b}`,
                                        icon:
                                            this._icon ?
                                                _R(
                                                    _M.Icon,
                                                    Object.assign(
                                                        {},
                                                        this._iconProps.gprops,
                                                        this._iconProps.props[
                                                            b
                                                        ],
                                                        {
                                                            style: Object.assign(
                                                                {},
                                                                this._iconProps
                                                                    .gstyles,
                                                                this._iconProps
                                                                    .styles[b],
                                                            ),
                                                        },
                                                    ),
                                                    a[1],
                                                )
                                            :   null,
                                    },
                                ),
                            ),
                        ),
                    ),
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
                    this._options.includes("swipe") ?
                        _R(
                            SwipeableViews,
                            {
                                key: 1,
                                enableMouseEvents: !0,
                                index: this._value,
                                onChangeIndex: a => {
                                    this._value = a;
                                    this._render();
                                },
                                style: { width: "100%", height: "100%" },
                                containerStyle: {
                                    width: "100%",
                                    height: "100%",
                                },
                                slideStyle: Object.assign({}, this.slideStyle),
                                axis:
                                    "vertical" == this._props.orientation ?
                                        "y"
                                    :   "x",
                            },
                            this._tabpanels,
                        )
                    :   this._tabpanels,
                ),
            ],
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
            setTimeout(this._styleIndicator.bind(this), 1);
        });
    }
    _styleIndicator() {
        const a = this._div.querySelector(".MuiTabs-indicator");
        var b = this._div.querySelector(".MuiTab-root");
        this._indicator.fw =
            "vertical" == this._props.orientation ?
                b.getBoundingClientRect().height
            :   b.getBoundingClientRect().width;
        if ("vertical" == this._props.orientation) {
            if (0 < this._indicator.width && 1 >= this._indicator.width) {
                b = this._indicator.fw * this._indicator.width;
                var c = (this._indicator.fw - b) / 2;
                a.style.height = b + "px";
                a.style.top = this._indicator.fw * this._value + c + "px";
            }
            a.style.width = this._indicator.thickness + "px" || "2px";
        } else
            (0 < this._indicator.width &&
                1 >= this._indicator.width &&
                ((b = this._indicator.fw * this._indicator.width),
                (c = (this._indicator.fw - b) / 2),
                (a.style.width = b + "px"),
                (a.style.left = this._indicator.fw * this._value + c + "px")),
                (a.style.height = this._indicator.thickness + "px" || "2px"));
        a.style.backgroundColor = this._indicator.color || "";
        a.style.borderRadius = this._indicator.radius || 0;
    }
    _resize() {
        this._render();
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
/**
 * Sets the `tabs` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTabs(a) {
        this._formatList(a);
        this._addLayouts();
        this._render();
    }
/**
 * Returns the current value of `tabs`.
 * @returns {any} Current value of `tabs`.
 */
    getTabs() {
        return this._names;
    }
    set tabs(a) {
        this.setTabs(a);
    }
/**
 * tabs
 * Context: get tabs() {
 * @method tabs
 * @public
 */
    get tabs() {
        return this._names;
    }
/**
 * addTab
 * Context: addTab(a, b, c) {
 * @method addTab
 * @public
 */
    addTab(a, b, c) {
        a = [a, b];
        "number" == typeof c ?
            this._names.splice(c, 0, a)
        :   ((c = this._names.length), this._names.push(a));
        a = ui.addLayout(null, this._layType, "", 1, 1);
        "Absolute" == this._layType && (a._div2.style.height = "100%");
        this._tabProps.props.splice(c, 0, {});
        this._tabProps.styles.splice(c, 0, {});
        this._textProps.props.splice(c, 0, {});
        this._textProps.styles.splice(c, 0, {});
        this._iconProps.props.splice(c, 0, {});
        this._iconProps.styles.splice(c, 0, {});
        this._layouts.splice(c, 0, a);
        this._render();
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c) {
        this.addTab(a, b, c);
    }
/**
 * removeTab
 * Context: removeTab(a) {
 * @method removeTab
 * @public
 */
    removeTab(a) {
        let b = a;
        "string" == typeof a && (b = this._names.findIndex(c => c[0] == a));
        this.removeTabByIndex(b);
    }
/**
 * removeTabByIndex
 * Context: removeTabByIndex(a) {
 * @method removeTabByIndex
 * @public
 */
    removeTabByIndex(a) {
        this._names.splice(a, 1);
        this._layouts.splice(a, 1);
        this._tabProps.props.splice(a, 1);
        this._tabProps.styles.splice(a, 1);
        this._textProps.props.splice(a, 1);
        this._textProps.styles.splice(a, 1);
        this._iconProps.props.splice(a, 1);
        this._iconProps.styles.splice(a, 1);
        this._refs.splice(a, 1);
        this._value = 0 < this._value ? this._value - 1 : 0;
        this._render();
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this.removeTabByIndex(a);
    }
/**
 * removeTabByName
 * Context: removeTabByName(a) {
 * @method removeTabByName
 * @public
 */
    removeTabByName(a) {
        this.removeTab(a);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByName(a) {
        this.removeTab(a);
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        let a = [...this._names[0]];
        this.removeTabByIndex(0);
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._names.length - 1;
        let b = [...this._names[a]];
        this.removeTabByIndex(a);
        return b;
    }
/**
 * Sets the `item` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItem(a, b, c) {
        let d = a;
        "string" == typeof a && (d = this._names.findIndex(e => e[0] == a));
        this.setItemByIndex(d, b, c);
    }
/**
 * Sets the `itembyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemByIndex(a, b, c) {
        this._names[a] = [b, c];
        this._render();
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a, b) {
        let c = a;
        "string" == typeof a && (c = this._names.findIndex(d => d[0] == a));
        this._names[c][0] = b;
        this._render();
    }
/**
 * Sets the `titletext` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTitleText(a, b) {
        this.setText(a, b);
    }
    set textColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._textProps.gstyles.color = _cssColor(a, a)))
        :   delete this._textProps.gstyles.color;
        this._textProps.styles.forEach(b => delete b.color);
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._names.findIndex(d => d[0] == a));
        this.setTextColorByIndex(c, b);
    }
/**
 * Sets the `textcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._textProps.styles[a].color = _cssColor(b, b)))
        :   delete this._textProps.styles[a].color;
        this._render();
    }
    set textSize(a) {
        a ?
            (this._textProps.gstyles.fontSize = a)
        :   delete this._textProps.gstyles.fontSize;
        this._textProps.styles.forEach(b => delete b.fontSize);
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._textProps.gstyles.fontSize;
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._names.findIndex(d => d[0] == a));
        this.setTextSizeByIndex(c, b);
    }
/**
 * Sets the `textsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSizeByIndex(a, b) {
        b ?
            (this._textProps.styles[a].fontSize = b)
        :   delete this._textProps.styles[a].fontSize;
        this._render();
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._textProps.gstyles.fontWeight = _weight(a)))
        :   delete this._textProps.gstyles.fontWeight;
        this._textProps.styles.forEach(b => delete b.fontWeight);
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._names.findIndex(d => d[0] == a));
        this.setTextWeightByIndex(c, b);
    }
/**
 * Sets the `textweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeightByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._textProps.styles[a].fontWeight = _weight(b)))
        :   delete this._textProps.styles[a].fontWeight;
        this._render();
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        let c = a;
        "string" == typeof a && (c = this._names.findIndex(d => d[0] == a));
        this._names[c][1] = b;
        this._render();
    }
    set iconColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._iconProps.gstyles.color = _cssColor(a, a)))
        :   delete this._iconProps.gstyles.color;
        this._iconProps.styles.forEach(b => delete b.color);
        this._iconColor = a;
        this._render();
    }
/**
 * iconColor
 * Context: get iconColor() {
 * @method iconColor
 * @public
 */
    get iconColor() {
        return this._iconColor;
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._names.findIndex(d => d[0] == a));
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b) {
        b ?
            ((b = b.toLowerCase()),
            (this._iconProps.styles[a].color = _cssColor(b, b)))
        :   delete this._iconProps.styles[a].color;
        this._render();
    }
    set iconSize(a) {
        a ?
            (this._iconProps.gstyles.fontSize = a)
        :   delete this._iconProps.gstyles.fontSize;
        this._iconProps.styles.forEach(b => delete b.fontSize);
        this._render();
    }
/**
 * iconSize
 * Context: get iconSize() {
 * @method iconSize
 * @public
 */
    get iconSize() {
        return this._iconProps.gstyles.fontSize;
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        let c = a;
        "string" == typeof a && (c = this._names.findIndex(d => d[0] == a));
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        b ?
            (this._iconProps.styles[a].fontSize = b)
        :   delete this._iconProps.styles[a].fontSize;
        this._render();
    }
/**
 * Returns the current value of `layout`.
 * @returns {any} Current value of `layout`.
 */
    getLayout(a) {
        let b = a;
        "string" == typeof a && (b = this._names.findIndex(c => c[0] == a));
        return this.getLayoutByIndex(b);
    }
/**
 * Returns the current value of `layoutbyindex`.
 * @returns {any} Current value of `layoutbyindex`.
 */
    getLayoutByIndex(a) {
        return this._layouts[a];
    }
/**
 * showTab
 * Context: showTab(a) {
 * @method showTab
 * @public
 */
    showTab(a) {
        let b = a;
        "string" == typeof a && (b = this._names.findIndex(c => c[0] == a));
        this.showTabByIndex(b);
    }
/**
 * showTabByIndex
 * Context: showTabByIndex(a) {
 * @method showTabByIndex
 * @public
 */
    showTabByIndex(a) {
        0 > a || ((this._value = a), this._render());
    }
/**
 * Sets the `enabled` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabled(a, b) {
        if ("boolean" == typeof a) this.disabled = !a;
        else {
            var c = a;
            "string" == typeof a && (c = this._names.findIndex(d => d[0] == a));
            this.setEnabledByIndex(c, b);
        }
    }
/**
 * Sets the `enabledbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByIndex(a, b) {
        this._tabProps.props[a].disabled = !b;
        this._render();
    }
/**
 * Returns the current value of `enabled`.
 * @returns {any} Current value of `enabled`.
 */
    getEnabled(a) {
        let b = a;
        "string" == typeof a && (b = this._names.findIndex(c => c[0] == a));
        this.setEnabledByIndex(b, enabled);
    }
/**
 * Returns the current value of `enabledbyindex`.
 * @returns {any} Current value of `enabledbyindex`.
 */
    getEnabledByIndex(a) {
        return !this._tabProps.props[a].disabled;
    }
/**
 * Sets the `enabledbyname` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEnabledByName(a, b) {
        this.setEnabled(a, b);
    }
/**
 * Returns the current value of `enabledbyname`.
 * @returns {any} Current value of `enabledbyname`.
 */
    getEnabledByName(a) {
        return this.getEnabled(a);
    }
    set disabled(a) {
        this._tabProps.gprops.disabled = a;
        this._tabProps.props.forEach(b => delete b.disabled);
        this._render();
    }
/**
 * disabled
 * Context: get disabled() {
 * @method disabled
 * @public
 */
    get disabled() {
        let a = this._tabProps.gprops.disabled;
        return this._tabProps.props.every(b => 1 == b.disabled) || a;
    }
/**
 * isEnabled
 * Context: isEnabled(a) {
 * @method isEnabled
 * @public
 */
    isEnabled(a) {
        if (!a) return !this.disabled;
        let b = a;
        "string" == typeof a && (b = this._names.findIndex(c => c[0] == a));
        return !this._tabProps.props[b].disabled;
    }
    set color(a) {
        a = a ? a.toLowerCase() : "default";
        this._style.backgroundColor = _cssColor(a, a);
        this._color = a;
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
/**
 * Returns the current value of `color`.
 * @returns {any} Current value of `color`.
 */
    getColor() {
        return this.color;
    }
    set tabColor(a) {
        this.color = a;
    }
/**
 * tabColor
 * Context: get tabColor() {
 * @method tabColor
 * @public
 */
    get tabColor() {
        return this.color;
    }
    set backColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._divStyle.backgroundColor = _cssColor(a, a)))
        :   delete this._divStyle.backgroundColor;
        this._backColor = a;
        this._render();
    }
/**
 * backColor
 * Context: get backColor() {
 * @method backColor
 * @public
 */
    get backColor() {
        return this._backColor;
    }
    set variant(a) {
        a = a ? a.toLowerCase() : "standard";
        a.includes("scrollable") ?
            (this._props.variant = "scrollable")
        :   a.includes("fullwidth") && (this._props.variant = "fullWidth");
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this.variant = a;
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this._props.variant;
    }
    set orientation(a) {
        this._props.orientation = a;
        this._initStyle();
        this._render();
    }
/**
 * orientation
 * Context: get orientation() {
 * @method orientation
 * @public
 */
    get orientation() {
        return this._props.orientation;
    }
/**
 * Sets the `orientation` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOrientation(a) {
        this.orientation = a;
    }
/**
 * Returns the current value of `orientation`.
 * @returns {any} Current value of `orientation`.
 */
    getOrientation() {
        return this.orientation;
    }
    set centered(a) {
        this._props.centered = a;
        this._render();
    }
/**
 * centered
 * Context: get centered() {
 * @method centered
 * @public
 */
    get centered() {
        return this._props.centered;
    }
/**
 * Sets the `centered` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCentered(a) {
        this.centered = a;
    }
/**
 * isCentered
 * Context: isCentered() {
 * @method isCentered
 * @public
 */
    isCentered() {
        return this._props.centered;
    }
/**
 * showScrollButton
 * Context: showScrollButton(a) {
 * @method showScrollButton
 * @public
 */
    showScrollButton(a) {
        this._props.scrollButtons = a ? a.toLowerCase() : "auto";
        this._render();
    }
    set scrollButtonMode(a) {
        this._props.scrollButtons = a ? a.toLowerCase() : "auto";
        this._render();
    }
/**
 * scrollButtonMode
 * Context: get scrollButtonMode() {
 * @method scrollButtonMode
 * @public
 */
    get scrollButtonMode() {
        return this._props.scrollButtons;
    }
/**
 * Returns the current value of `layoutindex`.
 * @returns {any} Current value of `layoutindex`.
 */
    getLayoutIndex(a) {
        for (var b = 0; b < this._layouts.length; b++)
            if (a == this._layouts[b]) return b;
        return -1;
    }
    set backImage(a) {
        this._backImageUrl = a;
        this._divStyle.backgroundColor = "";
        this._divStyle.backgroundImage = "url('" + a + "')";
        this._divStyle.backgroundSize = "cover";
        this._divStyle.backgroundPosition = "center";
        this._divStyle.backgroundRepeat = "no-repeat";
        this._render();
    }
    set elevation(a) {
        this._options.includes("paper") &&
            ((this._paperProps.gprops.elevation = a), this._render());
    }
/**
 * elevation
 * Context: get elevation() {
 * @method elevation
 * @public
 */
    get elevation() {
        return this._paperProps.gprops.elevation;
    }
/**
 * Sets the `cornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setCornerRadius(a, b, c, d, e = "px") {
        this._cornerRad = { tl: a + e, tr: b + e, bl: c + e, br: d + e };
        this._paperProps.gstyles.borderTopLeftRadius = this._cornerRad.tl;
        this._paperProps.gstyles.borderTopRightRadius = this._cornerRad.tr;
        this._paperProps.gstyles.borderBottomLeftRadius = this._cornerRad.bl;
        this._paperProps.gstyles.borderBottomRightRadius = this._cornerRad.br;
        this._render();
    }
/**
 * Sets the `indicatorcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIndicatorColor(a) {
        this.indicatorColor = a;
    }
/**
 * Returns the current value of `indicatorcolor`.
 * @returns {any} Current value of `indicatorcolor`.
 */
    getIndicatorColor() {
        return this.indicatorColor;
    }
/**
 * Sets the `indicatorstyle` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIndicatorStyle(a, b, c = "", d = 0) {
        this._indicator = {
            width: a,
            thickness: b,
            color: c,
            radius: "number" == typeof d ? d + "px" : d,
        };
        this._render();
    }
/**
 * Returns the current value of `indicatorstyle`.
 * @returns {any} Current value of `indicatorstyle`.
 */
    getIndicatorStyle() {
        return this._indicator;
    }
    set indicatorWidth(a) {
        this._indicator.width = a;
        this._render();
    }
/**
 * indicatorWidth
 * Context: get indicatorWidth() {
 * @method indicatorWidth
 * @public
 */
    get indicatorWidth() {
        return this._indicator.width;
    }
    set indicatorThickness(a) {
        this._indicator.thickness = a;
        const b = this._div.querySelector(".MuiTabs-indicator");
        "vertical" == this._props.orientation ?
            (b.style.width = a + "px")
        :   (b.style.height = a + "px");
    }
/**
 * indicatorThickness
 * Context: get indicatorThickness() {
 * @method indicatorThickness
 * @public
 */
    get indicatorThickness() {
        return this._indicator.thickness;
    }
    set indicatorRadius(a) {
        this._indicator.radius = "number" == typeof a ? a + "px" : a;
        this._div.querySelector(".MuiTabs-indicator").style.borderRadius =
            this._indicator.radius;
    }
/**
 * indicatorRadius
 * Context: get indicatorRadius() {
 * @method indicatorRadius
 * @public
 */
    get indicatorRadius() {
        return this._indicatorStyle.radius;
    }
    set indicatorColor(a = "") {
        a = a.toLowerCase();
        if ("primary,secondary".includes(a))
            return (
                (this._div.querySelector(
                    ".MuiTabs-indicator",
                ).style.backgroundColor = ""),
                (this._props.indicatorColor = a),
                (this._indicator.color = ""),
                this._render()
            );
        this._indicator.color = a;
        this._div.querySelector(".MuiTabs-indicator").style.backgroundColor = a;
    }
/**
 * indicatorColor
 * Context: get indicatorColor() {
 * @method indicatorColor
 * @public
 */
    get indicatorColor() {
        return this._indicator.color || this._indicatorStyle.color;
    }
    set alignTitle(a = "") {
        if ((a = a.toLowerCase().trim()) && this._alignTitle != a) {
            var b = this._div.querySelectorAll("button .MuiTab-wrapper");
            b.forEach(c => c.classList.remove("tab-title-" + this._alignTitle));
            b.forEach(c => c.classList.add("tab-title-" + a));
            this._alignTitle = a;
        }
    }
/**
 * alignTitle
 * Context: get alignTitle() {
 * @method alignTitle
 * @public
 */
    get alignTitle() {
        return this._alignTitle;
    }
/**
 * Sets the `tabpadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTabPadding(a, b, c, d, e = "px") {
        this._tabPadding = {
            left: a + e,
            top: b + e,
            right: c + e,
            bottom: d + e,
        };
        this._div.querySelectorAll(".MuiTab-root").forEach(f => {
            f.style.minWidth = 0;
            f.style.paddingLeft = this._tabPadding.left;
            f.style.paddingTop = this._tabPadding.top;
            f.style.paddingRight = this._tabPadding.right;
            f.style.paddingBottom = this._tabPadding.bottom;
        });
    }
    set tabPadding(a) {
        "object" == typeof a ?
            this.setTabPadding(a[0], a[1], a[2], a[3], a[4])
        :   this.setTabPadding(a, a, a, a);
    }
/**
 * tabPadding
 * Context: get tabPadding() {
 * @method tabPadding
 * @public
 */
    get tabPadding() {
        return this._tabPadding;
    }
    set tabHeight(a) {
        this._style.height = a + "px";
        this._style.minHeight = a + "px";
        this._render();
        this._div.querySelectorAll(".MuiTab-root").forEach(b => {
            b.style.minHeight = a + "px";
            b.style.height = a + "px";
            b.style.padding = "0px 12px";
        });
    }
/**
 * tabHeight
 * Context: get tabHeight() {
 * @method tabHeight
 * @public
 */
    get tabHeight() {
        let a = this._div.querySelector(".MuiTab-root").getBoundingClientRect();
        return parseInt(a.height);
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Text` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Text} The initialized control.
 */
ui.addText = function (a, b, c, d, e) {
    return new ui.Text(a, b, c, d, e);
};
ui.Text = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Text");
        this._text = b;
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.variant = this._getVariant();
        this._props.align = "center";
        this._props.color = this._getClr(this._options, "initial");
        this._props.component = "span";
        this._options.includes("link") &&
            ((this._props.component = "a"),
            (this._props.href = "#"),
            this._options.includes("newtab") &&
                (this._props.target = "_blank"));
        this._getAlign();
        this._html = this._options.includes("html");
        this._textWeight = this._getTextWeight(this._options);
        this._icon = this._options.includes("icon");
        this._singleLine = this._options.includes("singleline");
    }
    _initStyle() {
        this._options.includes("ital") && (this._style.fontStyle = "italic");
        this._options.includes("monospace") &&
            (this._style.fontFamily = "monospace");
        this._options.includes("underline") &&
            (this._style.textDecorationLine = "underline");
        this._options.includes("touch") && (this._div.style.cursor = "pointer");
        this._options.includes("singleline") ?
            ((this._style.display = "inline-block"),
            (this._style.whiteSpace = "nowrap"),
            (this._style.overflow = "hidden"))
        :   (this._style.whiteSpace = "pre-line");
        this._textWeight &&
            (this._style.fontWeight = _weight(this._textWeight));
    }
    _getClr(a, b) {
        return (
            a.includes("inherit") ? "inherit"
            : a.includes("textprimary") ? "textPrimary"
            : a.includes("textsecondary") ? "textSecondary"
            : a.includes("primary") ? "primary"
            : a.includes("secondary") ? "secondary"
            : a.includes("error") ? "error"
            : b
        );
    }
    _getVariant() {
        return (
            this._options.includes("h1") ? "h1"
            : this._options.includes("h2") ? "h2"
            : this._options.includes("h3") ? "h3"
            : this._options.includes("h4") ? "h4"
            : this._options.includes("h5") ? "h5"
            : this._options.includes("h6") ? "h6"
            : this._options.includes("subtitle1") ? "subtitle1"
            : this._options.includes("subtitle2") ? "subtitle2"
            : this._options.includes("overline") ? "overline"
            : this._options.includes("body2") ? "body2"
            : this._options.includes("button") ? "button"
            : this._options.includes("caption") ? "caption"
            : "body1"
        );
    }
    _getAlign() {
        var a = this._options.split(",").map(b => b.trim());
        0 <= a.indexOf("center") ?
            ((this._div.style.justifyContent = "center"),
            (this._props.align = "center"))
        : this._options.includes("right") ?
            ((this._div.style.justifyContent = "flex-end"),
            (this._props.align = "right"))
        :   ((this._div.style.justifyContent = "flex-start"),
            (this._props.align = "left"));
        0 <= a.indexOf("vcenter") ? (this._div.style.alignItems = "center")
        : this._options.includes("bottom") ?
            (this._div.style.alignItems = "flex-end")
        :   (this._div.style.alignItems = "flex-start");
        this._options.includes("justify") &&
            (this._div.style.textAlign = "justify");
    }
    _onTouchStart(a) {
        a.stopPropagation();
        !this._longTouch ||
            (a.button && 0 != a.button) ||
            (this._touchTimeout = setTimeout(
                this._longTouch.bind(
                    this,
                    this._getEventObject(a, null, null, "longtouch"),
                ),
                this._touchTimer,
            ));
    }
    _render() {
        let a =
            this._icon ?
                _R(
                    _M.Icon,
                    {
                        style: Object.assign({}, this._style),
                        onClick: platform.ios ? null : this._onTouch,
                        onTouchEnd: platform.ios ? this._onTouch : null,
                        onTouchStart:
                            platform.ios ? this._onTouchStart.bind(this) : null,
                        onMouseDown:
                            platform.ios ? null : this._onTouchStart.bind(this),
                        onContextMenu: this._onContextMenu.bind(this),
                    },
                    this._text.toLowerCase(),
                )
            :   this._text;
        this._ctl = _R(
            _M.Typography,
            Object.assign({}, this._props, {
                style: Object.assign({}, this._style),
                dangerouslySetInnerHTML: this._html ? { __html: a } : null,
                onClick: platform.ios ? null : this._onTouch,
                onTouchEnd: platform.ios ? this._onTouch : null,
                onTouchStart:
                    platform.ios ? this._onTouchStart.bind(this) : null,
                onMouseDown:
                    platform.ios ? null : this._onTouchStart.bind(this),
                onContextMenu: this._onContextMenu.bind(this),
            }),
            this._html ? null : a,
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `ontouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnTouch(a) {
        this._touch = a;
        platform.ios || platform.android ?
            (this._div.ontouchend = this._onTouch.bind(this))
        :   (this._div.onclick = this._onTouch.bind(this));
        this._div.classList.add("uiControlTouchable");
    }
/**
 * Sets the `onlongtouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnLongTouch(a) {
        this._longTouch = a;
        a = platform.ios || platform.android ? "touchstart" : "mousedown";
        this.setOnTouch();
        this._div.addEventListener(a, b => {
            b.stopPropagation();
            this._touchTimeout = setTimeout(
                this._longTouch.bind(this, this._getEventObject(b)),
                this._touchTimer,
            );
        });
    }
    set text(a) {
        this._text = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._text;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this._text = a;
        this._render();
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this._text;
    }
    set variant(a) {
        this._props.variant = a;
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this._props.variant = a;
        this._render();
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this._props.variant;
    }
    set color(a) {
        this._props.color = a ? a.toLowerCase() : "default";
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
    set textColor(a) {
        const b = this._getClr(a);
        b ?
            ((this._props.color = b), (this._style.color = void 0))
        :   ((this._props.color = void 0), (this._style.color = a));
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._style.color || this._props.color;
    }
    set html(a) {
        this._html = !0;
        this._text = a;
        this._render();
    }
/**
 * html
 * Context: get html() {
 * @method html
 * @public
 */
    get html() {
        return this._text;
    }
/**
 * Sets the `html` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setHtml(a) {
        this.text = a;
        this._options = this._options.replace("icon", "") + ",html";
        this._render();
    }
/**
 * Returns the current value of `html`.
 * @returns {any} Current value of `html`.
 */
    getHtml() {
        return this.getText();
    }
    set ellipsize(a = "ellipsis") {
        this._singleLine &&
            ((this._style.textOverflow = a.toLowerCase()), this._render());
    }
/**
 * ellipsize
 * Context: get ellipsize() {
 * @method ellipsize
 * @public
 */
    get ellipsize() {
        return this._style.textOverflow || null;
    }
/**
 * Sets the `textshadow` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextShadow(a, b, c, d) {
        this._style.textShadow = a + "px " + b + "px " + c + "px " + d;
        this._render();
    }
    set fontWeight(a) {
        this._style.fontWeight = a;
        this._render();
    }
/**
 * Sets the `fontweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontWeight(a) {
        this._style.fontWeight = a;
        this._render();
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()), (this._style.fontWeight = _weight(a)))
        :   delete this._style.fontWeight;
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight || "regular";
    }
    set textSize(a) {
        a ? (this._style.fontSize = a) : delete this._style.fontSize;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._style.fontSize;
    }
    set textStyle(a = "normal") {
        this._style.fontStyle = a.toLowerCase();
        this._render();
    }
/**
 * textStyle
 * Context: get textStyle() {
 * @method textStyle
 * @public
 */
    get textStyle() {
        return this._style.fontStyle || "";
    }
    set alignment(a = "center") {
        a = a.toLowerCase().trim();
        this._props.align = a;
        switch (a) {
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
        "justify" != a && (this._div.style.justifyContent = a);
        this._render();
    }
/**
 * alignment
 * Context: get alignment() {
 * @method alignment
 * @public
 */
    get alignment() {
        return this._props.align;
    }
    set verticalAlignment(a = "top") {
        a = a.toLowerCase().trim();
        switch (a) {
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
/**
 * verticalAlignment
 * Context: get verticalAlignment() {
 * @method verticalAlignment
 * @public
 */
    get verticalAlignment() {
        return this._div.style.alignItems || "";
    }
    set bold(a) {
        this._textWeight = a ? "bold" : "regular";
        this._style.fontWeight = _weight(this._textWeight);
        this._render();
    }
/**
 * bold
 * Context: get bold() {
 * @method bold
 * @public
 */
    get bold() {
        return "bold" === this._textWeight;
    }
    set italic(a) {
        a ?
            (this._style.fontStyle = "italic")
        :   "italic" == this._style.fontStyle && (this._style.fontStyle = null);
        this._render();
    }
/**
 * italic
 * Context: get italic() {
 * @method italic
 * @public
 */
    get italic() {
        return "italic" == this._style.fontStyle;
    }
    set underline(a) {
        a ?
            (this._style.textDecorationLine = "underline")
        :   "underline" == this._style.textDecorationLine &&
            (this._style.textDecorationLine = null);
        this._render();
    }
/**
 * underline
 * Context: get underline() {
 * @method underline
 * @public
 */
    get underline() {
        return "underline" == this._style.textDecorationLine;
    }
    set url(a) {
        this._props.href = a;
        this._render();
    }
/**
 * url
 * Context: get url() {
 * @method url
 * @public
 */
    get url() {
        return this._props.href;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `TextField` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {TextField} The initialized control.
 */
ui.addTextField = function (a, b, c, d, e) {
    return new ui.TextField(a, b, c, d, e);
};
ui.TextField = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "TextField");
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
        this._inputProps = ui._initCtlProps(!1);
        this._labelProps = ui._initCtlProps(!1);
        this._initProps();
        this._inputStyle = { height: "100%" };
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.variant = this._variant();
        this._props.type = this._type();
        this._props.color =
            this._options.includes("secondary") ? "secondary" : "primary";
        this._props.size = this._options.includes("small") ? "small" : "medium";
        this._props.multiline = this._options.includes("multiline") ? !0 : !1;
        this._props.autoFocus = this._options.includes("autofocus");
    }
    _initStyle() {
        this._style = { width: "100%", height: "100%" };
        this._div.style.display = "inline-flex";
        this._div.style.alignItems = "center";
        this._fontFile && (this._inputStyle.fontFamily = this._fontName);
    }
    _variant() {
        return (
            this._options.includes("filled") ? "filled"
            : this._options.includes("outline") ? "outlined"
            : "standard"
        );
    }
    _type() {
        return (
            this._options.includes("password") ? "password"
            : this._options.includes("email") ? "email"
            : this._options.includes("search") ? "search"
            : this._options.includes("number") ? "number"
            : this._options.includes("datetime") ? "datetime-local"
            : this._options.includes("date") ? "date"
            : this._options.includes("time") ? "time"
            : "text"
        );
    }
    _onChange(a) {
        this._props.value = a.target.value;
        this._render();
        this._change && this._change(a.target.value);
    }
    _onKeyUp(a) {
        "Enter" === a.key &&
            this._enter &&
            (a.preventDefault(), this._enter(this._props.value, a));
    }
    _handleEndAdornClick(a) {
        this._endAdornCb && this._endAdornCb(a);
    }
    _handleStartAdornClick(a) {
        this._startAdornCb && this._startAdornCb(a);
    }
    _focus(a) {
        a.stopPropagation();
        this._onFocus && this._onFocus(!0);
    }
    _blur(a) {
        a.stopPropagation();
        this._onFocus && this._onFocus(!1);
    }
    _onTouch(a) {
        a.stopPropagation();
        this._touch &&
            this._touch(this._getEventObject(a, null, null, "touch"));
    }
    _render() {
        this._ctl = _R(
            "form",
            {},
            _R(
                _M.TextField,
                Object.assign({}, this._props, {
                    style: Object.assign({}, this._style),
                    InputLabelProps: {
                        style: Object.assign({}, this._labelProps.gstyles),
                    },
                    onChange: this._onChange.bind(this),
                    onKeyPress: this._onKeyUp.bind(this),
                    InputProps: {
                        startAdornment:
                            this._startAdorn.text ?
                                _R(
                                    _M.InputAdornment,
                                    {
                                        position: "start",
                                        onClick:
                                            platform.ios ? null : (
                                                this._handleStartAdornClick.bind(
                                                    this,
                                                )
                                            ),
                                        onTouchEnd:
                                            platform.ios ?
                                                this._handleStartAdornClick.bind(
                                                    this,
                                                )
                                            :   null,
                                        style: {
                                            cursor:
                                                (
                                                    this._startAdorn.type.includes(
                                                        "touch",
                                                    )
                                                ) ?
                                                    "pointer"
                                                :   null,
                                        },
                                    },
                                    this._startAdorn.type.includes("icon") ?
                                        _R(_M.Icon, {}, this._startAdorn.text)
                                    :   this._startAdorn.text,
                                )
                            :   "",
                        endAdornment:
                            this._endAdorn.text ?
                                _R(
                                    _M.InputAdornment,
                                    {
                                        position: "end",
                                        onClick:
                                            platform.ios ? null : (
                                                this._handleEndAdornClick.bind(
                                                    this,
                                                )
                                            ),
                                        onTouchEnd:
                                            platform.ios ?
                                                this._handleEndAdornClick.bind(
                                                    this,
                                                )
                                            :   null,
                                        style: {
                                            cursor:
                                                (
                                                    this._endAdorn.type.includes(
                                                        "touch",
                                                    )
                                                ) ?
                                                    "pointer"
                                                :   null,
                                        },
                                    },
                                    this._endAdorn.type.includes("icon") ?
                                        _R(_M.Icon, {}, this._endAdorn.text)
                                    :   this._endAdorn.text,
                                )
                            :   "",
                        style: Object.assign(
                            {},
                            {
                                alignItems:
                                    this._options.includes("multiline") ?
                                        "flex-start"
                                    :   "center",
                            },
                            this._inputStyle,
                        ),
                    },
                    inputProps: {
                        style: Object.assign(
                            {},
                            {
                                height:
                                    this._options.includes("multiline") ?
                                        "100%"
                                    :   null,
                            },
                            this._inputProps.gstyles,
                        ),
                    },
                    onClick: platform.ios ? null : this._onTouch.bind(this),
                    onTouchEnd: platform.ios ? this._onTouch.bind(this) : null,
                    onContextMenu: this._onContextMenu.bind(this),
                    onFocus: this._focus.bind(this),
                    onBlur: this._blur.bind(this),
                }),
            ),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `onenter` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnEnter(a) {
        this._enter = a;
    }
/**
 * Sets the `onsubmit` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSubmit(a) {
        this.setOnEnter(a);
    }
/**
 * Sets the `onchange` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnChange(a) {
        this._change = a;
    }
    set text(a) {
        this._props.value = a;
        this._render();
    }
/**
 * text
 * Context: get text() {
 * @method text
 * @public
 */
    get text() {
        return this._props.value;
    }
/**
 * Sets the `text` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setText(a) {
        this.text = a;
    }
/**
 * Returns the current value of `text`.
 * @returns {any} Current value of `text`.
 */
    getText() {
        return this.text;
    }
    set textColor(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._inputProps.gstyles.color = _cssColor(a, a)))
        :   delete this._inputProps.gstyles.color;
        this._textColor = a;
        this._render();
    }
/**
 * textColor
 * Context: get textColor() {
 * @method textColor
 * @public
 */
    get textColor() {
        return this._textColor;
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a) {
        this.textColor = a;
    }
/**
 * Returns the current value of `textcolor`.
 * @returns {any} Current value of `textcolor`.
 */
    getTextColor() {
        return this.textColor;
    }
    set textSize(a) {
        a ?
            (this._inputProps.gstyles.fontSize = a)
        :   delete this._inputProps.gstyles.fontSize;
        this._render();
    }
/**
 * textSize
 * Context: get textSize() {
 * @method textSize
 * @public
 */
    get textSize() {
        return this._inputProps.gstyles.fontSize;
    }
    set textWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._inputProps.gstyles.fontWeight = _weight(a)))
        :   delete this._inputProps.gstyles.fontWeight;
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
    set label(a) {
        this._props.label = a;
        this._render();
    }
/**
 * label
 * Context: get label() {
 * @method label
 * @public
 */
    get label() {
        return this._props.label;
    }
/**
 * Sets the `label` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLabel(a) {
        this.label = a;
    }
/**
 * Returns the current value of `label`.
 * @returns {any} Current value of `label`.
 */
    getLabel() {
        return this.label;
    }
    set labelColor(a) {
        let b,
            c = "uiTextFieldLabel-activeColor-" + this._id;
        a ?
            ((a = a.toLowerCase()),
            (b = document.createElement("style")),
            (b.id = c),
            (b.type = "text/css"),
            (b.textContent = `#${this._div.id} .MuiInputLabel-root.Mui-focused { color: ${_cssColor(a, a)}; }`),
            document.head.appendChild(b))
        :   (b = _el(c)) && b.remove();
        this._labelColor = a;
    }
/**
 * labelColor
 * Context: get labelColor() {
 * @method labelColor
 * @public
 */
    get labelColor() {
        return this._labelColor || this._props.color;
    }
/**
 * Sets the `labelcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setLabelColor(a) {
        this.labelColor = a;
    }
    set labelSize(a) {
        a ?
            (this._labelProps.gstyles.fontSize = a)
        :   delete this._labelProps.gstyles.fontSize;
        this._render();
    }
/**
 * labelSize
 * Context: get labelSize() {
 * @method labelSize
 * @public
 */
    get labelSize() {
        return this._labelProps.gstyles.fontSize;
    }
    set labelWeight(a) {
        a ?
            ((a = a.toLowerCase()),
            (this._labelProps.gstyles.fontWeight = _weight(a)))
        :   delete this._labelProps.gstyles.fontWeight;
        this._labelWeight = a;
        this._render();
    }
/**
 * labelWeight
 * Context: get labelWeight() {
 * @method labelWeight
 * @public
 */
    get labelWeight() {
        return this._labelWeight;
    }
    set placeholder(a) {
        this._props.placeholder = a;
        this._render();
    }
/**
 * placeholder
 * Context: get placeholder() {
 * @method placeholder
 * @public
 */
    get placeholder() {
        return this._props.placeholder;
    }
/**
 * Sets the `placeholder` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setPlaceholder(a) {
        this.placeholder = a;
    }
/**
 * Returns the current value of `placeholder`.
 * @returns {any} Current value of `placeholder`.
 */
    getPlaceholder() {
        return this.placeholder;
    }
    set required(a) {
        this._props.required = a;
        this._render();
    }
/**
 * required
 * Context: get required() {
 * @method required
 * @public
 */
    get required() {
        return this._props.required;
    }
/**
 * isRequired
 * Context: isRequired(a) {
 * @method isRequired
 * @public
 */
    isRequired(a) {
        this.required = a;
    }
    set autoFocus(a) {
        this._props.autoFocus = a;
        this._render();
    }
/**
 * autoFocus
 * Context: get autoFocus() {
 * @method autoFocus
 * @public
 */
    get autoFocus() {
        return this._props.autoFocus;
    }
/**
 * Sets the `autofocus` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setAutoFocus(a) {
        this.autoFocus = a;
    }
/**
 * focus
 * Context: focus() {
 * @method focus
 * @public
 */
    focus() {
        var a;
        (a =
            this._options.includes("multiline") ?
                this._div.querySelector("textarea")
            :   this._div.querySelector("input")) && a.focus();
    }
/**
 * Sets the `onfocus` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnFocus(a) {
        this._onFocus = a;
    }
    set hint(a) {
        this._props.placeholder = a;
        this._render();
    }
/**
 * hint
 * Context: get hint() {
 * @method hint
 * @public
 */
    get hint() {
        return this._props.placeholder;
    }
/**
 * Sets the `hint` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setHint(a) {
        this.hint = a;
    }
/**
 * Sets the `rows` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setRows(a, b) {
        this._props.rows = a;
        b && (this._props.rowsMax = b);
        this._render();
    }
    set minRows(a) {
        this._props.rows = a;
        this._render();
    }
/**
 * minRows
 * Context: get minRows() {
 * @method minRows
 * @public
 */
    get minRows() {
        return this._props.rows;
    }
    set maxRows(a) {
        this._props.rowsMax = a;
        this._render();
    }
/**
 * maxRows
 * Context: get maxRows() {
 * @method maxRows
 * @public
 */
    get maxRows() {
        return this._props.rowsMax;
    }
/**
 * Sets the `startadornment` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setStartAdornment(a, b) {
        this._startAdorn = { text: a, type: b ? b.toLowerCase() : "" };
        this._render();
    }
/**
 * Sets the `startadornmentontouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setStartAdornmentOnTouch(a) {
        this._startAdornCb = a;
    }
/**
 * Returns the current value of `startadornment`.
 * @returns {any} Current value of `startadornment`.
 */
    getStartAdornment() {
        return this._startAdorn.text;
    }
/**
 * startAdornment
 * Context: get startAdornment() {
 * @method startAdornment
 * @public
 */
    get startAdornment() {
        return this._startAdorn.text;
    }
/**
 * Sets the `endadornment` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEndAdornment(a, b) {
        this._endAdorn = { text: a, type: b ? b.toLowerCase() : "" };
        this._render();
    }
/**
 * Sets the `endadornmentontouch` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setEndAdornmentOnTouch(a) {
        this._endAdornCb = a;
    }
/**
 * Returns the current value of `endadornment`.
 * @returns {any} Current value of `endadornment`.
 */
    getEndAdornment() {
        return this._endAdorn.text;
    }
/**
 * endAdornment
 * Context: get endAdornment() {
 * @method endAdornment
 * @public
 */
    get endAdornment() {
        return this._endAdorn.text;
    }
    set variant(a) {
        this._props.variant = a ? a.toLowerCase() : "";
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
/**
 * Sets the `variant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setVariant(a) {
        this.variant = a;
    }
/**
 * Returns the current value of `variant`.
 * @returns {any} Current value of `variant`.
 */
    getVariant() {
        return this.variant;
    }
    set size(a) {
        this._props.size = a ? val.toLowerCase() : "medium";
        this._render();
    }
/**
 * size
 * Context: get size() {
 * @method size
 * @public
 */
    get size() {
        return this._props.size;
    }
    set sizeVariant(a) {
        this.size = a;
    }
/**
 * sizeVariant
 * Context: get sizeVariant() {
 * @method sizeVariant
 * @public
 */
    get sizeVariant() {
        return this.size;
    }
/**
 * Sets the `sizevariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSizeVariant(a) {
        this.size = a;
    }
/**
 * Returns the current value of `sizevariant`.
 * @returns {any} Current value of `sizevariant`.
 */
    getSizeVariant() {
        return this.size;
    }
    set color(a) {
        this._props.color = a ? a.toLowerCase() : "";
        this._render();
    }
/**
 * color
 * Context: get color() {
 * @method color
 * @public
 */
    get color() {
        return this._props.color;
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a) {
        this.color = a;
    }
/**
 * Returns the current value of `color`.
 * @returns {any} Current value of `color`.
 */
    getColor() {
        return this.color;
    }
    set inputType(a) {
        this._props.type = a ? a.toLowerCase() : "text";
        this._render();
    }
/**
 * inputType
 * Context: get inputType() {
 * @method inputType
 * @public
 */
    get inputType() {
        return this._props.type;
    }
/**
 * Sets the `inputtype` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setInputType(a) {
        this.inputType = a;
    }
/**
 * Returns the current value of `inputtype`.
 * @returns {any} Current value of `inputtype`.
 */
    getInputType() {
        return this.inputType;
    }
    set outlineColor(a) {
        let b,
            c = "uiTextFieldOutline-activeColor-" + this._id;
        a ?
            ((a = a.toLowerCase()),
            (b = _newEl("style")),
            (b.id = c),
            (b.type = "text/css"),
            (b.textContent = `#${this._div.id} .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline { border-color: ${_cssColor(a, a)}; } `),
            (b.textContent += `#${this._div.id} .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline { border-color: ${_cssColor(a, a)}; } `),
            document.head.appendChild(b))
        :   (_el(c), el && el.remove());
        this._outlineColor = a;
    }
/**
 * outlineColor
 * Context: get outlineColor() {
 * @method outlineColor
 * @public
 */
    get outlineColor() {
        return this._outlineColor;
    }
/**
 * Sets the `outlinecolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOutlineColor(a) {
        this.outlineColor = a;
    }
/**
 * Returns the current value of `outlinecolor`.
 * @returns {any} Current value of `outlinecolor`.
 */
    getOutlineColor() {
        return this.outlineColor;
    }
    set underlineColor(a) {
        let b,
            c = "uiTextFieldUnderline-activeColor-" + this._id;
        a ?
            ((a = a.toLowerCase()),
            (b = _newEl("style")),
            (b.id = c),
            (b.type = "text/css"),
            (b.textContent = `#${this._div.id} .MuiInput-root.MuiInput-underline:after { border-bottom-color: ${_cssColor(
                a,
                a,
            )}; }`),
            (b.textContent += `#${this._div.id} .MuiFilledInput-root.MuiFilledInput-underline:after { border-bottom-color: ${_cssColor(a, a)}; }`),
            document.head.appendChild(b))
        :   (_el(c), el && el.remove());
        this._underlineColor = a;
    }
/**
 * underlineColor
 * Context: get underlineColor() {
 * @method underlineColor
 * @public
 */
    get underlineColor() {
        return this._underlineColor;
    }
    set underlineThickness(a) {
        let b,
            c = "uiTextFieldUnderline-thickness-" + this._id;
        a ?
            ((b = _newEl("style")),
            (b.id = c),
            (b.type = "text/css"),
            (b.textContent = `#${this._div.id} .MuiInput-root.MuiInput-underline:after { border-bottom-width: ${a}px; }`),
            (b.textContent += `#${this._div.id} .MuiFilledInput-root.MuiFilledInput-underline:after { border-bottom-width: ${a}px; }`),
            document.head.appendChild(b))
        :   (_el(c), el && el.remove());
        this._underlineThickness = a;
    }
/**
 * underlineThickness
 * Context: get underlineThickness() {
 * @method underlineThickness
 * @public
 */
    get underlineThickness() {
        return this._underlineThickness;
    }
    set filledColor(a) {
        "filled" == this._props.variant &&
            (a ?
                ((a = a.toLowerCase()),
                (this._inputStyle.backgroundColor = _M.lighten(
                    _M.hexToRgb(a),
                    0.8,
                )))
            :   delete this._inputStyle.backgroundColor,
            (this._filledColor = a),
            this._render());
    }
/**
 * filledColor
 * Context: get filledColor() {
 * @method filledColor
 * @public
 */
    get filledColor() {
        return this._filledColor;
    }
    set filledCornerRadius(a) {
        "filled" == this._props.variant &&
            (a ?
                ((this._inputStyle.borderTopLeftRadius =
                    "number" == typeof a ? a + "px" : a),
                (this._inputStyle.borderTopRightRadius =
                    "number" == typeof a ? a + "px" : a))
            :   (delete this._inputStyle.borderTopLeftRadius,
                delete this._inputStyle.borderTopRightRadius),
            (this._filledCornerRadius = a),
            this._render());
    }
    set helperText(a) {
        this._props.helperText = a;
        this._render();
    }
/**
 * helperText
 * Context: get helperText() {
 * @method helperText
 * @public
 */
    get helperText() {
        return this._props.helperText;
    }
    set error(a) {
        this._props.error = a;
        this._render();
    }
/**
 * error
 * Context: get error() {
 * @method error
 * @public
 */
    get error() {
        return this._props.error;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._div.style.display = "inline-flex";
    }
    set stepIncrement(a) {
        this._props.inputProps.step = a;
        this._render();
    }
/**
 * stepIncrement
 * Context: get stepIncrement() {
 * @method stepIncrement
 * @public
 */
    get stepIncrement() {
        return this._props.inputProps.step;
    }
/**
 * Sets the `selection` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSelection(a, b, c) {
        var d;
        if (
            (d =
                this._options.includes("multiline") ?
                    this._div.querySelector("textarea")
                :   this._div.querySelector("input"))
        )
            (c && d.focus(), d.setSelectionRange(a, b));
    }
/**
 * Returns the current value of `selection`.
 * @returns {any} Current value of `selection`.
 */
    getSelection() {
        var a;
        if (
            (a =
                this._options.includes("multiline") ?
                    this._div.querySelector("textarea")
                :   this._div.querySelector("input"))
        ) {
            var b = a.selectionStart,
                c = a.selectionEnd;
            if (b || c) return a.value.substring(b, c);
        }
        return "";
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `TimePicker` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {TimePicker} The initialized control.
 */
ui.addTimePicker = function (a, b) {
    return new ui.TimePicker(a, b);
};
/**
 * `TimePicker` control.
 * @extends ui.Control
 * @classdesc Public UI control for `TimePicker`.
 */
ui.TimePicker = class {
    constructor(a, b = "", c, d) {
        this.options = b.toLowerCase();
        this._callback = c;
        this._shown = d;
        this._format = "HH:mm";
        this._timeDlg = null;
        this._el = document.createElement("input");
        this._el.setAttribute("type", "text");
        this._config = {
            type: "time",
            trigger: this._el,
            init: a ? moment(a, "HH:mm") : moment(),
        };
        this.options.includes("portrait") &&
            (this._config.orientation = "PORTRAIT");
        this.options.includes("24h") && (this._config.mode = !0);
        this._timeDlg = new mdDateTimePicker.default(this._config);
        this._el.addEventListener("onOk", this._onOk.bind(this));
        this._el.addEventListener("onCancel", this._onCancel.bind(this));
        this._shown && this._timeDlg.toggle();
    }
    _onOk() {
        var a = this._timeDlg.time.format(this._format);
        this._callback &&
            setTimeout(() => {
                this._callback(a);
            }, 0);
        this._shown = !1;
    }
    _onCancel() {
        this._shown = !1;
    }
/**
 * Shows the control in the layout.
 * @returns {void}
 */
    show() {
        this._shown || (this._timeDlg.toggle(), (this._shown = !0));
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        this._shown && (this._timeDlg.toggle(), (this._shown = !1));
    }
/**
 * Sets the `onselect` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSelect(a) {
        this._callback = a;
    }
/**
 * Sets the `format` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFormat(a) {
        this._format = a;
    }
    set format(a) {
        this._format = a;
    }
/**
 * format
 * Context: get format() {
 * @method format
 * @public
 */
    get format() {
        return this._format;
    }
/**
 * Reports whether the element is currently visible.
 * @returns {boolean}
 */
    isVisible() {
        return this._shown;
    }
/**
 * Reports whether the element is currently visible.
 * @returns {boolean}
 */
    get visible() {
        return this._shown;
    }
};

//===========================================================================================================================================================================

ui.showTimePicker = function (a, b, c) {
    "function" === typeof a ?
        ((c = a), (a = null))
    :   "function" == typeof b && ((c = b), (b = ""));
    return new ui.TimePickerDialog(a, b, c);
};
/**
 * `TimePickerDialog` control.
 * @extends ui.Control
 * @classdesc Public UI control for `TimePickerDialog`.
 */
ui.TimePickerDialog = class {
    constructor(a, b = "", c) {
        this.options = b.toLowerCase();
        this._callback = c;
        this._format = "HH:mm";
        this._open = !0;
        this._id = _ids++;
        this._el = document.createElement("input");
        this._el.setAttribute("type", "text");
        this._config = {
            type: "time",
            trigger: this._el,
            init: a ? moment(a, "HH:mm") : moment(),
        };
        this.options.includes("portrait") &&
            (this._config.orientation = "PORTRAIT");
        this.options.includes("24h") && (this._config.mode = !0);
        this._timeDlg = new mdDateTimePicker.default(this._config);
        this._el.addEventListener("onOk", this._onOk.bind(this));
        this._el.addEventListener("onCancel", this._onCancel.bind(this));
        this._timeDlg.toggle();
        this._hash = "#ui-dialogs-" + this._id;
        this._addRoute();
    }
    _addRoute() {
        ui._routes.push({
            path: this._hash,
            view: this,
            destroyable: !0,
            dialog: !0,
        });
        setTimeout(() => {
            ui._appendRoute(this._hash);
        }, 50);
    }
    _onOk() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        var a = this._timeDlg.time.format(this._format);
        this._callback &&
            setTimeout(() => {
                this._callback(a);
            }, 0);
        this._open = !1;
    }
    _onCancel() {
        ui._removeRoute(this._hash);
        ui._getRoute().includes(this._hash) && history.back();
        this._open = !1;
    }
/**
 * Hides the control from the layout.
 * @returns {void}
 */
    hide() {
        this._open &&
            (ui._removeRoute(this._hash),
            ui._getRoute().includes(this._hash) && history.back(),
            (this._open = !1),
            this._timeDlg.toggle());
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `Timeline` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {Timeline} The initialized control.
 */
ui.addTimeline = function (a, b, c, d, e) {
    return new ui.Timeline(a, b, c, d, e);
};
ui.Timeline = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "Timeline");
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
        this._formatList(b);
        this._initProps();
        this._initStyle();
        this._render();
    }
    _initProps() {
        this._props.align =
            this._options.includes("right") ? "right"
            : this._options.includes("alternate") ? "alternate"
            : "left";
        this._props.color = _color(this._options, "grey");
        this._props.variant =
            this._options.includes("outline") ? "outlined" : "default";
        this._props.custom = this._options.includes("custom");
        this._props.dotColor = null;
        this._props.iconColor = null;
        this._props.iconSize = null;
        this._list.forEach((a, b) => {
            this._dotProps[b] = {
                color: this._props.dotColor || this._props.color,
                variant: this._props.variant,
            };
            this._iconProps[b] = { color: this._props.iconColor || "inherit" };
            this._secondaryTextProps[b] = {
                color: "textSecondary",
                variant: "body2",
            };
        });
    }
    _initStyle() {}
    _formatList(a) {
        this._list =
            "string" === typeof a ?
                a.split(",").map(b => b.split(":").map(c => c.trim()))
            :   a.map(b =>
                    "string" === typeof b ? b.split(":").map(c => c.trim()) : b,
                );
    }
    _getClasses(a) {
        const b = [];
        this._options.includes("right") ? b.push("right")
        : this._options.includes("left") ? b.push("left")
        : this._options.includes("alternate") && b.push("alternate");
        return b.map(c => a + "-" + c).join(" ");
    }
    _insertNullPropItem(a) {
        this._dotProps.splice(a, 0, null);
        this._dotStyles.splice(a, 0, null);
        this._iconProps.splice(a, 0, null);
        this._iconStyles.splice(a, 0, null);
        this._textProps.splice(a, 0, null);
        this._textStyles.splice(a, 0, null);
        this._secondaryTextProps.splice(a, 0, null);
        this._secondaryTextStyles.splice(a, 0, null);
        this._connectorProps.splice(a, 0, null);
        this._connectorStyles.splice(a, 0, null);
        this._layouts.splice(a, 0, null);
    }
    _removePropItem(a) {
        this._dotProps.splice(a, 1);
        this._dotStyles.splice(a, 1);
        this._iconProps.splice(a, 1);
        this._iconStyles.splice(a, 1);
        this._textProps.splice(a, 1);
        this._textStyles.splice(a, 1);
        this._secondaryTextProps.splice(a, 1);
        this._secondaryTextStyles.splice(a, 1);
        this._connectorProps.splice(a, 1);
        this._connectorStyles.splice(a, 1);
        this._layouts.splice(a, 1)[0].destroy();
    }
    _render() {
        this._ctl = _R(
            _L.Timeline,
            {
                className: this._getClasses("uiTimeline"),
                align: this._props.align,
            },
            this._list.map((a, b) => {
                this._dotProps[b] ||
                    ((this._dotProps[b] = {
                        color: this._props.dotColor || this._props.color,
                        variant: this._props.variant,
                    }),
                    (this._dotStyles[b] = {}),
                    (this._connectorProps[b] = {}),
                    (this._connectorStyles[b] = {}),
                    (this._iconProps[b] = {
                        color: this._props.iconColor || "inherit",
                    }),
                    (this._iconStyles[b] = {}),
                    (this._textProps[b] = {}),
                    (this._textStyles[b] = {}),
                    (this._secondaryTextProps[b] = {
                        color: "textSecondary",
                        variant: "body2",
                    }),
                    (this._secondaryTextStyles[b] = {}));
                this._dotStyles[b] ||
                    ((this._dotStyles[b] = {}),
                    (this._connectorProps[b] = {}),
                    (this._connectorStyles[b] = {}),
                    (this._iconStyles[b] = {}),
                    (this._textProps[b] = {}),
                    (this._textStyles[b] = {}),
                    (this._secondaryTextStyles[b] = {}));
                return _R(_L.TimelineItem, { key: b }, [
                    a[1] &&
                        _R(_L.TimelineOppositeContent, { key: 0 }, [
                            _R(
                                _M.Typography,
                                Object.assign(
                                    {},
                                    {
                                        key: 0,
                                        className:
                                            "uiTimelineItem-secondaryText",
                                    },
                                    this._secondaryTextProps[b],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._secondaryTextStyles[b],
                                        ),
                                    },
                                ),
                                a[1],
                            ),
                        ]),
                    _R(_L.TimelineSeparator, { key: 1 }, [
                        _R(
                            _L.TimelineDot,
                            Object.assign({}, { key: 0 }, this._dotProps[b], {
                                style: Object.assign({}, this._dotStyles[b]),
                            }),
                            a[2] ?
                                _R(
                                    _M.Icon,
                                    Object.assign({}, this._iconProps[b], {
                                        style: Object.assign(
                                            {},
                                            this._iconStyles[b],
                                        ),
                                    }),
                                    a[2],
                                )
                            :   null,
                        ),
                        b < this._list.length - 1 &&
                            _R(
                                _L.TimelineConnector,
                                Object.assign(
                                    {},
                                    { key: 1 },
                                    this._connectorProps[b],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._connectorStyles[b],
                                        ),
                                    },
                                ),
                            ),
                    ]),
                    _R(
                        _L.TimelineContent,
                        {
                            key: 2,
                            className: "MuiTimelineContent-" + b,
                            ref: c => {
                                c && this._props.custom && !this._layouts[b] ?
                                    (this._layouts[b] = ui.addLayout(
                                        c,
                                        "Linear",
                                        b % 2 ? "Right" : "Left",
                                        1,
                                    ))
                                :   c &&
                                    this._layouts[b] &&
                                    this._layouts[b].parent != c &&
                                    (c.appendChild(this._layouts[b]._div),
                                    (this._layouts[b].alignment =
                                        b % 2 ? "Right" : "Left"));
                            },
                        },
                        this._props.custom ?
                            null
                        :   _R(
                                _M.Typography,
                                Object.assign(
                                    {},
                                    {
                                        className:
                                            "uiTimelimeItem-name uiTimelineItem-text",
                                    },
                                    this._textProps[b],
                                    {
                                        style: Object.assign(
                                            {},
                                            this._textStyles[b],
                                        ),
                                    },
                                ),
                                a[0],
                            ),
                    ),
                ]);
            }),
        );
        ReactDOM.render(this._ctl, this._div);
    }
    set alignment(a) {
        this._props.align = (a || "left").toLowerCase();
        this._render();
    }
/**
 * alignment
 * Context: get alignment() {
 * @method alignment
 * @public
 */
    get alignment() {
        return this._props.align;
    }
    set variant(a) {
        this._props.variant = (a || "default").toLowerCase();
        this._render();
    }
/**
 * variant
 * Context: get variant() {
 * @method variant
 * @public
 */
    get variant() {
        return this._props.variant;
    }
    set dotColor(a) {
        const b = a.toLowerCase();
        "default,primary,secondary".includes(b) ?
            (this._dotProps.forEach(
                c => (c.color = "default" == b ? "grey" : b),
            ),
            this._dotStyles.forEach(c => {
                c.backgroundColor = void 0;
                c.borderColor = void 0;
            }),
            (this._props.dotColor = "default" == b ? "grey" : b))
        :   ("outlined" === this._props.variant ?
                this._dotStyles.forEach(c => (c.borderColor = a))
            :   this._dotStyles.forEach(c => (c.backgroundColor = a)),
            this._dotProps.forEach(c => (c.color = void 0)));
        this._render();
    }
/**
 * Sets the `dotcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setDotColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setDotColorByIndex(c, b);
    }
/**
 * Sets the `dotcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setDotColorByIndex(a, b) {
        "default,primary,secondary".includes(b.toLowerCase()) ?
            ((this._dotProps[a].color = b.toLowerCase()),
            (this._dotStyles[a].backgroundColor = void 0),
            (this._dotStyles[a].borderColor = void 0))
        :   ("outlined" == this._props.variant ?
                (this._dotStyles[a].borderColor = b)
            :   (this._dotStyles[a].backgroundColor = b),
            (this._dotProps[a].color = void 0));
        this._render();
    }
    set dotCornerRadius(a) {
        this._dotStyles.forEach(b => (b.borderRadius = a));
        this._render();
    }
/**
 * Sets the `dotcornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setDotCornerRadius(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setDotCornerRadiusByIndex(c, b);
    }
/**
 * Sets the `dotcornerradiusbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setDotCornerRadiusByIndex(a, b) {
        this._dotStyles[a].borderRadius = b;
        this._render();
    }
    set icon(a) {
        this._list.forEach(b => (b[2] = a));
        this._render();
    }
/**
 * Sets the `icon` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIcon(a, b) {
        const c = this._list.findIndex(d => d[0] === a);
        this.setIconByIndex(c, b);
    }
/**
 * Sets the `iconbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconByIndex(a, b) {
        this._list[a][2] = b;
        this._render();
    }
    set iconColor(a) {
        const b = a.toLowerCase();
        "default,primary,secondary".includes(b) ?
            (this._iconProps.forEach(
                c => (c.color = "default" == b ? "action" : b),
            ),
            this._iconStyles.forEach(c => (c.color = void 0)),
            (this._prop.iconColor = "default" == b ? "action" : b))
        :   (this._iconStyles.forEach(c => (c.color = a)),
            this._iconProps.forEach(c => (c.color = void 0)));
        this._render();
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setIconColorByIndex(c, b);
    }
/**
 * Sets the `iconcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColorByIndex(a, b) {
        const c = b.toLowerCase();
        "default,primary,secondary".includes(c) ?
            ((this._iconProps[a].color = "default" == c ? "action" : c),
            (this._iconStyles[a].color = void 0))
        :   ((this._iconStyles[a].color = b),
            (this._iconProps[a].color = void 0));
        this._render();
    }
    set iconSize(a) {
        (
            "string" === typeof a &&
            "small,medium,large".includes(a.toLowerCase())
        ) ?
            (this._iconProps.forEach(b => (b.fontSize = a.toLowerCase())),
            this._iconStyles.forEach(b => (b.fontSize = void 0)))
        :   (this._iconProps.forEach(b => (b.fontSize = void 0)),
            this._iconStyles.forEach(b => (b.fontSize = a)));
        this._render();
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setIconSizeByIndex(c, b);
    }
/**
 * Sets the `iconsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSizeByIndex(a, b) {
        (
            "string" === typeof b &&
            "small,medium,large".includes(b.toLowerCase())
        ) ?
            ((this._iconProps[a].fontSize = b.toLowerCase()),
            (this._iconStyles[a].fontSize = void 0))
        :   ((this._iconProps[a].fontSize = void 0),
            (this._iconStyles[a].fontSize = b));
        this._render();
    }
    set textColor(a = "") {
        const b = a.toLowerCase();
        "default,primary,secondary".includes(b) ?
            (this._textProps.forEach(c => (c.color = b)),
            this._textStyles.forEach(c => (c.color = void 0)))
        :   (this._textStyles.forEach(c => (c.color = a)),
            this._textProps.forEach(c => (c.color = void 0)));
        this._render();
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b) {
        const c = this._list.findIndex(d => d[0] === a);
        this.setTextColorByIndex(c, b);
    }
/**
 * Sets the `textcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColorByIndex(a, b) {
        "default,primary,secondary".includes(b.toLowerCase()) ?
            ((this._textProps[a].color = b.toLowerCase()),
            (this._textStyles[a].color = void 0))
        :   ((this._textStyles[a].color = b),
            (this._textProps[a].color = void 0));
        this._render();
    }
    set textSize(a) {
        this._textStyles.forEach(b => (b.fontSize = a));
        this._render();
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setTextSizeByIndex(c, b);
    }
/**
 * Sets the `textsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSizeByIndex(a, b) {
        this._textStyles[a].fontSize = b;
        this._render();
    }
    set textVariant(a = "") {
        a = a.toLowerCase();
        this._textProps.forEach(b => (b.variant = a));
        this._render();
    }
/**
 * Sets the `textvariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextVariant(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setTextVariantByIndex(c, b);
    }
/**
 * Sets the `textvariantbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextVariantByIndex(a, b) {
        this._textProps[a].variant = b.toLowerCase();
        this._render();
    }
    set textWeight(a = "") {
        a = a.toLowerCase();
        this._textStyles.forEach(b => (b.fontWeight = _weight(a)));
        this._textWeight = a;
        this._render();
    }
/**
 * textWeight
 * Context: get textWeight() {
 * @method textWeight
 * @public
 */
    get textWeight() {
        return this._textWeight;
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setTextWeightByIndex(c, b);
    }
/**
 * Sets the `textweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeightByIndex(a, b) {
        b = b.toLowerCase();
        this._textStyles[a].fontWeight = _weight(b);
        this._render();
    }
    set secondaryTextColor(a) {
        "default,primary,secondary".includes(a.toLowerCase()) ?
            (this._secondaryTextProps.forEach(
                (b, c) => (this._secondaryTextProps[c].color = a.toLowerCase()),
            ),
            this._secondaryTextStyles.forEach(
                (b, c) => (this._secondaryTextStyles[c].color = void 0),
            ))
        :   (this._secondaryTextStyles.forEach(
                (b, c) => (this._secondaryTextStyles[c].color = a),
            ),
            this._secondaryTextProps.forEach(
                (b, c) => (this._secondaryTextProps[c].color = void 0),
            ));
        this._render();
    }
/**
 * Sets the `secondarytextcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextColor(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setSecondaryTextColorByIndex(c, b);
    }
/**
 * Sets the `secondarytextcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextColorByIndex(a, b) {
        "default,primary,secondary".includes(b.toLowerCase()) ?
            ((this._secondaryTextProps[a].color = b.toLowerCase()),
            (this._secondaryTextStyles[a].color = void 0))
        :   ((this._secondaryTextStyles[a].color = b),
            (this._secondaryTextProps[a].color = void 0));
        this._render();
    }
    set secondaryTextSize(a) {
        this._secondaryTextStyles.forEach(b => (b.fontSize = a));
        this._render();
    }
/**
 * Sets the `secondarytextsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextSize(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setSecondaryTextSizeByIndex(c, b);
    }
/**
 * Sets the `secondarytextsizebyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextSizeByIndex(a, b) {
        this._secondaryTextStyles[a].fontSize = b;
        this._render();
    }
    set secondaryTextVariant(a = "") {
        a = a.toLowerCase();
        this._secondaryTextProps.forEach(b => (b.variant = a));
        this._render();
    }
/**
 * Sets the `secondarytextvariant` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextVariant(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setSecondaryTextVariantByIndex(c, b);
    }
/**
 * Sets the `secondarytextvariantbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextVariantByIndex(a, b = "") {
        this._secondaryTextProps[a].variant = b.toLowerCase();
        this._render();
    }
    set secondaryTextWeight(a = "") {
        a = a.toLowerCase();
        this._secondaryTextStyles.forEach(b => (b.fontWeight = _weight(a)));
        this._secondaryTextWeight = a;
        this._render();
    }
/**
 * secondaryTextWeight
 * Context: get secondaryTextWeight() {
 * @method secondaryTextWeight
 * @public
 */
    get secondaryTextWeight() {
        return this._secondaryTextWeight;
    }
/**
 * Sets the `secondarytextweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextWeight(a, b) {
        let c = a;
        "string" == typeof a && (c = this._list.findIndex(d => d[0] == a));
        this.setSecondaryTextWeightByIndex(c, b);
    }
/**
 * Sets the `secondarytextweightbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setSecondaryTextWeightByIndex(a, b) {
        b = b.toLowerCase();
        this._secondaryTextStyles[a].fontWeight = _weight(b);
        this._render();
    }
    set connectorColor(a) {
        this._connectorStyles.forEach(b => (b.backgroundColor = a));
        this._render();
    }
/**
 * Sets the `connectorcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setConnectorColor(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setConnectorColorByIndex(c, b);
    }
/**
 * Sets the `connectorcolorbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setConnectorColorByIndex(a, b) {
        this._connectorStyles[a].backgroundColor = b;
        this._render();
    }
    set connectorWidth(a) {
        this._connectorStyles.forEach(b => (b.width = a));
        this._render();
    }
/**
 * Sets the `connectorwidth` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setConnectorWidth(a, b) {
        let c = a;
        "string" === typeof a && (c = this._list.findIndex(d => d[0] === a));
        this.setConnectorWidthByIndex(c, b);
    }
/**
 * Sets the `connectorwidthbyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setConnectorWidthByIndex(a, b) {
        this._connectorStyles[a].width = b;
        this._render();
    }
/**
 * Returns the current value of `layout`.
 * @returns {any} Current value of `layout`.
 */
    getLayout(a) {
        let b = a;
        "string" == typeof a && (b = this._list.findIndex(c => c[0] === a));
        return 0 <= b ? this._layouts[b] : null;
    }
    set list(a) {
        this._formatList(a);
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b, c, d) {
        a = [a, b, c];
        "number" === typeof d ?
            this._list.splice(d, 0, a)
        :   ((d = this._list.length), this._list.push(a));
        this._insertNullPropItem(d);
        this._render();
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    popItem() {
        const a = this._list.pop();
        this._removePropItem(this._list.length);
        this._render();
        return a;
    }
/**
 * Removes the first/last item and returns it.
 * @returns {Array|string|number} Removed item.
 */
    shiftItem() {
        const a = this._list.shift();
        this._removePropItem(0);
        this._render();
        return a;
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItem(a) {
        const b = this._list.findIndex(c => c[0] === a);
        this.removeItemByIndex(b);
    }
/**
 * Removes an item from the widget list by value or index.
 * @param {string|number} value - Display value or zero-based index.
 * @returns {void}
 */
    removeItemByIndex(a) {
        this._list.splice(a, 1);
        this._removePropItem(a);
        this._render();
    }
/**
 * Sets the `item` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItem(a, b, c, d) {
        let e = a;
        "string" == typeof a && (e = this._list.findIndex(f => f[0] == a));
        this.setItemByIndex(e, b, c, d);
    }
/**
 * Sets the `itembyindex` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemByIndex(a, b, c, d) {
        "string" == typeof b && (this._list[a][0] = b);
        "string" == typeof c && (this._list[a][1] = c);
        "string" == typeof d && (this._list[a][2] = d);
        this._render();
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `TreeView` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {TreeView} The initialized control.
 */
ui.addTreeView = function (a, b, c, d, e) {
    return new ui.TreeView(a, b, c, d, e);
};
ui.TreeView = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "TreeView");
        this._list = b ? JSON.parse(JSON.stringify(b)) : {};
        this._formatTreeItem = this._formatTreeItem.bind(this);
        this._fontStyle = {};
        this._fontName && (this._fontStyle = { fontFamily: this._fontName });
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
    _formatTreeItem(a, b, c) {
        a = a + b[0] + "/";
        this._pathStyles[a] ||
            ((this._pathStyles[a] = {}),
            (this._pathIconStyles[a] = { padding: "0px 8px" }));
        let d = Object.assign({}, this._pathStyles[a]);
        this._selected === a &&
            (d = Object.assign({}, this._pathStyles[a], this._selStyles));
        let e = [];
        b[1] && "string" == typeof b[1] && (e = b[1].split(","));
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
                        style: Object.assign({}, d),
                    },
                    [
                        e[0] &&
                            _R(
                                _M.Icon,
                                {
                                    key: 0,
                                    color: "action",
                                    style: Object.assign(
                                        {},
                                        this._pathIconStyles[a],
                                    ),
                                },
                                e[0],
                            ),
                        _R(
                            _M.Typography,
                            {
                                key: 1,
                                style: {
                                    flexGrow: 1,
                                    fontSize:
                                        this._selected === a ?
                                            this._selStyles.fontSize ||
                                            this._pathStyles[a].fontSize
                                        :   this._pathStyles[a].fontSize,
                                    fontWeight:
                                        this._selected === a ?
                                            this._selStyles.fontWeight ||
                                            this._pathStyles[a].fontWeight
                                        :   this._pathStyles[a].fontWeight,
                                },
                            },
                            b[0],
                        ),
                        e[1] &&
                            _R(
                                _M.Typography,
                                {
                                    key: 2,
                                    variant: "caption",
                                    color: "textSecondary",
                                    style: { paddingRight: "8px" },
                                },
                                e[1],
                            ),
                    ],
                ),
            },
            b[1] && "object" === typeof b[1] ?
                Object.entries(b[1]).map(this._formatTreeItem.bind(this, a))
            :   null,
        );
    }
    _setFontName() {
        this._div
            .querySelectorAll(".MuiTreeItem-label")
            .forEach(a => (a.style.fontFamily = this._fontName));
    }
    _getPath(a = "") {
        a.startsWith("/") && (a = a.slice(1));
        a.endsWith("/") || (a += "/");
        return a;
    }
    _render() {
        this._ctl = _R(
            _L.TreeView,
            {
                defaultCollapseIcon: _R(_M.Icon, {}, this._props.collapseIcon),
                defaultExpandIcon: _R(_M.Icon, {}, this._props.expandIcon),
                style: this._style,
                onContextMenu: this._onContextMenu.bind(this),
                expanded: this._expanded,
                selected: this._selected,
                onNodeToggle: (a, b) => {
                    this._expanded = b;
                    this._render();
                    this._onToggle && this._onToggle(this._expanded);
                },
                onNodeSelect: (a, b) => {
                    this._selected = b;
                    this._render();
                    this._touch &&
                        ((b = b.split("/")),
                        this._touch(
                            b[b.length - 2],
                            this._selected,
                            this._getEventObject(a, null, null, "touch"),
                        ));
                },
            },
            Object.entries(this._list).map(this._formatTreeItem.bind(this, "")),
        );
        ReactDOM.render(this._ctl, this._div, () => {
            this._fontFile && this._setFontName();
        });
    }
/**
 * Sets the `ontoggle` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnToggle(a) {
        this._onToggle = a;
    }
/**
 * Sets the `list` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setList(a) {
        this._list = a ? JSON.parse(JSON.stringify(a)) : {};
        this._render();
    }
/**
 * Returns the current value of `list`.
 * @returns {any} Current value of `list`.
 */
    getList() {
        return this._list;
    }
    set list(a) {
        this._list = a ? JSON.parse(JSON.stringify(a)) : {};
        this._render();
    }
/**
 * list
 * Context: get list() {
 * @method list
 * @public
 */
    get list() {
        return this._list;
    }
/**
 * value
 * Context: get value() {
 * @method value
 * @public
 */
    get value() {
        return this._selected;
    }
    set selected(a = "") {
        this._selected = this._getPath(a);
        this._render();
    }
/**
 * selected
 * Context: get selected() {
 * @method selected
 * @public
 */
    get selected() {
        return this._selected;
    }
    set expanded(a) {
        this._expanded = a;
        this._render();
    }
/**
 * expanded
 * Context: get expanded() {
 * @method expanded
 * @public
 */
    get expanded() {
        return this._expanded;
    }
/**
 * Appends a new item into the widget item list.
 * @param {string|number|Object} value - Item payload or display value.
 * @returns {void}
 */
    addItem(a, b) {
        this._list[a] = b ? JSON.parse(JSON.stringify(b)) : {};
        this._render();
    }
/**
 * Returns the current value of `item`.
 * @returns {any} Current value of `item`.
 */
    getItem(a) {
        return this._list[a];
    }
    set fontFile(a) {
        if ("string" == typeof a && a.includes(".")) {
            this._fontFile = a;
            this._fontName = a.split("/").pop().split(".")[0] + this._id;
            var b = document.createElement("style");
            b.innerText =
                "@font-face {font-family: '" +
                this._fontName +
                "'; src: url('" +
                a +
                "'); }";
            document.head.appendChild(b);
        }
    }
/**
 * fontFile
 * Context: get fontFile() {
 * @method fontFile
 * @public
 */
    get fontFile() {
        return this._fontFile ? this._fontFile : null;
    }
/**
 * Sets the `fontfile` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setFontFile(a) {
        this.fontFile = a;
    }
    set collapseIcon(a) {
        this._props.collapseIcon = a;
        this._render();
    }
/**
 * collapseIcon
 * Context: get collapseIcon() {
 * @method collapseIcon
 * @public
 */
    get collapseIcon() {
        return this._props.collapseIcon;
    }
    set expandIcon(a) {
        this._props.expandIcon = a;
        this._render();
    }
/**
 * expandIcon
 * Context: get expandIcon() {
 * @method expandIcon
 * @public
 */
    get expandIcon() {
        return this._props.expandIcon;
    }
    set selectedColor(a) {
        this._selStyles.backgroundColor = a;
        this._render();
    }
    set selectedTextColor(a) {
        this._selStyles.color = a;
        this._render();
    }
    set selectedTextSize(a) {
        this._selStyles.fontSize = a;
        this._render();
    }
    set selectedTextWeight(a) {
        this._selStyles.fontWeight = _weight(a);
        this._selected && this._render();
    }
    set selectedItemHeight(a) {
        this._selStyles.height = "number" == typeof a ? a + "px" : a;
        this._selected && this._render();
    }
    set selectedItemPadding(a) {
        this._selStyles.padding = "number" == typeof a ? a + "px" : a;
        this._selected && this._render();
    }
    set color(a) {
        Object.keys(this._pathStyles).forEach(b => {
            this._pathStyles[b].backgroundColor = a;
        });
        this._render();
    }
/**
 * Sets the `color` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setColor(a, b = "") {
        a = this._getPath(a);
        this._pathStyles[a] &&
            ((this._pathStyles[a].backgroundColor = b), this._render());
    }
/**
 * Sets the `textcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextColor(a, b = "") {
        a = this._getPath(a);
        this._pathStyles[a] &&
            ((this._pathStyles[a].color = b), this._render());
    }
    set textSize(a) {
        Object.keys(this._pathStyles).forEach(b => {
            this._pathStyles[b].fontSize = a;
        });
        this._render();
    }
/**
 * Sets the `textsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextSize(a, b) {
        a = this._getPath(a);
        this._pathStyles[a] &&
            ((this._pathStyles[a].fontSize = b), this._render());
    }
    set textWeight(a) {
        Object.keys(this._pathStyles).forEach(b => {
            this._pathStyles[b].fontWeight = _weight(a);
        });
        this._selStyles.fontWeight = _weight(a);
        this._render();
    }
/**
 * Sets the `textweight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setTextWeight(a, b) {
        a = this._getPath(a);
        this._pathStyles[a] &&
            ((this._pathStyles[a].fontWeight = _weight(b)), this._render());
    }
    set itemHeight(a) {
        Object.keys(this._pathStyles).forEach(b => {
            this._pathStyles[b].height = "number" == typeof a ? a + "px" : a;
        });
        this._render();
    }
/**
 * Sets the `itemheight` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemHeight(a, b, c = "px") {
        a = this._getPath(a);
        this._pathStyles[a] &&
            ((this._pathStyles[a].height = b + c), this._render());
    }
    set itemPadding(a) {
        Object.keys(this._pathStyles).forEach(b => {
            this._pathStyles[b].padding = "number" == typeof a ? a + "px" : a;
        });
        this._render();
    }
/**
 * Sets the `itempadding` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemPadding(a, b, c, d, e, f = "px") {
        "number" == typeof a ?
            ((f = e),
            (e = d),
            (d = c),
            (c = b),
            (b = a),
            Object.keys(this._pathStyles).forEach(g => {
                this._pathStyles[g].paddingLeft = b + f;
                this._pathStyles[g].paddingTop = c + f;
                this._pathStyles[g].paddingRight = d + f;
                this._pathStyles[g].paddingBottom = e + f;
            }),
            this._render())
        :   ((a = this._getPath(a)),
            this._pathStyles[a] &&
                ((this._pathStyles[a].paddingLeft = b + f),
                (this._pathStyles[a].paddingTop = c + f),
                (this._pathStyles[a].paddingRight = d + f),
                (this._pathStyles[a].paddingBottom = e + f),
                this._render()));
    }
    set itemCornerRadius(a) {
        Object.keys(this._pathStyles).forEach(b => {
            this._pathStyles[b].borderRadius =
                "number" == typeof a ? a + "px" : a;
        });
        this._render();
    }
/**
 * Sets the `itemcornerradius` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setItemCornerRadius(a, b, c, d, e, f) {
        "number" == typeof a ?
            ((f = e),
            (e = d),
            (d = c),
            (c = b),
            (b = a),
            Object.keys(this._pathStyles).forEach(g => {
                this._pathStyles[g].borderTopLeftRadius = b + f;
                this._pathStyles[g].borderTopRightRadius = c + f;
                this._pathStyles[g].borderBottomRightRadius = d + f;
                this._pathStyles[g].borderBottomLeftRadius = e + f;
            }),
            this._render())
        :   ((a = this._getPath(a)),
            this._pathStyles[a] &&
                ((this._pathStyles[a].borderTopLeftRadius = b + f),
                (this._pathStyles[a].borderTopRightRadius = c + f),
                (this._pathStyles[a].borderBottomRightRadius = d + f),
                (this._pathStyles[a].borderBottomLeftRadius = e + f),
                this._render()));
    }
    set iconColor(a) {
        Object.keys(this._pathIconStyles).forEach(b => {
            this._pathIconStyles[b].color = a;
        });
        this._render();
    }
/**
 * Sets the `iconcolor` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconColor(a, b) {
        a = this._getPath(a);
        this._pathIconStyles[a] &&
            ((this._pathIconStyles[a].color = b), this._render());
    }
    set iconSize(a) {
        Object.keys(this._pathIconStyles).forEach(b => {
            this._pathIconStyles[b].fontSize = a;
        });
        this._render();
    }
/**
 * Sets the `iconsize` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconSize(a, b) {
        a = this._getPath(a);
        this._pathIconStyles[a] &&
            ((this._pathIconStyles[a].fontSize = b), this._render());
    }
    set iconMargins(a) {
        Object.keys(this._pathIconStyles).forEach(b => {
            this._pathIconStyles[b].margin = a;
        });
        this._render();
    }
/**
 * Sets the `iconmargins` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setIconMargins(a, b, c, d, e, f = "px") {
        a = this._getPath(a);
        this._pathIconStyles[a] &&
            ((this._pathIconStyles[a].marginLeft = b + f),
            (this._pathIconStyles[a].marginTop = c + f),
            (this._pathIconStyles[a].marginRight = d + f),
            (this._pathIconStyles[a].marginBottom = e + f),
            this._render());
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `VideoView` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {VideoView} The initialized control.
 */
ui.addVideoView = function (a, b = "", c = "", d, e) {
    return new ui.VideoView(a, b, c, d, e);
};
ui.VideoView = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "VideoView");
        this._url = b;
        this._mtdata = {};
        this._create();
    }
    _create() {
        let a = (this._ctl = document.createElement("video"));
        a.classList.add("ui-video-view");
        a.src = this._url;
        a.controls = this._options.includes("control");
        a.loop = this._options.includes("loop");
        a.muted = this._options.includes("muted");
        this._options.includes("fill") ?
            (a.style.objectFit = "cover")
        :   this._options.includes("stretch") && (a.style.objectFit = "fill");
        if (this._options.includes("control")) {
            var b = [];
            this._options.includes("nodownload") && b.push("nodownload");
            this._options.includes("nofullscreen") && b.push("nofullscreen");
            this._options.includes("noremoteplayback") &&
                b.push("noremoteplayback");
            a.setAttribute("controlslist", b.join(" "));
        }
        a.addEventListener("loadedmetadata", c => {
            this._mtdata = {
                dur: a.duration,
                width: a.videoWidth,
                height: a.videoHeight,
                ratio: a.videoWidth / a.videoHeight,
            };
        });
        a.addEventListener("canplay", c => {
            this._onReady && this._onReady(this._mtdata);
            this._options.includes("autoplay") && a.play();
        });
        a.addEventListener("play", c => {
            this._onPlay && this._onPlay();
        });
        a.addEventListener("pause", c => {
            this._onPause && this._onPause();
        });
        a.addEventListener("ended", c => {
            this._onComplete && this._onComplete();
        });
        a.addEventListener("error", c => {
            this._onError && this._onError();
        });
        a.addEventListener("seeked", c => {
            this._onSeek && this._onSeek(a.currentTime);
        });
        a.addEventListener("seeking", c => {
            this._onSeeking && this._onSeeking(a.currentTime);
        });
        a.addEventListener("volumechange", c => {
            this._onVolume && this._onVolume(a.volume);
        });
        a.addEventListener("timeupdate", c => {
            this._onProg && this._onProg(a.currentTime);
        });
        this._div.appendChild(a);
    }
    set url(a) {
        this._ctl.src = a;
    }
/**
 * url
 * Context: get url() {
 * @method url
 * @public
 */
    get url() {
        return this._ctl.src;
    }
    set volume(a) {
        this._ctl.volume = a;
    }
/**
 * volume
 * Context: get volume() {
 * @method volume
 * @public
 */
    get volume() {
        return this._ctl.volume;
    }
/**
 * duration
 * Context: get duration() {
 * @method duration
 * @public
 */
    get duration() {
        return this._ctl.duration;
    }
/**
 * played
 * Context: get played() {
 * @method played
 * @public
 */
    get played() {
        return this._ctl.played;
    }
/**
 * paused
 * Context: get paused() {
 * @method paused
 * @public
 */
    get paused() {
        return this._ctl.paused;
    }
/**
 * completed
 * Context: get completed() {
 * @method completed
 * @public
 */
    get completed() {
        return this._ctl.ended;
    }
    set muted(a) {
        this._ctl.muted = a;
    }
/**
 * muted
 * Context: get muted() {
 * @method muted
 * @public
 */
    get muted() {
        return this._ctl.muted;
    }
/**
 * seeking
 * Context: get seeking() {
 * @method seeking
 * @public
 */
    get seeking() {
        return this._ctl.seeking;
    }
    set speed(a) {
        this._ctl.playbackRate = a;
    }
/**
 * speed
 * Context: get speed() {
 * @method speed
 * @public
 */
    get speed() {
        return this._ctl.playbackRate;
    }
    set loop(a) {
        this._ctl.loop = a;
    }
/**
 * loop
 * Context: get loop() {
 * @method loop
 * @public
 */
    get loop() {
        return this._ctl.loop;
    }
/**
 * enterFullscreen
 * Context: enterFullscreen() {
 * @method enterFullscreen
 * @public
 */
    enterFullscreen() {
        this._ctl.webkitSupportsFullscreen ?
            this._ctl.webkitEnterFullscreen()
        :   console.warn("Fullscreen is not supported");
    }
/**
 * exitFullscreen
 * Context: exitFullscreen() {
 * @method exitFullscreen
 * @public
 */
    exitFullscreen() {
        this._ctl.webkitDisplayingFullscreen ?
            this._ctl.webkitExitFullScreen()
        :   console.warn("Video is not playing in fullscreen");
    }
/**
 * play
 * Context: play() {
 * @method play
 * @public
 */
    play() {
        this._ctl.play();
    }
/**
 * stop
 * Context: stop() {
 * @method stop
 * @public
 */
    stop() {
        this._ctl.pause();
    }
/**
 * Sets the `onready` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnReady(a) {
        this._onReady = a;
    }
/**
 * Sets the `onplay` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnPlay(a) {
        this._onPlay = a;
    }
/**
 * Sets the `onpause` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnPause(a) {
        this._onPause = a;
    }
/**
 * Sets the `oncomplete` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnComplete(a) {
        this._onComplete = a;
    }
/**
 * Sets the `onerror` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnError(a) {
        this._onError = a;
    }
/**
 * Sets the `onseek` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSeek(a) {
        this._onSeek = a;
    }
/**
 * Sets the `onseeking` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnSeeking(a) {
        this._onSeeking = a;
    }
/**
 * Sets the `onvolume` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnVolume(a) {
        this._onVolume = a;
    }
/**
 * Sets the `onprogress` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnProgress(a) {
        this._onProg = a;
    }
/**
 * load
 * Context: load() {
 * @method load
 * @public
 */
    load() {
        this._ctl.load();
    }
/**
 * seekTo
 * Context: seekTo(a) {
 * @method seekTo
 * @public
 */
    seekTo(a) {
        this._ctl.currentTime = a;
    }
/**
 * capture
 * Context: capture(a = "jpg", b = "base64") {
 * @method capture
 * @public
 */
    capture(a = "jpg", b = "base64") {
        a = a.toLowerCase();
        b = b.toLowerCase();
        var c = document.createElement("canvas"),
            d = c.getContext("2d");
        c.width = this._ctl.videoWidth;
        c.height = this._ctl.videoHeight;
        d.drawImage(this._ctl, 0, 0, c.width, c.height);
        a = c.toDataURL("image/" + a);
        if ("base64" == b) return a;
        a = a.split(",")[1];
        a = atob(a);
        c = new Uint8Array(a.length);
        for (d = 0; d < a.length; d++) c[d] = a.charCodeAt(d);
        if ("uint8array" == b) return c;
        if (b.includes("bytes")) return [...c];
        if ("arraybuffer" == b) return c.buffer;
    }
};

//===========================================================================================================================================================================

/**
 * Creates a new `WebView` control instance.
 * @param {Object} [options] - Optional configuration object.
 * @returns {WebView} The initialized control.
 */
ui.addWebView = function (a, b, c, d, e) {
    return new ui.WebView(a, b, c, d, e);
};
ui.WebView = class extends ui.Control {
    constructor(a, b, c, d, e) {
        super(a, d, e, c, "WebView");
        this._url = b || "about:blank";
        this.document = this.window = null;
        this._blockUrls = [];
        this._ctl = document.createElement("iframe");
        this._render();
    }
    _initProps() {}
    _error(a) {
        this._errorUrl ?
            (this._ctl.src = this._errorUrl)
        :   (this.html = `<!DOCTYPE html><html><head><title>Error Page</title><style>body{font-family:Arial,sans-serif;background-color:#f5f5f5;margin:0;padding:0}.container{display:flex;align-items:center;justify-content:center;height:100vh;text-align:center}.error-code{font-size:72px;color:#333;margin-bottom:16px}.error-message{font-size:24px;color:#777}</style></head><body><div class="container"><div><h1 class="error-code">403</h1><p class="error-message">${a.message || "Page Not Found"}</p></div></div></body></html>`);
        this._onError && this._onError(a.message);
    }
    _progress(a) {
        this._onProgress &&
            this._onProgress(Math.floor((a.loaded / a.total) * 100));
    }
    _clickEvent(a) {
        this.document &&
            this.document.addEventListener("click", b => {
                b = b.target;
                "A" === b.tagName &&
                    this._onUrl &&
                    this._onUrl(b.getAttribute("href"));
            });
    }
    _render() {
        this._ctl.style.width = "100%";
        this._ctl.style.height = "100%";
        this._ctl.style.border = "none";
        this._options.includes("noscrollbar") &&
            this._ctl.classList.add("no-scroll-bar");
        this._ctl.onload = a => {
            this.window = this._ctl.contentWindow;
            this.document = this.window.document;
            var b = this.window.location.href;
            let c = !1;
            this._blockUrls.forEach(d => {
                b.startsWith(d) && (c = !0);
            });
            c ?
                this._error({ message: "URL is blocked!" })
            :   (this._onload && this._onload(a), this._clickEvent());
        };
        this._ctl.onerror = a => {
            console.log(a);
        };
        this._ctl.src = this._url;
        this._div && this._div.appendChild(this._ctl);
    }
/**
 * loadUrl
 * Context: loadUrl(a) {
 * @method loadUrl
 * @public
 */
    loadUrl(a) {
        this._url = a;
        this._ctl.src = a;
        this._url && (this.E = this._ctl.contentWindow);
    }
    set url(a) {
        this._url = a;
        this._ctl.src = this._url;
    }
/**
 * url
 * Context: get url() {
 * @method url
 * @public
 */
    get url() {
        return this._url;
    }
/**
 * Sets the `onload` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnLoad(a) {
        this._onload = a;
    }
/**
 * Sets the `onerror` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnError(a) {
        this._onError = a;
    }
/**
 * Sets the `onurl` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnUrl(a) {
        this._onUrl = a;
    }
/**
 * Sets the `onprogress` value.
 * @param {any} value - New value to apply.
 * @returns {void}
 */
    setOnProgress(a) {
        this._onProgress = a;
    }
    set html(a) {
        this._ctl.srcdoc = a;
    }
/**
 * html
 * Context: get html() {
 * @method html
 * @public
 */
    get html() {
        return this._ctl.srcdoc || "";
    }
    set errorPage(a) {
        this._errorUrl = a;
    }
/**
 * errorPage
 * Context: get errorPage() {
 * @method errorPage
 * @public
 */
    get errorPage() {
        return this._errorUrl;
    }
    set textZoom(a) {
        this._textZoom = a;
        this.document.body.style.zoom = 100 * a + "%";
    }
/**
 * textZoom
 * Context: get textZoom() {
 * @method textZoom
 * @public
 */
    get textZoom() {
        return this._textZoom;
    }
/**
 * stop
 * Context: stop() {
 * @method stop
 * @public
 */
    stop() {
        this._ctl.src = "about:blank";
    }
/**
 * reload
 * Context: reload() {
 * @method reload
 * @public
 */
    reload() {
        if (this._ctl.srcdoc) {
            const a = this._ctl.srcdoc;
            this._ctl.srcdoc = "";
            this._ctl.srcdoc = a;
        } else this._url && (this._ctl.src = this._url);
    }
/**
 * print
 * Context: print() {
 * @method print
 * @public
 */
    print() {
        this._ctl.contentWindow ?
            (this._ctl.contentWindow.focus(), this._ctl.contentWindow.print())
        :   console.error("Unable to access iframe window");
    }
    set blockUrls(a) {
        this._blockUrls = a;
    }
};

//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
//===========================================================================================================================================================================
