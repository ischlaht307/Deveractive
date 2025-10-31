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

    import { LoginPage } from "./pages/Login/login.mjs";
    const modifier = {
        get fill(){
            return {
                'x': 'fillx',
                'y': 'filly',
                'xy': 'fillxy',
                'yx': 'fillxy'
            }
        },
        get fillMax(){
            return 'fillxy'
        },
        get align(){
            return {
                'center': 'center'
            }
        },
        fillMax( alignment ){
            return `fillxy, ${ alignment }`
        },
        'fill': {
            x( alignment ){
                return `fillx, ${ alignment }`
            },
            y( alignment ){
                return `filly, ${ alignment }`
            },
            xy( alignment ){
                return `fillxy, ${ alignment}`
            }
        }
    }


    // const lay = new Proxy(layoutOptions, {
    //     get: function(t, p, r) {
    //         if(p == 'fill') {}
    //     }
    //     set: function(t, p, v, r) {
    //         throw new Error(`->>>Dev-Ops[EXCEPTION]-=> ObjectError: 'LayoutOptions &R Lay' is readonly Cannot set property: '${p}' on object.`)
    //     }
    // })




export class main extends App
{
    onStart()
    {
        let {fill, fillMax} = modifier;
        this.lays = {}
        this.lays.root = ui.addLayout( 'main', "linear", "fillxy" );
        // this.lays.root.backColor = "red";
        new LoginPage(this);

    }
}
window.main = main;

