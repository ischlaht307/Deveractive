/** @format */
// @ts-nocheck
console.log("Background script loading...");
// background.js
nw.Window.get().showDevTools();

nw.App.emit("bg-script-ready");

var option  = {
    key: "Alt+Z",
    active: function () {
        console.log(
            "Global desktop keyboard shortcut: " + this.key + " active.",
        );
        window.alert("global hotkey pressed!")
    },
    failed: function (msg) {
        // :(, fail to register the |key| or couldn't parse the |key|.
        console.log(msg);
        alert("Failed Hotkey press.");

    },
};

// Create a shortcut with |option|.
const shortcut = new nw.Shortcut(option);

// Register global desktop shortcut, which can work without focus.
nw.App.registerGlobalHotKey(shortcut);

// If register |shortcut| successfully and user struck "Ctrl+Shift+A", |shortcut|
// will get an "active" event.

// You can also add listener to shortcut's active and failed event.
shortcut.on("active", function () {
    console.log("Global desktop keyboard shortcut: " + this.key + " active.");
});

shortcut.on("failed", function (msg) {
    console.log(msg);
});

// Unregister the global desktop shortcut.
nw.App.unregisterGlobalHotKey(shortcut);

/*

// Create a tray icon
var tray = new nw.Tray({ title: "Tray", icon: "img/icon.png" });

// Give it a menu
var menu = new nw.Menu();
menu.append(new nw.MenuItem({ type: "checkbox", label: "box1" }));
tray.menu = menu;

// Remove the tray
tray.remove();
tray = null;

*/
