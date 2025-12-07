Object.defineProperty(exports, "__esModule", {
    value: !0
});

var e = require("../common/component"), a = require("../common/relation");

e.VantComponent({
    field: !0,
    relation: a.useParent("radio-group"),
    classes: [ "icon-class", "label-class" ],
    props: {
        name: null,
        value: null,
        disabled: Boolean,
        useIconSlot: Boolean,
        checkedColor: String,
        labelPosition: {
            type: String,
            value: "right"
        },
        labelDisabled: Boolean,
        shape: {
            type: String,
            value: "round"
        },
        iconSize: {
            type: null,
            value: 20
        }
    },
    methods: {
        emitChange: function(e) {
            var a = this.parent || this;
            a.$emit("input", e), a.$emit("change", e);
        },
        onChange: function() {
            this.data.disabled || this.emitChange(this.data.name);
        },
        onClickLabel: function() {
            var e = this.data, a = e.disabled, n = e.labelDisabled, t = e.name;
            a || n || this.emitChange(t);
        }
    }
});