Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Logs = void 0;

var e = require("../@babel/runtime/helpers/classCallCheck"), r = require("../@babel/runtime/helpers/createClass"), t = wx.getRealtimeLogManager ? wx.getRealtimeLogManager() : null, l = function() {
    function l() {
        e(this, l);
    }
    return r(l, [ {
        key: "info",
        value: function() {
            t && t.info.apply(t, arguments);
        }
    }, {
        key: "warn",
        value: function() {
            t && t.warn.apply(t, arguments);
        }
    }, {
        key: "error",
        value: function() {
            t && t.error.apply(t, arguments);
        }
    }, {
        key: "setFilterMsg",
        value: function(e) {
            t && t.setFilterMsg && "string" == typeof e && t.setFilterMsg(e);
        }
    }, {
        key: "addFilterMsg",
        value: function(e) {
            t && t.addFilterMsg && "string" == typeof e && t.addFilterMsg(e);
        }
    } ]), l;
}();

exports.Logs = l;