function linearIndexOf(o) {
    // I know
    var i;
    for (i = 0; i < this.length; ++i) {
        if (this[i] === o) {
            return i;
        }
    }
    return -1;
}

const indexOf = Array.prototype.indexOf
    ? Array.prototype.indexOf
    : linearIndexOf;

export { indexOf as default };
