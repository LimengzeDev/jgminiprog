var t = require("../../@babel/runtime/helpers/regeneratorRuntime"), e = require("../../@babel/runtime/helpers/asyncToGenerator"), n = (getApp(), 
require("../../utils/request.js"));

Page({
    data: {
        unbindingVisible: !1,
        lossVisible: !1,
        foundVisible: !1,
        list: [],
        index: 0,
        first: !0
    },
    onLoad: function(t) {
        t.cardNum && wx.navigateTo({
            url: "./add?cardNum=".concat(t.cardNum)
        }), this.getCardList();
    },
    onShow: function() {},
    getCardList: function() {
        var i = this;
        return e(t().mark(function e() {
            var a, r;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: "加载中..."
                    }), a = "", t.prev = 2, t.next = 5, n.get("/member/card/cardList");

                  case 5:
                    r = t.sent, wx.hideLoading(), i.setData({
                        list: r.data || []
                    }), t.next = 15;
                    break;

                  case 10:
                    t.prev = 10, t.t0 = t.catch(2), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(t.t0)), 
                    a = "网络异常";

                  case 15:
                    return t.prev = 15, a && wx.showToast({
                        title: a,
                        icon: "none"
                    }), t.finish(15);

                  case 18:
                  case "end":
                    return t.stop();
                }
            }, e, null, [ [ 2, 10, 15, 18 ] ]);
        }))();
    },
    unbindCard: function(t) {
        this.setData({
            unbindingVisible: !0,
            index: t.currentTarget.dataset.index
        });
    },
    cancelUnbind: function() {
        this.setData({
            unbindingVisible: !1
        });
    },
    confirmUnbind: function() {
        var i = this;
        return e(t().mark(function e() {
            var a, r;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return i.setData({
                        unbindingVisible: !1
                    }), wx.showLoading({
                        title: "提交中..."
                    }), a = "", t.prev = 3, t.next = 6, n.jsonPost("/member/card/unbind", {
                        cardId: i.data.list[i.data.index].cardId
                    });

                  case 6:
                    r = t.sent, wx.hideLoading(), 200 == r.code ? (a = "解绑成功", i.getCardList()) : wx.showToast({
                        title: r.msg || "提交失败",
                        icon: "none"
                    }), t.next = 16;
                    break;

                  case 11:
                    t.prev = 11, t.t0 = t.catch(3), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(t.t0)), 
                    a = "网络异常";

                  case 16:
                    return t.prev = 16, a && wx.showToast({
                        title: a,
                        icon: "none"
                    }), t.finish(16);

                  case 19:
                  case "end":
                    return t.stop();
                }
            }, e, null, [ [ 3, 11, 16, 19 ] ]);
        }))();
    },
    addCard: function() {
        wx.navigateTo({
            url: "./add"
        });
    },
    lossCard: function(t) {
        this.setData({
            lossVisible: !0,
            index: t.currentTarget.dataset.index
        });
    },
    confirmLoss: function() {
        var i = this;
        return e(t().mark(function e() {
            var a, r;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return i.setData({
                        lossVisible: !1
                    }), wx.showLoading({
                        title: "提交中..."
                    }), a = "", t.prev = 3, t.next = 6, n.jsonPost("/member/card/loss", {
                        cardId: i.data.list[i.data.index].cardId
                    });

                  case 6:
                    r = t.sent, wx.hideLoading(), 200 == r.code ? (a = "挂失成功", i.getCardList()) : a = r.msg || "提交失败", 
                    t.next = 16;
                    break;

                  case 11:
                    t.prev = 11, t.t0 = t.catch(3), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(t.t0)), 
                    a = "网络异常";

                  case 16:
                    return t.prev = 16, a && wx.showToast({
                        title: a,
                        icon: "none"
                    }), t.finish(16);

                  case 19:
                  case "end":
                    return t.stop();
                }
            }, e, null, [ [ 3, 11, 16, 19 ] ]);
        }))();
    },
    cancelLoss: function() {
        this.setData({
            lossVisible: !1
        });
    },
    foundCard: function(t) {
        this.setData({
            foundVisible: !0,
            index: t.currentTarget.dataset.index
        });
    },
    confirmFound: function() {
        var i = this;
        return e(t().mark(function e() {
            var a, r;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return i.setData({
                        foundVisible: !1
                    }), wx.showLoading({
                        title: "提交中..."
                    }), a = "", t.prev = 3, t.next = 6, n.jsonPost("/member/card/found", {
                        cardId: i.data.list[i.data.index].cardId
                    });

                  case 6:
                    r = t.sent, wx.hideLoading(), 200 == r.code ? (a = "解除挂失成功", i.getCardList()) : a = r.msg || "提交失败", 
                    t.next = 16;
                    break;

                  case 11:
                    t.prev = 11, t.t0 = t.catch(3), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(t.t0)), 
                    a = "网络异常";

                  case 16:
                    return t.prev = 16, a && wx.showToast({
                        title: a,
                        icon: "none"
                    }), t.finish(16);

                  case 19:
                  case "end":
                    return t.stop();
                }
            }, e, null, [ [ 3, 11, 16, 19 ] ]);
        }))();
    },
    cancelFound: function() {
        this.setData({
            foundVisible: !1
        });
    },
    editCard: function(t) {
        wx.navigateTo({
            url: "./edit?record=" + JSON.stringify(this.data.list[t.currentTarget.dataset.index])
        });
    },
    rechargeCard: function(t) {
        wx.navigateTo({
            url: "../money/money?walletId=" + this.data.list[t.currentTarget.dataset.index].walletId
        });
    },
    onOAuth: function(t) {
        this.data.isLogin || (t.detail.login && this.setData({
            isLogin: !0
        }), this.getCardList());
    }
});