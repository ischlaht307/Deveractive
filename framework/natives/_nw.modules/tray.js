// @ts-nocheck
// MUST BE EXECUTED IN THE BACKGROUND PAGE. EG: manifest.json: {"bg-script: "framework/natives/_modals/tray.js" }

const { config } = require( "node:process" );

/*

Synopsis; options= { title, tooltip, icon }
new Tray(option);
tray.title;
tray.tooltip;
tray.icon;
tray.alticon(Mac);
tray.iconsAreTemplates(Mac);
tray.menu;
tray.remove();
Event: click;

*/
const _config = {
    bound: false,
    nw: null,
};

module.exports = {

    bind: function ( _NWObject, ) {
        if( !_NWObject ) {
            if( !_config.bound ) throw new EvalError('You must pass the nw object to bind() atleast once before using Tray');
        }
        if( _NWObject) {
            if( _config.bound ) throw new EvalError('You can only bind the nw object once. You have already bound it.');
            _config.nw = _NWObject;
            _config.bound = true;
        }
        Object.freeze( _config );

        return {

            Tray: class {
                #nw = null;
                constructor ( options ) {

                    this._tray = new _config.nw.Tray( options );
                    // this._tray.nw = _config.nw;
                    this.#nw = _config.nw;
                    this.states = {
                        "started": false,
                        "removed": false,
                        "opened": false,
                        "menu": false,
                        "enabled": false
                    }
                    this.props = {
                        "title": this._tray.title || "",
                        "tooltip": this._tray.tooltip || "",
                        "icon": this._tray.icon || "",
                        "alticon": "",
                        "iconsAreTemplates": this._tray.iconsAreTemplates || false,
                        "menu": null,
                    }

                }//constructor
                get title() {
                    return this._tray.title;
                }
                set title( value ) {
                    this._tray.title = value;
                    this._props.title = value;
                }
                get tooltip() {
                    return this._props.tooltip;
                }
                set tooltip(str){
                    this._props.tooltip = str;
                    this._tray.tooltip = str;
                }
                get icon(){
                    return this._props.icon;
                }
                set icon( iconPath) {
                    this._props.icon = iconPath;
                    this._tray.icon = iconPath;
                }
                set menu( menuObject = new Map() ) {

                    function parseMenuObject( menuObject ) {
                        Object.entries(menuObject).forEach(([key, value]) => {
                            if (typeof value === "object") {
                                // Create a submenu
                            }
                        });
                    }

                    let index = 0-0;
                    if( !this._props.menu ) { this._props.menu = new this.#nw.Menu(); }


                    Object.entries(menuObject).forEach(([key, value]) => {
                        this._props.menu.append(new this.#nw.MenuItem({ type: "checkbox", label: key }));
                    });
                    this._props.menu.append(
                        new nw.MenuItem({ type: "checkbox", label: "box1" }),
                    );
                    this._tray.menu = this._props.menu;
                }
            }//Tray class
        }//RETURN
    }//BIND
};//MODULE EXPORTS

// { menu: {label: "Example", index: 0, } }

function menuFactory({type = null, id=0}){
    const self = this;
    self.#initmenu = new _config.nw.Menu();
    self.pointer = self.#initmenu;
    self.index = {
        value: [0,0],
        plusSub: function(){
            this.value[0]++;
        },
        plusItem: function(){
            this.value[1]++;
        }
    };
    
    self.addItem = function({label, type="normal", submenu = self.submenu }){
        new nw.MenuItem({ type: "checkbox", label: "box1" }),

    }
    self.submenu = function({label, type="normal", submenu = this.submenu }){
        
    }
 

    this.submenu = function({label, index=0, type="normal", submenu = this.submenu }){

        return {
            label: function(label){
                this.MENU.append(new _config.nw.MenuItem({ label: label }));
            }
        }
    }

}
