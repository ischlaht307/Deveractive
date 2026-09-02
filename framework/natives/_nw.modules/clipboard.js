/** @format */
/*
Clipboard;
Synopsis;
Clipboard.get();
clip.set(data, [type, [raw]]);
clip.set(clipboardData);
clip.set(clipboardDataList);
clip.get([type, [raw]]);
clip.get(clipboardData);
clip.get(clipboardDataList);
clip.readAvailableTypes();
clip.clear();
*/

const cb = nw.Clipboard.get(); 


module.exports = new class Clipboard {
    get() {
        return cb;
    },
    set
}