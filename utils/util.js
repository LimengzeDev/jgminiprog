var e = require("../@babel/runtime/helpers/objectSpread2"), n = function(e) {
    return (e = e.toString())[1] ? e : "0" + e;
};

module.exports = {
    formatTime: function(e) {
        var r = new Date(e), t = r.getFullYear(), u = r.getMonth() + 1, i = r.getDate(), o = r.getHours(), a = r.getMinutes(), c = r.getSeconds();
        return [ t, u, i ].map(n).join("-") + " " + [ o, a, c ].map(n).join(":");
    },
    getUrlParam: function(e, n) {
        var r = new RegExp("[?|&]" + n + "=([^&]*)(&|$)"), t = e.match(r);
        return null != t ? unescape(t[1]) : null;
    },
    promisify: function(n) {
        return function() {
            var r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return new Promise(function(t, u) {
                n(e({
                    fail: u,
                    success: t
                }, r));
            });
        };
    },
    previewImage: function(e, n) {
        n && null !== n && wx.previewImage({
            current: e,
            urls: n
        });
    }
};