// @ts-nocheck

ui.css( "./srcs/pages/Login/login.css" );


const Card = class extends ui.Control {
    constructor( parent, width, height, options ) {
        super( parent, width, height, options, "CardLayout" );
        this.state = {};
        this.#_create();
    }
    #_create() {
        let d = this._div;
        d.style = {
            borderRadius: "20px",
            boxShadow: "20px 20px 20px 20px rgba(50, 50, 50, 0.8)",
            backgroundColor: "lightgrey"
        };
    }
};

// const Scaffold = class extends ui.Control{
//     constructor(LogginRequired, Pages = {}){
//         this.LogginRequired = LogginRequired || false;
//         this.pages = null;
//         // this.loginPage = (this.LogginRequired ? this.pages?.LoginPage ? new this.pages.LoginPage() : false)
//     }
// }

// ui.addCard = function(parent, )

// const Card = class extends ui.Controls{
//     constructor(parent, width, height, options){
//         super(parent, width, height, options, "CardLayout");

//             this.state = {};
//             this._create();
//     }
//     _create(){
//         this._ctl = document.createElement("div");
//         this._ctl.width = '100%';
//         this._ctl.height = '100%';

//         let ctl = this._ctl;
//         this._div.appendChild(this._ctl);
//     }

// }



// SECTION : Login Page
export class LoginPage extends AppObject {
    constructor( Appl ) {
        super( Appl );
        this.Appl = Appl;
        this.lays = {};
        this.#Render();
    }
    #Render() {
        // if (!this.lays) {
        const b = this.lays.base = new Card( this.Appl.lays.root, 400, 600, "fillxy" );

        this.lays.txt = ui.addText( this.lays.base, "my text asdfasdfasdfsdafasdfsadfdsf,", "", -1, -1 );
        //}
    }
    Destroy() {
        this.lays.base.release();
    }
}

// Object.defineProperty(ui.Layout, 'children', {
//     get(){
//         return this.chidlren
//     }
// })