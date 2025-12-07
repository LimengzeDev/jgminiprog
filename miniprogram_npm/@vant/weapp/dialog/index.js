Object.defineProperty(exports, "__esModule", {
    value: !0
});

var e = require("../common/component"), t = require("../mixins/button"), o = require("../mixins/open-type"), n = require("../common/color"), i = require("../common/utils");

e.VantComponent({
    mixins: [ t.button, o.openType ],
    props: {
        show: {
            type: Boolean,
            observer: function(e) {
                !e && this.stopLoading();
            }
        },
        title: String,
        message: String,
        theme: {
            type: String,
            value: "default"
        },
        useSlot: Boolean,
        className: String,
        customStyle: String,
        asyncClose: Boolean,
        messageAlign: String,
        beforeClose: null,
        overlayStyle: String,
        useTitleSlot: Boolean,
        showCancelButton: Boolean,
        closeOnClickOverlay: Boolean,
        confirmButtonOpenType: String,
        width: null,
        zIndex: {
            type: Number,
            value: 2e3
        },
        confirmButtonText: {
            type: String,
            value: "确认"
        },
        cancelButtonText: {
            type: String,
            value: "取消"
        },
        confirmButtonColor: {
            type: String,
            value: n.RED
        },
        cancelButtonColor: {
            type: String,
            value: n.GRAY
        },
        showConfirmButton: {
            type: Boolean,
            value: !0
        },
        overlay: {
            type: Boolean,
            value: !0
        },
        transition: {
            type: String,
            value: "scale"
        }
    },
    data: {
        loading: {
            confirm: !1,
            cancel: !1
        },
        callback: function() {}
    },
    methods: {
        onConfirm: function() {
            this.handleAction("confirm");
        },
        onCancel: function() {
            this.handleAction("cancel");
        },
        onClickOverlay: function() {
            this.close("overlay");
        },
        close: function(e) {
            var t = this;
            this.setData({
                show: !1
            }), wx.nextTick(function() {
                t.$emit("close", e);
                var o = t.data.callback;
                o && o(e, t);
            });
        },
        stopLoading: function() {
            this.setData({
                loading: {
                    confirm: !1,
                    cancel: !1
                }
            });
        },
        handleAction: function(e) {
            var t, o = this;
            this.$emit(e, {
                dialog: this
            });
            var n = this.data, l = n.asyncClose, a = n.beforeClose;
            l || a ? (this.setData(((t = {})["loading." + e] = !0, t)), a && i.toPromise(a(e)).then(function(t) {
                t ? o.close(e) : o.stopLoading();
            })) : this.close(e);
        }
    }
});