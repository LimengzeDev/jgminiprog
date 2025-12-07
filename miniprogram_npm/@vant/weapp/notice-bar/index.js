Object.defineProperty(exports, "__esModule", {
    value: !0
});

var t = require("../common/component"), e = require("../common/utils");

t.VantComponent({
    props: {
        text: {
            type: String,
            value: "",
            observer: "init"
        },
        mode: {
            type: String,
            value: ""
        },
        url: {
            type: String,
            value: ""
        },
        openType: {
            type: String,
            value: "navigate"
        },
        delay: {
            type: Number,
            value: 1
        },
        speed: {
            type: Number,
            value: 50,
            observer: "init"
        },
        scrollable: {
            type: Boolean,
            value: !0
        },
        leftIcon: {
            type: String,
            value: ""
        },
        color: String,
        backgroundColor: String,
        background: String,
        wrapable: Boolean
    },
    data: {
        show: !0
    },
    created: function() {
        this.resetAnimation = wx.createAnimation({
            duration: 0,
            timingFunction: "linear"
        });
    },
    destroyed: function() {
        this.timer && clearTimeout(this.timer);
    },
    mounted: function() {
        this.init();
    },
    methods: {
        init: function() {
            var t = this;
            e.requestAnimationFrame(function() {
                Promise.all([ e.getRect(t, ".van-notice-bar__content"), e.getRect(t, ".van-notice-bar__wrap") ]).then(function(e) {
                    var i = e[0], n = e[1];
                    if (null != i && null != n && i.width && n.width) {
                        var a = t.data, o = a.speed, r = a.scrollable, l = a.delay;
                        if (r || n.width < i.width) {
                            var s = i.width / o * 1e3;
                            t.wrapWidth = n.width, t.contentWidth = i.width, t.duration = s, t.animation = wx.createAnimation({
                                duration: s,
                                timingFunction: "linear",
                                delay: l
                            }), t.scroll();
                        }
                    }
                });
            });
        },
        scroll: function() {
            var t = this;
            this.timer && clearTimeout(this.timer), this.timer = null, this.setData({
                animationData: this.resetAnimation.translateX(this.wrapWidth).step().export()
            }), e.requestAnimationFrame(function() {
                t.setData({
                    animationData: t.animation.translateX(-t.contentWidth).step().export()
                });
            }), this.timer = setTimeout(function() {
                t.scroll();
            }, this.duration);
        },
        onClickIcon: function(t) {
            "closeable" === this.data.mode && (this.timer && clearTimeout(this.timer), this.timer = null, 
            this.setData({
                show: !1
            }), this.$emit("close", t.detail));
        },
        onClick: function(t) {
            this.$emit("click", t);
        }
    }
});