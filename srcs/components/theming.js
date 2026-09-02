// @ts-nocheck

function isfun( item){
    return typeof item === 'function';
}

class Theming {

    constructor(mode = "light") {
        const self = this;
        this.theme = ui.setTheme(mode);
        this.mode = mode;
        this.modes = new Map([
            ["light", { primary: "", secondary: "#000000" }],
            ["dark", { primary: "#000000", secondary: "#ffffff" }],
        ]);
    }

    set primary(color) {
        let mode = this.mode;
        let colorObject = this.modes.get(mode);
        colorObject.primary = color;
        this.modes.set(mode, colorObject);
    }

    get primary() {
        return this.modes.get(this.mode).primary;
    }

    set secondary(color) {
        let mode = this.mode;
        let colorObject = this.modes.get(mode);
        colorObject.secondary = color;
        this.modes.set(mode, colorObject);
    }

    get secondary() {
        return this.modes.get(this.mode).secondary;
    }

    get theme(){

        return {


            set mode(md){
                if(!isfun(ui.setTheme)){
                     throw new TypeError(`ui.setTheme is not available! [theming.js, Theming.theme.mode setter]`);
                }
                ui.setTheme(md);
                this.mode = md;
            },

            get mode(){
                return this.mode;
            },

            set(colors){
                if(!isfun(ui.setThemeColor)) {
                    throw new TypeError(
                        `ui.setTheme is not available! [theming.js, Theming.theme.mode setter]`,
                    );

                }
            }
        }
    }
}