import hasOwnProp from './has-own-prop';

function keysFallback(obj) {
    var i,
        res = [];
    for (i in obj) {
        if (hasOwnProp(obj, i)) {
            res.push(i);
        }
    }
    return res;
}

const keys = Object.keys || keysFallback;

export { keys as default };
