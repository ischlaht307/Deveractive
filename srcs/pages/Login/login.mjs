// @ts-nocheck

ui.css("./srcs/pages/Login/login.css")

const Layout = function (parent, width = 0.98, height = -1, options = "Left, Center") {
    return ui.addLayout(parent, "linear", options, width, height);
}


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

const styles = {};
styles.CardLayout = function (layout) {
    let lay = layout;
    // lay.display = 'inline-block';
    lay.cornerRadius = '20px';
    // lay.style.boxShadow = "20px 20px 20px 20px rgba(50, 50, 50, 0.8)";
    lay.backColor = 'lightgrey';
    return lay;
}



export class LoginPage extends AppObject {
    constructor(Appl) {
        super(Appl)
        this.Appl = Appl;
        this.lays = {};
        this.#Render();
    }
    #Render() {
       // if (!this.lays) {
            const b = this.lays.base = ui.addLayout(this.Appl.lays.root, "linear", "fillxy");
            b.addClass("card")
            b._div.style.margin = "200px";
            // b.style.margin = "200px 200px 200px 200px";

            this.lays.txt = ui.addText(this.lays.base, "my text asdfasdfasdfsdafasdfsadfdsf,", "", -1, -1);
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