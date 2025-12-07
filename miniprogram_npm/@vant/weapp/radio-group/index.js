Object.defineProperty(exports, "__esModule", {
    value: !0
});

var e = require("../common/component"), t = require("../common/relation");

e.VantComponent({
    field: !0,
    relation: t.useChildren("radio", function(e) {
        this.updateChild(e);
    }),
    props: {
        value: {
            type: null,
            observer: "updateChildren"
        },
        direction: String,
        disabled: {
            type: Boolean,
            observer: "updateChildren"
        }
    },
    methods: {
        updateChildren: function() {
            var e = this;
            this.children.forEach(function(t) {
                return e.updateChild(t);
            });
        },
        updateChild: function(e) {
            var t = this.data, i = t.value, d = t.disabled, r = t.direction;
            e.setData({
                value: i,
                direction: r,
                disabled: d || e.data.disabled
            });
        }
    }
});