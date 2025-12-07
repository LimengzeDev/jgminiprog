Component({
    externalClasses: [ "action-container" ],
    properties: {
        height: {
            type: String,
            value: "300rpx"
        },
        show: {
            type: Boolean,
            value: !1,
            observer: function(t, e, i) {
                var n = this, a = t ? 1 : 0;
                this.fadeAnim && this.fadeAnim.opacity(a).step(), this.setData({
                    showDialog: t
                }), setTimeout(function() {
                    n.setData({
                        fadeIn: n.fadeAnim.export()
                    }), n.slideContent(t);
                }, 100);
            }
        }
    },
    data: {
        showDialog: !1
    },
    methods: {
        overlayTap: function() {
            this.setData({
                showDialog: !1,
                show: !1
            });
        },
        slideContent: function(t) {
            var e = t ? 0 : "100%";
            this.slideAnim.translate3d(0, e, 0).step(), this.setData({
                slideup: this.slideAnim.export()
            });
        },
        contentTap: function() {}
    },
    ready: function() {
        this.fadeAnim = wx.createAnimation({
            duration: 200,
            timingFunction: "ease"
        }), this.slideAnim = wx.createAnimation({
            duration: 200,
            timingFunction: "ease"
        });
    }
});