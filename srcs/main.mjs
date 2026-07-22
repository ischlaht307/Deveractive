/** @format */
// @ts-nocheck

// Object.defineProperties({}, 'fill ' || 'fillz',)
// const modifier = {
//     'fill': {
//         'width': 'fillx', 'x': 'fillx',// Width[X axis ]
//         'height': 'filly','y': 'filly',// Height[ Y axis ]
//         'both': 'fillxy','xy': 'fillxy','yx': 'fillxy' // width and Height[ X & Y axis ]
//     },
//     'align': {
//         'center': 'center', 'c': 'center',
//         'vertical': 'vcenter', 'ycenter': 'vcenter',
//         'horizontal': 'hcenter', 'h': 'hcenter',
//         'left': 'left',
//         'right': 'right',
//         'top': 'top',
//         'bottom': 'bottom',
//     },
//     'x': {
//         'fill': 'fillx',
//         'center': 'hcenter',
//         'left': 'left',
//         'right': 'right'
//     },
//     'y': {
//         'fill': 'filly',
//         'center': 'vcenter',
//         'top': 'top',
//         'bottom': 'bottom'
//     },
//     'fillMax': 'fillxy',
//     'watch' {
//         'children': "touchthrugh"
//     }
// }

import { utils } from "../utils.mjs";
import { LoginPage } from "./pages/Login/login.mjs";
const opt = {
    get fill() {
        return {
            x: "fillx",
            y: "filly",
            xy: "fillxy",
            yx: "fillxy",
        };
    },
    get fillMax() {
        return "fillxy";
    },
    get align() {
        return {
            center: "center",
            vertical: "vcenter",
            horizontal: "hcenter",
            left: "left",
            right: "right",
            top: "top",
            bottom: "bottom",
        };
    },
};

export class main extends App {
    onStart() {
        let { fill, fillMax, align } = opt;
        this.root = ui.addLayout("main", "linear", fillMax, );
        // new LoginPage(this);
    }
    goBack() {
        ui.goBack();
    }
}
window.main = main;

//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================


ui.Control.prototype.RootType = function (controlBase) {

    this._ctl = document.createElement(controlBase || "div");

    // Make sure it will occupy the container's width and height
    this._ctl.style.width = "100%";
    this._ctl.style.height = "100%";
    return this;

};

//===================================================================================================================

const Row = class extends ui.Control {
    constructor(parent, type, options, width, height) {
        super(parent, width, height, options, "LayoutRow").RootType("div");
            this._div.style = ui.Layout._div.style;
            this._ctl.style = ui.Layout._ctl.style;

        this._create();
    }

    _create() {

        // Check if there is an "autoplay" option
        if (this._options.includes("autoplay")) this._ctl.autoplay = true;

        // Check if video is loop
        if (this._options.includes("loop")) this._ctl.loop = true;

        // Add the video element into the _div container
        this._div.appendChild(this._ctl);
    }
};

//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
function parseOptions(...properties){

}

ui.Row = class extends ui.Layout {
    constructor( parent, options , width = -1, height=-1 ) {
        super( parent, "linear"< "horizontal", width, height );
            this.props = {
                alignment: "center",
                arrangment: "center",
                width: width,
                height: height,
                margins: this._margins,
                padding: this._padding,
                border: this._border,
                cornerRadius: this._cornerRadius,
                color: this.fill
            }

    }
    get alignment
}
let u = ui.addLayout();
u.w

function Row(parent, ...properties) {
    let options, placement;
    let props = utils.toLowerCase(utils.toSet(properties.flat()));
    props.add("horizontal");

    props.forEach(prop => {
        if (utils.isString(prop)) {
            if (prop.indexOf(",") !== -1) {
                props.add(...prop.split(",").map(item => item.trim()));
            }
        }
    });

    if (props.has("center")) {
        placement = "center";
    } else {
        let alignment =
            props.has("top") ? "top"
            : props.has("bottom") ? "bottom"
            : props.has("vcenter") ? "vcenter"
            : "vcenter";
        let arrangment =
            props.has("left") ? "left"
            : props.has("right") ? "right"
            : props.has("hcenter") ? "hcenter"
            : "hcenter";
        placement =
            alignment === "vcenter" && arrangment === "hcenter" ?
                "center"
            :   alignemnt + "," + arrangment;
    }

    options += placement;
    let otherVals = utils.matchAllReg(
        /touchspy|touchthrough|resize|fillx|filly|fillxy|/gi,
    );

    let { fill, fillMax, align } = opt;
    let row = ui.addLayout(props.parent, "linear");
    row.setOrientation("horizontal");
    return row;
}

//===================================================================================================================
//===================================================================================================================
//===================================================================================================================
//===================================================================================================================

class sidebar extends AppObject {
    constructor(app) {
        super(app);
        this.lays = {};
    }
    onStart() {
        let { fill, fillMax, align } = opt;
        this.lays.container = ui.addLayout("sidebar", "linear", fillMax);
    }
}
