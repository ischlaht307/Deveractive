/** @format */
// @ts-nocheck
/*
// Object.defineProperties({}, 'fill ' || 'fillz',)
// const modifier = {
//     'fill': {
//         'width': 'Fillx',  'x': 'FillX',// Width[X axis ]
//         'height':'Filly',  'y': 'FillY',// Height[ Y axis ]
//         'both':  'Fillxy','xy': 'FillXY','yx': 'FillXY' // width and Height[ X & Y axis ]
//     },
//     'align': {
//         'center': 'Center', 'c': 'Center',
//         'vertical': 'VCenter', 'ycenter': 'VCenter',
//         'horizontal': 'HCenter', 'h': 'HCenter',
//         'left': 'Left',
//         'right': 'Right',
//         'top': 'Top',
//         'bottom': 'Bottom',
//     },
//     'x': {
//         'fill': 'FillX',
//         'center': 'HCenter',
//         'left': 'Left',
//         'right': 'Right'
//     },
//     'y': {
//         'fill': 'FillY',
//         'center': 'VCenter',
//         'top': 'Top',
//         'bottom': 'Bottom'
//     },
//     'fillMax': 'FillXY',
//     'linear': 'Linear',
// }*/
const opt = {
    get fill() {
        return {
            x: "FillX",
            y: "FillY",
            xy: "FillXY",
            yx: "FillXY",
        };
    },
    get fillMax() {
        return "FillXY";
    },
    get align() {
        return {
            center: "Center",
            vertical: "VCenter",
            horizontal: "HCenter",
            left: "Left",
            right: "Right",
            top: "Top",
            bottom: "Bottom",
        };
    },
};

//!!======================================================================================
//?? Constants
//!!======================================================================================

const win = nw.Window.get();
const app = nw.App;
const bgd = win.eval( null, `nw.Window.get().showDevTools();` );


//!!======================================================================================

//!!======================================================================================

function touched( e ) {
    window.alert( "Realoading" );
    win.reload();
    win.eval( null, `nw.Window.get().window.showDevTools();` );
}
//??Access Background page and it's context.*/
// nw.Window.get().window;
//?? OR
// nw.Window.get().eval(null, "console.log('background context')");
//??=========================              

//!!======================================================================================

//!!======================================================================================

function whereAmI() {
    if ( typeof nw !== "undefined" ) return "NW.js context";
    if ( typeof window !== "undefined" ) return "Browser context";
    if ( typeof process !== "undefined" ) return "Node context";
    return "Unknown context";
}
window.iAm = whereAmI;




//!!======================================================================================

//!!======================================================================================
win.on( "loaded", function () {
    // nw.Shortcut.
    win.setAlwaysOnTop( true );
    win.setShadow( true );
    console.log( `start...: :end....` );
} );

nw.App.on( "bg-script-ready", () => {
    console.log( "BG page and script has loaded" );
} );






//!!======================================================================================
//??======================================================================================
//??======================================================================================
//!!======================================================================================
//??======================================================================================


class Main extends App {
    //??===================================
    onStart() {

        //-----------------------------------------------------------------------

        let { fill, fillMax, align } = opt;
        //-----------------------------------------------------------------------

        this.contentRoot = ui.addLayout("main", "Linear", fill.x);
        this.contentRoot.backColor = "red";

        this.overlayer = ui.addLayout("main", "Absolute", fill.x);

        //-----------------------------------------------------------------------

        this.btn = ui.addButton(
            this.contentRoot,
            "my butssssssssssssssssssston",
            "",
            0.9,
            "50px",
        );
        this.btn.setOnTouch(touched);

        //-----------------------------------------------------------------------
    }

    //??===================================
    goBack() {
        ui.goBack();
    }
    //??===================================
}


//??======================================================================================
//!!======================================================================================
//??======================================================================================
//??======================================================================================
//!!======================================================================================


class OverLayer{

}

// !!!! ====================================================================================

// !!!! ====================================================================================


function lay( category = "Linear", options = "FillX, HCenter, Top, Horizontal", size = [], props = {} ) {
    let _cat = category , _opt = options, _size = size, _props = props; 
    function Layout_implementation(category, options, size = []) {
        const self = this;
        self.layout = ui.addLayout(parent);
        self.children = { index: 0, items: [] };
        self.adopt = function (control) {
            self.children.items.push({
                index: self.children.index,
                cntl: control,
            });
            self.children.index++;
            return control;
        };
    }// Layout_implementation

    return new inner_lay(_cat, _opt, _size, _props);
}

//!!======================================================================================

//!!======================================================================================


function button( parent = null, text, size, type, options ) {
    function inner_button( parent, text, size, type, options ) {
        const self = this;
        self.parent = parent || null;
    }
}

//!!======================================================================================

//!!======================================================================================

//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================

module.exports = {
    main: Main,
};


//!!======================================================================================

//!!======================================================================================

//!!======================================================================================

//!!======================================================================================















