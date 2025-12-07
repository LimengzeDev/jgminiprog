Object.defineProperty(exports, "__esModule", {
    value: !0
});

var e = require("../common/component"), o = require("../mixins/button"), n = require("../mixins/open-type"), i = require("../common/version"), t = [ o.button, n.openType ];

i.canIUseFormFieldButton() && t.push("wx://form-field-button"), e.VantComponent({
    mixins: t,
    classes: [ "hover-class", "loading-class" ],
    data: {
        baseStyle: ""
    },
    props: {
        formType: String,
        icon: String,
        classPrefix: {
            type: String,
            value: "van-icon"
        },
        plain: Boolean,
        block: Boolean,
        round: Boolean,
        square: Boolean,
        loading: Boolean,
        hairline: Boolean,
        disabled: Boolean,
        loadingText: String,
        customStyle: String,
        loadingType: {
            type: String,
            value: "circular"
        },
        type: {
            type: String,
            value: "default"
        },
        dataset: null,
        size: {
            type: String,
            value: "normal"
        },
        loadingSize: {
            type: String,
            value: "20px"
        },
        color: String
    },
    methods: {
        onClick: function() {
            this.data.loading || this.$emit("click");
        },
        noop: function() {}
    }
});