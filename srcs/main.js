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


    // const lay = new Proxy(layoutOptions, {
    //     get: function(t, p, r) {
    //         if(p == 'fill') {}
    //     }
    //     set: function(t, p, v, r) {
    //         throw new Error(`->>>Dev-Ops[EXCEPTION]-=> ObjectError: 'LayoutOptions &R Lay' is readonly Cannot set property: '${p}' on object.`)
    //     }
    // })




export default class extends App
{
    onStart()
    {
        this.lay = ui.addLayout( 'main', 'linear', 'fillxy, center' );
        this.txt = ui.addText(this.lay, 'this is some text', "");
        this.txt.textSize = 50;
    }
}
// const main = new Main();
// window.main = main;


// // const Main = new MAIN();
// export { Main };