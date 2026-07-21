
``` javascript


ui.addMyVideo = function(parent, url, options, width, height)
{
    return new MyVideo(parent, url, options, width, height)
}



const MyVideo = class extends ui.Control
{
    constructor(parent, url, options, width, height)
    {
        super(parent, width, height, options, "MyVideo")

        this._create()
    }

    _create()
    {
        this._ctl = document.createElement( "video" )

        // Make sure it will occupy the container's width and height
        this._ctl.style.width = "100%"
        this._ctl.style.height = "100%"

        // Check if there is an "autoplay" option
        if( this._options.includes("autoplay") ) this._ctl.autoplay = true

        // Check if video is loop
        if( this._options.includes("loop") ) this._ctl.loop = true

        // Add the video element into the _div container
        this._div.appendChild( this._ctl )
    }

}


//Inherited setter/getter properties

width, height, opacity, textSize, textColor, rotation, fontFile, visibility, type, absWidth, absHeight, backColor, backImage, isVisible, top, left, absTop, absLeft, parent, position, margins, padding, options, disabled, border, borderColor, borderStyle, cornerRadius, el, elStyle

//Inherited methods

setOnContextMenu, animate, setSize, show, hide, gone, destroy, setScale, getPosition, setMargins, setPadding, setPosition, setBorder, setCornerRadius, bringForward, sendBackward
```